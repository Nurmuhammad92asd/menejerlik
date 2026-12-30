// components/president/president-result.tsx
'use client'
import PresidentAwardNotice from './president-award-notice'
import type {RankedAttempt} from '@/lib/ranked-practice-sync'
import {QuizOutcome} from '@/components/quiz-ui'
import {MetricTile,metricVisuals} from '@/components/achievement-ui'
import {IconBadge} from '@/components/learning-icons'

export default function PresidentResult({
  topicTitle,
  correct,
  total,
  passed,
  xp,
  attempt,
  onRetry,
  onBack,
}: {
  topicTitle: string
  correct: number
  total: number
  passed: boolean
  xp: number
  attempt:RankedAttempt
  onRetry: () => void
  onBack: () => void
}) {
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0

  return (
    <section className="flex flex-col gap-5">
      <button
        onClick={onBack}
        className="group flex w-fit items-center gap-2 text-[12px] font-bold text-muted-foreground transition hover:text-primary"
      >
        <span className="transition-transform group-hover:-translate-x-1">←</span>
        Mavzular
      </button>

      <div
        className={`relative overflow-hidden rounded-2xl p-7 text-center text-white shadow-md ${
          passed
            ? 'bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600'
            : 'bg-gradient-to-br from-amber-600 via-orange-600 to-red-600'
        }`}
      >
        <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-white/10 blur-2xl" />
        <div className="relative">
          <div className="flex justify-center"><IconBadge visual={passed?metricVisuals.best:metricVisuals.focus} large/></div>
          <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white/80">
            {passed ? "MAVZU TUGALLANDI" : "DAVOM ETING"}
          </p>
          <h1 className="mt-2 text-5xl font-bold tracking-tight">
            {percent}%
          </h1>
          <p className="mt-2 text-sm font-bold">{topicTitle}</p>
          <p className="mt-1 text-[11px] text-white/80">
            {correct} / {total} ta to'g'ri javob
          </p>
        </div>
      </div>

      <QuizOutcome total={total} answered={total} correct={correct}/><MetricTile kind="xp" label="XP" value={'+'+xp}/>

      <PresidentAwardNotice attempt={attempt} correct={correct} total={total}/>
      {passed ? (
        <button
          onClick={onBack}
          className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 py-4 text-sm font-bold text-white shadow-lg"
        >
          ✓ Keyingi mavzuga o'tish
        </button>
      ) : (
        <button
          onClick={onRetry}
          className="rounded-2xl bg-gradient-to-r from-amber-600 to-orange-600 py-4 text-sm font-bold text-white shadow-lg"
        >
          🔄 Yana urinish
        </button>
      )}

      <button
        onClick={onBack}
        className="rounded-2xl border bg-card py-4 text-sm font-bold transition hover:bg-muted"
      >
        ← Mavzularga qaytish
      </button>
    </section>
  )
}


