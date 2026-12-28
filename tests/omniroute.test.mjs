import test from 'node:test'
import { DatabaseSync } from 'node:sqlite'
import assert from 'node:assert/strict'
import { requestOmniRoute, validatePractice, generateDailyPractice, aiApi, dailyBatchCount, configured } from '../lib/omniroute.ts'

const valid = {question:'Boshqaruvda monitoring nima uchun kerak?',options:['Natijani tahlil qilish','Yashirish','Tasodif','Jazoni ko‘paytirish'],answer:0,explanation:'Monitoring natijani baholashga yordam beradi.'}
test('strict question count, unique options and answer indices',()=>{
  assert.equal(validatePractice([valid],1)[0].answer,0)
  assert.throws(()=>validatePractice([valid,valid],2))
  assert.throws(()=>validatePractice([{...valid,answer:4}],1))
  assert.throws(()=>validatePractice([{...valid,options:['A','a','C','D']}],1))
  assert.throws(()=>validatePractice([valid],10))
})
test('gateway URL fixed, bearer user key, redirect disabled',async()=>{
  const original=globalThis.fetch
  const env={OMNIROUTE_BASE_URL:'https://example.invalid/v1',OMNIROUTE_MODEL:'provider/model'}
  try{
    globalThis.fetch=async(input,init)=>{
      assert.equal(String(input),'https://example.invalid/v1/chat/completions')
      assert.equal(new Headers(init?.headers).get('Authorization'),'Bearer personal-key')
      assert.equal(init?.redirect,'error')
      const payload=JSON.parse(String(init?.body))
      assert.equal(payload.model,'provider/model')
      assert.equal(payload.max_tokens,1000)
      return Response.json({choices:[{message:{content:'OK'}}]})
    }
    assert.equal(await requestOmniRoute(env,'personal-key','system','prompt'),'OK')
    await assert.rejects(()=>requestOmniRoute({...env,OMNIROUTE_BASE_URL:'http://example.invalid/v1'},'personal-key','s','p'))
    await assert.rejects(()=>requestOmniRoute({...env,OMNIROUTE_BASE_URL:'https://example.invalid/wrong'},'personal-key','s','p'))
  }finally{globalThis.fetch=original}
})
test('automation and shared gateway disabled by default',async()=>{
  const env={}
  await generateDailyPractice(env,new Date())
  const resp=await aiApi(new Request('https://example.invalid/api/ai',{method:'POST',body:'{}'}),env,'123')
  assert.equal(resp.status,503)
})

test('automation daily cap and valid HTTPS model configuration',async()=>{
  assert.equal(dailyBatchCount({}),1)
  assert.equal(dailyBatchCount({AI_DAILY_BATCHES:'24'}),24)
  assert.equal(dailyBatchCount({AI_DAILY_BATCHES:'999'}),1)
  assert.equal(configured({OMNIROUTE_BASE_URL:'http://example.invalid/v1',OMNIROUTE_MODEL:'m'}),false)
  assert.equal(configured({OMNIROUTE_BASE_URL:'https://example.invalid/v1',OMNIROUTE_MODEL:'m'}),true)
  await generateDailyPractice({AI_AUTOGENERATE:'true',OMNIROUTE_SYSTEM_KEY:'system-test',OMNIROUTE_BASE_URL:'https://example.invalid/v1',OMNIROUTE_MODEL:'m'},new Date('2026-12-27T00:00:00Z'))
})

test('shared gateway uses only server secret, limits globally and per user, admin settings protected',async()=>{
 const sqlite=new DatabaseSync(':memory:')
 const DB={prepare(sql){let args=[];return {bind(...v){args=v;return this},async run(){return {meta:{changes:Number(sqlite.prepare(sql).run(...args).changes)}}},async first(){return sqlite.prepare(sql).get(...args)??null},async all(){return {results:sqlite.prepare(sql).all(...args)}}}},async batch(statements){return Promise.all(statements.map(s=>s.run()))}}
 const env={DB,OMNIROUTE_BASE_URL:'https://example.invalid/v1',OMNIROUTE_MODEL:'free/model',OMNIROUTE_USER_KEY:'server-only-test',OMNIROUTE_SYSTEM_KEY:'system-only-test',AI_FREE_ROUTE_READY:'true',AI_USER_DAILY_LIMIT:'2',AI_GLOBAL_DAILY_LIMIT:'3',AI_ADMIN_TELEGRAM_ID:'99'}
 const req=(id,body)=>aiApi(new Request('https://example.invalid/api/ai',{method:'POST',body:JSON.stringify(body)}),env,id)
 const original=globalThis.fetch
 let calls=0
 try{
  globalThis.fetch=async(input,init)=>{calls++;assert.equal(new Headers(init.headers).get('Authorization'),'Bearer server-only-test');return Response.json({choices:[{message:{content:'OK'}}]})}
  assert.equal((await req('1',{mode:'limits',userLimit:0,globalLimit:0})).status,403)
  assert.equal((await req('1',{mode:'chat',question:'Savol',key:'client-secret'})).status,200)
  assert.equal((await req('1',{mode:'chat',question:'Savol'})).status,200)
  assert.equal((await req('1',{mode:'chat',question:'Savol'})).status,429)
  assert.equal((await req('2',{mode:'chat',question:'Savol'})).status,200)
  assert.equal((await req('3',{mode:'chat',question:'Savol'})).status,429)
  assert.equal(calls,3)
  assert.equal((await req('99',{mode:'limits',userLimit:1,globalLimit:2})).status,200)
  const status=await aiApi(new Request('https://example.invalid/api/ai'),env,'1')
  const data=await status.json();assert.equal(data.remaining,0);assert.equal(data.userLimit,1);assert.equal(JSON.stringify(data).includes('server-only-test'),false)
  assert.equal((await req('99',{mode:'limits',userLimit:999,globalLimit:2})).status,400)
  assert.equal((await aiApi(new Request('https://example.invalid/api/ai',{method:'POST',body:'{"mode":"chat","question":"x"}'}),{...env,AI_FREE_ROUTE_READY:'false'},'4')).status,503)
 }finally{globalThis.fetch=original;sqlite.close()}
})

test('Workers AI requires confirmed Free plan and has a hard daily cap',async()=>{
 const sqlite=new DatabaseSync(':memory:')
 const DB={prepare(sql){let args=[];return {bind(...v){args=v;return this},async run(){return {meta:{changes:Number(sqlite.prepare(sql).run(...args).changes)}}},async first(){return sqlite.prepare(sql).get(...args)??null},async all(){return {results:sqlite.prepare(sql).all(...args)}}}},async batch(statements){return Promise.all(statements.map(s=>s.run()))}}
 let calls=0
 const env={DB,AI:{async run(model,input){calls++;assert.equal(model,'@cf/google/gemma-4-26b-a4b-it');assert.equal(input.max_completion_tokens,800);assert.equal(input.store,false);return {choices:[{message:{content:'Test javobi'}}]}}}}
 const req=(e,id)=>aiApi(new Request('https://example.invalid/api/ai',{method:'POST',body:JSON.stringify({mode:'chat',question:'Salom'})}),e,id)
 try{
  assert.equal(configured(env),false)
  assert.equal((await req(env,'1')).status,503)
  assert.equal(calls,0)
  const confirmed={...env,AI_WORKERS_FREE_CONFIRMED:'true'}
  assert.equal(configured(confirmed),true)
  for(let i=0;i<3;i++){const r=await req(confirmed,'1');assert.equal(r.status,200);assert.equal((await r.json()).answer,'Test javobi')}
  assert.equal((await req(confirmed,'1')).status,429)
  for(let i=2;i<=18;i++)assert.equal((await req(confirmed,String(i))).status,200)
  assert.equal((await req(confirmed,'19')).status,429)
  assert.equal(calls,20)
 }finally{sqlite.close()}
})
