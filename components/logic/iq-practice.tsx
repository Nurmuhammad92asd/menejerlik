'use client'
import {QuizProgress,QuizOutcome} from '@/components/quiz-ui'
import {IconBadge,academyVisual} from '@/components/learning-icons'
import {useRef,useState} from 'react'
import {categories,categoryLabels,createIQSession,IQ_BANK,levels,type IQLevel,type IQQuestion} from './iq-bank'
import type {Lang} from './logic-types'

const levelLabels={easy:{uz:'Oson',en:'Easy'},medium:{uz:'O‘rta',en:'Medium'},hard:{uz:'Murakkab',en:'Advanced'}}
const primary='w-full rounded-xl bg-teal-700 px-4 py-3.5 text-sm font-bold text-white shadow-sm disabled:opacity-40'
export default function IQPractice({lang,onBack}:{lang:Lang;onBack:()=>void}) {
 const [level,setLevel]=useState<IQLevel>('medium')
 const [questions,setQuestions]=useState<IQQuestion[]>([])
 const [answers,setAnswers]=useState<number[]>([])
 const [selected,setSelected]=useState<number|null>(null)
 const [phase,setPhase]=useState<'setup'|'quiz'|'result'>('setup')
 const [review,setReview]=useState(false)
 const moved=useRef(false)
 const uz=lang==='uz', tr=(uzbek:string,english:string)=>uz?uzbek:english
 const index=answers.length
 const q=questions[index]
 const start=()=>{setQuestions(createIQSession(level));setAnswers([]);setSelected(null);setReview(false);moved.current=false;setPhase('quiz')}
 const next=()=>{
   if(selected===null||!q||moved.current)return
   moved.current=true
   setAnswers(a=>[...a,selected])
   setSelected(null)
   if(index+1===questions.length)setPhase('result')
 }
 const correct=questions.reduce((n,q,i)=>n+Number(answers[i]===q.correct),0)
 const percent=Math.round(correct/Math.max(1,questions.length)*100)
 const select=(i:number)=>{moved.current=false;setSelected(i)}
 return <section className="flex flex-col gap-4">
   <button type="button" onClick={onBack} className="w-fit text-sm font-semibold text-muted-foreground">← {tr('Mantiq va IQ','Logic and IQ')}</button>
   <div className="rounded-2xl bg-gradient-to-br from-indigo-700 via-violet-700 to-slate-900 p-5 text-white shadow-md">
     <div className="text-xs font-semibold tracking-wide text-white/80">{tr('BILIM AI • MANTIQIY MASHQ','BILIM AI • REASONING PRACTICE')}</div>
     <h1 className="mt-2 text-2xl font-bold">{tr('IQ va tafakkur','IQ & reasoning')}</h1>
     <p className="mt-2 text-sm text-white/80">{tr('Mantiqiy fikrlashni mashq qiling. Bu standartlashtirilgan IQ o‘lchovi emas.','Train your reasoning skills. This is not a standardized IQ assessment.')}</p>
     <div className="mt-3"><IconBadge visual={academyVisual('logic')} large/></div>
   </div>
   {phase==='setup'&&<>
      <div className="grid grid-cols-3 gap-2">{[[IQ_BANK.length,tr('Savollar','Questions')],[20,tr('Har testda','Per test')],[5,tr('Yo‘nalish','Skills')]].map(([value,label])=><div key={label} className="rounded-xl border bg-card p-3 text-center"><p className="text-xl font-bold text-primary">{value}</p><p className="text-xs text-muted-foreground">{label}</p></div>)}</div>
      <div className="rounded-2xl border bg-card p-4"><h2 className="font-bold">{tr('Darajani tanlang','Choose difficulty')}</h2><div className="mt-3 grid grid-cols-3 gap-2">{levels.map(l=><button type="button" key={l} aria-pressed={level===l} onClick={()=>setLevel(l)} className={'rounded-xl border py-3 text-sm font-semibold '+(level===l?'border-primary bg-accent text-primary ring-2 ring-primary/30':'bg-card')}>{levelLabels[l][lang]}</button>)}</div></div>
      <div className="rounded-2xl border bg-card p-4"><h2 className="font-bold">{tr('Mashq yo‘nalishlari','Practice categories')}</h2><div className="mt-3 flex flex-wrap gap-2">{categories.map(c=><span key={c} className="rounded-full bg-muted px-3 py-1.5 text-xs font-semibold">{categoryLabels[c][lang]}</span>)}</div></div>
      <button type="button" onClick={start} className={primary}>{tr('20 savolni boshlash','Start 20 questions')} →</button>
   </>}
   {phase==='quiz'&&q&&<div key={q.id} className="rounded-2xl border bg-card p-4 shadow-sm"><div className="mb-4"><QuizProgress index={index} total={questions.length} answered={answers.length+(selected!==null?1:0)} label={levelLabels[level][lang]} lang={lang}/></div>
      <div className="mb-3 text-xs font-semibold text-primary">{categoryLabels[q.category][lang]}</div>
      <h2 className="text-lg font-bold leading-relaxed">{q.question[lang]}</h2>
      <div className="mt-5 grid gap-3">{q.options.map((option,i)=><button type="button" key={i} aria-pressed={selected===i} onClick={()=>select(i)} className={'flex min-h-14 items-center gap-3 rounded-xl border p-3 text-left text-base font-semibold transition '+(selected===i?'border-primary bg-accent text-accent-foreground ring-2 ring-primary/40':'bg-card hover:border-primary')}><span className={'flex size-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold '+(selected===i?'bg-teal-700 text-white':'bg-muted text-muted-foreground')}>{String.fromCharCode(65+i)}</span><span className="flex-1">{option}</span>{selected===i&&<span className="text-primary">✓</span>}</button>)}</div>
      <p className="mt-3 text-xs text-muted-foreground" role="status">{selected===null?tr('Bitta javobni tanlang.','Select one answer.'):tr('Javob tanlandi.','Answer selected.')}</p>
      <button type="button" className={primary+' mt-4'} disabled={selected===null} onClick={next}>{index+1===questions.length?tr('Natijani ko‘rish','See results'):tr('Keyingi savol','Next question')} →</button>
   </div>}
   {phase==='result'&&<>
     <div className="rounded-2xl border bg-card p-5 text-center shadow-sm"><p className="text-sm font-semibold text-muted-foreground">{tr('Mashq natijasi','Practice result')}</p><p className="mt-2 text-4xl font-bold text-primary">{percent}%</p><p className="mt-1 text-sm">{correct}/{questions.length} {tr('to‘g‘ri javob','correct answers')}</p></div>
     <QuizOutcome total={questions.length} answered={answers.length} correct={correct} lang={lang}/><div className="rounded-2xl border bg-card p-4"><h2 className="mb-4 font-bold">{tr('Yo‘nalishlar bo‘yicha','Performance by skill')}</h2>{categories.map(c=>{const total=questions.filter(q=>q.category===c).length,n=questions.reduce((n,q,i)=>n+Number(q.category===c&&q.correct===answers[i]),0);return <div key={c} className="mb-3"><div className="flex justify-between text-sm"><span>{categoryLabels[c][lang]}</span><b>{n}/{total}</b></div><div className="mt-1 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-teal-600" style={{width:(n/Math.max(1,total)*100)+'%'}}/></div></div>})}</div>
     <button type="button" className={primary} onClick={()=>setReview(v=>!v)}>{review?tr('Izohlarni yopish','Hide review'):tr('Javoblar va izohlar','Review answers')}</button>
     {review&&questions.map((q,i)=><div key={q.id} className="rounded-xl border bg-card p-4"><p className="font-semibold">{i+1}. {q.question[lang]}</p><p className={'mt-2 text-sm '+(answers[i]===q.correct?'text-emerald-600':'text-red-600')}>{tr('Sizning javobingiz:','Your answer:')} {q.options[answers[i]]}</p><p className="mt-1 text-sm font-semibold text-emerald-600">{tr('To‘g‘ri javob:','Correct answer:')} {q.options[q.correct]}</p><p className="mt-2 text-sm text-muted-foreground">{q.explanation[lang]}</p></div>)}
     <button type="button" className="rounded-xl border bg-card py-3 text-sm font-bold" onClick={()=>setPhase('setup')}>{tr('Yangi test','New test')} ↻</button>
   </>}
 </section>
}
