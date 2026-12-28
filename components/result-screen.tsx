'use client'

import { useMemo, useState } from 'react'

type AnswerRecord = {
  questionId?: string
  question?: Question
  selected?: number
  selectedAnswer?: number
  isCorrect: boolean
}

type Question = {
  id: string
  text?: string
  question?: string
  options: string[]
  answer: number
  explanation?: string
}

type ResultScreenProps = {
  result: {
    percentage?: number
    correct?: number
    wrong?: number
    unanswered?: number
    total?: number
    score?: number
    durationSec?: number
    answers?: AnswerRecord[]
    questions?: Question[]
  } | null

  onRetry: () => void
  onHome: () => void
}

export default function ResultScreen({
  result,
  onRetry,
  onHome,
}: ResultScreenProps) {
  const [showErrors, setShowErrors] = useState(false)

  /*
   * NATIJA
   */

  const total = Math.max(
    0,
    Number(result?.total ?? result?.questions?.length ?? 0),
  )

  const correct = Math.max(
    0,
    Math.min(
      total,
      Number(result?.correct ?? 0),
    ),
  )

  const unanswered = Math.max(0,Math.min(total-correct, result?.unanswered ?? 0))
  const wrong = Math.max(0,total-correct-unanswered)
  const reviewCount = total-correct

  /*
   * Foizni qaytadan hisoblaymiz.
   *
   * Bu juda muhim:
   * ResultScreen faqat result.percentage ga
   * bog‘lanib qolmaydi.
   */

  const percentage =
    total > 0
      ? Math.round(
          (correct / total) * 100,
        )
      : 0

  /*
   * BALL
   *
   * Agar QuizResult ichida score mavjud bo‘lsa,
   * shuni ishlatamiz.
   *
   * Aks holda har bir to‘g‘ri javobga 1 ball.
   */

  const score =
    typeof result?.score === 'number'
      ? result.score
      : correct

  /*
   * VAQT
   */

  const durationSec = Math.max(
    0,
    Number(result?.durationSec ?? 0),
  )

  const formatDuration = (
    seconds: number,
  ) => {
    if (!seconds) {
      return '—'
    }

    const minutes = Math.floor(
      seconds / 60,
    )

    const remainingSeconds =
      seconds % 60

    return `${String(minutes).padStart(
      2,
      '0',
    )}:${String(
      remainingSeconds,
    ).padStart(2, '0')}`
  }

  /*
   * XATO JAVOBLAR
   */

  const incorrectAnswers = useMemo(() => {
    const answers =
      result?.answers ?? []

    const questions =
      result?.questions ?? []

    return answers
      .filter(
        (answer) =>
          answer.isCorrect !== true,
      )
      .map((answer) => {
        const question = answer.question ??
          questions.find(
            (item) =>
              item.id ===
              answer.questionId,
          )

        return {
          answer,
          question,
        }
      })
  }, [
    result?.answers,
    result?.questions,
  ])

  /*
   * NATIJA XABARI
   */

  let message =
    'Harakatni davom ettiring!'

  let messageClass =
    'text-orange-600'

  if (percentage >= 90) {
    message =
      'Ajoyib natija!'

    messageClass =
      'text-green-600 dark:text-green-300'
  } else if (
    percentage >= 70
  ) {
    message =
      'Juda yaxshi natija!'

    messageClass =
      'text-primary'
  } else if (
    percentage >= 50
  ) {
    message =
      'Yaxshi natija!'

    messageClass =
      'text-yellow-600'
  }

  return (
    <main className="mx-auto w-full max-w-2xl">
      <div className="platform-card overflow-hidden">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="brand-hero !rounded-none px-6 py-8 text-center sm:px-8">

          <div className="text-sm font-bold uppercase tracking-widest text-blue-100">
            TEST YAKUNLANDI
          </div>

          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            Test natijasi
          </h1>

          {/* FOIZ */}

          <div className="mx-auto mt-7 flex h-40 w-40 items-center justify-center rounded-full border-8 border-white/30 bg-white/10">

            <div className="text-center">

              <div className="text-5xl font-bold">
                {percentage}%
              </div>

              <div className="mt-1 text-sm font-semibold text-blue-100">
                natija
              </div>

            </div>

          </div>

          <p className="mt-5 text-lg font-bold">
            {message}
          </p>

        </div>

        {/* =====================================================
            STATISTIKA
        ===================================================== */}

        <div className="p-5 sm:p-8">

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

            {/* TO‘G‘RI */}

            <div className="rounded-2xl bg-green-50 dark:bg-green-950/30 p-4 text-center">

              <div className="text-3xl font-bold text-green-600 dark:text-green-300">
                {correct}
              </div>

              <div className="mt-1 text-sm font-semibold text-muted-foreground">
                To‘g‘ri
              </div>

            </div>

            {/* NOTO‘G‘RI */}

            <div className="rounded-2xl bg-red-50 dark:bg-red-950/30 p-4 text-center">

              <div className="text-3xl font-bold text-red-600 dark:text-red-300">
                {wrong}
              </div>

              <div className="mt-1 text-sm font-semibold text-muted-foreground">
                Noto‘g‘ri
              </div>

            </div>

            {/* JAMI */}

            <div className="rounded-2xl bg-accent p-4 text-center">

              <div className="text-3xl font-bold text-primary">
                {total}
              </div>

              <div className="mt-1 text-sm font-semibold text-muted-foreground">
                Jami
              </div>

            </div>

            {/* BALL */}

            <div className="rounded-2xl bg-purple-50 dark:bg-purple-950/30 p-4 text-center">

              <div className="text-3xl font-bold text-purple-600 dark:text-purple-300">
                {score}
              </div>

              <div className="mt-1 text-sm font-semibold text-muted-foreground">
                Ball
              </div>

            </div>

          </div>

          {/* ===================================================
              NATIJA
          =================================================== */}

          <div className="mt-6 rounded-2xl bg-muted p-5 text-center">

            <div className="text-sm font-semibold text-muted-foreground">
              Sizning natijangiz
            </div>

            <div className="mt-2 text-2xl font-bold">

              <span className={messageClass}>
                {percentage}%
              </span>

              <span className="text-foreground">
                {' '}— {correct} / {total}
              </span>

            </div>

            <div className="mt-2 text-sm text-muted-foreground">
              {correct} ta to‘g‘ri · {wrong} ta noto‘g‘ri · {unanswered} ta javobsiz
            </div>

          </div>

          {/* ===================================================
              VAQT
          =================================================== */}

          <div className="mt-4 grid grid-cols-2 gap-3">

            <div className="rounded-2xl border border-border p-4 text-center">

              <div className="text-xl">
                ⏱️
              </div>

              <div className="mt-1 text-lg font-bold">
                {formatDuration(
                  durationSec,
                )}
              </div>

              <div className="text-xs text-muted-foreground">
                Sarflangan vaqt
              </div>

            </div>

            <div className="rounded-2xl border border-border p-4 text-center">

              <div className="text-xl">
                📊
              </div>

              <div className="mt-1 text-lg font-bold">
                {percentage}%
              </div>

              <div className="text-xs text-muted-foreground">
                Natija
              </div>

            </div>

          </div>

          {/* ===================================================
              XATOLAR
          =================================================== */}

          {reviewCount > 0 && (
            <div className="mt-6">

              <button
                type="button"
                onClick={() =>
                  setShowErrors(
                    (previous) =>
                      !previous,
                  )
                }
                className="
                  flex
                  min-h-12
                  w-full
                  items-center
                  justify-between
                  rounded-2xl
                  border
                  border-red-200
                  bg-red-50 dark:bg-red-950/30
                  px-5
                  py-3
                  text-left
                  font-bold
                  text-red-700 dark:text-red-300
                  transition
                  hover:bg-red-100
                "
              >

                <span>
                  {showErrors
                    ? '▲ Xatolarni yashirish'
                    : `❌ Xatolarimni ko‘rish (${reviewCount})`}
                </span>

                <span>
                  {showErrors
                    ? '↑'
                    : '↓'}
                </span>

              </button>

              {showErrors && (
                <div className="mt-4 flex flex-col gap-4">

                  {incorrectAnswers.length >
                  0 ? (
                    incorrectAnswers.map(
                      (
                        item,
                        index,
                      ) => {
                        const question =
                          item.question

                        if (
                          !question
                        ) {
                          return (
                            <div
                              key={`${item.answer.questionId}-${index}`}
                              className="rounded-2xl border border-red-200 bg-red-50 dark:bg-red-950/30 p-4"
                            >
                              <div className="font-bold text-red-700 dark:text-red-300">
                                {index +
                                  1}
                                -savol
                              </div>

                              <p className="mt-2 text-sm text-muted-foreground">
                                Savol ma’lumotlari topilmadi.
                              </p>
                            </div>
                          )
                        }

                        const selectedAnswer =
                          item.answer.selected ?? item.answer.selectedAnswer

                        const correctAnswer =
                          question.answer

                        return (
                          <div
                            key={`${question.id}-${index}`}
                            className="rounded-2xl border border-border bg-muted p-5"
                          >

                            {/* SAVOL */}

                            <div className="flex gap-3">

                              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-red-100 text-sm font-bold text-red-600 dark:text-red-300">
                                {index +
                                  1}
                              </div>

                              <div className="min-w-0">

                                <div className="text-sm font-bold leading-6 text-foreground">
                                  {question.question ?? question.text}
                                </div>

                              </div>

                            </div>

                            {/* FOYDALANUVCHI JAVOBI */}

                            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/30 p-3">

                              <div className="text-xs font-bold uppercase tracking-wide text-red-600 dark:text-red-300">
                                Sizning javobingiz
                              </div>

                              <div className="mt-1 text-sm font-semibold text-foreground">

                                {typeof selectedAnswer ===
                                'number' && selectedAnswer >= 0
                                  ? question.options[
                                      selectedAnswer
                                    ] ??
                                    'Noma’lum javob'
                                  : 'Javob berilmagan'}

                              </div>

                            </div>

                            {/* TO‘G‘RI JAVOB */}

                            <div className="mt-3 rounded-xl border border-green-200 bg-green-50 dark:bg-green-950/30 p-3">

                              <div className="text-xs font-bold uppercase tracking-wide text-green-600 dark:text-green-300">
                                To‘g‘ri javob
                              </div>

                              <div className="mt-1 text-sm font-semibold text-foreground">
                                {
                                  question.options[
                                    correctAnswer
                                  ]
                                }
                              </div>

                            </div>

                            {/* IZOH */}

                            {question.explanation && (
                              <div className="mt-3 rounded-xl border border-blue-200 bg-accent p-3">

                                <div className="text-xs font-bold uppercase tracking-wide text-primary">
                                  Izoh
                                </div>

                                <div className="mt-1 text-sm leading-6 text-foreground">
                                  {
                                    question.explanation
                                  }
                                </div>

                              </div>
                            )}

                          </div>
                        )
                      },
                    )
                  ) : (
                    <div className="rounded-2xl border border-border bg-muted p-5 text-center text-sm text-muted-foreground">
                      Xato javoblar ma’lumotlari mavjud emas.
                    </div>
                  )}

                </div>
              )}

            </div>
          )}

          {/* ===================================================
              BUTTONS
          =================================================== */}

          <div className="mt-6 flex flex-col gap-3">

            <button
              type="button"
              onClick={onRetry}
              className="
                min-h-12
                rounded-2xl
                bg-teal-700
                px-5
                py-3
                text-base
                font-bold
                text-white
                transition
                hover:bg-teal-700
                active:scale-[0.99]
              "
            >
              🔄 Qayta ishlash
            </button>

            <button
              type="button"
              onClick={onHome}
              className="
                min-h-12
                rounded-2xl
                border-2
                border-border
                bg-card
                px-5
                py-3
                text-base
                font-bold
                text-foreground
                transition
                hover:bg-muted
              "
            >
              🏠 Bosh sahifaga qaytish
            </button>

          </div>

        </div>

      </div>
    </main>
  )
}
