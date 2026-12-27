// components/president/president-section.tsx
'use client'

import { useState } from 'react'
import type { Section, Topic, Progress } from './president-types'

export default function PresidentSection({
  section,
  progress,
  onTopicClick,
  onBack,
}: {
  section: Section
  progress: Progress
  onTopicClick: (topic: Topic) => void
  onBack: () => void
}) {
  const [query,setQuery]=useState('')
  const [filter,setFilter]=useState<'all'|'todo'|'done'>('all')
  const topics=section.topics.filter(t=> (t.title+' '+t.description).toLowerCase().includes(query.trim().toLowerCase()) && (filter==='all'||(filter==='done'?progress.completedTopics.includes(t.id):!progress.completedTopics.includes(t.id))))
  return (
    <section className="flex flex-col gap-5">
      <button
        onClick={onBack}
        className="group flex w-fit items-center gap-2 text-[12px] font-bold text-muted-foreground transition hover:text-primary"
      >
        <span className="transition-transform group-hover:-translate-x-1">←</span>
        Prezident Maktabi
      </button>

      {/* Hero */}
      <div
        className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${section.gradient} p-6 text-white shadow-md brand-hero`}
      >
        <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-white/10 blur-2xl" />
        <div className="relative">
          <div className="text-4xl">{section.icon}</div>
          <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
            {section.topics.length} TA MAVZU
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            {section.title}
          </h1>
          <p className="mt-2 max-w-md text-sm leading-6 hero-muted">
            {section.description}
          </p>
        </div>
      </div>

      <div className="platform-card p-3 space-y-3"><input className="w-full rounded-xl border bg-background px-3 py-3 text-sm" type="search" aria-label="Mavzuni qidiring" placeholder="Mavzuni qidiring" value={query} onChange={e=>setQuery(e.target.value)}/><div className="inner-filter">{([["all","Barchasi"],["todo","Bajarilmagan"],["done","Bajarilgan"]] as const).map(([id,label])=><button type="button" key={id} aria-pressed={filter===id} onClick={()=>setFilter(id)}>{label}</button>)}</div></div>
      <h2 className="text-lg font-bold">Mavzular <span className="text-sm font-normal text-muted-foreground">({topics.length})</span></h2>
      {!topics.length&&<div className="platform-card p-5 text-center text-muted-foreground">Mos mavzu topilmadi.</div>}
      <div className="grid gap-3">
        {topics.map(topic => {
          const isCompleted = progress.completedTopics.includes(topic.id)
          const correct = progress.correctByTopic[topic.id] || 0
          const total = progress.totalByTopic[topic.id] || 0
          const percent = total > 0 ? Math.round((correct / total) * 100) : 0

          return (
            <button
              key={topic.id}
              onClick={() => onTopicClick(topic)}
              className="group relative overflow-hidden platform-card platform-card-button p-4 text-left"
            >
              <div className="flex items-center gap-4">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-[18px] bg-gradient-to-br from-blue-50 to-indigo-100 text-2xl dark:from-blue-950/30 dark:to-indigo-950/20">
                  {topic.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold">{topic.title}</h3>
                    {isCompleted && (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400">
                        ✓ {percent}%
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm leading-5 text-muted-foreground">
                    {topic.description}
                  </p>
                  <p className="mt-1 text-[11px] font-bold text-muted-foreground">
                    {topic.questionCount} ta savol
                  </p>
                </div>
                <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground transition-all group-hover:translate-x-1 group-hover:bg-accent group-hover:text-primary">
                  →
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
