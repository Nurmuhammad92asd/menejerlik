import test from 'node:test'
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
test('automation and personal gateway disabled by default',async()=>{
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
