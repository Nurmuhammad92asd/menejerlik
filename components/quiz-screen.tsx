'use client'
import {QuizProgress,QuizTimer} from '@/components/quiz-ui'

import { useEffect, useRef, useState } from 'react'
import { Check, Lightbulb, X, ArrowRight, LogOut } from 'lucide-react'

import type { Question } from '@/lib/quiz-data'
import {preserveQuestion} from '@/lib/uzbek-alphabet'

const QUESTION_TIME = 120

export type AnswerRecord = {
  question: Question
  selected: number
}

type QuizSession = {
  questions: Question[]
  topicId?: string
  level?: string
  title?: string
  [key: string]: unknown
}

type QuizScreenProps = {
  session: QuizSession
  onFinish: (answers: AnswerRecord[]) => void
  onExit?: () => void
}

export function QuizScreen({
  session,
  onFinish,
  onExit,
}: QuizScreenProps) {
  const questions = session.questions ?? []

  const [index, setIndex] = useState(0)
  const [selected, setSelected] =
    useState<number | null>(null)

  const [timeLeft, setTimeLeft] =
    useState(QUESTION_TIME)

  const answersRef =
    useRef<AnswerRecord[]>([])

  const selectedRef =
    useRef<number | null>(null)

  const stoppedRef=useRef(false)
  const advancing=useRef(false)
  const currentIndex=useRef(0)
  const deadline=useRef(Date.now()+QUESTION_TIME*1000)
  const question=questions[index]

  const chooseAnswer=(optionIndex:number)=>{
    if(stoppedRef.current||advancing.current||selectedRef.current!==null||Date.now()>=deadline.current)return
    selectedRef.current=optionIndex
    setSelected(optionIndex)
  }
  const nextQuestion=()=>{
    if(stoppedRef.current||advancing.current||!question||currentIndex.current!==index)return
    advancing.current=true
    answersRef.current.push({question,selected:selectedRef.current??-1})
    if(index>=questions.length-1){
      stoppedRef.current=true
      onFinish([...answersRef.current])
      return
    }
    currentIndex.current=index+1
    selectedRef.current=null
    deadline.current=Date.now()+QUESTION_TIME*1000
    setSelected(null);setTimeLeft(QUESTION_TIME);setIndex(index+1)
  }

  useEffect(()=>{
    if(!question||stoppedRef.current)return
    advancing.current=false
    const tick=()=>{
      if(stoppedRef.current||advancing.current||currentIndex.current!==index)return
      const remaining=Math.max(0,Math.ceil((deadline.current-Date.now())/1000))
      setTimeLeft(remaining)
      if(!remaining)nextQuestion()
    }
    const timer=setInterval(tick,250)
    return ()=>clearInterval(timer)
  },[index])

  if(!question)return <div className="flex min-h-[60vh] items-center justify-center p-6"><div className="text-center"><p className="text-lg font-semibold">Savollar topilmadi.</p>{onExit&&<button type="button" onClick={onExit} className="mt-4 rounded-xl px-5 py-3">Orqaga</button>}</div></div>

  const answeredCount=answersRef.current.filter(a=>a.selected>=0).length+(selected!==null?1:0)

  const isAnswered =
    selected !== null

  return (
    <div className="mx-auto w-full max-w-3xl pb-10">
      <div className="platform-card quiz-time-header p-4 mb-4"><QuizProgress index={index} total={questions.length} answered={answeredCount} label={session.title}/><QuizTimer remaining={timeLeft} total={QUESTION_TIME}/></div>

      {/* Question */}
      <div className="mb-4 platform-card p-5">
        <div className="flex items-start gap-3">
          <div className="mt-1 shrink-0">
            <Lightbulb
              className="h-5 w-5 text-primary"
              aria-hidden="true"
            />
          </div>

          <h1 data-alphabet-preserve={preserveQuestion(question)?true:undefined} className="min-w-0 break-words text-lg font-semibold leading-relaxed whitespace-pre-line sm:text-xl">
            {question.question ?? (question as Question & {text?:string}).text}
          </h1>
        </div>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map(
          (option, i) => {
            const isSelected =
              selected === i

            const isCorrect =
              i === question.answer

            let className =
              'w-full quiz-answer-option'

            if (!isAnswered) {
              className +=
                ' platform-card-button'
            }

            if (
              isAnswered &&
              isCorrect
            ) {
              className +=
                ' quiz-answer-correct'
            }

            if (
              isAnswered &&
              isSelected &&
              !isCorrect
            ) {
              className +=
                ' quiz-answer-wrong'
            }

            return (
              <button
                key={`${question.id}-${i}`}
                type="button"
                aria-pressed={isSelected}
                data-alphabet-preserve={preserveQuestion(question)?true:undefined}
                disabled={isAnswered}
                onClick={() =>
                  chooseAnswer(i)
                }
                className={
                  className
                }
              >
                <div className="flex items-start gap-3">
                  <div className="inner-option-letter">
                    {String.fromCharCode(
                      65 + i,
                    )}
                  </div>

                  <div className="min-w-0 flex-1 pt-1 whitespace-pre-line break-words">
                    {option}
                  </div>

                  {isAnswered &&
                    isCorrect && (
                      <Check
                        className="mt-1 h-5 w-5 shrink-0"
                        aria-label="To'g'ri javob"
                      />
                    )}

                  {isAnswered &&
                    isSelected &&
                    !isCorrect && (
                      <X
                        className="mt-1 h-5 w-5 shrink-0"
                        aria-label="Noto'g'ri javob"
                      />
                    )}
                </div>
              </button>
            )
          },
        )}
      </div>

      {/* Explanation */}
      {isAnswered && (
          <div role="status" className="quiz-feedback" data-tone={selected===question.answer?'school':'rose'}>{selected===question.answer?<Check size={20}/>:<X size={20}/>}<span>{selected===question.answer?'To‘g‘ri javob!':'Noto‘g‘ri javob. To‘g‘ri variant yashil rangda.'}</span></div>
        )}
      {isAnswered &&
        question.explanation && (
          <div className="mt-5 quiz-explanation p-4">
            <div className="mb-1 font-semibold">
              Izoh
            </div>

            <div className="text-sm leading-relaxed opacity-80">
              {question.explanation}
            </div>
          </div>
        )}

      {/* Actions */}
      <div className="mt-6 flex gap-3">
        {onExit && (
          <button
            type="button"
            onClick={()=>{if(!window.confirm('Testni yakunlamasdan chiqasizmi?'))return;stoppedRef.current=true;onExit()}}
            className="platform-secondary"
          >
            <LogOut size={18}/> Chiqish
          </button>
        )}

        <button
          type="button"
          disabled={!isAnswered}
          onClick={nextQuestion}
          className="platform-action flex-1 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {index ===
          questions.length - 1
            ? 'Natijani ko‘rish'
            : 'Keyingi savol'} <ArrowRight size={18}/>
        </button>
      </div>
    </div>
  )
}
