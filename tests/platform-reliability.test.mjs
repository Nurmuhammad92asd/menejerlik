import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {personalHistory} from '../lib/personal-history.ts'
import {combinedRanking} from '../lib/combined-ranking.ts'
import {marketApi} from '../lib/market-api.ts'
import {submitRankedAttempt,retryRankedAttempts,pendingRankedCount,rejectedRankedCount} from '../lib/ranked-practice-sync.ts'

function database(){
 const sql=new DatabaseSync(':memory:')
 const db={prepare(query){return statement([]);function statement(args){return {bind(...a){return statement(a)},async all(){return {results:sql.prepare(query).all(...args)}},async first(){return sql.prepare(query).get(...args)??null},async run(){return {meta:sql.prepare(query).run(...args)}}}}},async batch(items){return Promise.all(items.map(i=>i.run()))}}
 return {sql,db}
}
const req=(p='')=>new Request('https://example.test/api?'+p)
test('personal history includes completed group and app tests with real denominators, no other user data',async()=>{
 const {sql,db}=database()
 sql.exec(`CREATE TABLE attempts(id TEXT,telegram_id TEXT,category_id TEXT,topic_id TEXT,correct INTEGER,total INTEGER,score INTEGER,duration_sec INTEGER,created_at INTEGER);
 CREATE TABLE users(telegram_id TEXT,first_name TEXT,last_name TEXT);
 CREATE TABLE group_math_rounds(id TEXT,grade INTEGER,status TEXT);
 CREATE TABLE group_math_items(round_id TEXT,position INTEGER,answer INTEGER,message_id INTEGER);
 CREATE TABLE group_quiz_rounds(id TEXT,status TEXT);
 CREATE TABLE group_quiz_questions(round_id TEXT,position INTEGER,answer INTEGER,message_id INTEGER);
 CREATE TABLE group_quiz_votes(round_id TEXT,position INTEGER,user_id TEXT,display_name TEXT,choice INTEGER,answered_at INTEGER);
 INSERT INTO attempts VALUES('a','1','president:math',NULL,27,30,90,300,100),('b','2','student:1',NULL,15,15,100,300,100);
 INSERT INTO users VALUES('1','Owner','Name'),('2','Other','Person');
 INSERT INTO group_math_rounds VALUES('logic',100,'closed'),('pres',108,'closed'),('open',100,'active');
 INSERT INTO group_math_items VALUES('logic',1,0,1),('logic',2,1,2),('logic',3,0,NULL),('pres',1,0,1),('open',1,0,1);
 INSERT INTO group_quiz_votes VALUES('logic',1,'1','Owner Name',0,200),('logic',3,'1','Owner Name',0,200),('logic',2,'2','Other Person',1,200),('pres',1,'1','Owner Name',0,201),('open',1,'1','Owner Name',0,200);`)
 const get=async(p)=>await (await personalHistory(req(p),db,'1',r=>r.category_id,g=>'Grade '+g)).json()
 const all=await get('')
 assert.equal(all.total,3);assert.equal(all.appCount,1);assert.equal(all.groupCount,2)
 const logic=(await get('direction=logic&source=group')).items
 assert.equal(logic.length,1);assert.equal(logic[0].total,2);assert.equal(logic[0].correct,1);assert.equal(logic[0].answered,1)
 assert.equal((await get('direction=president&sort=best')).total,2);assert.ok(all.items.every(i=>i.id!=='b'))
 const rank=async(d)=>await (await combinedRanking(req('direction='+d),db,'1')).json()
 assert.equal((await rank('president')).me.tests,2)
 assert.equal((await rank('logic')).me.totalQuestions,2)
 assert.equal((await rank('student')).me.tests,3)
})
test('market filters across pages with literal search, correct sorting, and admin authorization',async()=>{
 const {sql,db}=database(),actor={owner:'1',admin:false,member:null}
 const get=async(p)=>await marketApi(req(p),db,actor)
 await get('')
 const s=sql.prepare("INSERT INTO market_items(id,owner,sector,category,title,description,mode,status,price,current_price,region,district,institution,delivery,created_at,duration_hours) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
 for(let i=0;i<15;i++)s.run('id'+i,'2','school','Qo‘l mehnati',i===0?'Qo‘l san’ati noyob':'Loyiha '+i,'Ijodiy ish','fixed','active',(i+1)*1000,(i+1)*1000,'Namangan','Tuman','54-maktab','Olib ketish',i,24)
 let result=await (await get('sector=school')).json();assert.equal(result.total,15);assert.equal(result.items.length,12);assert.equal(result.hasMore,true)
 result=await (await get('q=qol+noyob&mode=fixed')).json();assert.equal(result.total,1);assert.equal(result.items[0].id,'id0')
 result=await (await get('sort=price-asc')).json();assert.equal(result.items[0].price,1000)
 result=await (await get('q=%25')).json();assert.equal(result.total,0)
 assert.equal((await get('view=admin')).status,403);assert.equal((await marketApi(req(),db,null)).status,401)
})
test('offline attempts survive, rejected results never block later valid results',async()=>{
 const cache=new Map()
 globalThis.localStorage={getItem:k=>cache.get(k)??null,setItem:(k,v)=>cache.set(k,v),removeItem:k=>cache.delete(k)}
 globalThis.window=new EventTarget()
 window.Telegram={WebApp:{initData:'auth',initDataUnsafe:{user:{id:1}}}}
 const originalFetch=globalThis.fetch
 const attempt=(id)=>({kind:'president-topic',attemptId:id,topicId:'test',answers:[{id:'q',option:'A'}],durationSec:20})
 try{
  globalThis.fetch=async()=>new Response('',{status:503})
  assert.equal(await submitRankedAttempt(attempt('bad')),'queued');assert.equal(await submitRankedAttempt(attempt('good')),'queued');assert.equal(pendingRankedCount(),2)
  globalThis.fetch=async(_,opts)=>JSON.parse(opts.body).attemptId==='bad'?new Response('',{status:400}):Response.json({success:true})
  assert.equal(await retryRankedAttempts(),1);assert.equal(pendingRankedCount(),0);assert.equal(rejectedRankedCount(),1)
  window.Telegram.WebApp.initDataUnsafe.user.id=2;assert.equal(rejectedRankedCount(),0)
 }finally{globalThis.fetch=originalFetch;delete globalThis.window;delete globalThis.localStorage}
})
