'use client'
import {useState} from 'react'
import {ArrowRight,BookOpen,CheckCircle2,ChevronDown,Clock3,Info,RefreshCw,ShieldCheck,Target,Trophy,XCircle,Zap} from 'lucide-react'
import type {Domain} from './types'
import {DOMAIN_META} from './data'
import {domainAccuracy} from './engine'
import {BackButton,DomainIcon,SectionTitle,SkillBar} from './ui'
import type {TestResult} from './test-mode'
export default function ResultMode({result,onRetry,onDashboard,onLearn,rankState}:{result:TestResult;rankState?:string;onRetry:()=>void;onDashboard:()=>void;onLearn:(d:Domain)=>void}){
 const correct=result.answers.filter(a=>a.correct).length,total=result.plannedTotal,wrong=result.answers.length-correct,unanswered=Math.max(0,total-result.answers.length),pct=total?Math.round(correct/total*100):0
 const [filter,setFilter]=useState<'all'|'wrong'|'correct'>('all')
 const domains=(Object.keys(DOMAIN_META) as Domain[]).filter(d=>result.answers.some(a=>a.domain===d))
 const weak=[...domains].sort((a,b)=>domainAccuracy(result.answers,a)-domainAccuracy(result.answers,b))[0]
 const title=pct>=85?'Ajoyib natija!':pct>=70?'Juda yaxshi!':pct>=50?'Yaxshi boshlanish!':'Mashqni davom ettiring'
 const review=result.review.map((row,i)=>({...row,i:i+1})).filter(r=>filter==='all'||(filter==='correct')===(r.selected===r.question.correct))
 return <section className="pisa-flow"><BackButton onClick={onDashboard} text="PISA akademiyasi"/><header className="pisa-result-hero"><div><div className="pisa-brand"><Trophy size={17}/> SINOV YAKUNI</div><h1>{title}</h1><p>{correct}/{total} ta to‘g‘ri javob<br/>{result.domain?DOMAIN_META[result.domain].title:'Aralash savodxonlik'}</p></div><div className="pisa-score-ring" style={{'--score':pct+'%'} as React.CSSProperties}><div><strong>{pct}%</strong><small>Natija</small></div></div></header>
 {rankState&&<div className="pisa-note" role="status">{rankState.startsWith('Natija reytingga')?<ShieldCheck size={21}/>:<Info size={21}/>}<p>{rankState}</p></div>}
 <div className="pisa-result-metrics"><div data-tone="correct"><CheckCircle2 size={21}/><strong>{correct}</strong><small>To‘g‘ri</small></div><div data-tone="wrong"><XCircle size={21}/><strong>{wrong}</strong><small>Xato</small></div><div><Clock3 size={21}/><strong>{unanswered}</strong><small>Javobsiz</small></div><div data-tone="xp"><Zap size={21}/><strong>+{result.sessionXp}</strong><small>XP</small></div></div>
 <div className="pisa-card"><SectionTitle title="Savodxonlik profili" detail={'Daraja '+result.bestLevel+'/8'}/><div className="pisa-skills">{(Object.keys(DOMAIN_META) as Domain[]).map(d=>{const a=result.answers.filter(a=>a.domain===d);return <SkillBar key={d} domain={d} title={DOMAIN_META[d].title} value={a.length?domainAccuracy(result.answers,d):null} detail={a.length?a.filter(x=>x.correct).length+'/'+a.length+' ta to‘g‘ri':'Bu sinovda baholanmagan'}/>})}</div></div>
 {weak&&<div className="pisa-card pisa-recommend"><DomainIcon domain={weak}/><div><h2>{pct>=80?'Keyingi darajaga o‘ting':'Ko‘nikmani mustahkamlang'}</h2><p>{DOMAIN_META[weak].title} — {domainAccuracy(result.answers,weak)}%. Shu yo‘nalish darslarini takrorlang.</p><button className="pisa-btn pisa-btn-secondary" onClick={()=>onLearn(weak)}><BookOpen size={16}/> Darslarni ochish <ArrowRight size={16}/></button></div></div>}
 <div className="pisa-card"><SectionTitle title="Javoblar tahlili" detail={result.answers.length+' javob'}/><div className="pisa-segment">{([['all','Barchasi'],['wrong','Xatolar'],['correct','To‘g‘ri']] as const).map(([id,label])=><button key={id} type="button" aria-pressed={id===filter} onClick={()=>setFilter(id)}>{label}</button>)}</div><div className="pisa-review-list">{review.length?review.map(({question:q,selected,i})=><details key={q.id} className="pisa-review"><summary><span className="pisa-review-icon" data-correct={selected===q.correct}>{selected===q.correct?<CheckCircle2 size={20}/>:<XCircle size={20}/>}</span><span><small>{i}-savol · {DOMAIN_META[q.domain].short}</small><b>{q.question}</b></span><ChevronDown size={19}/></summary><div className="pisa-review-body">{q.stimulus&&<p className="pisa-stimulus">{q.stimulus}</p>}<p><b>Sizning javobingiz:</b> {q.options[selected]}</p><p className="pisa-verified"><b>To‘g‘ri javob:</b> {q.options[q.correct]}</p><p>{q.explanation}</p></div></details>):<p className="pisa-empty">Bu filtrda javob yo‘q.</p>}</div></div>
 <button className="pisa-btn pisa-btn-primary pisa-large" onClick={onRetry}><RefreshCw size={19}/> Yangi sinov <ArrowRight size={19}/></button><button className="pisa-btn pisa-btn-secondary pisa-large" onClick={onDashboard}>Akademiyaga qaytish</button>
 </section>
}
