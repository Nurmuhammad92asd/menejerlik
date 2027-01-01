import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {registerHooks} from 'node:module'
import {personalPanel,personalPanelKeyboard} from '../lib/bot-personal-panel.ts'
// Resolve the existing bundler-style import only for Node's standalone test runner.
const hooks=registerHooks({resolve(specifier,context,next){
 if(specifier==='./history-directions'&&context.parentURL?.endsWith('/personal-history.ts'))return next(specifier+'.ts',context)
 return next(specifier,context)
}})
const {personalHistory}=await import('../lib/personal-history.ts')
hooks.deregister()
function database(){
 const sql=new DatabaseSync(':memory:')
 sql.exec(`CREATE TABLE attempts(id TEXT,telegram_id TEXT,category_id TEXT,topic_id TEXT,correct INTEGER,total INTEGER,score INTEGER,duration_sec INTEGER,created_at INTEGER);
 CREATE TABLE group_math_rounds(id TEXT,grade INTEGER,status TEXT);
 CREATE TABLE group_math_items(round_id TEXT,position INTEGER,answer INTEGER,message_id INTEGER);
 CREATE TABLE group_quiz_rounds(id TEXT,status TEXT);
 CREATE TABLE group_quiz_questions(round_id TEXT,position INTEGER,answer INTEGER,message_id INTEGER);
 CREATE TABLE group_quiz_votes(round_id TEXT,position INTEGER,user_id TEXT,display_name TEXT,choice INTEGER,answered_at INTEGER);`)
 const db={prepare(query){return statement([]);function statement(args){return {bind(...a){return statement(a)},async all(){return {results:sql.prepare(query).all(...args)}},async first(){return sql.prepare(query).get(...args)??null}}}}}
 return {sql,db}
}
test('direction insights include older attempts beyond pagination and only the authenticated user',async()=>{
 const {sql,db}=database(),now=Date.now()
 const add=sql.prepare('INSERT INTO attempts VALUES(?,?,?,?,?,?,?,?,?)')
 for(let i=0;i<15;i++)add.run('s'+i,'1','student:1',null,9,10,90,20,now-i*1000)
 add.run('old','1','president:math',null,3,30,10,20,now-3*86400000)
 add.run('other','2','president:math',null,30,30,100,20,now)
 add.run('outside','1','president:math',null,30,30,100,20,now-8*86400000)
 sql.exec("INSERT INTO group_math_rounds VALUES('logic',100,'closed'),('live',100,'open'); INSERT INTO group_math_items VALUES('logic',1,0,1),('logic',2,1,2),('logic',3,0,NULL),('live',1,0,1);")
 const vote=sql.prepare('INSERT INTO group_quiz_votes VALUES(?,?,?,?,?,?)')
 vote.run('logic',1,'1','Owner',0,now);vote.run('logic',2,'2','Other',1,now);vote.run('live',1,'1','Owner',0,now)
 const get=async(p)=>await (await personalHistory(new Request('https://test/?'+p),db,'1',r=>r.category_id,g=>'Group '+g)).json()
 const detail=await get('period=7&summary=1')
 assert.equal(detail.total,17)
 assert.equal(detail.items.length,12)
 assert.equal(detail.accuracy,76)
 assert.equal(detail.directionStats.find(d=>d.direction==='president').accuracy,10)
 assert.equal(detail.directionStats.find(d=>d.direction==='logic').questions,2)
 assert.equal(detail.directionStats.find(d=>d.direction==='logic').correct,1)
 assert.equal(detail.directionStats.find(d=>d.direction==='student').attempts,15)
 assert.equal((await get('period=7')).directionStats,undefined)
 assert.equal((await get('period=7&summary=1&source=group')).directionStats.length,1)
 const beyond=await get('period=7&page=99')
 assert.equal(beyond.total,17);assert.equal(beyond.accuracy,76);assert.deepEqual(beyond.items,[]);assert.equal(beyond.hasNext,false)
 const plan=personalPanel(detail,'7',true)
 assert.match(plan,/Prezident maktabi yo‘nalishidan 10 ta mashq/)
 assert.match(plan,/Mantiq va IQ.*ma’lumot kam/)
 assert.match(plan,/O‘quvchilar.*90%/)
})
test('insufficient evidence does not label a direction weak and shortcuts are present',()=>{
 const summary={items:[],total:1,appCount:1,groupCount:0,accuracy:0,directionStats:[{direction:'logic',label:'Mantiq va IQ',attempts:1,correct:0,questions:2,accuracy:0}]}
 const panel=personalPanel(summary,'7',true)
 assert.match(panel,/ma’lumot kam/);assert.match(panel,/kamida 10 ta savol/);assert.doesNotMatch(panel,/Mantiq va IQ yo‘nalishidan 10 ta mashq/)
 assert.ok(personalPanelKeyboard('7','https://test',true).inline_keyboard.flat().some(x=>x.callback_data==='pm:tests'))
 assert.match(personalPanel({...summary,total:0,items:[],accuracy:null,directionStats:[]},'7',true),/Hozircha/)
})
