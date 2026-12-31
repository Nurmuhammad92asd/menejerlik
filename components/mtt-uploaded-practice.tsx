'use client'
import {useState} from 'react'
import {MTT_UPLOADED_BANK} from '@/lib/mtt-uploaded-bank'
import {MTT_PDF_GROUPS,MTT_PDF_TOTAL,type MttPdfRow,type MttPdfGroup} from '@/lib/mtt-pdf-bank'
import {QuizProgress,QuizNavigator} from '@/components/quiz-ui'

const PAGE_SIZE=30
const groups:MttPdfGroup[]=[...MTT_PDF_GROUPS,{id:'old',title:'Avvalgi 400 savol',source:'Avvalgi yuklangan test bazasi · tasdiqlanmagan kalit',part:'specialty',rows:MTT_UPLOADED_BANK.map(([s,a,b,c,d],i):MttPdfRow=>[i+1,s,a,b,c,d,-1])}]
const topicSections=[
 {title:'Pedagogika va o‘quv dasturi',ids:['rayimova-ped','sodiqova','competency','ilk']},
 {title:'Bolalarni rivojlantirish metodikasi',ids:['speech','literacy','math','stage','stage2']},
 {title:'Ekologik ta’lim',ids:['eco','earth']},
 {title:'Me’yoriy-huquqiy hujjatlar',ids:['pf152','pf152-hard','qaror323']},
 {title:'Attestatsiya va umumiy test bazasi',ids:['demo','old']}
]
export function MttTopicSections({onSelect}:{onSelect:(id:string)=>void}){
 const known=new Set(topicSections.flatMap(section=>section.ids))
 const sections=[...topicSections,{title:'Qo‘shimcha mavzular',ids:groups.filter(g=>!known.has(g.id)).map(g=>g.id)}]
 return <div className="space-y-4">{sections.map(section=>{
  const items=section.ids.map(id=>groups.find(g=>g.id===id)).filter((g):g is MttPdfGroup=>g!==undefined)
  if(!items.length)return null
  return <section key={section.title} className="platform-card p-4 space-y-3">
   <div className="flex items-start justify-between gap-2"><h3 className="font-bold">{section.title}</h3><span className="shrink-0 text-xs text-muted-foreground">{items.reduce((n,g)=>n+g.rows.length,0)} savol</span></div>
   <div className="grid gap-2 sm:grid-cols-2">{items.map(g=><button key={g.id} type="button" onClick={()=>onSelect(g.id)} className="platform-card platform-card-button w-full p-3 text-left flex items-center gap-3 hover:border-primary">
    <span className="min-w-0 flex-1"><strong className="block text-sm leading-snug">{g.title}</strong><span className="mt-1 block text-xs text-muted-foreground">{g.rows.length} savol · {Math.ceil(g.rows.length/PAGE_SIZE)} to‘plam</span></span><span className="shrink-0 text-lg text-primary" aria-hidden="true">›</span>
   </button>)}</div>
  </section>
 })}</div>
}
type Item={number:number;question:string;options:string[];answer:number}
function makeItem(row:MttPdfRow):Item{
 const [number,question,a,b,c,d,answer]=row
 const variants=[a,b,c,d].map((text,index)=>({text,index}))
 for(let i=variants.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[variants[i],variants[j]]=[variants[j],variants[i]]}
 return {number,question,options:variants.map(v=>v.text),answer:variants.findIndex(v=>v.index===answer)}
}
export default function MttUploadedPractice({onBack,initialGroup=''}:{onBack:()=>void;initialGroup?:string}){
 const [groupId,setGroupId]=useState(initialGroup),[round,setRound]=useState<number|null>(null),[items,setItems]=useState<Item[]>([]),[answers,setAnswers]=useState<Record<number,number>>({}),[index,setIndex]=useState(0),[done,setDone]=useState(false)
 const group=groups.find(g=>g.id===groupId),current=items[index],size=items.length,answered=Object.keys(answers).length
 const assessed=items.filter(q=>q.answer>=0).length,correct=items.filter((q,i)=>q.answer>=0&&answers[i]===q.answer).length
 const start=(r:number)=>{if(!group)return;setRound(r);setItems(group.rows.slice(r*PAGE_SIZE,(r+1)*PAGE_SIZE).map(makeItem));setAnswers({});setIndex(0);setDone(false)}
 const back=()=>{if(round!==null){if(!done&&answered&&!confirm('Mashqdan chiqasizmi? Javoblar saqlanmaydi.'))return;setRound(null);setItems([]);setDone(false)}else if(group&&!initialGroup){setGroupId('')}else onBack()}
 return <section className="flex flex-col gap-4">
  <button type="button" className="self-start rounded-xl border px-4 py-2 text-sm font-semibold" onClick={back}>← Orqaga</button>
  <header className="brand-hero p-5"><p className="text-xs hero-muted">MTT · Tarbiyachi</p><h1 className="mt-1 text-2xl font-bold">{group?.title??'Mavzuli testlar'}</h1><p className="mt-2 text-sm hero-muted">{group?group.source:MTT_PDF_TOTAL+' ta yangi savol · avvalgi 400 savol ham saqlangan'}</p></header>
  {!group?<MttTopicSections onSelect={setGroupId}/>:round===null?<><p className="text-xs text-muted-foreground">PDFdagi kalit asosida shaxsiy mashq. Rasmiy imtihon natijasi emas, reytingga qo‘shilmaydi. Kalitsiz savollar baholanmaydi.</p><div className="grid gap-2 sm:grid-cols-2">{Array.from({length:Math.ceil(group.rows.length/PAGE_SIZE)},(_,r)=><button key={r} type="button" className="platform-card p-4 text-left" onClick={()=>start(r)}><strong>{r+1}-to‘plam</strong><p className="mt-1 text-xs text-muted-foreground">{r*PAGE_SIZE+1}–{Math.min((r+1)*PAGE_SIZE,group.rows.length)}-savollar</p></button>)}</div></>:done?<><div className="platform-card p-5"><h2 className="text-lg font-bold">Mashq yakunlandi</h2><p className="mt-2 text-sm">{answered}/{size} javob berildi</p>{assessed>0?<><p className="mt-2 text-3xl font-bold text-primary">{correct}/{assessed} · {Math.round(correct/assessed*100)}%</p><p className="text-xs text-muted-foreground">Faqat kalitli savollar baholandi.</p></>:<p className="mt-2 text-sm text-muted-foreground">Bu to‘plam baholanmaydi: ishonchli kalit yo‘q.</p>}{assessed<size&&<p className="mt-2 text-xs text-muted-foreground">{size-assessed} ta savol baholanmadi.</p>}<button type="button" className="mt-3 rounded-xl border px-4 py-2" onClick={()=>start(round)}>Qayta ishlash</button>{(round+1)*PAGE_SIZE<group.rows.length&&<button type="button" className="mt-3 ml-2 rounded-xl bg-primary px-4 py-2 text-primary-foreground" onClick={()=>start(round+1)}>Keyingi to‘plam</button>}</div><div className="platform-card p-4"><h2 className="font-bold">Javoblar tahlili</h2>{items.map((q,i)=><details key={i} className="border-t py-3"><summary className={'cursor-pointer text-sm '+(q.answer<0?'text-muted-foreground':answers[i]===q.answer?'text-emerald-600':'text-rose-600')}>{i+1}. {q.question}</summary><p className="mt-2 text-sm">Siz: {q.options[answers[i]]??'Javobsiz'}</p><p className="mt-1 text-sm font-semibold">{q.answer<0?'Kalit tekshirilmagan': 'PDF kaliti: '+q.options[q.answer]}</p></details>)}</div></>:current&&<><div className="platform-card p-4"><QuizProgress index={index} total={size} answered={answered} label={group.title}/><p className="mt-4 text-lg font-semibold whitespace-pre-line">{current.question}</p><div className="mt-4 grid gap-2">{current.options.map((option,i)=><button key={i} type="button" aria-pressed={answers[index]===i} onClick={()=>setAnswers(a=>({...a,[index]:i}))} className={'inner-option '+(answers[index]===i?'inner-option-selected':'')}><span className="inner-option-letter">{String.fromCharCode(65+i)}</span><span className="min-w-0 flex-1 whitespace-pre-line break-words">{option}</span></button>)}</div><div className="mt-4 flex gap-2"><button type="button" disabled={index===0} onClick={()=>setIndex(i=>i-1)} className="flex-1 rounded-xl border p-3 disabled:opacity-40">Oldingi</button><button type="button" className="flex-1 rounded-xl bg-primary p-3 font-semibold text-primary-foreground" onClick={()=>index===size-1?setDone(true):setIndex(i=>i+1)}>{index===size-1?'Yakunlash':'Keyingi'}</button></div></div><div className="platform-card p-4"><QuizNavigator index={index} answered={items.map((_,i)=>answers[i]!==undefined)} onChange={setIndex}/><button type="button" className="mt-3 w-full rounded-xl border p-3" onClick={()=>setDone(true)}>Testni yakunlash ({answered}/{size})</button></div></>}
 </section>
}
