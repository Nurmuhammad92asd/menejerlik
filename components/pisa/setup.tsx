'use client'
import {useState} from 'react'
import {ArrowRight,Clock3,ShieldCheck,Target,BookOpen,SlidersHorizontal,AlertCircle} from 'lucide-react'
import {DOMAIN_META,QUESTIONS,DIFFICULTY_META} from './data'
import type {Domain,Difficulty} from './types'
import {BackButton,DomainIcon,SectionTitle} from './ui'
export type TestConfig={ranked:boolean;level:Difficulty;length:number;minutes:number}
export default function Setup({domain,bestLevel,onBack,onStart,busy,error,authenticated}:{domain:Domain|null;bestLevel:Difficulty;onBack:()=>void;onStart:(c:TestConfig)=>void;busy:boolean;error:string;authenticated:boolean}){
 const [ranked,setRanked]=useState(authenticated),[level,setLevel]=useState<Difficulty>(bestLevel),[length,setLength]=useState(8)
 const count=domain?QUESTIONS.filter(q=>q.domain===domain).length:QUESTIONS.length
 const actual=Math.min(ranked?8:length,count),minutes=ranked?15:length===8?15:length===15?25:45
 return <section className="pisa-flow"><BackButton onClick={onBack} text="PISA akademiyasi"/><div className="pisa-page-heading"><DomainIcon domain={domain} size={29}/><div><h1>{domain?DOMAIN_META[domain].title:'Aralash savodxonlik'}</h1><p>Test parametrlarini tanlang.</p></div></div>
 <div className="pisa-card"><SectionTitle title="Sinov rejimi"/><div className="pisa-mode-grid"><button type="button" aria-pressed={ranked} data-active={ranked} onClick={()=>setRanked(true)} className="pisa-mode"><ShieldCheck size={25}/><b>Reytingli sinov</b><small>Natijani server tekshiradi.</small></button><button type="button" aria-pressed={!ranked} data-active={!ranked} onClick={()=>setRanked(false)} className="pisa-mode"><BookOpen size={25}/><b>Mustaqil mashq</b><small>Qurilmada saqlanadi.</small></button></div>{ranked&&!authenticated&&<div className="pisa-note"><AlertCircle size={18}/><p>Reytingga kirish uchun bot orqali telefon raqamingizni tasdiqlang. Mustaqil mashqni hozir boshlashingiz mumkin.</p></div>}</div>
 <div className="pisa-card"><SectionTitle title="Boshlang‘ich qiyinlik" detail={DIFFICULTY_META[ranked?Math.max(3,level):level].label}/><div className="pisa-level-grid">{Array.from({length:8},(_,i)=>i+1).map(i=><button key={i} type="button" disabled={ranked&&i<3} aria-pressed={(ranked?Math.max(3,level):level)===i} onClick={()=>setLevel(i as Difficulty)}>{i}</button>)}</div><p className="pisa-muted">Savollar javobingizga qarab avtomatik osonlashadi yoki murakkablashadi.</p></div>
 {!ranked&&<div className="pisa-card"><SectionTitle title="Savollar soni"/><div className="pisa-segment">{[8,15,30].filter(n=>n<=count||n===8).map(n=><button key={n} aria-pressed={length===n} onClick={()=>setLength(n)}>{n} ta</button>)}</div></div>}
 <div className="pisa-card pisa-setup-summary"><div><Target size={20}/><b>{actual} savol</b></div><div><Clock3 size={20}/><b>{minutes} daqiqa</b></div><div><SlidersHorizontal size={20}/><b>Moslashuvchan</b></div></div>
 {error&&<div className="pisa-note pisa-note-error" role="alert"><AlertCircle size={19}/><p>{error}</p></div>}
 <button className="pisa-btn pisa-btn-primary pisa-large" disabled={busy||!actual||(ranked&&!authenticated)} onClick={()=>onStart({ranked,level:Math.max(ranked?3:1,level) as Difficulty,length:actual,minutes})}>{busy?'Sinov tayyorlanmoqda…':'Testni boshlash'}<ArrowRight size={20}/></button>
 </section>
}
