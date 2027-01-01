import type {PresentationData,SlideData,SlideType} from '../components/slides/slide-types'

export const PRESENTATION_SECTIONS: {type:SlideType;title:string}[] = [
 {type:'title',title:'Titul varaq'},{type:'relevance',title:'Mavzuning dolzarbligi'},
 {type:'legal',title:'Me’yoriy-huquqiy hujjatlar'},{type:'literature',title:'Foydalanilgan adabiyotlar'},
 {type:'goal',title:'Mavzuning maqsadi'},{type:'tasks',title:'Vazifalar'},
 {type:'foreign',title:'Xorijiy tajriba'},{type:'comparison',title:'Qiyosiy tahlil'},
 {type:'conclusion',title:'Xulosa'},{type:'proposal',title:'Takliflar'},
 {type:'action_plan',title:'Chora-tadbirlar rejasi'},{type:'final',title:'E’tiboringiz uchun rahmat!'}
]
export const COMPARISON_HEADERS=['O‘zbekistonda','Xorijiy tajriba','Taklif']
export const ACTION_HEADERS=['№','Muammo','Amalga oshirish mexanizmi','Mas’ullar','Muddati','Natija']
export const LIMITS={topic:160,author:100,group:100,city:60,notes:1800,title:100,content:440,bullet:175,cell:155,foreign:190,country:55,speakerNotes:1200}
export type PresentationInput={topic:string;author:string;group:string;city:string;year:string;notes:string;mode:'ai'|'template'}
export type PresentationDocument=PresentationData&{source:'ai'|'template'}
const readString=(v:unknown,max:number,required=false)=>{
 if(typeof v!=='string'){if(required)throw Error('Majburiy maydon to‘ldirilmagan.');return ''}
 const s=v.trim();if(s.length>max||required&&!s)throw Error('Maydon bo‘sh yoki belgilangan uzunlikdan oshgan.')
 return s
}
export function parsePresentationInput(value:unknown):PresentationInput {
 if(!value||typeof value!=='object')throw Error('Ma’lumotlar shakli noto‘g‘ri.')
 const v=value as Record<string,unknown>,year=readString(v.year,4)
 if(year&&!/^\d{4}$/.test(year))throw Error('Yilni to‘rt raqamda kiriting.')
 return {topic:readString(v.topic,LIMITS.topic,true),author:readString(v.author,LIMITS.author),group:readString(v.group,LIMITS.group),city:readString(v.city,LIMITS.city),year:year||String(new Date().getFullYear()),notes:readString(v.notes,LIMITS.notes),mode:v.mode==='template'?'template':'ai'}
}
const design={primary:'#172554',secondary:'#f8fafc',accent:'#0ea5e9',textColor:'#1e293b'}
function base(input:PresentationInput,slides:SlideData[],source:'ai'|'template'):PresentationDocument {
 return {id:crypto.randomUUID(),topic:input.topic,author:input.author,group:input.group,city:input.city,year:input.year,slides,design,source}
}
function table(headers:string[],count=3){return {headers:[...headers],rows:Array.from({length:count},(_,i)=>headers.map((_,j)=>headers.length===6&&j===0?String(i+1):''))}}
export function templatePresentation(input:PresentationInput):PresentationDocument{
 const slides=PRESENTATION_SECTIONS.map(({type,title},i):SlideData=>{
  const slide={id:String(i+1),type,title:type==='title'?input.topic:title}
  if(type==='comparison')return {...slide,tableData:table(COMPARISON_HEADERS)}
  if(type==='action_plan')return {...slide,tableData:table(ACTION_HEADERS)}
  if(type==='foreign')return {...slide,foreignData:Array.from({length:3},()=>({country:'',text:''}))}
  if(['legal','literature','tasks','proposal'].includes(type))return {...slide,bullets:Array(4).fill('')}
  return {...slide,content:''}
 })
 return base(input,slides,'template')
}
function object(value:unknown):Record<string,unknown>{if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Slayd shakli xato.');return value as Record<string,unknown>}
function list(value:unknown,min:number,max:number,limit:number):string[]{
 if(!Array.isArray(value)||value.length<min||value.length>max)throw Error('Bandlar soni xato.')
 return value.map(x=>readString(x,limit,true))
}
function rows(value:unknown,headers:string[]){
 const v=object(value)
 if(!Array.isArray(v.rows)||v.rows.length!==3)throw Error('Jadvalda 3 qator bo‘lishi kerak.')
 return {headers:[...headers],rows:v.rows.map((row,i)=>{
  const cells=list(row,headers.length,headers.length,LIMITS.cell)
  if(headers.length===6)cells[0]=String(i+1)
  return cells
 })}
}
export function validatePresentationAI(raw:string,input:PresentationInput):PresentationDocument {
 const parsed=object(JSON.parse(raw.trim().replace(/^\x60\x60\x60(?:json)?\s*/i,'').replace(/\s*\x60\x60\x60$/,'')))
 if(!Array.isArray(parsed.slides)||parsed.slides.length!==PRESENTATION_SECTIONS.length)throw Error('AI 12 slayd qaytarmadi.')
 const slides=PRESENTATION_SECTIONS.map(({type,title},i):SlideData=>{
  const v=object((parsed.slides as unknown[])[i]);if(v.type!==type)throw Error('Slayd tartibi noto‘g‘ri.')
  const s={id:String(i+1),type,title:type==='title'?input.topic:title}
  if(type==='title'||type==='final')return {...s,content:''}
  if(type==='comparison')return {...s,tableData:rows(v.tableData,COMPARISON_HEADERS)}
  if(type==='action_plan')return {...s,tableData:rows(v.tableData,ACTION_HEADERS)}
  if(type==='foreign'){
   if(!Array.isArray(v.foreignData)||v.foreignData.length!==3)throw Error('Xorijiy tajriba 3 band bo‘lsin.')
   return {...s,foreignData:v.foreignData.map(x=>{const f=object(x);return {country:readString(f.country,LIMITS.country,true),text:readString(f.text,LIMITS.foreign,true)}})}
  }
  if(['legal','literature','tasks','proposal'].includes(type)){
   const fixed=type==='tasks'||type==='proposal'
   const bullets=list(v.bullets,fixed?4:1,4,LIMITS.bullet)
   if(new Set(bullets.map(x=>x.toLowerCase())).size!==bullets.length)throw Error('Takroriy bandlar.')
   return {...s,bullets}
  }
  return {...s,content:readString(v.content,LIMITS.content,true)}
 })
 return base(input,slides,'ai')
}
export function presentationPrompt(input:PresentationInput){
 return JSON.stringify({topic:input.topic,notes:input.notes,requirements:'12 ta slaydni aniqlangan tartibda qaytar. Mavzuga xos amaliy, qisqa matn; mavhum gaplarni takrorlama. Huquqiy hujjat, raqam, statistika, muallif, sana yoki xorijiy tajribani to‘qima. Faqat eslatmada berilgan manbalarni aniq manba sifatida keltir; aks holda tekshirilishi lozim bo‘lgan manba yo‘nalishlarini yoz, ularni tasdiqlangan fakt sifatida bermagin. Xorijiy tajribada tekshirilmagan da’voni aniq mamlakat fakti sifatida ko‘rsatma. Jadval kataklari 155 belgigacha, 3 qator. Vazifa va takliflar aniq 4 tadan, bandlar 175 belgigacha. Matnli slaydlar 440 belgigacha. Xorijiy tajriba 3 band, matn 190 belgigacha. JSON dan tashqari hech narsa yozma.',schema:{slides:PRESENTATION_SECTIONS.map(({type})=>type==='comparison'?{type,tableData:{rows:[['','',''],['','',''],['','','']]}}:type==='action_plan'?{type,tableData:{rows:[['1','','','','',''],['2','','','','',''],['3','','','','','']]}}:type==='foreign'?{type,foreignData:Array.from({length:3},()=>({country:'',text:''}))}:['legal','literature','tasks','proposal'].includes(type)?{type,bullets:['','','','']}:{type,content:''})}})
}
