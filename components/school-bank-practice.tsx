'use client'
import { useState } from 'react'
import {preserveQuestion} from '@/lib/uzbek-alphabet'
import type { Question } from '@/lib/quiz-data'
import { SCHOOL_SUBJECTS, schoolSubjects, selectSchoolQuestions, type SchoolSubject } from '@/lib/school-bank'
import { randomSample } from '@/lib/bank-expansion'
export default function SchoolBankPractice({onBack}:{onBack:()=>void}){
 const [grade,setGrade]=useState<number|null>(null),[subjects,setSubjects]=useState<SchoolSubject[]>([])
 const [questions,setQuestions]=useState<Question[]>([]),[answers,setAnswers]=useState<Record<number,number>>({}),[index,setIndex]=useState(0),[done,setDone]=useState(false)
 const [error,setError]=useState('')
 const q=questions[index],score=questions.filter((q,i)=>answers[i]===q.answer).length
 function start(){
  if(!grade||!subjects.length)return
  const list=selectSchoolQuestions({grade,subjects}).filter(q=>Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length&&q.options.length>=2)
  if(list.length!==30){setError('Hozircha ushbu tanlovga 30 ta savol topilmadi.');return}
  setError('');setQuestions(list.map(q=>{const correct={text:q.options[q.answer],i:q.answer};const others=randomSample(q.options.map((text,i)=>({text,i})).filter(v=>v.i!==q.answer&&v.text!==correct.text),3);const variants=randomSample([correct,...others],others.length+1);return {...q,options:variants.map(v=>v.text),answer:variants.findIndex(v=>v.i===q.answer)}}));setAnswers({});setIndex(0);setDone(false)
 }
 function back(){if(questions.length){setQuestions([]);setDone(false);setError('')}else if(grade){setGrade(null);setSubjects([])}else onBack()}
 return <div className="sa-lesson-screen">
  <div className="sa-topbar"><div className="sa-brand">Fan testlari</div><button className="sa-back" onClick={back}>← Orqaga</button></div>
  {error&&<p role="alert">{error}</p>}
  {!questions.length?<><section className="sa-hero"><h1 className="sa-title">{grade?grade+'-sinf fanlari':'Sinfni tanlang'}</h1><p className="sa-subtitle">Har bir fan bankidan 300+ mashq. Har testda 30 ta savol.</p></section>
   {!grade?<div className="sa-grid sa-grid-4">{Array.from({length:11},(_,i)=>i+1).map(g=><button key={g} className="sa-card sa-level" onClick={()=>{setGrade(g);setSubjects([])}}><strong>{g}-sinf</strong></button>)}</div>:<>
    <div className="sa-grid sa-grid-2">{schoolSubjects(grade).map(s=><button key={s} className={'sa-option '+(subjects.includes(s)?'selected':'')} aria-pressed={subjects.includes(s)} onClick={()=>setSubjects(old=>old.includes(s)?old.filter(x=>x!==s):[...old,s])}>{SCHOOL_SUBJECTS[s]}</button>)}</div>
    <div className="sa-hero-actions"><button className="sa-action secondary" onClick={()=>setSubjects(schoolSubjects(grade))}>Hammasi</button><button className="sa-action secondary" onClick={()=>setSubjects([])}>Tozalash</button><button className="sa-action" disabled={!subjects.length} onClick={start}>30 ta testni boshlash</button></div>
   </>}
  </>:done?<><section className="sa-hero"><h1 className="sa-title">{score}/30 to‘g‘ri</h1><p className="sa-subtitle">Mustaqil mashq natijasi, musobaqa reytingidan alohida.</p><button className="sa-action" onClick={start}>Yangi test</button></section><section className="sa-section"><h2>Javoblar tahlili</h2>{questions.map((item,i)=><details key={item.id} data-alphabet-preserve={preserveQuestion(item)?true:undefined} className="sa-card" open={answers[i]!==item.answer}><summary>{i+1}. {answers[i]===item.answer?'✓':'×'} {item.question}</summary><p>Sizning javobingiz: {item.options[answers[i]]??'Belgilanmagan'}</p><p>To‘g‘ri: {item.options[item.answer]}</p><p>{item.explanation}</p></details>)}</section></>:q&&<>
   <div className="sa-test-header"><strong>{index+1}/30</strong><div className="sa-progress"><div style={{width:((index+1)/30*100)+'%'}}/></div></div>
   <section key={q.id} data-alphabet-preserve={preserveQuestion(q)?true:undefined} className="sa-card"><h2 className="sa-test-question" style={{whiteSpace:'pre-line'}}>{q.question}</h2><div className="sa-options">{q.options.map((option,i)=><button key={i} className={'sa-option '+(answers[index]===i?'selected':'')} aria-pressed={answers[index]===i} onClick={()=>setAnswers(old=>({...old,[index]:i}))}><span className="sa-option-letter">{String.fromCharCode(65+i)}</span><span>{option}</span>{answers[index]===i&&<span className="ml-auto text-primary">✓</span>}</button>)}</div></section>
   <div className="sa-test-nav"><button className="sa-action secondary" disabled={index===0} onClick={()=>setIndex(Math.max(0,index-1))}>← Oldingi</button><button className="sa-action" disabled={answers[index]===undefined} onClick={()=>index===29?setDone(true):setIndex(Math.min(index+1,questions.length-1))}>{index===29?'Yakunlash':'Keyingi →'}</button></div>
  </>}
 </div>
}
