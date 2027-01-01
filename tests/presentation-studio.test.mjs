import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {registerHooks} from 'node:module'
import {parsePresentationInput,templatePresentation,presentationPrompt,validatePresentationAI,PRESENTATION_SECTIONS,LIMITS} from '../lib/presentation-content.ts'
import {presentationAIText} from '../lib/omniroute.ts'
const hooks=registerHooks({resolve(specifier,context,next){
 if(context.parentURL?.endsWith('/presentation-api.ts')&&['./omniroute','./presentation-content'].includes(specifier))return next(specifier+'.ts',context)
 return next(specifier,context)
}})
const {presentationApi}=await import('../lib/presentation-api.ts')
hooks.deregister()
const input=parsePresentationInput({topic:'Maktab va hamkorlik',author:'Private Name',group:'Group',city:'Namangan',year:'2027',notes:'Tekshiriladigan manba',mode:'ai'})
function fixture(){
 return {slides:PRESENTATION_SECTIONS.map(({type})=>type==='comparison'?{type,tableData:{rows:Array.from({length:3},()=>['Holat','Tajriba','Taklif'])}}:type==='action_plan'?{type,tableData:{rows:Array.from({length:3},()=>['1','Muammo','Mexanizm','Mas’ul','Muddat','Natija'])}}:type==='foreign'?{type,foreignData:Array.from({length:3},(_,i)=>({country:'Tajriba '+i,text:'Tekshiriladigan amaliy tajriba'}))}:['legal','literature','tasks','proposal'].includes(type)?{type,bullets:Array.from({length:4},(_,i)=>'Mazmunli band '+(i+1))}:{type,content:'Mavzuga xos mazmun'})}
}
test('manual presentation preserves personal metadata and creates precisely 12 editable slides',()=>{
 const result=templatePresentation(input)
 assert.equal(result.slides.length,12);assert.equal(result.source,'template');assert.equal(result.city,'Namangan');assert.equal(result.year,'2027')
 assert.equal(result.slides[5].bullets.length,4)
 assert.equal(result.slides[10].tableData.headers.length,6)
 assert.deepEqual(result.slides[10].tableData.rows.map(r=>r[0]),['1','2','3'])
 assert.equal(result.slides[7].tableData.rows.length,3)
 assert.throws(()=>parsePresentationInput({topic:'',year:'2027'}))
 assert.throws(()=>parsePresentationInput({topic:'x'.repeat(LIMITS.topic+1)}))
 assert.throws(()=>parsePresentationInput({topic:'Test',year:'27'}))
 const prompt=presentationPrompt(input)
 assert.ok(!prompt.includes('Private Name'));assert.match(prompt,/to‘qima/);assert.match(prompt,/Tekshiriladigan manba/)
})
test('AI validates structure, count, order, table dimensions, length and unique tasks',()=>{
 const raw=fixture()
 const result=validatePresentationAI(JSON.stringify(raw),input)
 assert.equal(result.source,'ai');assert.equal(result.slides.length,12);assert.equal(result.slides[0].title,input.topic)
 const incorrect=fixture();incorrect.slides.pop();assert.throws(()=>validatePresentationAI(JSON.stringify(incorrect),input))
 const reordered=fixture();[reordered.slides[1],reordered.slides[2]]=[reordered.slides[2],reordered.slides[1]];assert.throws(()=>validatePresentationAI(JSON.stringify(reordered),input))
 const repeated=fixture();repeated.slides[5].bullets.fill('duplicate');assert.throws(()=>validatePresentationAI(JSON.stringify(repeated),input))
 const oversized=fixture();oversized.slides[7].tableData.rows[0][0]='x'.repeat(LIMITS.cell+1);assert.throws(()=>validatePresentationAI(JSON.stringify(oversized),input))
 const malformed=fixture();malformed.slides[10].tableData.rows[0].pop();assert.throws(()=>validatePresentationAI(JSON.stringify(malformed),input))
})
function database(){
 const sql=new DatabaseSync(':memory:')
 return {prepare(query){return statement([]);function statement(args){return {bind(...a){return statement(a)},async first(){return sql.prepare(query).get(...args)??null},async run(){return {meta:sql.prepare(query).run(...args)}}}}},async batch(items){return Promise.all(items.map(i=>i.run()))}}
}
test('unconfigured AI fails clearly, manual mode is available, shared daily quota prevents excess requests',async()=>{
 const db=database()
 assert.equal((await presentationAIText({DB:db},'1','prompt')).status,503)
 const req=new Request('https://test/',{method:'POST',body:JSON.stringify({...input,mode:'template'})})
 const manual=await presentationApi(req,{DB:db},'1');assert.equal(manual.status,200);assert.equal((await manual.json()).source,'template')
 let calls=0
 const env={DB:db,AI_WORKERS_FREE_CONFIRMED:'true',AI_USER_DAILY_LIMIT:'1',AI_GLOBAL_DAILY_LIMIT:'2',AI:{async run(){calls++;return {response:JSON.stringify(fixture())}}}}
 const generate=()=>presentationApi(new Request('https://test/',{method:'POST',body:JSON.stringify(input)}),env,'1')
 const first=await generate();assert.equal(first.status,200);assert.equal((await first.json()).source,'ai')
 assert.equal((await generate()).status,429);assert.equal(calls,1)
})
