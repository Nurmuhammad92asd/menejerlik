import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {schoolRankingApi,recordEducationActivity,rankingDay} from '../lib/school-ranking.ts'
class DB {
 constructor(){this.sql=new DatabaseSync(':memory:')}
 prepare(query){const db=this.sql;let args=[];return{bind(...a){args=a;return this},async run(){const r=db.prepare(query).run(...args);return {meta:{changes:Number(r.changes)}}},async first(){return db.prepare(query).get(...args)??null},async all(){return {results:db.prepare(query).all(...args)}}}}
 async batch(items){this.sql.exec('BEGIN');try{const a=[];for(const i of items)a.push(await i.run());this.sql.exec('COMMIT');return a}catch(e){this.sql.exec('ROLLBACK');throw e}}
}
const catalog={Namangan:{A:['54-maktab','55-maktab'],B:['7-maktab']},Toshkent:{C:['1-maktab']}}
const deps={catalog,makePaper:()=>Array.from({length:30},(_,i)=>({id:'q'+i,question:'Savol '+i,options:['a','b','c','d'],answer:1}))}
const now=Date.parse('2026-12-28T10:00:00Z'),day=86400000
const post=(db,user,body,t=now)=>schoolRankingApi(new Request('https://t/api',{method:'POST',body:JSON.stringify(body)}),db,user,deps,t)
const get=async(db,query='',user=null,t=now)=> (await schoolRankingApi(new Request('https://t/api?'+query),db,user,deps,t)).json()
const join=(db,user,role='student',school='54-maktab',district='A',region='Namangan',t=now)=>post(db,user,{action:'join',consent:true,role,school,district,region},t)
test('authenticated sessions, scoring, replay, daily limit, hierarchy and privacy',async()=>{
 const db=new DB()
 assert.equal((await join(db,null)).status,401)
 assert.equal((await join(db,'x','student','fake')).status,400)
 assert.equal((await join(db,'a')).status,200)
 assert.equal((await join(db,'a','student','55-maktab')).status,409)
 const start=await post(db,'a',{action:'start',grade:5,subject:'math'})
 assert.equal(start.status,200)
 const {id,questions}=await start.json();assert.equal(questions.length,30);assert.equal(questions[0].answer,undefined)
 const answers=questions.map(q=>q.options.indexOf('b'))
 assert.equal((await post(db,'different',{action:'finish',id,answers},now+20000)).status,409)
 const finished=await post(db,'a',{action:'finish',id,answers,correct:999},now+20000)
 assert.equal(finished.status,200);const result=await finished.json();assert.equal(result.correct,30);assert.equal(result.credited,true)
 assert.equal((await post(db,'a',{action:'finish',id,answers},now+21000)).status,409)
 assert.equal(await recordEducationActivity(db,'a',now+30000),false)
 assert.equal((await get(db,'scope=student')).rows.length,0)
 for(const u of ['b','c']){assert.equal((await join(db,u)).status,200);assert.equal(await recordEducationActivity(db,u,now,{role:'student'}),true)}
 assert.equal((await get(db,'scope=student&region=Namangan&district=A')).rows[0].active,3)
 assert.deepEqual((await get(db,'scope=school&level=district&region=Namangan')).rows.map(r=>[r.district,r.active]),[['A',3]])
 assert.deepEqual((await get(db,'scope=school&level=region')).rows.map(r=>[r.region,r.active]),[['Namangan',3]])
 assert.equal((await get(db,'scope=school','a')).member.days,1)
 assert.equal((await get(db,'scope=school')).rows[0].owner,undefined)
 assert.equal(await recordEducationActivity(db,'a',now+day,{role:'teacher'}),false)
 assert.equal(await recordEducationActivity(db,'a',now+day,{role:'student',region:'Namangan',district:'A',school:'55-maktab'}),false)
 assert.equal(await recordEducationActivity(db,'a',now+day,{role:'student'}),true)
 assert.equal((await get(db,'scope=school',null,now+day)).rows[0].days,4)
 assert.equal((await post(db,'a',{action:'leave'},now+day)).status,200)
 assert.equal((await get(db,'scope=school',null,now+day)).rows.length,0)
 assert.equal((await join(db,'a','student','54-maktab','A','Namangan',now+day)).status,409)
})
test('MTT and director separate scopes; normalizes institution, Tashkent day and old data',async()=>{
 const db=new DB()
 await join(db,'a','mtt-director','012');await join(db,'b','mtt-teacher','12')
 await recordEducationActivity(db,'a',now);await recordEducationActivity(db,'b',now)
 const mtt=await get(db,'scope=mtt');assert.equal(mtt.rows[0].school,'12-son DMTT');assert.equal(mtt.rows[0].active,2)
 assert.equal((await get(db,'scope=mtt-director')).rows[0].active,1)
 assert.equal((await get(db,'scope=school')).rows.length,0)
 assert.equal((await get(db,'scope=mtt',null,now+7*day)).rows.length,0)
 assert.equal(rankingDay(Date.parse('2026-12-28T19:01:00Z')),'2026-12-29')
})

test('registration returns persisted profile and restores it on subsequent requests',async()=>{
 const db=new DB()
 const created=await join(db,'persisted','teacher')
 assert.equal(created.status,200)
 const saved=await created.json()
 assert.deepEqual(saved.member,{role:'teacher',region:'Namangan',district:'A',school:'54-maktab',days:0,changeAfter:now+7*day})
 const repeat=await join(db,'persisted','teacher')
 assert.deepEqual((await repeat.json()).member,saved.member)
 for(const query of ['scope=school','scope=teacher&level=district&region=Namangan','scope=mtt&level=region']){
  const data=await get(db,query,'persisted');assert.equal(data.authenticated,true);assert.deepEqual(data.member,saved.member)
 }
 assert.equal((await get(db,'scope=school','other')).member,null)
 assert.equal((await get(db,'scope=school')).authenticated,false)
 assert.equal((await get(db,'scope=school')).member,null)
 const mtt=await join(db,'mtt','mtt-teacher','007')
 assert.equal((await mtt.json()).member.school,'7-son DMTT')
 assert.equal((await get(db,'scope=mtt','mtt')).member.school,'7-son DMTT')
})
