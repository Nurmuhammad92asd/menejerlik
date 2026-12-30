// components/president/president-hub.tsx
'use client'
import {IconBadge,academyVisual,subjectVisual} from '@/components/learning-icons'

import type { Section, SectionId, Progress } from './president-types'

export default function PresidentHub({
  sections,
  progress,
  onSectionClick,
  onMock,
  onBack,
}: {
  sections: Section[]
  progress: Progress
  onSectionClick: (id: SectionId) => void
  onMock: () => void
  onBack: () => void
}) {
  const completedCount = progress.completedTopics.length
  const totalTopics = sections.reduce((sum, s) => sum + s.topics.length, 0)
  const progressPercent =
    totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0

  return (
    <section className="flex flex-col gap-5">
      <button
        onClick={onBack}
        className="group flex w-fit items-center gap-2 text-[12px] font-bold text-muted-foreground transition hover:text-primary"
      >
        <span className="transition-transform group-hover:-translate-x-1">←</span>
        O'quvchi Akademiyasi
      </button>

      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-600 via-orange-600 to-red-600 p-6 text-white shadow-md brand-hero">
        <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-yellow-300/20 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-10 size-48 rounded-full bg-red-300/20 blur-2xl" />
        <div className="relative">
          <IconBadge visual={academyVisual('president')} large/>
          <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.2em] hero-muted">
            Kirish imtihoni
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            Prezident maktabi
          </h1>
          <p className="mt-2 max-w-md text-sm leading-6 hero-muted">
            5-sinfga qabul sinoviga tayyorgarlik. Rasmiy formatga mos sinov yoki qo‘shimcha mashqlarni tanlang.
          </p>

          <div className="mt-5 grid grid-cols-3 gap-2">
            <StatBox value={`${progress.totalXp}`} label="Jami XP" />
            <StatBox value={`${completedCount}/${totalTopics}`} label="Mavzular" />
            <StatBox value={`${progressPercent}%`} label="O‘zlashtirish" />
          </div>
        </div>
      </div>

      <button onClick={onMock} className="rounded-2xl border border-teal-700 bg-card p-5 text-left shadow-sm transition hover:bg-accent">
        <div className="flex items-center gap-4"><IconBadge visual={academyVisual('president')} large/><div className="flex-1"><h2 className="text-lg font-bold">Sinov imtihoni</h2><p className="mt-1 text-sm text-muted-foreground">2 bosqich · 2 variant · 220 ta topshiriq · vaqt va natija</p><p className="mt-2 text-xs font-bold text-primary">2026–2027 rasmiy format asosida →</p></div></div>
      </button>
      <div><h2 className="text-base font-bold">Qo‘shimcha mavzu mashqlari</h2><p className="mt-1 text-xs text-muted-foreground">Bu mashqlarda imtihon doirasidan tashqari mavzular ham bor.</p></div>
      {/* Sections */}
      <div className="grid gap-3 sm:grid-cols-2">
        {sections.map(section => {
          const sectionCompleted = section.topics.filter(t =>
            progress.completedTopics.includes(t.id),
          ).length
          const sectionTotal = section.topics.length
          const visual=section.id==='logic'?academyVisual('logic'):subjectVisual(section.id==='native'?'uzbek':section.id)
          const sectionPercent =
            sectionTotal > 0
              ? Math.round((sectionCompleted / sectionTotal) * 100)
              : 0

          return (
            <button
              key={section.id}
              onClick={() => onSectionClick(section.id)}
              data-tone={visual.tone} className="group academy-domain-card platform-card platform-card-button p-5 text-left"
            >
              <div className="flex items-center gap-4">
                <IconBadge visual={visual} large/>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold">{section.title}</h3>
                    <span className="text-xs font-bold text-muted-foreground">
                      {sectionCompleted}/{sectionTotal}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-5 text-muted-foreground">
                    {section.description}
                  </p>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${section.gradient} transition-all duration-700`}
                      style={{ width: `${sectionPercent}%` }}
                    />
                  </div>
                </div>
                <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground transition-all group-hover:translate-x-1 group-hover:bg-accent group-hover:text-primary">
                  →
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Info */}
      <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-5 dark:border-amber-900/20 dark:bg-amber-950/10">
        <div className="flex gap-3">
          <div className="text-xl">🎯</div>
          <div>
            <p className="text-sm font-bold">Prezident Maktabi tayyorlov</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Har bir mavzuda 10 ta savol. 70% dan yuqori natija keyingi
              mavzuni ochadi.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function StatBox({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur-sm">
      <p className="text-base font-bold">{value}</p>
      <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wider text-white/60">
        {label}
      </p>
    </div>
  )
}

