'use client'
import { useState } from 'react'
import { MTT_UPLOADED_BANK } from '@/lib/mtt-uploaded-bank'

const PAGE_SIZE=30
const total=MTT_UPLOADED_BANK.length
const rounds=Math.ceil(total/PAGE_SIZE)

export default function MttUploadedPractice({onBack}:{onBack:()=>void}){
 const [round,setRound]=useState<number|null>(null)
 const [answers,setAnswers]=useState<Record<number,number>>({})
 const [index,setIndex]=useState(0)
 const [done,setDone]=useState(false)
 const start=(r:number)=>{setRound(r);setAnswers({});setIndex(0);setDone(false)}
 const offset=(round??0)*PAGE_SIZE
 const size=Math.min(PAGE_SIZE,total-offset)
 const current=MTT_UPLOADED_BANK[offset+index]
 const answered=Object.keys(answers).length
 const back=()=>{if(round!==null){setRound(null);setDone(false)}else onBack()}
 return <section className="flex flex-col gap-4">
  <button type="button" className="self-start rounded-xl border px-4 py-2 text-sm font-semibold" onClick={back}>← Orqaga</button>
  <header className="rounded-3xl bg-gradient-to-br from-blue-700 to-indigo-900 p-5 text-white">
   <p className="text-xs text-blue-100">MTT · Tarbiyachi</p>
   <h1 className="mt-1 text-2xl font-bold">400 savollik test bazasi</h1>
   <p className="mt-2 text-sm text-blue-100">Javob kaliti tasdiqlanmaguncha mustaqil mashq; ball va reyting hisoblanmaydi.</p>
  </header>
  {round===null?<div className="grid gap-2 sm:grid-cols-2">{Array.from({length:rounds},(_,r)=><button key={r} type="button" onClick={()=>start(r)} className="rounded-2xl border border-border bg-card p-4 text-left hover:border-primary"><span className="font-semibold">{r+1}-to‘plam</span><p className="mt-1 text-xs text-muted-foreground">{r*PAGE_SIZE+1}–{Math.min((r+1)*PAGE_SIZE,total)}-savollar</p></button>)}</div>:done?<div className="rounded-2xl border border-border bg-card p-5">
   <h2 className="text-lg font-bold">Mashq yakunlandi</h2>
   <p className="mt-2 text-sm">Siz {size} savoldan {answered} tasiga javob berdingiz.</p>
   <p className="mt-2 text-sm text-muted-foreground">To‘g‘ri javoblar belgilanmaganligi sababli natija baholanmadi va reytingga qo‘shilmadi.</p>
   <div className="mt-4 flex flex-wrap gap-2"><button type="button" className="rounded-xl border px-4 py-2 text-sm font-semibold" onClick={()=>{setDone(false);setIndex(0)}}>Javoblarni ko‘rib chiqish</button>{round+1<rounds&&<button type="button" className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground" onClick={()=>start(round+1)}>Keyingi to‘plam</button>}</div>
  </div>:<div className="rounded-2xl border border-border bg-card p-4">
   <div className="flex justify-between text-xs font-semibold"><span>{round+1}-to‘plam · {answered}/{size} javob</span><span>{offset+index+1}/{total}</span></div>
   <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full bg-primary" style={{width:answered/size*100+'%'}}/></div>
   <p className="mt-4 text-lg font-semibold">{current[0]}</p>
   <div className="mt-4 grid gap-2">{current.slice(1).map((option,i)=><button key={i} type="button" aria-pressed={answers[index]===i} onClick={()=>setAnswers(a=>({...a,[index]:i}))} className={'rounded-xl border p-3 text-left text-sm '+(answers[index]===i?'border-primary bg-accent':'border-border')}>{String.fromCharCode(65+i)}. {option}</button>)}</div>
   <div className="mt-4 flex justify-between gap-2"><button type="button" disabled={index===0} onClick={()=>setIndex(i=>i-1)} className="rounded-xl border px-4 py-2 text-sm disabled:opacity-40">Oldingi</button>{index+1===size?<button type="button" className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground" onClick={()=>setDone(true)}>Yakunlash</button>:<button type="button" className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground" onClick={()=>setIndex(i=>i+1)}>Keyingi</button>}</div>
  </div>}
 </section>
}
