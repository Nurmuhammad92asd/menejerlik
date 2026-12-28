// components/pisa/test-mode.tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import type { Question, Domain, Difficulty, AnswerRecord } from './types'
import { DOMAIN_META, DIFFICULTY_META } from './data'
import { pickQuestion, pickRankedQuestion, nextDifficulty, xpForAnswer, TEST_LENGTH, INITIAL_DIFFICULTY, MAX_DIFFICULTY } from './engine'
import { Badge, LiveStatInline } from './ui'

export type TestResult = {
  answers: AnswerRecord[]
  sessionXp: number
  domain: Domain | null
  bestLevel: Difficulty
  plannedTotal: number
  review: { question: Question; selected: number }[]
}

export default function TestMode({
  pool, domain, initialLevel, onFinish, onExit, rankedSeed,
}: {
  pool: Question[]
  domain: Domain | null
  initialLevel: Difficulty
  rankedSeed?:string
  onFinish: (r: TestResult) => void
  onExit: () => void
}) {
  const target = Math.min(TEST_LENGTH, pool.length)
  const [difficulty, setDifficulty] = useState<Difficulty>(Math.min(MAX_DIFFICULTY, Math.max(INITIAL_DIFFICULTY, initialLevel)) as Difficulty)
  const [current, setCurrent] = useState<Question | null>(() => rankedSeed?pickRankedQuestion(pool,difficulty,[],rankedSeed):pickQuestion(pool, difficulty, []))
  const [qNumber, setQNumber] = useState(1)
  const [selected, setSelected] = useState<number | null>(null)
  const [streak, setStreak] = useState(0)
  const [sessionXp, setSessionXp] = useState(0)
  const [showExplanation, setShowExplanation] = useState(false)
  const [lastResult, setLastResult] = useState<boolean | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [timeLeft, setTimeLeft] = useState(15 * 60)
  const deadline = useRef(Date.now() + 15 * 60_000)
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
  }

  if (!current) return <div className="p-6 text-center"><p>Bu yo‘nalishda savol topilmadi.</p><button type="button" onClick={()=>{finished.current=true;onExit()}} className="platform-secondary mt-3">Orqaga</button></div>

  const progress = Math.round((qNumber / Math.max(1,target)) * 100)
  const meta = DOMAIN_META[current.domain]
  const formattedTime = `${String(Math.floor(timeLeft / 60)).padStart(2, '0')}:${String(timeLeft % 60).padStart(2, '0')}`

  return (
    <section className="flex flex-col gap-5">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <button onClick={()=>{finished.current=true;onExit()}} className="group flex items-center gap-2 text-[11px] font-bold text-muted-foreground hover:text-primary">
          <span className="transition-transform group-hover:-translate-x-1">←</span> Chiqish
        </button>
        <div className="flex items-center gap-2">
          <div className="rounded-xl border bg-card px-3 py-2">
            <span className="text-[11px] font-bold text-muted-foreground">SAVOL</span>
            <span className="ml-1 text-[11px] font-bold">{qNumber}/{target}</span>
          </div>
          <div className={`rounded-xl px-3 py-2 ${timeLeft <= 60 ? 'bg-red-50 text-red-600 dark:bg-red-950/20' : 'bg-accent text-primary dark:bg-accent'}`}>
            ⏱ {formattedTime}
          </div>
        </div>
      </div>

      {/* PROGRESS */}
      <div className="rounded-2xl border bg-card p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">{rankedSeed?"PISA · REYTING":"PISA · MUSTAQIL MASHQ"}</p>
            <p className="mt-1 text-xs font-bold">Murakkablik: <span className={DIFFICULTY_META[difficulty].color}>{difficulty}/8</span></p>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-bold uppercase text-muted-foreground">STREAK</p>
            <p className="text-lg font-bold">🔥 {streak}</p>
          </div>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-gradient-to-r from-blue-700 via-cyan-500 to-emerald-400 transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* QUESTION */}
      <div className="rounded-2xl border bg-card p-5 shadow-sm">
        <div className="flex flex-wrap gap-2">
          <Badge>{meta.icon} {meta.short}</Badge>
          <Badge>{current.category}</Badge>
          <Badge>🌍 {current.context}</Badge>
          <Badge>L{current.difficulty}</Badge>
        </div>

        {current.stimulus && (
          <div className="mt-5 rounded-2xl border bg-slate-50 p-5 dark:bg-white/5">
            <div className="mb-3 flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-lg bg-white text-sm shadow-sm dark:bg-white/10">📄</span>
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground">Vaziyat / dalil</span>
            </div>
            <p className="text-[12px] leading-6 text-slate-700 dark:text-slate-300">{current.stimulus}</p>
          </div>
        )}

        <h1 className="mt-6 text-[19px] font-bold leading-7 tracking-tight">{current.question}</h1>

        <div className="mt-6 flex flex-col gap-2.5">
          {current.options.map((option, index) => {
            const active = selected === index
            const isCorrect = showExplanation && index === current.correct
            const isWrong = showExplanation && active && !isCorrect
            return (
              <button key={`${current.id}-${index}`} type="button" aria-pressed={active} disabled={showExplanation} onClick={() => setSelected(index)}
                className={`group flex items-center gap-3 rounded-2xl border p-4 text-left transition-all ${
                  isCorrect ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20'
                  : isWrong ? 'border-red-500 bg-red-50 dark:bg-red-950/20'
                  : active ? 'border-primary bg-accent ring-2 ring-blue-500/10 dark:bg-accent'
                  : 'bg-card hover:-translate-y-0.5 hover:bg-muted/40 hover:shadow-md'
                }`}>
                <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                  isCorrect ? 'bg-emerald-600 text-white'
                  : isWrong ? 'bg-red-600 text-white'
                  : active ? 'bg-teal-700 text-white'
                  : 'bg-muted text-muted-foreground group-hover:bg-accent group-hover:text-primary'
                }`}>
                  {isCorrect ? '✓' : isWrong ? '×' : String.fromCharCode(65 + index)}
                </span>
                <span className="flex-1 text-[12px] font-semibold leading-5">{option}</span>
                {!showExplanation && active && <span className="text-primary">●</span>}
              </button>
            )
          })}
        </div>

        {/* HINT */}
        {!showExplanation && current.hint && (
          <div className="mt-4">
            {!showHint ? (
              <button onClick={() => setShowHint(true)} className="w-full rounded-xl border border-dashed py-3 text-[11px] font-bold text-muted-foreground transition hover:bg-muted/40">
                💡 Yordam kerakmi? (XP kamayadi)
              </button>
            ) : (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-[11px] leading-5 text-amber-800 dark:border-amber-900/30 dark:bg-amber-950/20">
                💡 <strong>Yordam:</strong> {current.hint}
              </div>
            )}
          </div>
        )}

        {/* EXPLANATION */}
        {showExplanation && lastResult !== null && (
          <div className={`mt-5 rounded-2xl border p-4 ${lastResult ? 'border-emerald-200 bg-emerald-50 dark:bg-emerald-950/20' : 'border-red-200 bg-red-50 dark:bg-red-950/20'}`}>
            <div className="flex gap-3">
              <span className="text-xl">{lastResult ? '🎉' : '💡'}</span>
              <div>
                <p className="text-sm font-bold">{lastResult ? "To'g'ri javob!" : 'Bu safar xato.'}</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{current.explanation}</p>
              </div>
            </div>
          </div>
        )}

        <button type="button" disabled={selected === null && !showExplanation} onClick={showExplanation?nextQuestion:handleAnswer}
          className="mt-5 w-full rounded-2xl bg-gradient-to-r from-teal-700 to-emerald-800 px-5 py-4 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40">
          {showExplanation?(qNumber>=target?'Natijani ko‘rish →':'Keyingi savol →'):'Javobni tekshirish →'}
        </button>
      </div>

      {/* LIVE STATS */}
      <div className="grid grid-cols-3 gap-2">
        <LiveStatInline icon="🔥" value={`${streak}`} label="Streak" />
        <LiveStatInline icon="⭐" value={`+${sessionXp}`} label="Session XP" />
        <LiveStatInline icon="🎯" value={`${difficulty}/8`} label="Daraja" />
      </div>
    </section>
  )
}
