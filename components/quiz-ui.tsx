'use client'
import {Check,CheckCircle2,CircleHelp,XCircle,Clock3} from 'lucide-react'
import {IconBadge,type LearningVisual} from '@/components/learning-icons'
const integer=(v:number)=>Number.isFinite(v)?Math.max(0,Math.trunc(v)):0
export function quizBreakdown(total:number,answered:number,correct:number){
 const count=integer(total),done=Math.min(count,integer(answered)),right=Math.min(done,integer(correct))
 return {total:count,answered:done,correct:right,wrong:done-right,unanswered:count-done}
}
export function QuizProgress({index,total,answered,label,lang='uz'}:{index:number;total:number;answered:number;label?:string;lang?:'uz'|'en'}){
 const n=quizBreakdown(total,answered,0),position=n.total?Math.min(n.total,integer(index)+1):0
 return <div className="quiz-progress-panel">{label&&<p className="quiz-progress-topic">{label}</p>}<div className="quiz-progress-heading"><strong>{lang==='en'?'Question':'Savol'} {position}/{n.total}</strong><span>{n.answered} {lang==='en'?'answered':'ta javob berildi'}</span></div><div className="quiz-progress-track" role="progressbar" aria-label={lang==='en'?'Answered questions':'Javob berilgan savollar'} aria-valuemin={0} aria-valuemax={n.total||1} aria-valuenow={n.answered}><div style={{width:(n.total?n.answered/n.total*100:0)+'%'}}/></div></div>
}
export function QuizNavigator({answered,index,onChange,disabled=false}:{answered:readonly boolean[];index:number;onChange:(index:number)=>void;disabled?:boolean}){
 return <div className="quiz-navigator"><div className="quiz-progress-heading"><strong>Savollar ro‘yxati</strong><span>{answered.filter(v=>!v).length} ta javobsiz</span></div><div className="inner-question-grid" role="group" aria-label="Savolni tanlash">{answered.map((done,i)=><button type="button" key={i} className="quiz-nav-number" aria-label={(i+1)+'-savol, '+(done?'javob berilgan':'javobsiz')} aria-current={i===index?'step':undefined} data-answered={done} disabled={disabled} onClick={()=>onChange(i)}><span>{i+1}</span>{done&&<Check size={12} strokeWidth={2.4} aria-hidden="true"/>}</button>)}</div><div className="quiz-nav-legend"><span><span className="quiz-legend-dot" data-answered="true"><Check size={10}/></span>Javob berilgan</span><span><span className="quiz-legend-dot" data-answered="false"/>Javobsiz</span><span><span className="quiz-legend-dot quiz-legend-current"/>Joriy</span></div></div>
}
export function QuizTimer({remaining,total,warningAt=30,urgentAt=15}:{remaining:number;total:number;warningAt?:number;urgentAt?:number}){
 const seconds=Math.min(integer(total),integer(remaining)),urgent=seconds<=urgentAt,warning=!urgent&&seconds<=warningAt
 return <div className="quiz-countdown" data-tone={urgent?'rose':warning?'preschool':'technical'}><div className="quiz-countdown-text"><Clock3 size={17} aria-hidden="true"/><span>{Math.floor(seconds/60).toString().padStart(2,'0')}:{(seconds%60).toString().padStart(2,'0')}</span><span className="sr-only">Qolgan vaqt</span></div><div className="quiz-countdown-track" aria-hidden="true"><div style={{width:(total>0?seconds/total*100:0)+'%'}}/></div></div>
}
const resultVisuals=[{label:'To‘g‘ri',visual:{Icon:CheckCircle2,tone:'school'}},{label:'Xato',visual:{Icon:XCircle,tone:'rose'}},{label:'Javobsiz',visual:{Icon:CircleHelp,tone:'neutral'}}] satisfies {label:string;visual:LearningVisual}[]
export function QuizOutcome({total,answered,correct,lang='uz'}:{total:number;answered:number;correct:number;lang?:'uz'|'en'}){
 const n=quizBreakdown(total,answered,correct),values=[n.correct,n.wrong,n.unanswered],labels=lang==='en'?['Correct','Incorrect','Unanswered']:resultVisuals.map(v=>v.label)
 return <div className="quiz-outcome"><div className="quiz-outcome-bar" role="img" aria-label={values.map((v,i)=>v+' '+labels[i]).join(', ')}>{resultVisuals.map(({label,visual},i)=><span key={label} data-tone={visual.tone} style={{width:(n.total?values[i]/n.total*100:0)+'%'}}/>)}</div><div className="achievement-metric-grid">{resultVisuals.map(({label,visual},i)=><div key={label} className="quiz-outcome-tile" data-tone={visual.tone}><IconBadge visual={visual}/><strong>{values[i]}</strong><span>{labels[i]}</span></div>)}</div></div>
}
