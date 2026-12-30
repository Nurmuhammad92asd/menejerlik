'use client'
import {useState,type ReactNode} from 'react'
import {preserveQuestion} from '@/lib/uzbek-alphabet'
import {CheckCircle2,XCircle,CircleHelp,ChevronDown,Lightbulb} from 'lucide-react'
export type ReviewItem={id:string;number:number;question:string;options:string[];selected?:number;answer?:number;explanation?:string;preserve?:boolean}
type Status='correct'|'wrong'|'unanswered'|'unknown'
type Filter='all'|'correct'|'wrong'|'unanswered'
const valid=(value:unknown,options:string[]):value is number=>typeof value==='number'&&Number.isInteger(value)&&value>=0&&value<options.length
export function reviewStatus(item:ReviewItem):Status{
 if(!valid(item.answer,item.options))return 'unknown'
 if(!valid(item.selected,item.options))return 'unanswered'
 return item.selected===item.answer?'correct':'wrong'
}
const visuals={correct:{label:'To‘g‘ri',tone:'school',Icon:CheckCircle2},wrong:{label:'Xato',tone:'rose',Icon:XCircle},unanswered:{label:'Javobsiz',tone:'neutral',Icon:CircleHelp},unknown:{label:'Javob kaliti mavjud emas',tone:'neutral',Icon:CircleHelp}} as const
export function AnswerReview({items,renderQuestion}:{items:ReviewItem[];renderQuestion?:(item:ReviewItem)=>ReactNode}){
 const [filter,setFilter]=useState<Filter>(()=>items.some(i=>reviewStatus(i)==='wrong')?'wrong':items.some(i=>reviewStatus(i)==='unanswered')?'unanswered':'all')
 const counts={all:items.length,correct:0,wrong:0,unanswered:0}
 for(const item of items){const status=reviewStatus(item);if(status!=='unknown')counts[status]++}
 const visible=items.filter(i=>filter==='all'||reviewStatus(i)===filter)
 const filters:{id:Filter;label:string}[]=[{id:'all',label:'Hammasi'},{id:'correct',label:'To‘g‘ri'},{id:'wrong',label:'Xato'},{id:'unanswered',label:'Javobsiz'}]
 return <div className="space-y-3">
  <div className="answer-review-filters" role="group" aria-label="Javoblar filtri">{filters.map(f=><button type="button" key={f.id} aria-pressed={filter===f.id} onClick={()=>setFilter(f.id)}><span>{f.label}</span><b>{counts[f.id]}</b></button>)}</div>
  <p className="text-xs text-muted-foreground" aria-live="polite">{visible.length} ta savol ko‘rsatilmoqda</p>
  {!visible.length?<p className="platform-card p-4 text-center text-sm text-muted-foreground">{filter==='all'?'Savollar ma’lumoti mavjud emas.':'Bu turdagi javoblar yo‘q.'}</p>:visible.map(item=>{
   const status=reviewStatus(item),{Icon,label,tone}=visuals[status],preserve=item.preserve??preserveQuestion({id:item.id,question:item.question,options:item.options})
   return <details className="platform-card answer-review-card" key={item.id+'-'+item.number}>
    <summary><span className="answer-review-number" data-tone={tone}><Icon size={15} aria-hidden="true"/><b>{item.number}</b></span><span className="min-w-0 flex-1"><span className="answer-review-status" data-tone={tone}>{label}</span><span className="answer-review-title" data-alphabet-preserve={preserve||undefined}>{item.question}</span></span><ChevronDown size={19} className="answer-review-chevron" aria-hidden="true"/></summary>
    <div className="answer-review-content" data-alphabet-preserve={preserve||undefined}>
      {renderQuestion?renderQuestion(item):<p className="font-semibold whitespace-pre-line break-words">{item.question}</p>}
      {item.options.map((option,i)=>{const right=valid(item.answer,item.options)&&i===item.answer,chosen=valid(item.selected,item.options)&&i===item.selected;return <div key={i} className="answer-review-option" data-state={right?'correct':chosen&&status==='wrong'?'wrong':chosen?'selected':'neutral'}><span className="inner-option-letter">{String.fromCharCode(65+i)}</span><div className="min-w-0 flex-1"><p className="whitespace-pre-line break-words">{option}</p>{(right||chosen)&&<span className="text-xs font-semibold">{right&&chosen?'Sizning to‘g‘ri javobingiz':right?'To‘g‘ri javob':'Sizning javobingiz'}</span>}</div>{right?<CheckCircle2 size={18} className="shrink-0" aria-hidden="true"/>:chosen&&status==='wrong'?<XCircle size={18} className="shrink-0" aria-hidden="true"/>:null}</div>})}
      {status==='unanswered'&&<p className="text-sm text-muted-foreground">Bu savolga javob berilmagan.</p>}
      {item.explanation&&<div className="quiz-explanation p-3"><div className="flex items-center gap-2 font-semibold mb-1"><Lightbulb size={16} aria-hidden="true"/>Izoh</div><p className="text-sm whitespace-pre-line break-words">{item.explanation}</p></div>}
    </div>
   </details>
  })}
 </div>
}
