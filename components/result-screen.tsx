'use client'
import {useMemo} from 'react'
import {Clock3,RotateCcw,House,Trophy,Target,ClipboardList} from 'lucide-react'
import {QuizOutcome,quizBreakdown} from '@/components/quiz-ui'
import {AnswerReview,type ReviewItem,reviewStatus} from '@/components/answer-review'
import {IconBadge} from '@/components/learning-icons'

type Question={id:string;text?:string;question?:string;options:string[];answer:number;explanation?:string}
type AnswerRecord={questionId?:string;question?:Question;selected?:number;selectedAnswer?:number;isCorrect?:boolean}
type ResultData={title?:string;percentage?:number;correct?:number;wrong?:number;unanswered?:number;total?:number;score?:number;durationSec?:number;answers?:AnswerRecord[];questions?:Question[]}
const integer=(value:unknown)=>typeof value==='number'&&Number.isFinite(value)?Math.max(0,Math.trunc(value)):0
export function resultReviewItems(result:ResultData|null):ReviewItem[]{
 const answers=result?.answers??[],questions=result?.questions??[]
 const byId=new Map(answers.map(a=>[a.question?.id??a.questionId,a]))
 const rows=questions.length?questions.map(q=>({q,a:byId.get(q.id)})):answers.map(a=>({q:a.question,a}))
 return rows.flatMap(({q,a},i)=>q?[{id:q.id,number:i+1,question:q.question??q.text??'Savol',options:q.options??[],selected:a?.selected??a?.selectedAnswer,answer:q.answer,explanation:q.explanation}]:[])
}
export default function ResultScreen({result,onRetry,onHome}:{result:ResultData|null;onRetry:()=>void;onHome:()=>void}){
 const items=useMemo(()=>resultReviewItems(result),[result])
 const total=integer(result?.total??result?.questions?.length??result?.answers?.length??0)
 const correct=Math.min(total,integer(result?.correct??items.filter(i=>reviewStatus(i)==='correct').length))
 const inferredUnanswered=items.length===total?items.filter(i=>reviewStatus(i)==='unanswered').length:0
 const unanswered=Math.min(total-correct,integer(result?.unanswered??inferredUnanswered))
 const n=quizBreakdown(total,total-unanswered,correct)
 const percent=total?Math.round(n.correct/total*100):0
 const duration=integer(result?.durationSec),score=integer(result?.score??correct)
 const time=String(Math.floor(duration/60)).padStart(2,'0')+':'+String(duration%60).padStart(2,'0')
 const message=percent>=90?'Ajoyib natija!':percent>=70?'Juda yaxshi natija!':percent>=50?'Yaxshi natija!':'Harakatni davom ettiring!'
 return <section className="mx-auto w-full max-w-2xl space-y-4">
  <header className="brand-hero p-5 sm:p-7"><div className="flex items-center gap-3"><span className="result-hero-icon"><Trophy size={27} aria-hidden="true"/></span><div className="min-w-0"><p className="hero-muted text-xs">Test yakunlandi</p><h1 className="text-xl font-bold">Test natijasi</h1>{result?.title&&<p className="hero-muted text-sm break-words">{result.title}</p>}</div></div>
   <div className="result-hero-body"><div className="result-dial" style={{background:'conic-gradient(#fff '+percent+'%, #ffffff26 0)'}}><div><b>{percent}%</b><span>Natija</span></div></div><div className="min-w-0"><p className="text-lg font-bold">{message}</p><p className="hero-muted text-sm mt-1">{correct} / {total} to‘g‘ri javob</p></div></div>
  </header>
  <section className="platform-card p-4 space-y-4"><h2 className="text-base font-bold">Natijalar tafsiloti</h2><QuizOutcome total={total} answered={n.answered} correct={correct}/><div className="grid grid-cols-3 gap-2">{[{label:'Jami savol',value:total,visual:{Icon:ClipboardList,tone:'technical'} as const},{label:'Ball',value:score,visual:{Icon:Target,tone:'gold'} as const},{label:'Vaqt',value:time,visual:{Icon:Clock3,tone:'violet'} as const}].map(({label,value,visual})=><div className="result-metric" key={label}><IconBadge visual={visual}/><b>{value}</b><span>{label}</span></div>)}</div></section>
  <section className="platform-card p-4 space-y-3"><h2 className="text-base font-bold">Javoblar tahlili</h2>{items.length?<AnswerReview items={items}/>:<p className="text-sm text-muted-foreground">Savollar ma’lumotlari mavjud emas.</p>}</section>
  <div className="grid gap-2 sm:grid-cols-2"><button type="button" className="platform-action" onClick={onRetry}><RotateCcw size={19}/>Qayta ishlash</button><button type="button" className="platform-secondary" onClick={onHome}><House size={19}/>Bosh sahifa</button></div>
 </section>
}
