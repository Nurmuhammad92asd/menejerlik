"use client";
import {useEffect,useState} from "react";
import {STUDENT_EXTRA_BANK,type ExtraTrack,type ExtraQuestion} from "@/lib/student-extra-bank";
function shuffle<T>(arr:T[]):T[]{const result=[...arr];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
export default function StudentExtraPractice({track,onBack}:{track:ExtraTrack;onBack:()=>void}){
 const title=track==="science"?"Tabiiy fanlar":"Olimpiada";
 const groups=STUDENT_EXTRA_BANK[track];
 const [band,setBand]=useState<string|null>(null);
 const [questions,setQuestions]=useState<ExtraQuestion[]>([]);
 const [answers,setAnswers]=useState<Record<string,number>>({});
 const [index,setIndex]=useState(0);
 const [done,setDone]=useState(false);
 const [best,setBest]=useState<Record<string,number>>({});
 const storageKey="student-academy-best-"+track;
 useEffect(()=>{try{const value=JSON.parse(localStorage.getItem(storageKey)??"{}");if(value&&typeof value==="object"&&!Array.isArray(value))setBest(value);}catch{}},[storageKey]);
 const q=questions[index];
 const answered=questions.filter(item=>answers[item.id]!==undefined).length;
 const correct=questions.filter(item=>answers[item.id]===item.correct).length;
 function begin(group:string){setBand(group);setQuestions(shuffle(groups[group]).map(item=>{const mixed=shuffle(item.options.map((label,i)=>({label,correct:i===item.correct})));return {...item,options:mixed.map(o=>o.label),correct:mixed.findIndex(o=>o.correct)}}));setAnswers({});setIndex(0);setDone(false);}
 function finish(){if(!band||!questions.length)return;const pct=Math.round(correct/questions.length*100);const next={...best,[band]:Math.max(best[band]??0,pct)};setBest(next);try{localStorage.setItem(storageKey,JSON.stringify(next));}catch{}setDone(true);}
 function back(){if(!band){onBack();return;}if(!done&&answered>0&&!window.confirm("Joriy test natijasi saqlanmaydi. Chiqasizmi?"))return;setBand(null);setQuestions([]);setAnswers({});setIndex(0);setDone(false);}
 return <div className="sa-lesson-screen">
  <div className="sa-topbar"><div className="sa-brand">{title}</div><button type="button" className="sa-back" onClick={back}>← {band?"Bosqichlar":"Akademiya"}</button></div>
  {!band?<><section className="sa-hero"><h1 className="sa-title">{title}</h1><p className="sa-subtitle">{track==="science"?"Tabiat, biologiya, fizika, kimyo va ilmiy fikrlash.":"Matematika, kombinatorika va mantiqiy masalalar."} Sinfingizga mos bosqichni tanlang.</p></section><div className="sa-grid sa-grid-3">{Object.entries(groups).map(([group,items])=><button key={group} type="button" className="sa-card sa-level" style={{textAlign:"left",color:"inherit"}} onClick={()=>begin(group)}><div className="sa-level-name">{group}-sinflar</div><p className="sa-small">{items.length} ta savol · izohli javoblar</p>{Number.isFinite(best[group])&&<p className="sa-small">Eng yaxshi: {best[group]}%</p>}<span className="sa-badge green">Boshlash →</span></button>)}</div><p className="sa-small">Original tayyorgarlik mashqlari, rasmiy imtihon savollari emas.</p></>:done?<><section className="sa-card sa-result"><h1 className="sa-content-title">{title} · {band}-sinflar</h1><div className="sa-result-score">{Math.round(correct/questions.length*100)}%</div><p>{correct}/{questions.length} to‘g‘ri · {answered-correct} xato · {questions.length-answered} javobsiz</p><div className="sa-test-nav"><button className="sa-action" onClick={()=>begin(band)}>Qayta ishlash</button><button className="sa-action secondary" onClick={back}>Bosqichlar</button></div></section><section className="sa-section"><h2 className="sa-section-title">Javoblar tahlili</h2>{questions.map((item,i)=><details key={item.id} className="sa-card" open={answers[item.id]!==item.correct}><summary style={{cursor:"pointer"}}>{i+1}. {answers[item.id]===item.correct?"✓":"•"} {item.question}</summary><p className="sa-small">Sizning javobingiz: {item.options[answers[item.id]]??"Belgilanmagan"}</p><p><strong>To‘g‘ri javob: {item.options[item.correct]}</strong></p><p className="sa-small">{item.explanation}</p></details>)}</section></>:q?<><div className="sa-test-header"><strong>{index+1}/{questions.length} · {answered} javob</strong><div className="sa-progress"><div style={{width:answered/questions.length*100+"%"}}/></div></div><section className="sa-content-card"><h1 className="sa-test-question">{q.question}</h1><div className="sa-options">{q.options.map((option,i)=><button key={i} type="button" aria-pressed={answers[q.id]===i} className={"sa-option "+(answers[q.id]===i?"selected":"")} onClick={()=>setAnswers(old=>({...old,[q.id]:i}))}><span className="sa-option-letter">{String.fromCharCode(65+i)}</span><span>{option}</span></button>)}</div><div className="sa-test-nav"><button className="sa-action secondary" disabled={index===0} onClick={()=>setIndex(i=>i-1)}>← Oldingi</button><button className="sa-action" disabled={answers[q.id]===undefined} onClick={()=>index===questions.length-1?finish():setIndex(i=>i+1)}>{index===questions.length-1?"Yakunlash":"Keyingi →"}</button></div></section></>:null}
 </div>;
}
