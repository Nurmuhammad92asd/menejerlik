// components/pisa/result-mode.tsx
'use client'

import type { Domain } from './types'
import { DOMAIN_META } from './data'
import { domainAccuracy } from './engine'
import { SkillBar } from './ui'
import type { TestResult } from './test-mode'

export default function ResultMode({
  result, onRetry, onDashboard, rankState,
}: {
  result: TestResult
  rankState?:string
  onRetry: () => void
  onDashboard: () => void
}) {
  const correct = result.answers.filter(a => a.correct).length
  const total = result.plannedTotal
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0

  const title = pct >= 85 ? 'Ajoyib natija!' : pct >= 70 ? 'Juda yaxshi!' : pct >= 50 ? 'Yaxshi boshlanish!' : 'Mashqni davom ettiring!'
  const icon = pct >= 85 ? '🏆' : pct >= 70 ? '🌟' : pct >= 50 ? '🚀' : '💪'

  return (
    <section className="flex flex-col gap-5">
      <button onClick={onDashboard} className="group flex w-fit items-center gap-2 text-[12px] font-bold text-muted-foreground hover:text-primary">
        <span className="transition-transform group-hover:-translate-x-1">←</span> PISA Academy
      </button>

      {/* HERO */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#061733] via-[#0a4775] to-[#087fb4] p-7 text-center text-white shadow-md brand-hero">
        <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-cyan-300/10 blur-2xl" />
        <div className="relative">
          <div className="text-5xl">{icon}</div>
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-200">ADAPTIVE TEST YAKUNI</p>
          <h1 className="mt-2 text-5xl font-bold tracking-tight">{pct}%</h1>
          <h2 className="mt-2 text-lg font-bold">{title}</h2>
          <p className="mt-2 text-[11px] text-white/60">{correct} / {total} ta to'g'ri javob</p>
        </div>
      </div>

      {rankState&&<p role="status" className="rounded-xl border bg-card p-3 text-sm">{rankState}</p>}
      {/* STATS */}
      <div className="grid grid-cols-3 gap-2">
        <ResultBox icon="✓" value={`${correct}`} label="To'g'ri" />
        <ResultBox icon="⭐" value={`+${result.sessionXp}`} label="XP" />
        <ResultBox icon="🎯" value={`${result.bestLevel}/8`} label="Max level" />
      </div>

      {/* DOMAIN PERFORMANCE */}
      <div className="rounded-2xl border bg-card p-5 shadow-sm">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">PERFORMANCE</p>
        <h2 className="mt-1 text-lg font-bold">Savodxonlik profili</h2>
        <div className="mt-5 flex flex-col gap-5">
          {(Object.entries(DOMAIN_META) as [Domain, typeof DOMAIN_META[Domain]][]).map(([id, item]) => {
            if(!result.answers.some(a=>a.domain===id))return <p key={id} className="text-sm text-muted-foreground">{item.icon} {item.short}: baholanmagan</p>
            const acc = domainAccuracy(result.answers, id)
            return <SkillBar key={id} icon={item.icon} title={item.short} value={acc} gradient={item.gradient} />
          })}
        </div>
      </div>

      <div className="rounded-2xl border bg-card p-4">
        <h2 className="font-bold">Javoblar tahlili</h2>
        <p className="mt-1 text-xs text-muted-foreground">{total-result.answers.length} ta javobsiz</p>
        {result.review.map(({question:q,selected},i)=><details key={q.id} className="border-t py-3" open={selected!==q.correct}><summary className="cursor-pointer text-sm font-semibold">{i+1}. {selected===q.correct?'✓':'×'} {q.question}</summary>{q.stimulus&&<p className="mt-2 text-sm">{q.stimulus}</p>}<p className="mt-2 text-sm text-muted-foreground">Sizning javobingiz: {q.options[selected]}</p><p className="text-sm font-semibold text-emerald-600">To‘g‘ri: {q.options[q.correct]}</p><p className="mt-1 text-sm">{q.explanation}</p></details>)}
      </div>
      {/* RECOMMENDATION */}
      <div className="rounded-2xl border border-border bg-accent p-5 dark:border-border dark:bg-accent">
        <div className="flex gap-3">
          <div className="text-xl">🎯</div>
          <div>
            <p className="text-sm font-bold">Keyingi qadam</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              {pct >= 80 ? "Siz murakkabroq savollarga tayyorsiz. Keyingi mashg'ulotda yuqoriroq daraja ochiladi."
              : pct >= 60 ? "Asosiy ko'nikmalar yaxshi shakllanmoqda. Xatolar ustida ishlaymiz."
              : "Avval asosiy ko'nikmalarni mustahkamlaymiz, so'ng murakkablikni oshiramiz."}
            </p>
          </div>
        </div>
      </div>

      <button onClick={onRetry} className="rounded-2xl bg-gradient-to-r from-teal-700 to-emerald-800 px-5 py-4 text-sm font-bold text-white shadow-lg">🔄 Yana adaptive test</button>
      <button onClick={onDashboard} className="rounded-2xl border bg-card px-5 py-4 text-sm font-bold transition hover:bg-muted">🌍 PISA Academy'ga qaytish</button>
    </section>
  )
}

function ResultBox({ icon, value, label }: { icon: string; value: string; label: string }) {
  return (
    <div className="rounded-2xl border bg-card p-4 text-center shadow-sm">
      <div className="flex justify-center text-lg">{icon}</div>
      <div className="mt-2 text-lg font-bold">{value}</div>
      <div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  )
}
