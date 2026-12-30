'use client'
import {useEffect,useRef,useState} from 'react'
import {ArrowRight,History,CheckCircle2,Clock3,ShieldCheck,Target} from 'lucide-react'
import type {Domain,Difficulty,SkillState} from './types'
import {getInitData,getTelegramUser} from '@/lib/telegram'
import {QUESTIONS,DOMAIN_META} from './data'
import {clampDifficulty,domainAccuracy} from './engine'
import Dashboard,{type SessionSummary} from './dashboard'
import LearnMode from './learn-mode'
import TestMode,{type TestResult} from './test-mode'
import ResultMode from './result-mode'
import Leaderboard from './leaderboard'
import Setup,{type TestConfig} from './setup'
import {BackButton,DomainIcon,SectionTitle} from './ui'
import './pisa-premium.css'
const STORAGE_KEY='menejerlik-pisa-progress-v2'
type Progress={totalXp:number;bestLevel:Difficulty;skills:SkillState;completedLessons:string[]}
const DEFAULT_PROGRESS:Progress={totalXp:0,bestLevel:3,skills:{mathematics:0,reading:0,science:0,'problem-solving':0},completedLessons:[]}
type Mode='dashboard'|'setup'|'learn'|'test'|'result'|'leaderboard'|'history'
type RankSession={id:string;initialLevel:Difficulty;remainingMs:number}
const format=new Intl.DateTimeFormat('uz-UZ',{timeZone:'Asia/Tashkent',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
function readProgress(raw:string|null):Progress{
 try{const p=JSON.parse(raw??'null');if(!p||typeof p!=='object')return DEFAULT_PROGRESS
 const skills={...DEFAULT_PROGRESS.skills};for(const d of Object.keys(skills) as Domain[])if(Number.isFinite(p.skills?.[d]))skills[d]=Math.max(0,Math.min(100,Number(p.skills[d])))
 return {totalXp:Number.isFinite(p.totalXp)?Math.max(0,p.totalXp):0,bestLevel:clampDifficulty(Number.isFinite(p.bestLevel)?Math.round(p.bestLevel):3),skills,completedLessons:Array.isArray(p.completedLessons)?p.completedLessons.filter((s:unknown)=>typeof s==='string'):[]}
 }catch{return DEFAULT_PROGRESS}
}
function readHistory(raw:string|null):SessionSummary[]{try{const arr=JSON.parse(raw??'[]');return Array.isArray(arr)?arr.filter((s:SessionSummary)=>s&&typeof s.id==='string'&&Number.isFinite(s.at)&&Number.isFinite(s.correct)&&Number.isFinite(s.total)&&s.total>0&&s.correct>=0&&s.correct<=s.total&&(s.domain===null||Object.hasOwn(DOMAIN_META,s.domain))).slice(0,20):[]}catch{return []}}
export default function PISAAcademy({onBack,onTestActiveChange}:{onBack:()=>void;onTestActiveChange?:(active:boolean)=>void}){
 const [mode,setMode]=useState<Mode>('dashboard'),[domain,setDomain]=useState<Domain|null>(null),[progress,setProgress]=useState(DEFAULT_PROGRESS),[history,setHistory]=useState<SessionSummary[]>([]),[result,setResult]=useState<TestResult|null>(null)
 const [loaded,setLoaded]=useState(false),[authenticated,setAuthenticated]=useState(false),[ranked,setRanked]=useState<RankSession|null>(null),[rankState,setRankState]=useState(''),[starting,setStarting]=useState(false),[error,setError]=useState(''),[config,setConfig]=useState<TestConfig>({ranked:false,level:3,length:8,minutes:15})
 const [historyKey,setHistoryKey]=useState(''),startGuard=useRef<number|null>(null),transition=useRef(0),live=useRef(true),finished=useRef(false),sessionId=useRef('')
 useEffect(()=>{live.current=true;return()=>{live.current=false;transition.current++}},[])
 useEffect(()=>{
  const key=STORAGE_KEY+':history:'+(getTelegramUser()?.id??'guest');setHistoryKey(key);setAuthenticated(!!getInitData())
  try{setProgress(readProgress(localStorage.getItem(STORAGE_KEY)));setHistory(readHistory(localStorage.getItem(key)))}catch{}finally{setLoaded(true)}
 },[])
 useEffect(()=>{if(loaded)try{localStorage.setItem(STORAGE_KEY,JSON.stringify(progress));if(historyKey)localStorage.setItem(historyKey,JSON.stringify(history))}catch{}},[progress,history,historyKey,loaded])
 useEffect(()=>{onTestActiveChange?.(mode==='test');if(mode!=='test')return;const warn=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=''};window.addEventListener('beforeunload',warn);return()=>{window.removeEventListener('beforeunload',warn);onTestActiveChange?.(false)}},[mode,onTestActiveChange])
 function navigate(m:Mode){setMode(m);if(typeof window!=='undefined')window.scrollTo({top:0,behavior:'auto'})}
 function openSetup(d:Domain|null){transition.current++;startGuard.current=null;setStarting(false);setError('');setDomain(d);navigate('setup')}
 async function callRank(body:unknown){
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000)
  try{const r=await fetch('/api/pisa/leaderboard',{method:'POST',headers:{'Content-Type':'application/json','X-Telegram-Init-Data':getInitData()},body:JSON.stringify(body),signal:controller.signal});const data=await r.json();if(!r.ok)throw Error(data.error||'Reyting vaqtincha mavjud emas.');return data}finally{clearTimeout(timeout)}
 }
 async function begin(c:TestConfig){
  if(startGuard.current!==null||!loaded)return
  setStarting(true);setRanked(null);setRankState('');setError('')
  const nonce=++transition.current;startGuard.current=nonce
  try{
   let s:RankSession|null=null
   if(c.ranked){if(!getInitData())throw Error('Telegram orqali telefon raqamini tasdiqlang.');s=await callRank({action:'start',domain,initialLevel:c.level});if(!s||typeof s.id!=='string'||!Number.isFinite(s.initialLevel)||!Number.isFinite(s.remainingMs))throw Error('Reytingli sessiya ochilmadi.')}
   if(!live.current||nonce!==transition.current)return
   sessionId.current=crypto.randomUUID();finished.current=false;setRanked(s);setConfig(c);navigate('test')
  }catch(e){if(live.current&&nonce===transition.current)setError(e instanceof Error?e.message:'Test boshlanmadi. Mustaqil mashqni tanlang.')}
  finally{if(live.current&&nonce===transition.current)setStarting(false);if(startGuard.current===nonce)startGuard.current=null}
 }
 function handleFinish(res:TestResult){
  if(finished.current)return;finished.current=true;setResult(res);navigate('result')
  const id=sessionId.current,correct=res.answers.filter(a=>a.correct).length
  setProgress(p=>({...p,totalXp:p.totalXp+res.sessionXp,bestLevel:clampDifficulty(Math.max(p.bestLevel,res.bestLevel)),skills:{...p.skills,...Object.fromEntries(Object.keys(p.skills).filter(d=>res.answers.some(a=>a.domain===d)).map(d=>[d,domainAccuracy(res.answers,d as Domain)]))}}))
  setHistory(p=>[{id,at:Date.now(),domain:res.domain,domains:[...new Set(res.answers.map(a=>a.domain))],correct,total:res.plannedTotal,xp:res.sessionXp,level:res.bestLevel,ranked:false},...p].slice(0,20))
  if(ranked&&res.answers.length){
   const nonce=transition.current;setRankState('Natija serverda tekshirilmoqda…')
   callRank({action:'finish',id:ranked.id,answers:res.answers.map(a=>({questionId:a.questionId,selected:a.selected,usedHint:!!a.usedHint}))}).then(d=>{if(!live.current)return;setHistory(p=>p.map(h=>h.id===id?{...h,ranked:true,xp:d.xp}:h));if(nonce===transition.current)setRankState('Natija reytingga tasdiqlangan holda saqlandi.')}).catch(e=>{if(live.current&&nonce===transition.current)setRankState('Reytingga saqlanmadi. Natija qurilmada saqlangan. '+(e instanceof Error?e.message:''))})
  }else setRankState('Mustaqil mashq: natija faqat qurilmada saqlangan.')
 }
 let content
 if(!loaded)content=<div className="pisa-card pisa-empty" role="status">Akademiya yuklanmoqda…</div>
 else if(mode==='dashboard')content=<Dashboard onBack={onBack} onLearn={d=>{setDomain(d);navigate('learn')}} onTest={openSetup} onLeaderboard={()=>navigate('leaderboard')} onHistory={()=>navigate('history')} skills={progress.skills} totalXp={progress.totalXp} bestLevel={progress.bestLevel} completedLessons={progress.completedLessons} history={history}/>
 else if(mode==='setup')content=<Setup key={domain??'mixed'} domain={domain} bestLevel={progress.bestLevel} authenticated={authenticated} onBack={()=>{transition.current++;startGuard.current=null;setStarting(false);navigate('dashboard')}} onStart={c=>void begin(c)} busy={starting} error={error}/>
 else if(mode==='leaderboard')content=<Leaderboard currentUserId={null} onBack={()=>navigate('dashboard')}/>
 else if(mode==='learn'&&domain)content=<LearnMode domain={domain} completedLessons={progress.completedLessons} onComplete={(id,xp)=>setProgress(p=>({...p,totalXp:p.totalXp+(p.completedLessons.includes(id)?0:xp),completedLessons:[...new Set([...p.completedLessons,id])]}))} onStartTest={()=>openSetup(domain)} onBack={()=>navigate('dashboard')}/>
 else if(mode==='test')content=<TestMode key={sessionId.current} pool={domain?QUESTIONS.filter(q=>q.domain===domain):QUESTIONS} domain={domain} initialLevel={ranked?.initialLevel??config.level} rankedSeed={ranked?.id} targetLength={config.length} durationSeconds={ranked?Math.floor(ranked.remainingMs/1000):config.minutes*60} onFinish={handleFinish} onExit={()=>navigate('dashboard')}/>
 else if(mode==='result'&&result)content=<ResultMode result={result} rankState={rankState} onRetry={()=>openSetup(result.domain)} onLearn={d=>{setDomain(d);navigate('learn')}} onDashboard={()=>navigate('dashboard')}/>
 else if(mode==='history')content=<section className="pisa-flow"><BackButton onClick={()=>navigate('dashboard')} text="PISA akademiyasi"/><div className="pisa-page-heading"><span className="pisa-icon"><History size={26}/></span><div><h1>Mashqlar tarixi</h1><p>Bu qurilmadagi so‘nggi 20 ta sinov.</p></div></div>{!history.length?<div className="pisa-card pisa-empty"><History size={35}/><h2>Hali natija yo‘q</h2><button className="pisa-btn pisa-btn-primary" onClick={()=>openSetup(null)}>Birinchi test <ArrowRight size={18}/></button></div>:<div className="pisa-card pisa-history-list">{history.map(h=><div className="pisa-history-row" key={h.id}><DomainIcon domain={h.domain}/><div><b>{h.domain?DOMAIN_META[h.domain].short:'Aralash test'}</b><small>{format.format(h.at)} · {h.correct}/{h.total}</small><small className={h.ranked?'pisa-verified':''}>{h.ranked?<ShieldCheck size={13}/>:<Clock3 size={13}/>} {h.ranked?'Tasdiqlangan':'Qurilmada'}</small></div><strong>{Math.round(h.correct*100/h.total)}%</strong></div>)}</div>}<button className="pisa-btn pisa-btn-secondary" onClick={()=>navigate('leaderboard')}>Umumiy reyting <ArrowRight size={18}/></button></section>
 return <div className="pisa-premium">{content}</div>
}
