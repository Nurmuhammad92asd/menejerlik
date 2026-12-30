// components/pisa/test-mode.tsx
'use client'
import {ArrowLeft,ArrowRight,Clock3,Flame,Lightbulb,CheckCircle2,XCircle,Target,Zap,BookOpen,ShieldCheck} from 'lucide-react'

import { useEffect, useRef, useState } from 'react'
import type { Question, Domain, Difficulty, AnswerRecord } from './types'
import { DOMAIN_META, DIFFICULTY_META } from './data'
import { pickQuestion, pickRankedQuestion, nextDifficulty, xpForAnswer, TEST_LENGTH, INITIAL_DIFFICULTY, MAX_DIFFICULTY } from './engine'
import { Badge, LiveStatInline, DomainIcon, AnswerOption } from './ui'

export type TestResult = {
  answers: AnswerRecord[]
  sessionXp: number
  domain: Domain | null
  bestLevel: Difficulty
  plannedTotal: number
  review: { question: Question; selected: number }[]
}

export default function TestMode({
  pool, domain, initialLevel, onFinish, onExit, rankedSeed, targetLength=TEST_LENGTH, durationSeconds=900,
}: {
  pool: Question[]
  domain: Domain | null
  initialLevel: Difficulty
  rankedSeed?:string
  targetLength?:number
  durationSeconds?:number
  onFinish: (r: TestResult) => void
  onExit: () => void
}) {
  const target = Math.min(rankedSeed?TEST_LENGTH:targetLength, pool.length)
  const [difficulty, setDifficulty] = useState<Difficulty>(Math.min(MAX_DIFFICULTY, Math.max(rankedSeed?INITIAL_DIFFICULTY:1, initialLevel)) as Difficulty)
  const [current, setCurrent] = useState<Question | null>(() => rankedSeed?pickRankedQuestion(pool,difficulty,[],rankedSeed):pickQuestion(pool, difficulty, []))
  const [qNumber, setQNumber] = useState(1)
  const [selected, setSelected] = useState<number | null>(null)
  const [streak, setStreak] = useState(0)
  const [sessionXp, setSessionXp] = useState(0)
  const [showExplanation, setShowExplanation] = useState(false)
  const [lastResult, setLastResult] = useState<boolean | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [timeLeft, setTimeLeft] = useState(durationSeconds)
  const deadline = useRef(Date.now() + durationSeconds*1000)
  const records = useRef<AnswerRecord[]>([])
  const review = useRef<{question: Question; selected: number}[]>([])
  const xp = useRef(0)
  const best = useRef<Difficulty>(current?.difficulty ?? difficulty)
  const locked = useRef(false)
  const finished = useRef(false)
  const finishRef = useRef(onFinish)
  useEffect(() => {finishRef.current=onFinish}, [onFinish])

  function finish() {
    if (finished.current) return
    finished.current=true
    finishRef.current({answers:[...records.current], sessionXp:xp.current, domain, bestLevel:best.current, plannedTotal:target, review:[...review.current]})
  }
  useEffect(() => {
    if (!current) return
    const tick=()=>{
      if(finished.current)return
      const remaining=Math.max(0,Math.ceil((deadline.current-Date.now())/1000))
      setTimeLeft(remaining)
      if(!remaining)finish()
    }
    const timer=setInterval(tick,250)
    return ()=>clearInterval(timer)
  }, [])

  function handleAnswer() {
    if (selected === null || !current || locked.current || finished.current) return
    if (Date.now() >= deadline.current) {finish();return}
    locked.current=true
    const isCorrect=selected===current.correct
    const record:AnswerRecord={questionId:current.id, correct:isCorrect, difficulty:current.difficulty, domain:current.domain, selected, correctAnswer:current.correct,usedHint:showHint}
    records.current.push(record)
    review.current.push({question:current,selected})
    setLastResult(isCorrect)
    setShowExplanation(true)
    const engine=nextDifficulty(difficulty,isCorrect,streak)
    setStreak(engine.streak)
    setDifficulty(engine.difficulty)
    best.current=Math.max(best.current,current.difficulty,engine.difficulty) as Difficulty
    if(isCorrect){
      const earned=xpForAnswer(current,current.difficulty)
      xp.current+=showHint?Math.max(1,Math.floor(earned/2)):earned
      setSessionXp(xp.current)
    }
  }

  function nextQuestion(){
    if(!locked.current||finished.current)return
    if(Date.now()>=deadline.current||records.current.length>=target){finish();return}
    const used=records.current.map(a=>a.questionId)
    const next=rankedSeed?pickRankedQuestion(pool,difficulty,used,rankedSeed):pickQuestion(pool,difficulty,used)
    if(!next){finish();return}
    locked.current=false
    setCurrent(next);setQNumber(records.current.length+1);setSelected(null)
    setLastResult(null);setShowExplanation(false);setShowHint(false)
    window.scrollTo({top:0,behavior:'auto'})
  }

  if (!current) return <div className="pisa-card pisa-empty"><p>Bu yo‘nalishda savol topilmadi.</p><button type="button" onClick={()=>{finished.current=true;onExit()}} className="pisa-btn pisa-btn-secondary">Orqaga</button></div>
  const meta=DOMAIN_META[current.domain]
  const answered=records.current.length,correct=records.current.filter(a=>a.correct).length
  const leave=()=>{if(confirm('Sinovni yakunlamasdan chiqasizmi? Ushbu urinish reytingga yozilmaydi.')){finished.current=true;onExit()}}
  return <section className="pisa-flow">
    <div className="pisa-test-top"><button className="pisa-back" onClick={leave}><ArrowLeft size={18}/> Chiqish</button><span className="pisa-test-mode">{rankedSeed?<ShieldCheck size={16}/>:<BookOpen size={16}/>} {rankedSeed?'Reytingli sinov':'Mustaqil mashq'}</span><div className="pisa-clock" data-urgent={timeLeft<=60}><Clock3 size={18}/>{Math.floor(timeLeft/60)}:{String(timeLeft%60).padStart(2,'0')}</div></div>
    <div className="pisa-card pisa-test-progress"><div className="pisa-progress-title"><div><small>Savol</small><strong>{qNumber}<span> / {target}</span></strong></div><div><small>Hozirgi daraja</small><strong>{current.difficulty}<span> / 8</span></strong></div></div>
    <div className="pisa-track" role="progressbar" aria-label="Javob berilgan savollar" aria-valuenow={answered} aria-valuemax={target} aria-valuemin={0}><span style={{width:(100*answered/target)+'%'}}/></div><div className="pisa-question-dots" aria-label="Savollar holati">{Array.from({length:target},(_,i)=><span key={i} data-state={i<answered?(records.current[i]?.correct?'correct':'wrong'):i===qNumber-1?'current':'empty'}/>)}</div><div className="pisa-progress-foot"><span>{answered} ta javob berildi</span><span>{correct} ta to‘g‘ri</span></div></div>
    <article className="pisa-card pisa-question-card" data-domain={current.domain}><div className="pisa-question-meta"><DomainIcon domain={current.domain} size={21}/><div><b>{meta.title}</b><small>{current.category} · {current.context}</small></div><Badge>{DIFFICULTY_META[current.difficulty].label}</Badge></div>
    {current.stimulus&&<div className="pisa-stimulus"><div><BookOpen size={18}/><b>Vaziyat va dalillar</b></div><p>{current.stimulus}</p></div>}
    <h1>{current.question}</h1><div className="pisa-options">{current.options.map((option,index)=><AnswerOption key={current.id+'-'+index} index={index} text={option} active={selected===index} disabled={showExplanation} correct={showExplanation&&index===current.correct} wrong={showExplanation&&selected===index&&index!==current.correct} onClick={()=>setSelected(index)}/>)}</div>
    {!showExplanation&&current.hint&&(showHint?<div className="pisa-feedback" data-tone="hint"><Lightbulb size={21}/><div><b>Yordam</b><p>{current.hint}</p></div></div>:<button className="pisa-hint" type="button" onClick={()=>setShowHint(true)}><Lightbulb size={18}/> Yordam olish <small>XP kamayadi</small></button>)}
    {showExplanation&&lastResult!==null&&<div className="pisa-feedback" role="status" data-tone={lastResult?'correct':'wrong'}>{lastResult?<CheckCircle2 size={24}/>:<XCircle size={24}/>}<div><b>{lastResult?'To‘g‘ri javob!':'Javobni tahlil qilamiz'}</b><p>{current.explanation}</p>{!lastResult&&<p><strong>To‘g‘ri javob:</strong> {current.options[current.correct]}</p>}</div></div>}
    <button type="button" className="pisa-btn pisa-btn-primary pisa-large" disabled={selected===null&&!showExplanation} onClick={showExplanation?nextQuestion:handleAnswer}>{showExplanation?(qNumber>=target?'Natijani ko‘rish':'Keyingi savol'):'Javobni tekshirish'}<ArrowRight size={20}/></button></article>
    <div className="pisa-live-stats"><LiveStatInline icon={<Flame size={19}/>} value={String(streak)} label="Moslashuv ketma-ketligi"/><LiveStatInline icon={<Zap size={19}/>} value={'+'+sessionXp} label="XP"/><LiveStatInline icon={<Target size={19}/>} value={difficulty+'/8'} label="Keyingi daraja"/></div>
  </section>
}
