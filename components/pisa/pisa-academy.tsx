// components/pisa/pisa-academy.tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import type { Domain, Difficulty, Mode, SkillState } from './types'
import {getInitData} from '@/lib/telegram'
import { QUESTIONS } from './data'
import { clampDifficulty, domainAccuracy } from './engine'
import Dashboard from './dashboard'
import LearnMode from './learn-mode'
import TestMode, { type TestResult } from './test-mode'
import ResultMode from './result-mode'
import Leaderboard from './leaderboard'  // ← YANGI

const STORAGE_KEY = 'menejerlik-pisa-progress-v2'


type Progress = {
  totalXp: number
  bestLevel: Difficulty
  skills: SkillState
  completedLessons: string[]
}

const DEFAULT_PROGRESS: Progress = {
  totalXp: 0,
  bestLevel: 3 as Difficulty,
  skills: { mathematics: 0, reading: 0, science: 0, 'problem-solving': 0 },
  completedLessons: [],
}

export default function PISAAcademy({ onBack }: { onBack: () => void }) {
  const [mode, setMode] = useState<Mode | 'leaderboard'>('dashboard')  // ← 'leaderboard' qo'shildi
  const [domain, setDomain] = useState<Domain | null>(null)
  const [progress, setProgress] = useState<Progress>(DEFAULT_PROGRESS)
  const [result, setResult] = useState<TestResult | null>(null)
  const [loaded,setLoaded]=useState(false)
  const [ranked,setRanked]=useState<{id:string;initialLevel:Difficulty}|null>(null)
  const [rankState,setRankState]=useState('')
  const [starting,setStarting]=useState(false)
  const startGuard=useRef(false)
  const transition=useRef(0)
  async function callRank(body:unknown){
    const r=await fetch('/api/pisa/leaderboard',{method:'POST',headers:{'Content-Type':'application/json','X-Telegram-Init-Data':getInitData()},body:JSON.stringify(body)})
    const data=await r.json()
    if(!r.ok)throw Error(data.error||'Reyting vaqtincha mavjud emas.')
    return data
  }
  async function begin(d:Domain|null){
    if(startGuard.current)return
    startGuard.current=true;setStarting(true);setRanked(null);setRankState('')
    const nonce=++transition.current
    try{
      const session=await callRank({action:'start',domain:d,initialLevel:progress.bestLevel})
      if(nonce===transition.current)setRanked(session)
    }catch{
      if(nonce===transition.current)setRankState('Mustaqil mashq: umumiy reytingga yozilmaydi.')
    }finally{
      if(nonce===transition.current){setDomain(d);setMode('test');setStarting(false)}
      startGuard.current=false
    }
  }
  // Progress yuklash
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const data = JSON.parse(raw)
      setProgress({
        totalXp: typeof data.totalXp === 'number' ? data.totalXp : 0,
        bestLevel: clampDifficulty(data.bestLevel ?? 3),
        skills: data.skills ? { ...DEFAULT_PROGRESS.skills, ...data.skills } : DEFAULT_PROGRESS.skills,
        completedLessons: Array.isArray(data.completedLessons) ? data.completedLessons : [],
      })
    } catch {} finally {setLoaded(true)}
  }, [])

  // Progress saqlash
  useEffect(() => {
    if(!loaded)return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {}
  }, [progress,loaded])

  // Test tugaganda — reytingga yuborish
  const handleFinish = (res: TestResult) => {
    setResult(res)
    setMode('result')

    const newTotalXp = progress.totalXp + res.sessionXp
    const newBestLevel = clampDifficulty(Math.max(progress.bestLevel, res.bestLevel))

    setProgress(p => ({
      ...p,
      totalXp: newTotalXp,
      bestLevel: newBestLevel,
      skills: {...p.skills,...Object.fromEntries(Object.keys(p.skills).filter(d=>res.answers.some(a=>a.domain===d)).map(d=>[d,domainAccuracy(res.answers,d as Domain)]))},
    }))

    if(ranked&&res.answers.length){
      const nonce=transition.current
      setRankState('Natija serverda tekshirilmoqda…')
      callRank({action:'finish',id:ranked.id,answers:res.answers.map(a=>({questionId:a.questionId,selected:a.selected,usedHint:!!a.usedHint}))})
        .then(()=>{if(nonce===transition.current)setRankState('Natija umumiy reytingga saqlandi.')})
        .catch(e=>{if(nonce===transition.current)setRankState(e.message||'Reytingga saqlanmadi.')})
    }else setRankState('Mustaqil mashq: umumiy reytingga yozilmadi.')

  }

  if(starting)return <div className="p-5 text-center text-sm font-semibold">Test tayyorlanmoqda…</div>
  if (mode === 'dashboard') {
    return (
      <Dashboard
        onBack={onBack}
        onLearn={d => { setDomain(d); setMode('learn') }}
        onTest={begin}
        onLeaderboard={() => setMode('leaderboard')}  // ← YANGI
        skills={progress.skills}
        totalXp={progress.totalXp}
        bestLevel={progress.bestLevel}
      />
    )
  }

  if (mode === 'leaderboard') {
    return (
      <Leaderboard
        currentUserId={null}
        onBack={() => setMode('dashboard')}
      />
    )
  }

  if (mode === 'learn' && domain) {
    return (
      <LearnMode
        domain={domain}
        onComplete={(id, xp) => setProgress(p => ({
          ...p,
          totalXp: p.totalXp + (p.completedLessons.includes(id)?0:xp),
          completedLessons: [...new Set([...p.completedLessons, id])],
        }))}
        onStartTest={() => begin(domain)}
        onBack={() => setMode('dashboard')}
      />
    )
  }

  if (mode === 'test') {
    const pool = domain ? QUESTIONS.filter(q => q.domain === domain) : QUESTIONS
    return (
      <TestMode
        pool={pool}
        domain={domain}
        initialLevel={ranked?.initialLevel??progress.bestLevel}
        rankedSeed={ranked?.id}
        onFinish={handleFinish}
        onExit={() => setMode('dashboard')}
      />
    )
  }

  if (mode === 'result' && result) {
    return (
      <ResultMode
        result={result}
        rankState={rankState}
        onRetry={() => begin(result.domain)}
        onDashboard={() => setMode('dashboard')}
      />
    )
  }

  return null
}
