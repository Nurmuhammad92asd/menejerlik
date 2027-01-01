import {test} from 'node:test'
import assert from 'node:assert/strict'
import {templatePresentation,parsePresentationInput} from '../lib/presentation-content.ts'
import {slideSpeech,rehearsalPlan,rehearsalText,REHEARSAL_MINUTES,clockText} from '../lib/presentation-rehearsal.ts'
const deck=()=>templatePresentation(parsePresentationInput({topic:'Maktab hamkorligi',year:'2027',mode:'template'}))
test('rehearsal allocates the exact selected duration for every supported slide count',()=>{
 for(const count of [2,12,20]){
  const d=deck()
  if(count===2)d.slides=[d.slides[0],d.slides.at(-1)]
  if(count===20)for(let i=0;i<8;i++)d.slides.splice(d.slides.length-1,0,{id:'extra'+i,type:'relevance',title:'Yangi slayd',content:'Qo‘shimcha'})
  for(const m of REHEARSAL_MINUTES){
   const plan=rehearsalPlan(d,m)
   assert.equal(plan.length,count);assert.equal(plan.reduce((n,p)=>n+p.seconds,0),m*60)
   assert.equal(plan.at(-1).cumulative,m*60)
   assert.ok(plan.every(p=>Number.isInteger(p.seconds)&&p.seconds>=5&&p.question.length>10))
  }
 }
 assert.equal(clockText(65),'1:05');assert.equal(clockText(-4),'0:00')
})
test('speech guide uses current slide facts, respects user-written notes, and includes table cells',()=>{
 const d=deck(),s=d.slides[1]
 s.content='Ota-onalar bilan har oy uchrashuv.'
 assert.match(slideSpeech(s,d.topic),/Ota-onalar bilan/)
 s.speakerNotes='Avval maqsadni tushuntiraman.'
 assert.equal(slideSpeech(s,d.topic),s.speakerNotes)
 const table=d.slides[10];table.tableData.rows[0]=['1','Muammo','Uchrashuvlar','Direktor','Mart','Natija']
 assert.match(slideSpeech(table,d.topic),/Mas’ullar: Direktor/)
 assert.match(rehearsalText(d,7),/Himoya uchun nutq va mashq rejasi · 7:00/)
 assert.match(rehearsalText(d,7),/Mashq savoli:/)
 assert.match(rehearsalText(d,7),/Avval maqsadni tushuntiraman/)
})
