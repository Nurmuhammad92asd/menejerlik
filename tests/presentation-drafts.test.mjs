import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {registerHooks} from 'node:module'
import {templatePresentation,parsePresentationInput} from '../lib/presentation-content.ts'
const hooks=registerHooks({resolve(specifier,context,next){
 if(context.parentURL?.includes('/lib/')&&['./presentation-content','./presentation-draft-shape','./telegram'].includes(specifier))return next(specifier+'.ts',context)
 return next(specifier,context)
}})
const {validateDraft,editSlideList,DRAFT_LIMIT,presentationBackup,restorePresentationBackup}=await import('../lib/presentation-draft-shape.ts')
const {presentationDraftsApi}=await import('../lib/presentation-drafts-api.ts')
const {readLocalDrafts,saveLocalDraft,deleteLocalDraft,saveCloudDraft}=await import('../lib/presentation-draft-client.ts')
hooks.deregister()
function db(){
 const sql=new DatabaseSync(':memory:')
 sql.exec(readFileSync(new URL('../migrations/0028_presentation_drafts.sql',import.meta.url),'utf8'))
 return {prepare(query){return stmt([]);function stmt(args){return {bind(...args){return stmt(args)},async run(){return {meta:sql.prepare(query).run(...args)}},async all(){return {results:sql.prepare(query).all(...args)}},async first(){return sql.prepare(query).get(...args)??null}}}}}
}
const newDeck=()=>templatePresentation(parsePresentationInput({topic:'Hamkorlik',year:'2027',mode:'template'}))
function call(db,owner,method='GET',query='',body){
 return presentationDraftsApi(new Request('https://test/presentation-drafts'+query,{method,...(body!==undefined?{body:JSON.stringify(body)}:{})}),db,owner)
}
test('drafts are private and revision conflicts cannot overwrite another version',async()=>{
 const database=db(),deck=newDeck()
 const created=await call(database,'owner-a','PUT','',{deck,revision:0})
 assert.equal(created.status,201);assert.equal((await created.json()).revision,1)
 assert.equal((await (await call(database,'owner-b')).json()).drafts.length,0)
 assert.equal((await call(database,'owner-b','GET','?id='+deck.id)).status,404)
 assert.equal((await call(database,'owner-b','PUT','',{deck,revision:1})).status,409)
 assert.equal((await call(database,'owner-b','DELETE','?id='+deck.id+'&revision=1')).status,409)
 const a=await call(database,'owner-a','PUT','',{deck:{...deck,topic:'Yangilangan'},revision:1})
 assert.equal((await a.json()).revision,2)
 assert.equal((await call(database,'owner-a','PUT','',{deck,revision:1})).status,409)
 assert.equal((await call(database,'owner-a','PUT','',{deck,revision:0})).status,409)
 const stored=await (await call(database,'owner-a','GET','?id='+deck.id)).json()
 assert.equal(stored.deck.topic,'Yangilangan');assert.equal(stored.revision,2)
 assert.equal((await call(database,'owner-a','DELETE','?id='+deck.id+'&revision=1')).status,409)
 assert.equal((await call(database,'owner-a','DELETE','?id='+deck.id+'&revision=2')).status,200)
 assert.equal((await call(database,'owner-a','GET','?id='+deck.id)).status,404)
})
test('draft capacity and shape are bounded without losing existing data',async()=>{
 const database=db()
 for(let i=0;i<DRAFT_LIMIT;i++)assert.equal((await call(database,'owner','PUT','',{deck:newDeck(),revision:0})).status,201)
 assert.equal((await call(database,'owner','PUT','',{deck:newDeck(),revision:0})).status,429)
 assert.equal((await call(database,'other','PUT','',{deck:newDeck(),revision:0})).status,201)
 const bad=newDeck();bad.slides[1].content='x'.repeat(441)
 assert.equal((await call(database,'owner','PUT','',{deck:bad,revision:0})).status,400)
 const summary=await (await call(database,'owner')).json()
 assert.equal(summary.drafts.length,DRAFT_LIMIT);assert.ok(summary.drafts.every(d=>!('payload' in d)))
})
test('slide controls keep cover and final fixed, support 20 slides and preserve other content',()=>{
 const deck=newDeck()
 const added=editSlideList(deck.slides,11,'add')
 assert.equal(added.slides.length,13);assert.equal(added.index,11);assert.equal(added.slides.at(-1).type,'final')
 const moved=editSlideList(added.slides,11,'up');assert.equal(moved.index,10);assert.equal(moved.slides[10].id,added.slides[11].id)
 assert.equal(editSlideList(moved.slides,0,'delete').slides.length,13)
 assert.equal(editSlideList(moved.slides,12,'delete').slides.length,13)
 const deleted=editSlideList(moved.slides,10,'delete')
 assert.equal(deleted.slides.length,12)
 assert.doesNotThrow(()=>validateDraft({...deck,slides:added.slides}))
 assert.throws(()=>validateDraft({...deck,slides:[...deck.slides,...deck.slides]}))
 let items=deck.slides;for(let i=0;i<20;i++)items=editSlideList(items,1,'add').slides
 assert.equal(items.length,20)
})
test('local drafts are account-scoped and can be deleted independently',()=>{
 const storage=new Map()
 globalThis.localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)}
 globalThis.window={Telegram:{WebApp:{initData:'auth',initDataUnsafe:{user:{id:1}}}}}
 try{
  const deck=newDeck()
  assert.equal(saveLocalDraft(deck,0),true)
  assert.equal(readLocalDrafts().length,1)
  assert.equal(saveLocalDraft({...deck,topic:'Tahrir'},2),true)
  assert.equal(readLocalDrafts()[0].revision,2)
  window.Telegram.WebApp.initDataUnsafe.user.id=2;assert.equal(readLocalDrafts().length,0)
  window.Telegram.WebApp.initDataUnsafe.user.id=1;assert.equal(readLocalDrafts()[0].deck.topic,'Tahrir')
  assert.equal(deleteLocalDraft(deck.id),true);assert.equal(readLocalDrafts().length,0)
 }finally{delete globalThis.window;delete globalThis.localStorage}
})

test('lost save responses retry without creating duplicate revisions or overwriting newer edits',async()=>{
 const database=db(),deck=newDeck()
 const originalFetch=globalThis.fetch
 globalThis.window={Telegram:{WebApp:{initData:'auth',initDataUnsafe:{user:{id:7}}}}}
 let calls=0,drop=true
 globalThis.fetch=async(url,options)=>{
  calls++
  const res=await presentationDraftsApi(new Request('https://test'+url,options),database,'owner')
  if(drop){drop=false;throw Error('Connection interrupted after commit')}
  return res
 }
 try{
  const first=await saveCloudDraft(deck,0);assert.equal(first.revision,1);assert.equal(calls,2)
  drop=true
  const second=await saveCloudDraft({...deck,topic:'Yangi matn'},1)
  assert.equal(second.revision,2);assert.equal(calls,4)
  const stored=await (await call(database,'owner','GET','?id='+deck.id)).json()
  assert.equal(stored.revision,2);assert.equal(stored.deck.topic,'Yangi matn')
  const stale=await call(database,'owner','PUT','',{deck:{...deck,topic:'Eski tahrir'},revision:1})
  assert.equal(stale.status,409)
  assert.equal((await (await call(database,'owner')).json()).drafts.length,1)
 }finally{globalThis.fetch=originalFetch;delete globalThis.window}
})

test('editable backup round-trips the entire deck under a new identifier',()=>{
 const deck=newDeck();deck.slides[1].content='Mustahkam hamkorlik';deck.city='Namangan'
 const backup=presentationBackup(deck),restored=restorePresentationBackup(backup)
 assert.notEqual(restored.id,deck.id)
 assert.deepEqual(restored,{...validateDraft(deck),id:restored.id})
 assert.throws(()=>restorePresentationBackup('{"format":"other","version":1}'))
 assert.throws(()=>restorePresentationBackup('x'.repeat(80001)))
 const malformed=JSON.parse(backup);malformed.deck.slides[1].content='x'.repeat(441)
 assert.throws(()=>restorePresentationBackup(JSON.stringify(malformed)))
})

test('speaker notes survive backup and cloud storage and reject excessive text',async()=>{
 const database=db(),deck=newDeck()
 deck.slides[1].speakerNotes='Mavzuni aniq dalil bilan izohlayman.'
 const restored=restorePresentationBackup(presentationBackup(deck))
 assert.equal(restored.slides[1].speakerNotes,deck.slides[1].speakerNotes)
 assert.equal((await call(database,'owner','PUT','',{deck,revision:0})).status,201)
 const stored=await (await call(database,'owner','GET','?id='+deck.id)).json()
 assert.equal(stored.deck.slides[1].speakerNotes,deck.slides[1].speakerNotes)
 deck.slides[1].speakerNotes='x'.repeat(1201)
 assert.throws(()=>validateDraft(deck))
})
