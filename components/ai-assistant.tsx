'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { getInitData } from '@/lib/telegram'

type Question = {question:string;options:string[];answer:number;explanation:string}
type Practice = {day?:string;subject:string;questions:Question[]}
type Status = {configured:boolean;automated:boolean;subjects:string[];practice:Practice[];report?:{recommendations:string[]}|null}
const card='rounded-2xl border border-slate-200 bg-white p-4 dark:bg-slate-900 dark:border-slate-700'
const btn='rounded-xl bg-emerald-700 px-4 py-3 font-semibold text-white disabled:opacity-40'
const field='w-full rounded-xl border border-slate-300 bg-transparent p-3 dark:border-slate-700'
export function AIAssistant({onBack}:{onBack:()=>void}){
  const [status,setStatus]=useState<Status|null>(null)
  const [key,setKey]=useState(''),[question,setQuestion]=useState(''),[answer,setAnswer]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false)
  const [mode,setMode]=useState<'chat'|'test'>('chat'),[subject,setSubject]=useState('Matematika'),[grade,setGrade]=useState(5)
  const [practice,setPractice]=useState<Practice|null>(null),[index,setIndex]=useState(0),[answers,setAnswers]=useState<Record<number,number>>({})
  async function call(body?:unknown){
    const response=await fetch('/api/ai',{method:body?'POST':'GET',headers:{'Content-Type':'application/json','X-Telegram-Init-Data':getInitData()},cache:'no-store',...(body?{body:JSON.stringify(body)}:{})})
    const data=await response.json()
    if(!response.ok)throw new Error(data.error||'AI xizmatiga ulanishda xato.')
    return data
  }
  useEffect(()=>{let live=true;call().then(data=>{if(live)setStatus(data)}).catch(e=>{if(live)setError(e instanceof Error?e.message:'AI xizmatiga ulanishda xato.')});return()=>{live=false}},[])
  function start(p:Practice){setPractice(p);setIndex(0);setAnswers({})}
  async function submit(e:FormEvent){
    e.preventDefault();if(busy)return
    setBusy(true);setAnswer('');setError('')
    try{
      const data=await call({mode,key:key.trim(),question:question.trim(),subject,grade})
      if(data.practice)start(data.practice)
      else setAnswer(data.answer)
    }catch(e){setError(e instanceof Error?e.message:'AI xizmatiga ulanishda xato.')}
    finally{setBusy(false)}
  }
  const q=practice?.questions[index],done=practice&&index>=practice.questions.length
  const score=practice?.questions.filter((q,i)=>answers[i]===q.answer).length??0
  return <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white px-4 py-5">
    <div className="mx-auto max-w-2xl space-y-4">
      <button className="text-sm font-semibold text-emerald-700 dark:text-emerald-300" onClick={()=>practice?setPractice(null):onBack()}>← Orqaga</button>
      <header className="rounded-2xl bg-emerald-800 p-5 text-white"><h1 className="text-2xl font-bold">Menejerlik AI</h1><p className="mt-1 text-sm text-emerald-100">Shaxsiy yordamchi va yangi mashq testlari</p></header>
      {error&&<p role="alert" className="rounded-xl bg-red-100 text-red-800 p-3">{error}</p>}
      {practice ? <section className={card+' space-y-4'}>
        <h2 className="font-bold">{practice.subject}</h2>
        <p className="text-sm text-slate-500">AI mashqi · rasmiy imtihon reytingiga qo‘shilmaydi.</p>
        {done?<><p className="text-2xl font-bold">Natija: {score}/{practice.questions.length}</p><button className={btn+' w-full'} onClick={()=>setPractice(null)}>Mashqni yakunlash</button></>:q&&<>
          <p className="text-sm font-medium">{index+1} / {practice.questions.length}</p>
          <p className="font-semibold whitespace-pre-line">{q.question}</p>
          {q.options.map((option,i)=><button key={i} type="button" disabled={answers[index]!==undefined} onClick={()=>setAnswers(old=>({...old,[index]:i}))} className={'block w-full rounded-xl border px-3 py-3 text-left '+(answers[index]!==undefined&&i===q.answer?'border-emerald-500 bg-emerald-100 text-emerald-900':answers[index]===i?'border-red-400 bg-red-100 text-red-900':'border-slate-300 dark:border-slate-700')}>{String.fromCharCode(65+i)}. {option}</button>)}
          {answers[index]!==undefined&&<div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-3 text-sm">{q.explanation}</div>}
          <button className={btn+' w-full'} disabled={answers[index]===undefined} onClick={()=>setIndex(i=>i+1)}>{index+1===practice.questions.length?'Natijani ko‘rish':'Keyingi savol'}</button>
        </>}
      </section>:<>
        {status&&!status.configured&&<p className={card+' text-sm'}>OmniRoute hali ulanmagan. Administrator sozlagach AI ishga tushadi. Mavjud testlar ishlashda davom etadi.</p>}
        <section className={card+' space-y-3'}>
          <h2 className="font-bold">Kunlik AI mashqlari</h2>
          <p className="text-sm text-slate-500">AI yaratgan mashqlar xatolardan xoli bo‘lishi kafolatlanmaydi. Rasmiy testlar va reytingdan alohida.</p>
          {status?.practice.length?status.practice.map(p=><button key={p.day} className={field+' text-left'} onClick={()=>start(p)}><strong>{p.subject}</strong><span className="block text-sm text-slate-500">{p.day} · {p.questions.length} savol</span></button>):<p className="text-sm text-slate-500">Hozircha avtomatik mashqlar mavjud emas.</p>}
        </section>
        <form className={card+' space-y-3'} onSubmit={submit}>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" className={mode==='chat'?btn:field} onClick={()=>setMode('chat')}>AI yordamchi</button>
            <button type="button" className={mode==='test'?btn:field} onClick={()=>setMode('test')}>Test yaratish</button>
          </div>
          <label className="block text-sm font-medium">Shaxsiy OmniRoute API kaliti<input type="password" autoComplete="off" value={key} onChange={e=>setKey(e.target.value)} className={field+' mt-1'} required maxLength={512}/></label>
          <p className="text-xs text-slate-500">Kalit faqat shu oynada turadi. So‘rovlar shaxsiy AI hisobingiz orqali bajariladi. Maxfiy ma’lumot yubormang.</p>
          {mode==='chat'?<label className="block text-sm font-medium">Savolingiz<textarea value={question} onChange={e=>setQuestion(e.target.value)} rows={4} maxLength={2000} required className={field+' mt-1'}/></label>:<>
            <label className="block text-sm font-medium">Fan yoki yo‘nalish<select value={subject} onChange={e=>setSubject(e.target.value)} className={field+' mt-1'}>{(status?.subjects??['Matematika']).map(s=><option key={s}>{s}</option>)}</select></label>
            <label className="block text-sm font-medium">Sinf (maktab fanlari uchun)<select className={field+' mt-1'} value={grade} onChange={e=>setGrade(Number(e.target.value))}>{Array.from({length:11},(_,i)=><option key={i+1} value={i+1}>{i+1}-sinf</option>)}</select></label>
          </>}
          <button className={btn+' w-full'} disabled={busy||!status?.configured}>{busy?'AI tayyorlamoqda…':mode==='chat'?'Savol berish':'10 ta test yaratish'}</button>
        </form>
        {answer&&<article className={card+' whitespace-pre-wrap leading-relaxed'}>{answer}</article>}
        {status?.report&&<section className={card+' space-y-2'}><h2 className="font-bold">Administrator: AI takomillashtirish tavsiyalari</h2>{status.report.recommendations.map((r,i)=><p key={i} className="text-sm">• {r}</p>)}<p className="text-xs text-slate-500">Kod va deploy avtomatik o‘zgartirilmaydi.</p></section>}
      </>}
    </div>
  </main>
}
