"use client";
import {QuizProgress,QuizNavigator,QuizOutcome} from "@/components/quiz-ui";
import { useEffect, useState } from "react";
import { getEnglishLevel, GROUP_ENGLISH_BANK } from "@/lib/group-english-bank";
import type { Question } from "@/lib/quiz-data";

function shuffled(items:Question[]){
  const result=items.map(q=>{
    const options=q.options.map((text,i)=>({text,correct:i===q.answer}));
    for(let i=options.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]];}
    return {...q,options:options.map(o=>o.text),answer:options.findIndex(o=>o.correct)};
  });
  for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;
}

export default function EnglishLevelPractice({code,onBack}:{code:number;onBack:()=>void}){
  const level=getEnglishLevel(code);
  const bank=GROUP_ENGLISH_BANK[code]??[];
  const [questions,setQuestions]=useState<Question[]>([]);
  const [answers,setAnswers]=useState<Record<string,number>>({});
  const [index,setIndex]=useState(0);
  const [done,setDone]=useState(false);
  const [best,setBest]=useState<number|null>(null);
  const [activeUnit,setActiveUnit]=useState<number|null>(null);
  const key="english-academy-best-"+code;
  useEffect(()=>{try{const saved=localStorage.getItem(key);if(saved!==null)setBest(Number(saved));}catch{}},[key]);
  const question=questions[index];
  const correct=questions.filter(q=>answers[q.id]===q.answer).length;
  const answered=questions.filter(q=>answers[q.id]!==undefined).length;
  function start(unit:number|null){setActiveUnit(unit);setQuestions(shuffled(unit===null?bank:bank.filter(q=>q.topicId===`english-${code}-${unit+1}`)).slice(0,unit===null?30:10));setAnswers({});setIndex(0);setDone(false);}
  function finish(){
    if(answered<questions.length&&!window.confirm((questions.length-answered)+' ta savol javobsiz. Yakunlaysizmi?'))return;
    if(activeUnit===null){const value=Math.max(best??0,Math.round(correct/questions.length*100));setBest(value);try{localStorage.setItem(key,String(value));}catch{}}
    setDone(true);
  }
  function reset(){setQuestions([]);setAnswers({});setIndex(0);setDone(false);}
  if(!level)return <button className="sa-back" onClick={onBack}>← English Academy</button>;
  return <main className="sa-root"><div className="sa-container">
    <div className="sa-topbar"><button className="sa-back" onClick={questions.length?reset:onBack}>← {questions.length?"Bosqich":"English Academy"}</button><div className="sa-brand">ENGLISH ACADEMY</div></div>
    {!questions.length ? <>
      <section className="sa-hero"><div className="sa-kicker">{level.audience}</div><h1 className="sa-title">{level.title}</h1><p className="sa-subtitle">Mavzuni o‘rganing, 10 ta mashqni bajaring, so‘ng 30 ta aralash test bilan bilimingizni tekshiring.</p><div className="sa-hero-actions"><button className="sa-action" onClick={()=>start(null)}>30 ta aralash testni boshlash →</button></div>{best!==null&&<p className="sa-subtitle">Eng yaxshi natija: {best}%</p>}</section>
      <section className="sa-section"><div className="sa-grid sa-grid-2">{level.units.map((unit,i)=><article key={unit.title} className="sa-card" style={{display:"grid",gap:12}}><h2 className="sa-level-name">{unit.title}</h2><p className="sa-small">{unit.guide}</p><button className="sa-action" onClick={()=>start(i)}>10 ta mashq →</button></article>)}</div></section>
      <p className="sa-small">Daraja bilimga mos tanlanadi; bu mashqlar rasmiy CEFR sertifikat sinovi emas.</p>
    </>:done?<>
      <section className="sa-hero"><h1 className="sa-title">{correct}/{questions.length} to‘g‘ri</h1><p className="sa-subtitle">Natija: {Math.round(correct/questions.length*100)}%</p><div className="sa-hero-actions"><button className="sa-action" onClick={()=>start(activeUnit)}>Qayta yechish</button><button className="sa-action secondary" onClick={reset}>Mavzularga qaytish</button></div></section>
      <QuizOutcome total={questions.length} answered={answered} correct={correct}/><section className="sa-section"><h2>Xatolar ustida ishlash</h2>{questions.filter(q=>answers[q.id]!==q.answer).length===0?<p>Ajoyib! Barcha javoblar to‘g‘ri.</p>:questions.filter(q=>answers[q.id]!==q.answer).map(q=><article key={q.id} className="sa-card" style={{marginBottom:10}}><strong lang="en">{q.question}</strong><p className="sa-small">Sizning javobingiz: <span lang="en">{q.options[answers[q.id]]??"—"}</span></p><p className="sa-small">To‘g‘ri javob: <strong lang="en">{q.options[q.answer]}</strong></p>{q.explanation&&<p className="sa-small">Izoh: {q.explanation}</p>}</article>)}</section>
    </>:question&&<>
      <section className="sa-test-header"><QuizProgress index={index} total={questions.length} answered={answered} label={level.title}/></section>
      <section className="sa-card" style={{marginTop:16}}><h2 lang="en" className="sa-test-question">{question.question}</h2><div className="sa-options">{question.options.map((option,i)=><button type="button" key={i} aria-pressed={answers[question.id]===i} className={"sa-option "+(answers[question.id]===i?"selected":"")} onClick={()=>setAnswers(prev=>({...prev,[question.id]:i}))}><span className="sa-option-letter">{String.fromCharCode(65+i)}</span><span lang="en">{option}</span>{answers[question.id]===i&&<span className="ml-auto text-primary">✓</span>}</button>)}</div></section>
      <div style={{display:"flex",gap:10,marginTop:16}}><button className="sa-action secondary" disabled={index===0} onClick={()=>setIndex(Math.max(0,index-1))}>← Oldingi</button><button className="sa-action" disabled={answers[question.id]===undefined} onClick={()=>index===questions.length-1?finish():setIndex(Math.min(index+1,questions.length-1))}>{index===questions.length-1?"Yakunlash":"Keyingi →"}</button></div><section className="sa-card mt-3"><QuizNavigator index={index} answered={questions.map(q=>answers[q.id]!==undefined)} onChange={setIndex}/><button type="button" className="platform-secondary mt-3 w-full" onClick={finish}>Testni topshirish</button></section>
    </>}
  </div></main>;
}
