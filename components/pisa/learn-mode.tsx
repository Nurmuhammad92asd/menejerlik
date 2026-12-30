'use client'
import {useState} from 'react'
import {ArrowRight,BookOpen,CheckCircle2,ChevronRight,GraduationCap,Lightbulb,Play,Target,XCircle,Zap} from 'lucide-react'
import type {Domain,Lesson,LessonStep} from './types'
import {DOMAIN_META,DIFFICULTY_META} from './data'
import {LESSONS} from './lessons'
import {BackButton,DomainIcon,AnswerOption,SectionTitle} from './ui'
export default function LearnMode({domain,onComplete,onStartTest,onBack,completedLessons=[]}:{domain:Domain;onComplete:(id:string,xp:number)=>void;onStartTest:()=>void;onBack:()=>void;completedLessons?:string[]}){
 const [active,setActive]=useState<Lesson|null>(null),[stepIdx,setStepIdx]=useState(0)
 const [justCompleted,setJustCompleted]=useState('')
 const lessons=LESSONS.filter(l=>l.domain===domain),done=lessons.filter(l=>completedLessons.includes(l.id)).length
 if(!active)return <section className="pisa-flow"><BackButton onClick={onBack} text="PISA akademiyasi"/><header className="pisa-learn-hero" data-domain={domain}><DomainIcon domain={domain} size={32}/><div><p>O‘QUV DASTURI</p><h1>{DOMAIN_META[domain].title}</h1><span>{DOMAIN_META[domain].description}</span></div></header>
 <div className="pisa-card"><SectionTitle title="Darslar" detail={done+'/'+lessons.length+' yakunlangan'}/><div className="pisa-track"><span style={{width:(lessons.length?done/lessons.length*100:0)+'%'}}/></div></div>
 {justCompleted&&<div role="status" className="pisa-feedback" data-tone="correct"><CheckCircle2 size={23}/><div><b>Dars yakunlandi</b><p>{justCompleted}</p></div></div>}
 <div className="pisa-lesson-list">{lessons.map(lesson=>{const completed=completedLessons.includes(lesson.id);return <button key={lesson.id} type="button" className="pisa-lesson-row" onClick={()=>{setActive(lesson);setStepIdx(0);setJustCompleted('');window.scrollTo({top:0,behavior:'auto'})}}><span className="pisa-lesson-icon">{completed?<CheckCircle2 size={25}/>:<BookOpen size={25}/>}</span><span><b>{lesson.title}</b><small>{lesson.subtitle}</small><span className="pisa-lesson-meta">{lesson.steps.length} qadam · {DIFFICULTY_META[lesson.difficulty]?.label??lesson.difficulty+'-daraja'} · {completed?'Tugatilgan':'+'+lesson.xp+' XP'}</span></span><ChevronRight size={21}/></button>})}</div>
 {!lessons.length&&<div className="pisa-card pisa-empty">Bu yo‘nalishda dars mavjud emas.</div>}
 <button className="pisa-btn pisa-btn-primary pisa-large" onClick={onStartTest}><Target size={20}/> Bilimni testda sinash <ArrowRight size={18}/></button></section>
 const step=active.steps[stepIdx],last=stepIdx===active.steps.length-1
 return <section className="pisa-flow"><BackButton onClick={()=>setActive(null)} text="Darslar"/><div className="pisa-card"><div className="pisa-progress-title"><div><small>Dars</small><h2>{active.title}</h2></div><strong>{stepIdx+1}<span>/{active.steps.length}</span></strong></div><div className="pisa-track"><span style={{width:(100*(stepIdx+1)/active.steps.length)+'%'}}/></div></div><StepView key={active.id+':'+stepIdx} step={step} last={last} onNext={()=>{if(last){onComplete(active.id,active.xp);setJustCompleted(active.title);setActive(null)}else setStepIdx(i=>i+1);window.scrollTo({top:0,behavior:'auto'})}}/>{stepIdx>0&&<button className="pisa-btn pisa-btn-secondary" onClick={()=>setStepIdx(n=>n-1)}>Oldingi qadam</button>}</section>
}
function StepView({step,last,onNext}:{step:LessonStep;last:boolean;onNext:()=>void}){
 const [selected,setSelected]=useState<number|null>(null),[checked,setChecked]=useState(false)
 const next=<button type="button" className="pisa-btn pisa-btn-primary pisa-large" onClick={onNext}>{last?'Darsni yakunlash':'Davom etish'}<ArrowRight size={19}/></button>
 if(step.type==='concept')return <article className="pisa-card pisa-lesson-content"><span className="pisa-icon"><GraduationCap size={26}/></span><h1>{step.title}</h1><p>{step.body}</p>{next}</article>
 if(step.type==='example')return <article className="pisa-card pisa-lesson-content"><span className="pisa-icon"><Lightbulb size={25}/></span><h1>Amaliy misol</h1><div className="pisa-stimulus"><p>{step.problem}</p></div><ol className="pisa-example-steps">{step.steps.map((s,i)=><li key={i}><span>{i+1}</span><p>{s}</p></li>)}</ol><div className="pisa-feedback" data-tone="correct"><CheckCircle2 size={23}/><div><b>Javob</b><p>{step.answer}</p></div></div>{next}</article>
 return <article className="pisa-card pisa-lesson-content"><span className="pisa-icon"><Target size={25}/></span><h1>Bilimingizni tekshiring</h1><p className="pisa-question-text">{step.question}</p><div className="pisa-options">{step.options.map((o,i)=><AnswerOption key={i} index={i} text={o} active={selected===i} disabled={checked} correct={checked&&i===step.correct} wrong={checked&&i===selected&&i!==step.correct} onClick={()=>setSelected(i)}/>)}</div>{checked?<><div className="pisa-feedback" data-tone={selected===step.correct?'correct':'wrong'}>{selected===step.correct?<CheckCircle2 size={23}/>:<XCircle size={23}/>}<div><b>{selected===step.correct?'To‘g‘ri!':'Tushuntirish'}</b><p>{step.explanation}</p></div></div>{next}</>:<button className="pisa-btn pisa-btn-primary pisa-large" disabled={selected===null} onClick={()=>setChecked(true)}>Javobni tekshirish <ArrowRight size={19}/></button>}</article>
}
