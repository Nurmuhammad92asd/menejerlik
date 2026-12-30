'use client'

import {Bot,MessageCircle,ClipboardList,CalendarDays,Send,AlertTriangle,Check,X,LoaderCircle} from 'lucide-react'
import {IconBadge,serviceVisual} from '@/components/learning-icons'
import {QuizProgress,QuizOutcome} from '@/components/quiz-ui'
import { useEffect, useState, type FormEvent } from 'react'
import { getInitData } from '@/lib/telegram'

type Question = {question:string;options:string[];answer:number;explanation:string}
type Practice = {id?:string;day?:string;subject:string;questions:Question[];source?:'bank'}
type Status = {configured:boolean;bankAvailable?:boolean;aiTestAvailable?:boolean;admin?:boolean;userLimit:number;globalLimit:number;remaining:number;maxUserLimit?:number;maxGlobalLimit?:number;automated:boolean;dailyBatches:number;subjects:string[];practice:Practice[];report?:{recommendations:string[]}|null}
const card='platform-card rounded-2xl border border-border bg-card text-card-foreground p-4'
const btn='platform-action disabled:opacity-40'
const field='w-full rounded-xl border border-input bg-background p-3'
export function AIAssistant({onBack}:{onBack:()=>void}){
  const [status,setStatus]=useState<Status|null>(null)
  const [userLimit,setUserLimit]=useState(''),[globalLimit,setGlobalLimit]=useState('')
  const [question,setQuestion]=useState(''),[answer,setAnswer]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false)
  const [mode,setMode]=useState<'chat'|'test'>('chat'),[subject,setSubject]=useState('Matematika'),[grade,setGrade]=useState(5)
  const [count,setCount]=useState(10),[difficulty,setDifficulty]=useState('o‘rta'),[topic,setTopic]=useState(''),[filter,setFilter]=useState('')
  const general=['Maktab direktorlari','Maktabgacha ta’lim','Texnikum','Mantiq va IQ','PISA','Prezident maktabi','Pedagoglar va attestatsiya'].includes(subject)
  const minGrade=({Fizika:7,Kimyo:7,Biologiya:5,Geografiya:5,Tarix:5,'Rus tili':2,Informatika:5} as Record<string,number>)[subject]??1
  const maxGrade=subject==='O‘qish savodxonligi'?4:subject==='Tabiiy fanlar'?6:11
  const selectedGrade=Math.min(maxGrade,Math.max(minGrade,grade))
  const [practice,setPractice]=useState<Practice|null>(null),[index,setIndex]=useState(0),[answers,setAnswers]=useState<Record<number,number>>({})
  async function call(body?:unknown){
    const response=await fetch('/api/ai',{method:body?'POST':'GET',headers:{'Content-Type':'application/json','X-Telegram-Init-Data':getInitData()},cache:'no-store',...(body?{body:JSON.stringify(body)}:{})})
    const data=await response.json()
    if(!response.ok)throw new Error(data.error||'AI xizmatiga ulanishda xato.')
    return data
  }
  useEffect(()=>{let live=true;call().then(data=>{if(live){setStatus(data);if(!data.configured)setMode('test');setUserLimit(String(data.userLimit));setGlobalLimit(String(data.globalLimit))}}).catch(e=>{if(live)setError(e instanceof Error?e.message:'AI xizmatiga ulanishda xato.')});return()=>{live=false}},[])
  function start(p:Practice){setPractice(p);setIndex(0);setAnswers({})}
  async function submit(e:FormEvent){
    e.preventDefault();if(busy)return
    setBusy(true);setAnswer('');setError('')
    try{
      const data=await call({mode,question:question.trim(),subject,grade:selectedGrade,count,difficulty,topic:topic.trim(),source:mode==='test'&&(!status?.aiTestAvailable||status.remaining===0)?'bank':undefined})
      if(data.practice)start(data.practice)
      else setAnswer(data.answer)
    }catch(e){setError(e instanceof Error?e.message:'AI xizmatiga ulanishda xato.')}
    finally{setBusy(false);call().then(setStatus).catch(()=>{})}
  }
  const q=practice?.questions[index],done=practice&&index>=practice.questions.length
  const score=practice?.questions.filter((q,i)=>answers[i]===q.answer).length??0
  return <section className="inner-flow">
    <div className="mx-auto max-w-2xl space-y-4">
      <button className="text-sm font-semibold text-emerald-700 dark:text-emerald-300" onClick={()=>practice?setPractice(null):onBack()}>← Orqaga</button>
      <header className="brand-hero p-5"><div className="flex items-center gap-3"><IconBadge visual={serviceVisual('AI yordamchi')} large/><div className="min-w-0"><h1 className="text-2xl font-bold">Bilim AI yordamchi</h1><p className="mt-1 text-sm hero-muted">Savollar, izohlar va mashq testlari</p></div></div></header>
      {error&&<div role="alert" className="tool-alert" data-tone="rose"><AlertTriangle size={18}/><span>{error}</span></div>}
      {practice ? <section className={card+' space-y-4'}>
        <h2 className="font-bold">{practice.subject}</h2>
        <p className="text-sm text-muted-foreground">{practice.source==='bank'?'Tayyor test bankidan tanlangan. AI tomonidan yaratilmagan.':'AI mashqi · rasmiy imtihon reytingiga qo‘shilmaydi.'}</p>
        {done?<><p className="text-2xl font-bold">Natija: {score}/{practice.questions.length}</p><QuizOutcome total={practice.questions.length} answered={Object.keys(answers).length} correct={score}/>
          {practice.questions.some((q,i)=>answers[i]!==q.answer)&&<section className="space-y-2"><h3 className="font-semibold">Xatolar tahlili</h3>{practice.questions.map((q,i)=>answers[i]!==q.answer&&<details key={i} className="rounded-xl border border-border p-3"><summary className="font-medium cursor-pointer">{i+1}. {q.question}</summary><p className="mt-2 text-sm">Siz: {q.options[answers[i]]??'Javobsiz'}</p><p className="text-sm font-semibold">To‘g‘ri: {q.options[q.answer]}</p><p className="text-sm text-muted-foreground">{q.explanation}</p></details>)}</section>}<button className={btn+' w-full'} onClick={()=>setPractice(null)}>Mashqni yakunlash</button></>:q&&<>
          <QuizProgress index={index} total={practice.questions.length} answered={Object.keys(answers).length}/>
          <p className="font-semibold whitespace-pre-line">{q.question}</p>
          {q.options.map((option,i)=><button key={i} type="button" disabled={answers[index]!==undefined} onClick={()=>setAnswers(old=>({...old,[index]:i}))} aria-pressed={answers[index]===i} className={'quiz-answer-option w-full '+(answers[index]!==undefined&&i===q.answer?'quiz-answer-correct':answers[index]===i?'quiz-answer-wrong':'')}><span className="flex items-start gap-3"><span className="inner-option-letter">{String.fromCharCode(65+i)}</span><span className="flex-1 min-w-0 whitespace-pre-line">{option}</span>{answers[index]!==undefined&&i===q.answer?<Check size={20} aria-label="To‘g‘ri"/>:answers[index]===i?<X size={20} aria-label="Xato"/>:null}</span></button>)}
          {answers[index]!==undefined&&<div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-3 text-sm">{q.explanation}</div>}
          <button className={btn+' w-full'} disabled={answers[index]===undefined} onClick={()=>setIndex(Math.min(index+1,practice.questions.length))}>{index+1===practice.questions.length?'Natijani ko‘rish':'Keyingi savol'}</button>
        </>}
      </section>:<>
        {status&&!status.configured&&<p className={card+' text-sm'}>AI suhbat provayderi hali ulanmagan. Tayyor savollar bankidan bepul mashq qilishingiz mumkin; API kaliti talab qilinmaydi.</p>}
        <section className={card+' space-y-3'}>
          <h2 className="tool-heading"><IconBadge visual={{Icon:CalendarDays,tone:'violet'}}/>Kunlik AI mashqlari</h2>
          <p className="text-sm text-muted-foreground">AI yaratgan mashqlar xatolardan xoli bo‘lishi kafolatlanmaydi. Rasmiy testlar va reytingdan alohida.</p>
          {status?.automated&&<p className="text-xs text-muted-foreground">Avtomatik: kuniga {status.dailyBatches} tagacha to‘plam.</p>}
          {!!status?.practice.length&&<input className={field} value={filter} onChange={e=>setFilter(e.target.value)} placeholder="Fan yoki sinfni qidiring" aria-label="Mashqlarni qidirish" />}
          {status?.practice.length?status.practice.filter(p=>p.subject.toLowerCase().includes(filter.toLowerCase())).map(p=><button key={p.id??p.day} className={field+' text-left'} onClick={()=>start(p)}><strong>{p.subject}</strong><span className="block text-sm text-muted-foreground">{p.day} · {p.questions.length} savol</span></button>):<p className="text-sm text-muted-foreground">Hozircha avtomatik mashqlar mavjud emas.</p>}
        </section>
        <form className={card+' space-y-3'} onSubmit={submit}>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" className="tool-mode" aria-pressed={mode==='chat'} onClick={()=>setMode('chat')}><IconBadge visual={{Icon:MessageCircle,tone:'violet'}}/>AI yordamchi</button>
            <button type="button" className="tool-mode" aria-pressed={mode==='test'} onClick={()=>setMode('test')}><IconBadge visual={{Icon:ClipboardList,tone:'technical'}}/>{status?.aiTestAvailable?'Test yaratish':'Test banki'}</button>
          </div>
          {status?.configured&&<p className="text-sm text-muted-foreground">Bugungi AI so‘rovlari: {status.remaining} / {status.userLimit} qoldi. Maxfiy ma’lumot yubormang.</p>}
          {mode==='chat'?<label className="block text-sm font-medium">Savolingiz<textarea value={question} onChange={e=>setQuestion(e.target.value)} rows={4} maxLength={2000} required className={field+' mt-1'}/></label>:<>
            <label className="block text-sm font-medium">Fan yoki yo‘nalish<select value={subject} onChange={e=>setSubject(e.target.value)} className={field+' mt-1'}>{(status?.subjects??['Matematika']).map(s=><option key={s} value={s}>{s}</option>)}</select></label>
            {!general&&<label className="block text-sm font-medium">Sinf<select className={field+' mt-1'} value={selectedGrade} onChange={e=>setGrade(Number(e.target.value))}>{Array.from({length:maxGrade-minGrade+1},(_,i)=>minGrade+i).map(i=><option key={i} value={i}>{i}-sinf</option>)}</select></label>}
            <label className="block text-sm font-medium">Mavzu (ixtiyoriy)<input className={field+' mt-1'} value={topic} onChange={e=>setTopic(e.target.value)} maxLength={150} placeholder="Masalan, kasrlar"/></label>
            <div className="grid grid-cols-2 gap-2"><label className="text-sm font-medium">Savollar soni<select className={field+' mt-1'} value={count} onChange={e=>setCount(Number(e.target.value))}>{[10,20,30].map(n=><option key={n} value={n}>{n} ta</option>)}</select></label><label className="text-sm font-medium">Daraja<select className={field+' mt-1'} value={difficulty} onChange={e=>setDifficulty(e.target.value)}><option value="oson">Oson</option><option value="o‘rta">O‘rta</option><option value="murakkab">Murakkab</option></select></label></div>
          </>}
          <button className={btn+' w-full'} aria-busy={busy} disabled={busy||!status||(mode==='chat'&&(!status.configured||status.remaining===0))||(mode==='test'&&!status.bankAvailable&&!status.configured)}> {busy?<LoaderCircle className="animate-spin" size={18} aria-hidden="true"/>:mode==='chat'?<Send size={18} aria-hidden="true"/>:<ClipboardList size={18} aria-hidden="true"/>}{busy?'Tayyorlanmoqda…':mode==='chat'?'Savol berish':status?.aiTestAvailable&&status.remaining>0?count+' ta test yaratish':'Bankdan '+count+' tagacha savol olish'}</button>
        </form>
        {answer&&<article className={card+' space-y-3'} aria-live="polite"><h2 className="tool-heading"><IconBadge visual={{Icon:Bot,tone:'violet'}}/>AI javobi</h2><p className="whitespace-pre-wrap break-words leading-relaxed">{answer}</p></article>}
        {status?.admin&&<form className={card+' space-y-3'} onSubmit={async e=>{e.preventDefault();if(busy)return;setBusy(true);setError('');try{await call({mode:'limits',userLimit:Number(userLimit),globalLimit:Number(globalLimit)});setStatus(await call())}catch(e){setError(e instanceof Error?e.message:'Saqlanmadi.')}finally{setBusy(false)}}}>
          <h2 className="font-bold">Administrator: AI limitlari</h2>
          <label className="block text-sm">Bir foydalanuvchi uchun kunlik so‘rov<input className={field} type="number" min={0} max={status.maxUserLimit} required value={userLimit} onChange={e=>setUserLimit(e.target.value)}/></label>
          <label className="block text-sm">Platforma uchun kunlik so‘rov<input className={field} type="number" min={0} max={status.maxGlobalLimit} required value={globalLimit} onChange={e=>setGlobalLimit(e.target.value)}/></label>
          <button className={btn+' w-full'} disabled={busy}>Limitlarni saqlash</button>
          <p className="text-xs text-muted-foreground">0 — AI so‘rovlarini vaqtincha to‘xtatish. Tayyor testlar ishlashda davom etadi.</p>
        </form>}
        {status?.report&&<section className={card+' space-y-2'}><h2 className="font-bold">Administrator: AI takomillashtirish tavsiyalari</h2>{status.report.recommendations.map((r,i)=><p key={i} className="text-sm">• {r}</p>)}<p className="text-xs text-muted-foreground">Kod va deploy avtomatik o‘zgartirilmaydi.</p></section>}
      </>}
    </div>
  </section>
}
