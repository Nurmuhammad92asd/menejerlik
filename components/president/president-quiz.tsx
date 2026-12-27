// components/president/president-quiz.tsx
'use client'

import { useState } from 'react'
import {preserveQuestion} from '@/lib/uzbek-alphabet'
import type { Question, Topic } from './president-types'

export default function PresidentQuiz({
  topic,
  questions,
  onFinish,
  onExit,
}: {
  topic: Topic
  questions: Question[]
  onFinish: (correct: number, total: number) => void
  onExit: () => void
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)

  const current = questions[currentIndex]
  const isLast = currentIndex === questions.length - 1
  const progress = Math.round(((currentIndex + 1) / questions.length) * 100)

  const handleCheck = () => {
    if (selected === null) return
    setChecked(true)
    if (selected === current.correct) {
      setCorrectCount(c => c + 1)
    }
  }

  const handleNext = () => {
    if (isLast) {
      const totalCorrect =
        correctCount + (selected === current.correct ? 1 : 0)
      onFinish(totalCorrect, questions.length)
    } else {
      setCurrentIndex(i => i + 1)
      setSelected(null)
      setChecked(false)
    }
  }

  return (
    <section className="flex flex-col gap-5">
      <button
        onClick={onExit}
        className="group flex w-fit items-center gap-2 text-[12px] font-bold text-muted-foreground transition hover:text-primary"
      >
        <span className="transition-transform group-hover:-translate-x-1">←</span>
        Chiqish
      </button>

      {/* Progress */}
      <div className="rounded-2xl border bg-card p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              {topic.title.toUpperCase()}
            </p>
            <p className="mt-1 text-xs font-bold">
              Savol {currentIndex + 1} / {questions.length}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-bold uppercase text-muted-foreground">
              TO'G'RI
            </p>
            <p className="text-lg font-bold">
              ✓ {correctCount}
            </p>
          </div>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-700 via-cyan-500 to-emerald-400 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div key={current.id} data-alphabet-preserve={preserveQuestion(current)?true:undefined} className="rounded-2xl border bg-card p-5 shadow-sm">
        <h2 className="text-base font-bold leading-6">{current.question}</h2>

        <div className="mt-5 space-y-2">
          {current.options.map((option, index) => {
            const isCorrect = checked && index === current.correct
            const isWrong = checked && index === selected && index !== current.correct
            const isSelected = selected === index

            return (
              <button
                key={index}
                onClick={() => !checked && setSelected(index)}
                disabled={checked}
                className={`w-full rounded-xl border p-4 text-left text-[12px] font-semibold transition ${
                  isCorrect
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20'
                    : isWrong
                      ? 'border-red-500 bg-red-50 dark:bg-red-950/20'
                      : isSelected
                        ? 'border-primary bg-accent dark:bg-accent'
                        : 'hover:bg-muted/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      isCorrect
                        ? 'bg-emerald-600 text-white'
                        : isWrong
                          ? 'bg-red-600 text-white'
                          : isSelected
                            ? 'bg-teal-700 text-white'
                            : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {isCorrect ? '✓' : isWrong ? '×' : String.fromCharCode(65 + index)}
                  </span>
                  {option}
                </div>
              </button>
            )
          })}
        </div>

        {checked && (
          <div className="mt-4 rounded-xl border border-blue-200 bg-accent p-3 text-[11px] leading-5 text-primary dark:border-border dark:bg-accent dark:text-primary">
            💡 {current.explanation}
          </div>
        )}

        {!checked ? (
          <button
            onClick={handleCheck}
            disabled={selected === null}
            className="mt-5 w-full rounded-2xl bg-gradient-to-r from-teal-700 to-emerald-800 py-4 text-sm font-bold text-white shadow-lg disabled:opacity-40"
          >
            Tekshirish →
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="mt-5 w-full rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 py-4 text-sm font-bold text-white shadow-lg"
          >
            {isLast ? '🎉 Yakunlash' : 'Keyingi savol →'}
          </button>
        )}
      </div>
    </section>
  )
}
