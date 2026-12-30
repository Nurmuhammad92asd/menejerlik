'use client'
import { ClipboardList, BrainCircuit, BookOpen, Radio, ChartNoAxesCombined, UserRound, School, Baby, Wrench, ChevronRight, GraduationCap, Presentation, Brain, Calculator, Award, LayoutGrid, Clock3, CalendarDays, Trophy, ListChecks, Layers3, ArrowUpRight, Search } from 'lucide-react'
import { IMTIHON_TESTLARI, takeExamQuestions } from '@/lib/imtihon-testlari'
import {useState,useEffect,useMemo,useRef,type ReactNode} from 'react'
import {CATEGORIES,PRESCHOOL_CATEGORIES,TECHNICAL_CATEGORIES,getTopicQuestions,type Question} from '@/lib/quiz-data'
import {getStructuredQuestions,type PracticeFormat} from '@/lib/structured-practice'
import {MATERIAL_MODULES,type MaterialFile,type MaterialTopic,type MaterialModule} from '@/lib/material-catalog'
import {getTelegramUser,getInitData,getWebApp} from '@/lib/telegram'
import {useHistory} from '@/hooks/use-history'
import {learningSummary,normalizeReviewQueue,updateReviewQueue,isReviewQuestion,normalizeSkillEvidence,updateSkillEvidence,summarizeSkills,chooseFocus,type SkillEvidence,type SkillSummary,type StudyAttempt,type ReviewQuestion} from '@/lib/learning-progress'
import dynamic from 'next/dynamic'
import RankedSyncNotice from '@/components/ranked-sync-notice'
import MttCourseMaterials from '@/components/mtt-course-materials'
import TechnicalCourseMaterials from '@/components/technical-course-materials'

const PersonalCabinet=dynamic(()=>import('@/components/personal-cabinet'),{loading:()=> <div className="platform-card p-4">Yuklanmoqda…</div>})
type Sector='school'|'preschool'|'technical'
type Tab='tests'|'mentor'|'materials'|'live'|'results'|'profile'
type Q=Pick<Question,'id'|'question'|'options'> & Partial<Pick<Question,'answer'|'explanation'|'topicId'|'level'>>
type Session={title:string;categoryId?:string;questions:Q[];minutes:number;kind:'practice'|'daily'|'live'|'review';challengeId?:string;end?:number}
type Result={correct:number;total:number;duration:number;answers:Record<string,number>;questions:Q[];title:string;isReview?:boolean}
const sectors={school:'Maktab direktorlari',preschool:'MTT direktorlari',technical:'Texnikum boshqaruvi'}
const institutionNames:Record<Sector,string>={school:'Maktab',preschool:'Maktabgacha ta’lim',technical:'Texnikum'}
const sectorCards=[{id:'school',Icon:School,description:'O‘quvchilar, o‘qituvchilar va direktorlar',tone:'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'},{id:'preschool',Icon:Baby,description:'Mudiralar, tarbiyachilar va hamshiralar uchun kasbiy mashqlar',tone:'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'},{id:'technical',Icon:Wrench,description:'Texnikum boshqaruvi, darslar va kasbiy sinovlar',tone:'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'}] as const
const tabs = [['tests','Sinovlar',ClipboardList],['mentor','Murabbiy',BrainCircuit],['materials','Darslar',BookOpen],['live','Jonli test',Radio],['results','Natijalar',ChartNoAxesCombined],['profile','Profil',UserRound]] as const
const exams=[{title:'Tezkor sinov',n:10,min:20},{title:'20 savollik marafon',n:20,min:40},{title:'Imtihon mashqi',n:30,min:80}]
const isoDate=(time=Date.now())=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tashkent',year:'numeric',month:'2-digit',day:'2-digit'}).format(time)
const storageKey=(key:string)=>'menejerlik-hub-'+(getTelegramUser()?.id??'guest')+'-'+key
function read<T>(key:string,fallback:T):T{try{return JSON.parse(localStorage.getItem(storageKey(key))||'null')??fallback}catch{return fallback}}
function save(key:string,value:unknown){try{localStorage.setItem(storageKey(key),JSON.stringify(value))}catch{}}
function QuestionStem({text,compact=false}:{text:string;compact?:boolean}){
 // Put in-text enumerations on separate rows, without changing the question content.
 const marker=/(?:^|\s)([1-9]\d?[.)]|[A-F][.)])(?=\s|[A-Za-zʻ‘’])/g
 const matches=[...text.matchAll(marker)]
 const formatted=matches.length>=2?text.replace(/[ \t]+(?=(?:[1-9]\d?[.)]|[A-F][.)])(?=\s|[A-Za-zʻ‘’]))/g,'\n'):text
 const lines=formatted.split(/\r?\n/).map(s=>s.trim()).filter(Boolean)
 return <div className="space-y-2 break-words">{lines.map((line,i)=>{
  const item=line.match(/^([1-9]\d?[.)]|[A-F][.)])\s*(.+)$/)
  return item?<div key={i} className="flex items-start gap-3 rounded-lg bg-muted px-3 py-2"><span className="shrink-0 w-8 pt-0.5 text-center rounded font-semibold text-primary">{item[1]}</span><span className="flex-1 text-base leading-relaxed font-normal">{item[2]}</span></div>:<p key={i} className={(compact?'text-base':'text-lg')+' font-semibold leading-relaxed'}>{line}</p>
 })}</div>
}
function sample<T>(arr:T[],n:number){const a=[...arr];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)}
function unique(q:Q[]){return [...new Map(q.filter(x=>x.options?.length>=2).map(x=>[x.id,x])).values()]}
const panel='platform-card p-4'
const clickable=panel+' platform-card-button disabled:opacity-50 min-h-11'
function ServiceTile({Icon,title,description,onClick,tone='bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'}:{Icon:typeof School;title:string;description:string;onClick:()=>void;tone?:string}){return <button type="button" onClick={onClick} className={clickable+' directory-tile flex min-w-0 w-full flex-col items-start gap-2 text-left'}><span className={'directory-icon grid size-11 place-items-center rounded-xl '+tone}><Icon size={23}/></span><span className="flex w-full items-center gap-1 font-bold"><span className="min-w-0 flex-1">{title}</span><ArrowUpRight size={15} className="shrink-0 text-muted-foreground"/></span><span className="text-sm leading-relaxed text-muted-foreground">{description}</span></button>}
const action='platform-action'
const secondary='platform-secondary'
function Section({title,children}:{title:string;children:ReactNode}){return <section className="learning-section space-y-3"><h2 className="section-heading text-lg font-bold">{title}</h2>{children}</section>}
function EmptyNotice({title,description}:{title:string;description?:string}){return <div className="platform-card p-6 text-center"><BookOpen className="mx-auto mb-3 text-primary" size={26}/><p className="font-semibold">{title}</p>{description&&<p className="mt-1 text-sm text-muted-foreground">{description}</p>}</div>}
const searchable=(s:string)=>s.toLocaleLowerCase('uz').replace(/[ʻ’‘'`ʼ]/g,'').replace(/ş/g,'sh').replace(/ç/g,'ch').replace(/ğ/g,'g').replace(/ö/g,'o').trim()
function StudyActivity({attempts,now,onPractice}:{attempts:readonly StudyAttempt[];now:number;onPractice?:()=>void}){
 const s=learningSummary(attempts,now)
 return <section className="platform-card activity-card p-4 sm:p-5 space-y-4"><div className="flex items-center gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-primary"><CalendarDays size={24}/></span><div className="min-w-0 flex-1"><h2 className="text-lg font-bold">O‘qish faolligim</h2><p className="text-xs text-muted-foreground">Oxirgi 7 kun · saqlangan testlar</p></div></div><div className="grid grid-cols-3 gap-2 text-center">{[['Faol kun',s.activeDays+'/7'],['Sinov',s.count],['Aniqlik',s.accuracy===null?'—':s.accuracy+'%']].map(([label,value])=><div className="rounded-xl bg-muted p-2.5" key={label}><b className="block text-lg tabular-nums">{value}</b><small className="text-muted-foreground">{label}</small></div>)}</div><div className="grid grid-cols-7 gap-1.5">{s.days.map(d=><div key={d.date} title={d.date+': '+d.count+' ta sinov'} className={'rounded-xl py-2 text-center text-xs '+(d.count?'bg-primary text-primary-foreground':'bg-muted text-muted-foreground')}><b className="block">{d.date.slice(-2)}</b><span>{d.count?'✓':'·'}</span></div>)}</div><div className="flex items-center justify-between gap-3"><div><b className="text-sm">Bugungi maqsad: 1 ta sinov</b><p className="text-xs text-muted-foreground">{s.todayCount?'Bajarildi!':'Bugun hali sinov tugatilmagan'}</p></div>{!s.todayCount&&onPractice&&<button type="button" className={secondary+' shrink-0'} onClick={onPractice}>Mashq qilish</button>}</div><div className="inner-progress" role="progressbar" aria-label="Bugungi maqsad" aria-valuemin={0} aria-valuemax={1} aria-valuenow={s.todayCount?1:0}><div style={{width:s.todayCount?'100%':'0%'}}/></div></section>
}
function SkillRows({skills,names,onPractice,available}:{skills:SkillSummary[];names:Map<string,string>;onPractice?:(topic:string)=>void;available?:Set<string>}){
 return <div className="space-y-2">{skills.map(s=><div key={s.topic} className="platform-card p-3.5 space-y-2"><div className="flex gap-2 items-start"><div className="flex-1 min-w-0"><b className="block break-words">{names.get(s.topic)??'Aralash mavzular'}</b><p className="text-xs text-muted-foreground">{s.correct}/{s.total} to‘g‘ri · {s.total<5?'Ma’lumot kam':s.accuracy>=80?'Yaxshi natija':s.accuracy>=60?'Mustahkamlash kerak':'Ko‘proq mashq kerak'}{s.unanswered?' · '+s.unanswered+' javobsiz':''}</p></div><b className="tabular-nums text-primary">{s.accuracy}%</b></div><div className="inner-progress" role="progressbar" aria-label={(names.get(s.topic)??'Aralash mavzular')+' aniqligi'} aria-valuemin={0} aria-valuemax={100} aria-valuenow={s.accuracy}><div style={{width:s.accuracy+'%'}}/></div>{onPractice&&available?.has(s.topic)&&<button type="button" className={secondary+' w-full'} onClick={()=>onPractice(s.topic)}>Shu mavzuni mashq qilish</button>}</div>)}</div>
}
function SearchField({value,onChange,placeholder}:{value:string;onChange:(s:string)=>void;placeholder:string}){return <div className="platform-card platform-search flex items-center gap-3 px-3 py-2"><Search size={21} aria-hidden="true"/><input aria-label={placeholder} placeholder={placeholder} value={value} onChange={e=>onChange(e.target.value)} className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm"/>{value&&<button type="button" aria-label="Qidiruvni tozalash" onClick={()=>onChange('')} className="shrink-0 rounded-lg bg-muted px-3 py-2 text-sm">Tozalash</button>}</div>}
function ContentRow({number,title,meta,onClick,disabled=false}:{number?:string;title:string;meta:string;onClick:()=>void;disabled?:boolean}){return <button type="button" disabled={disabled} className={clickable+' flex w-full items-center gap-3 text-left'} onClick={onClick}><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-primary font-bold text-sm">{number??<BookOpen size={20}/>}</span><span className="min-w-0 flex-1"><span className="block font-semibold leading-snug break-words">{title}</span><span className="mt-1 block text-sm text-muted-foreground">{meta}</span></span><ChevronRight className="shrink-0 text-muted-foreground" size={18}/></button>}
function MaterialList({files,folder,onPreview}:{files:MaterialFile[];folder:string;onPreview:(file:MaterialFile)=>void}){
 if(!files.length)return <EmptyNotice title="Materiallar hali yuklanmagan" description="Manba papkasidan mavjud darslarni ko‘rishingiz mumkin."/>
 return <div className="space-y-2">{files.map((f,i)=><div className="platform-card flex items-center gap-3 p-3" key={f.url??i}><span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-primary"><BookOpen size={20}/></span><div className="min-w-0 flex-1 break-words text-sm font-semibold">{f.title.replace(/^Копия\s+/i,'')}<span className="block mt-1 text-xs font-normal text-muted-foreground">{f.mime==='application/pdf'?'PDF hujjat':'Dars materiali'}</span></div>{f.url?<button type="button" className="platform-secondary shrink-0 text-sm" onClick={()=>onPreview(f)}>Ochish</button>:<a href={folder} target="_blank" rel="noreferrer" className="platform-link shrink-0 text-sm">Papka</a>}</div>)}</div>
}
function Breadcrumb({items}:{items:{name:string;onClick?:()=>void}[]}){return <nav aria-label="Sahifa yo‘li" className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">{items.map((item,i)=><span key={i} className="flex min-w-0 items-center gap-2">{i>0&&<ChevronRight size={14} className="shrink-0"/>}{item.onClick?<button type="button" onClick={item.onClick} className="platform-link text-left break-words">{item.name}</button>:<span aria-current="page" className="font-medium break-words">{item.name}</span>}</span>)}</nav>}


export function MenejerlikHub({homeRequest=0,directorySector,onDirectorySectorChange,onTeacher,onMttTeacher,onNurse,onAI,onRanking,onLegacy,onSlides,onStudent,onPisa,onLogic,onPresident,onOlympiad,onSchoolRanking}:{homeRequest?:number;directorySector:Sector|null;onDirectorySectorChange:(sector:Sector|null)=>void;onTeacher?:()=>void;onMttTeacher?:()=>void;onNurse:()=>void;onAI:()=>void;onRanking:()=>void;onLegacy:()=>void;onSlides:()=>void;onStudent:()=>void;onPisa:()=>void;onLogic:()=>void;onPresident:()=>void;onOlympiad:()=>void;onSchoolRanking:()=>void}){
 const history=useHistory()
 const [lastSector,setLastSector]=useState<Sector|null>(null)
 const [sector,setSector]=useState<Sector|null>(null),[ready,setReady]=useState(false),[tab,setTab]=useState<Tab>('tests')
 const [gate,setGate]=useState<'checking'|'ok'|'phone'|'error'>('checking')
 const [registration,setRegistration]=useState<{status:'checking'|'registered'|'unregistered'|'unavailable';school?:string}>({status:'checking'})
 const [daily,setDaily]=useState<Record<string,{correct:boolean}>>({})
 const [module,setModule]=useState<MaterialModule|null>(null),[topic,setTopic]=useState<MaterialTopic|null>(null),[preview,setPreview]=useState<MaterialFile|null>(null)
 const [review,setReview]=useState<'wrong'|'all'>('wrong')
 const [reviewQueue,setReviewQueue]=useState<Q[]>([])
 const [evidence,setEvidence]=useState<SkillEvidence[]>([])
 const [homeQuery,setHomeQuery]=useState(''),[cabinetOpen,setCabinetOpen]=useState(false)
 const [query,setQuery]=useState(''),[session,setSession]=useState<Session|null>(null),[result,setResult]=useState<Result|null>(null)
 const [answers,setAnswers]=useState<Record<string,number>>({}),[idx,setIdx]=useState(0),[deadline,setDeadline]=useState(0),[now,setNow]=useState(Date.now()),[busy,setBusy]=useState(false),[error,setError]=useState('')
 const started=useRef(0),finishing=useRef(false),didLaunch=useRef(false),seenHomeRequest=useRef(homeRequest)
 const today=isoDate(now)
 const groups=sector==='preschool'?PRESCHOOL_CATEGORIES:sector==='technical'?TECHNICAL_CATEGORIES:CATEGORIES.filter(c=>c.id!=='matematika')
 const schoolPool=useMemo(()=>getStructuredQuestions(),[])
 const pool=useMemo(()=>sector==='school'||!sector?schoolPool:unique((sector==='preschool'?PRESCHOOL_CATEGORIES:TECHNICAL_CATEGORIES).flatMap(c=>c.topics.flatMap(t=>getTopicQuestions(t)))),[sector,schoolPool])
 const topicNames=useMemo(()=>new Map<string,string>(sector==='school'||!sector?MATERIAL_MODULES.flatMap(m=>m.topics.map(t=>[t.quizId,t.title] as [string,string])):(sector==='preschool'?PRESCHOOL_CATEGORIES:TECHNICAL_CATEGORIES).flatMap(g=>g.topics.map(t=>[t.id,t.title] as [string,string]))),[sector])
 const topicOf=(q:ReviewQuestion)=>{const id=(q as Q).topicId;return id&&topicNames.has(id)?id:'other'}
 const availableTopics=useMemo(()=>new Set(pool.map(q=>q.topicId??'').filter(id=>topicNames.has(id))),[pool,topicNames])
 const skills=useMemo(()=>summarizeSkills(evidence),[evidence])
 const focus=chooseFocus(skills,availableTopics)
 const sectorHistory=history.history.filter(a=>a.direction===sector)
 const sectorStats={count:sectorHistory.length,average:sectorHistory.length?Math.round(sectorHistory.reduce((sum,a)=>sum+a.correct/Math.max(1,a.total)*100,0)/sectorHistory.length):0,best:sectorHistory.length?Math.max(...[...sectorHistory].sort((a,b)=>b.at-a.at).map(a=>Math.round(a.correct/Math.max(1,a.total)*100))):0}
 const unassignedHistory=history.history.filter(a=>!a.direction)
 const streak=useMemo(()=>{let n=0;let d=Date.parse(today+'T12:00:00Z');if(!daily[isoDate(d)])d-=86400000;while(daily[isoDate(d)]){n++;d-=86400000}return n},[daily,today])
 function choose(s:Sector){onDirectorySectorChange(s);setSector(s);setLastSector(s);save('sector',s);setDaily(read('daily:'+s,{}));setReviewQueue(normalizeReviewQueue(read('review:'+s,[])));setEvidence(normalizeSkillEvidence(read('skills:'+s,[])));navigate('tests')}
 function openDirectory(){setSector(null);setHomeQuery('');navigate('tests');window.scrollTo({top:0,behavior:'auto'})}
 function navigate(t:Tab){setTab(t);setModule(null);setTopic(null);setPreview(null);setQuery('');setResult(null);setError('');window.scrollTo({top:0,behavior:'auto'})}
 async function checkAccess(){
  const data=getInitData();if(!data){setGate('ok');return}
  setGate('checking')
  try{const r=await fetch('/api/access',{headers:{'X-Telegram-Init-Data':data}});const j=await r.json();setGate(!r.ok?'error':j.access?.phoneVerified?'ok':'phone')}catch{setGate('error')}
 }
 useEffect(()=>{const s=read<Sector|null>('sector',null);if(s&&Object.hasOwn(sectors,s))setLastSector(s);setReady(true);void checkAccess()},[])
 useEffect(()=>{if(seenHomeRequest.current===homeRequest)return;seenHomeRequest.current=homeRequest;if(busy)return;if(session&&!confirm('Sinovni yakunlamasdan chiqasizmi?'))return;setSession(null);setResult(null);setCabinetOpen(false);onDirectorySectorChange(null);openDirectory()},[homeRequest])
 useEffect(()=>{
  if(!ready||sector)return
  if(gate==='checking')return
  if(gate==='phone'){setRegistration({status:'unregistered'});return}
  if(gate==='error'){setRegistration({status:'unavailable'});return}
  const data=getInitData()
  if(!data){setRegistration({status:'unregistered'});return}
  let active=true
  setRegistration({status:'checking'})
  fetch('/api/school-ranking?scope=school&level=region',{cache:'no-store',headers:{'X-Telegram-Init-Data':data}}).then(async r=>{
   const j=await r.json();if(!r.ok||!j.authenticated)throw Error('Profilni tekshirib bo‘lmadi')
   if(active)setRegistration(j.member&&typeof j.member.school==='string'?{status:'registered',school:j.member.school}:{status:'unregistered'})
  }).catch(()=>{if(active)setRegistration({status:'unavailable'})})
  return()=>{active=false}
 },[ready,sector,gate])
 const timerActive=Boolean(session)
 useEffect(()=>{setNow(Date.now());const t=setInterval(()=>setNow(Date.now()),timerActive?1000:60000);return()=>clearInterval(t)},[timerActive])
 useEffect(()=>{if(!ready||didLaunch.current)return;didLaunch.current=true;const start=String(getWebApp()?.initDataUnsafe?.start_param??'');if(start.startsWith('challenge=')){choose('school');setTab('live');void startLive(start.slice(10))}},[ready])
 function begin(s:Session){
  if(s.kind!=='live'){
   const questions=s.questions.filter(q=>q.question?.trim()&&q.options.length===4&&Number.isInteger(q.answer)&&(q.answer??-1)>=0&&(q.answer??-1)<q.options.length).map(q=>{
    const shuffled=sample(q.options.map((value,index)=>({value,index})),q.options.length)
    return {...q,options:shuffled.map(x=>x.value),answer:shuffled.findIndex(x=>x.index===q.answer)}
   })
   s={...s,questions}
  }
  if(!s.questions.length){setError('Bu mavzuda hozircha savol mavjud emas. Dars materialini o‘qing.');return}
  finishing.current=false;started.current=Date.now();setNow(started.current);setDeadline(s.end??started.current+s.minutes*60000);setSession(s);setAnswers({});setIdx(0);setReview('wrong');setResult(null);setError('')
 }
 function examCount(e:typeof exams[number]){return sector==='school'&&e.n===30?30:Math.min(e.n,pool.length)}
 function startExam(e:typeof exams[number]){const photo=sector==='school'&&e.n===30;begin({title:photo?'Imtihon testlari':e.n===30?'Yakuniy sinov':e.title,categoryId:photo?'director-exam':sector??'school',questions:photo?takeExamQuestions(30,String(getTelegramUser()?.id??'guest')):sample(pool,examCount(e)),minutes:e.min,kind:'practice'})}
 type TopicMode=PracticeFormat|'mixed'
 const formats:PracticeFormat[]=['matching','sequence','case']
 const topicModes:{id:TopicMode;label:string}[]=[
  {id:'matching',label:'Moslashtirish'},
  {id:'sequence',label:'Ketma-ketlik'},
  {id:'case',label:'Vaziyatli va tahliliy'},
  {id:'mixed',label:'Aralash'}
 ]
 function topicPool(t:MaterialTopic,mode:TopicMode){
  return getStructuredQuestions(t.quizId,mode==='mixed'?undefined:mode)
 }
 function startTopic(t:MaterialTopic,mode:TopicMode='mixed'){
  const all=topicPool(t,mode)
  let questions=sample(all,30)
  if(mode==='mixed'){
   const picked=formats.flatMap(m=>sample(topicPool(t,m),10))
   const ids=new Set(picked.map(q=>q.id))
   questions=sample([...picked,...sample(all.filter(q=>!ids.has(q.id)),Math.max(0,30-picked.length))],30)
  }
  begin({title:t.title+' — '+(topicModes.find(m=>m.id===mode)?.label??'Aralash'),questions,minutes:40,kind:'practice'})
 }
 function startAdvanced(){
  // One of each question format per module; favour more complex stems.
  const questions=MATERIAL_MODULES.flatMap(m=>formats.flatMap(format=>{
   const ids=new Set(m.topics.map(t=>t.quizId))
   const candidates=getStructuredQuestions(undefined,format).filter(q=>ids.has(q.topicId??''))
   const ranked=[...candidates].sort((a,b)=>b.question.length-a.question.length)
   return sample(ranked.slice(0,Math.max(2,Math.ceil(ranked.length/2))),1)
  }))
  begin({title:'Yakuniy murakkab aralash sinov',questions:sample(questions,30),minutes:80,kind:'practice'})
 }
 function startFocus(topicId:string){const candidates=pool.filter(q=>q.topicId===topicId&&isReviewQuestion(q));const seen=new Map(evidence.filter(e=>e.topic===topicId).map(e=>[e.id,e]));const wrong=sample(candidates.filter(q=>seen.has(q.id)&&!seen.get(q.id)?.correct),5);const fresh=sample(candidates.filter(q=>!seen.has(q.id)),10-wrong.length);const picked=new Set([...wrong,...fresh].map(q=>q.id));const rest=sample(candidates.filter(q=>!picked.has(q.id)),10-wrong.length-fresh.length);const questions=unique([...wrong,...fresh,...rest]);if(questions.length)begin({title:'Mavzu mashqi: '+(topicNames.get(topicId)??'Takrorlash'),questions,minutes:Math.max(10,questions.length*2),kind:'review'})}
 function startReview(questions:Q[]=reviewQueue){const picked=questions.filter(isReviewQuestion).slice(0,15);if(picked.length)begin({title:'Xatolar ustida ishlash',questions:picked,minutes:Math.max(5,picked.length*2),kind:'review'})}
 function startDaily(){if(daily[today])return;const n=Number(today.replace(/-/g,''))%Math.max(pool.length,1);begin({title:'Kunlik bilim mashqi',questions:pool.slice(n,n+1),minutes:10,kind:'daily'})}
 async function startLive(provided?:string){
  setBusy(true);setError('')
  try{let data=getInitData();if(!data)throw Error('Jonli test uchun Telegram bot orqali kiring.');let hour=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tashkent',hour:'2-digit',hourCycle:'h23'}).format(new Date());let id=provided||('daily-'+isoDate()+'-'+hour);let r=await fetch('/api/challenge?id='+encodeURIComponent(id),{headers:{'X-Telegram-Init-Data':data}});let j=await r.json();if(!r.ok||!j.questions?.length)throw Error(j.error||'Hozir faol jonli test mavjud emas.');begin({title:'Soatlik jonli bilim sinovi',questions:j.questions.map((q:any)=>({...q,question:q.question??q.text})),minutes:50,kind:'live',challengeId:id,end:j.challenge.endAt})}catch(e){setError(e instanceof Error?e.message:'Ulanishda xatolik')}finally{setBusy(false)}
 }
 async function finish(){
  if(!session||finishing.current)return;if(session.kind==='daily'&&!Object.keys(answers).length){if(Date.now()>=deadline){setSession(null);setError('Vaqt tugadi. Kunlik savolni qayta ishlang.')}return;}finishing.current=true;setBusy(true);setError('')
  const duration=Math.max(0,Math.round((Date.now()-started.current)/1000))
  let correct=session.questions.filter(q=>answers[q.id]===q.answer&&Number.isInteger(q.answer)).length,total=session.questions.length
  try{
   if(session.kind==='live'){const r=await fetch('/api/challenge/result',{method:'POST',headers:{'Content-Type':'application/json','X-Telegram-Init-Data':getInitData()},body:JSON.stringify({challengeId:session.challengeId,answers,durationSeconds:duration})});const j=await r.json();if(!r.ok||!j.result)throw Error(j.error||'Natija yuborilmadi');correct=j.result.correctAnswers;total=j.result.totalQuestions}
   if(session.kind==='daily'){const next={...daily,[today]:{correct:correct===total}};setDaily(next);save('daily:'+(sector??'school'),next)}
   if(session.kind!=='live'&&session.kind!=='review'&&getInitData()){
    try{const r=await fetch('/api/practice-result',{method:'POST',headers:{'Content-Type':'application/json','X-Telegram-Init-Data':getInitData()},body:JSON.stringify({categoryId:session.categoryId??sector??'school',answers:session.questions.map(q=>({id:q.id,option:q.options[answers[q.id]]??null})),durationSec:duration})});if(!r.ok)throw Error('Reytingga yuborilmadi')}catch{setError('Natija qurilmada saqlandi; umumiy reytingga yuborilmadi.')}
   }
   if(session.kind!=='live'&&sector){const next=updateReviewQueue(reviewQueue,session.questions,answers);setReviewQueue(next);save('review:'+sector,next);const updated=updateSkillEvidence(evidence,session.questions,answers,topicOf);setEvidence(updated);save('skills:'+sector,updated)}
   if(session.kind!=='review')await history.addAttempt({id:crypto.randomUUID(),categoryId:session.kind==='live'?'Jonli test':session.kind==='daily'?'Kunlik savol':session.title,direction:session.kind==='live'?'school':sector??'school',correct,total,durationSec:duration,at:Date.now()})
   setResult({correct,total,duration,answers,questions:session.questions,title:session.title,isReview:session.kind==='review'});setSession(null)
  }catch(e){setError(e instanceof Error?e.message:'Natijani saqlashda xatolik');finishing.current=Boolean(session.kind==='live'&&Date.now()>=deadline-3000)}finally{setBusy(false)}
 }
 useEffect(()=>{if(session&&now>=deadline-(session.kind==='live'?3000:0)&&!finishing.current&&!busy)void finish()},[now,deadline,session,busy])
 const current=session?.questions[idx]
 const remaining=Math.max(0,Math.ceil((deadline-now)/1000))
 if(!ready)return <div className={panel}>Yuklanmoqda…</div>

 const openCertificate=()=>{const url='https://t.me/topmenejerbot?start=certificates';const web=getWebApp() as (ReturnType<typeof getWebApp>&{openTelegramLink?:(url:string)=>void});if(web?.openTelegramLink)web.openTelegramLink(url);else window.open(url,'_blank','noopener,noreferrer')}
 const openTeacher=onTeacher??onLegacy,openMttTeacher=onMttTeacher??onLegacy
 function openCabinet(){setCabinetOpen(true);window.scrollTo({top:0,behavior:'auto'})}
 function practiceFromCabinet(direction:string){setCabinetOpen(false);if(direction==='teacher'){onDirectorySectorChange('school');openTeacher()}else if(direction==='mtt-teacher'){onDirectorySectorChange('preschool');openMttTeacher()}else if(direction==='school'||direction==='preschool'||direction==='technical'){choose(direction)}else{onDirectorySectorChange('school');onStudent()}}
 const services=[
  {title:'O‘quvchilar akademiyasi',meta:'1–11-sinf · Matematika, fanlar va testlar',keywords:'maktab oquvchi matematika algebra geometriya fizika kimyo biologiya tarix ingliz tili ona tili sinf',open:onStudent},
  {title:'Maktab o‘qituvchilari',meta:'Fanlar bo‘yicha toifa attestatsiyasi',keywords:'oqituvchi pedagog toifa attestatsiya malaka fan',open:openTeacher},
  {title:'MTT pedagoglari',meta:'Tarbiyachi, psixolog va boshqa pedagoglar',keywords:'mtt tarbiyachi bogcha psixolog logoped musiqa attestatsiya 400',open:openMttTeacher},
  {title:'Shaxsiy kabinet',meta:'Test tarixi, guruh natijalari va rivojlanish',keywords:'profil kabinet natija tarix xatolar statistika',open:openCabinet},
  {title:'Sertifikatlarim',meta:'Yuqori natijalar uchun sertifikatlarni olish',keywords:'sertifikat diplom qr natija olish',open:openCertificate},
  {title:'Maktab direktorlari',meta:'Boshqaruv, menejerlik va imtihonlar',keywords:'direktor rahbar menejment menejer maktab',open:()=>choose('school')},
  {title:'Maktabgacha ta’lim',meta:'Mudiralar va tarbiyachilar uchun',keywords:'mtt bogcha maktabgacha tarbiyachi mudira',open:()=>choose('preschool')},
  {title:'MTT hamshiralari',meta:'Hamshiralar uchun kasbiy testlar',keywords:'hamshira tibbiyot mtt bogcha',open:onNurse},
  {title:'Texnikum',meta:'Professional ta’lim va boshqaruv',keywords:'texnikum tehnikum kasb professional rahbar',open:()=>choose('technical')},
  {title:'PISA',meta:'Amaliy savodxonlik testlari',keywords:'pisa savodxonlik matematika',open:onPisa},
  {title:'Mantiq va IQ',meta:'Tahliliy fikrlash mashqlari',keywords:'mantiq iq aql intellekt',open:onLogic},
  {title:'Prezident maktabi',meta:'Kirish imtihoni mashqlari',keywords:'prezident maktab imtihon',open:onPresident},
  {title:'Respublika onlayn olimpiadasi',meta:'Bellashuv, sertifikat va diplom',keywords:'olimpiada musobaqa tanlov sertifikat diplom',open:onOlympiad},
  {title:'Reyting',meta:'Yo‘nalishlar bo‘yicha natijalar',keywords:'reyting natija ball statistika',open:onRanking},
  {title:'Muassasam va ro‘yxatdan o‘tish',meta:'Hudud va muassasa reytingi',keywords:'profil royxat registratsiya viloyat tuman muassasa maktab',open:onSchoolRanking},
  {title:'AI yordamchi',meta:'Savollar va tushuntirishlar',keywords:'ai suniy intellekt chat yordamchi tushuntirish',open:onAI},
  {title:'Taqdimot yaratish',meta:'Slaydlar tayyorlash',keywords:'taqdimot prezentatsiya slayd powerpoint',open:onSlides},
 ]
 const searchTerms=searchable(homeQuery).split(/\s+/).filter(Boolean)
 const serviceScopes:Record<string,Sector>={'O‘quvchilar akademiyasi':'school','Maktab o‘qituvchilari':'school','MTT pedagoglari':'preschool','Maktab direktorlari':'school','Maktabgacha ta’lim':'preschool','MTT hamshiralari':'preschool','Texnikum':'technical','PISA':'school','Mantiq va IQ':'school','Prezident maktabi':'school','Respublika onlayn olimpiadasi':'school'}
 const searchResults=searchTerms.length?services.filter(service=>(!directorySector||serviceScopes[service.title]===directorySector||['Reyting','Muassasam va ro‘yxatdan o‘tish','Sertifikatlarim','Shaxsiy kabinet'].includes(service.title))&&searchTerms.every(term=>searchable(service.title+' '+service.meta+' '+service.keywords).includes(term))):[]
 if(cabinetOpen)return <PersonalCabinet onBack={()=>setCabinetOpen(false)} onProfile={onSchoolRanking} onCertificate={openCertificate} onRanking={onRanking} onPractice={practiceFromCabinet}/>
 if(!sector&&!session&&!result)return <section className="hub-directory">
  <div className="brand-hero directory-lead">
    <div className="directory-intro">{directorySector&&<button type="button" className="mb-3 text-sm font-semibold text-white" onClick={()=>{onDirectorySectorChange(null);setHomeQuery('')}}>← Barcha muassasalar</button>}<h1>{directorySector?institutionNames[directorySector]:'Ta’lim muassasasini tanlang'}</h1><p className="hero-muted">{directorySector?'Kerakli bo‘limni tanlang.':'Maktab, maktabgacha ta’lim yoki texnikum.'}</p></div>
  </div>
  <div className="space-y-3"><SearchField value={homeQuery} onChange={setHomeQuery} placeholder={directorySector?'Bo‘lim qidirish…':'Xizmat qidirish…'}/>{searchTerms.length>0&&<div className="space-y-2" aria-live="polite"><p className="text-sm font-medium text-muted-foreground">{searchResults.length} ta mos bo‘lim</p>{searchResults.length?searchResults.map(service=><ContentRow key={service.title} title={service.title} meta={service.meta} onClick={()=>{setHomeQuery('');if(serviceScopes[service.title])onDirectorySectorChange(serviceScopes[service.title]);service.open()}}/>):<EmptyNotice title="Mos bo‘lim topilmadi" description="Boshqa so‘z bilan qidiring."/>}</div>}</div>
  <RankedSyncNotice/>
  {!searchTerms.length&&<>
  {!directorySector?<>
    <Section title="Ta’lim yo‘nalishlari"><div className="directory-sectors">{sectorCards.map(({id,Icon,description,tone})=><button type="button" className={clickable+' directory-sector flex w-full items-center gap-4 text-left'} onClick={()=>{onDirectorySectorChange(id);setHomeQuery('');window.scrollTo({top:0,behavior:'auto'})}} key={id}><span className={'grid size-14 shrink-0 place-items-center rounded-2xl '+tone}><Icon size={27}/></span><span className="min-w-0 flex-1"><b className="block text-base">{institutionNames[id]}</b><span className="mt-1 block text-sm text-muted-foreground">{description}</span></span><ChevronRight size={20}/></button>)}</div></Section>
    {lastSector&&<ContentRow title="O‘qishni davom ettirish" meta={institutionNames[lastSector]+' · '+sectors[lastSector]} onClick={()=>choose(lastSector)}/>}
    <Section title="Shaxsiy kabinet"><ContentRow title="Mening natijalarim" meta="Test tarixi, guruh reytingi va tavsiyalar" onClick={openCabinet}/><ContentRow title={registration.status==='registered'?'Mening profilim':'Ro‘yxatdan o‘tish'} meta={registration.school??'Viloyat, tuman va muassasa'} onClick={onSchoolRanking}/><ContentRow title="Sertifikatlarim" meta="Sertifikatlarni olish va tekshirish" onClick={openCertificate}/><ContentRow title="Umumiy reyting" meta="Barcha yo‘nalishlar" onClick={onRanking}/></Section>
    <Section title="Umumiy vositalar"><div className="directory-tools grid grid-cols-2 gap-3"><ServiceTile Icon={BrainCircuit} title="AI yordamchi" description="Savol va tushuntirishlar" onClick={onAI}/><ServiceTile Icon={Presentation} title="Taqdimot yaratish" description="Slaydlar tayyorlash" onClick={onSlides}/></div></Section>
  </>:<>
    {directorySector==='school'&&<>
      <Section title="O‘quvchilar"><div className="directory-services grid grid-cols-2 gap-3"><ServiceTile Icon={GraduationCap} title="Fan testlari" description="1–11-sinf · fanlar va mavzular" onClick={onStudent}/><ServiceTile Icon={Calculator} title="PISA" description="Amaliy savodxonlik" onClick={onPisa}/><ServiceTile Icon={Brain} title="Mantiq va IQ" description="Tahliliy fikrlash" onClick={onLogic}/><ServiceTile Icon={Award} title="Prezident maktabi" description="Kirish imtihoni" onClick={onPresident}/></div><ContentRow title="Respublika olimpiadasi" meta="Bilim bellashuvi" onClick={onOlympiad}/></Section>
      <Section title="O‘qituvchilar"><ContentRow title="Fanlar va attestatsiya" meta="Toifaga tayyorgarlik" onClick={openTeacher}/></Section>
      <Section title="Direktorlar"><ContentRow title="Menejerlik va imtihon" meta="10 modul, darslar va sinovlar" onClick={()=>choose('school')}/></Section>
    </>}
    {directorySector==='preschool'&&<Section title="MTT xodimlari"><ContentRow title="Direktorlar (mudiralar)" meta="Boshqaruv, darslar va kasbiy sinovlar" onClick={()=>choose('preschool')}/><ContentRow title="Tarbiyachilar va pedagoglar" meta="Tarbiyachi, psixolog, logoped va boshqa yo‘nalishlar" onClick={openMttTeacher}/><ContentRow title="Hamshiralar" meta="Kasbiy testlar" onClick={onNurse}/></Section>}
    {directorySector==='technical'&&<Section title="Texnikum yo‘nalishlari"><ContentRow title="Boshqaruv va kasbiy tayyorgarlik" meta="Dars materiallari, mavzular va sinovlar" onClick={()=>choose('technical')}/></Section>}
    <Section title="Reyting va yutuqlar"><ContentRow title="Shaxsiy natijalarim" meta="Barcha ishlangan sinovlar" onClick={openCabinet}/><ContentRow title={institutionNames[directorySector]+' reytingi'} meta="Yo‘nalishlar bo‘yicha test natijalari" onClick={onRanking}/><ContentRow title="Hudud va muassasa reytingi" meta="Viloyat, tuman va respublika" onClick={onSchoolRanking}/><ContentRow title="Sertifikatlarim" meta="Shaxsiy sertifikatlar" onClick={openCertificate}/></Section>
  </>}
  </>}
 </section>
 if(session&&current){
  const total=session.questions.length,answered=session.questions.filter(q=>answers[q.id]!==undefined).length
  const submit=()=>{if(answered<total&&!confirm(`${total-answered} ta savol javobsiz. Testni yakunlaysizmi?`))return;void finish()}
  const submitDisabled=busy||(session.kind==='daily'&&answers[current.id]===undefined)
  return <section className="inner-flow">
   <div className="flex items-center justify-between gap-3"><button type="button" className={secondary} disabled={busy} onClick={()=>{if(confirm('Sinovni yakunlamasdan chiqasizmi?')){setSession(null);setError('')}}}>← Chiqish</button><span className={'quiz-timer '+(remaining<=60?'quiz-timer-urgent':'')}><Clock3 size={19}/>{Math.floor(remaining/60)}:{String(remaining%60).padStart(2,'0')}</span></div>
   <div className="platform-card p-4 sm:p-5 space-y-3"><h1 className="text-lg font-semibold break-words">{session.title}</h1><div className="flex justify-between text-sm text-muted-foreground"><b>Savol {idx+1} / {total}</b><span>{answered} ta bajarildi</span></div><div className="inner-progress" role="progressbar" aria-label="Javob berilgan savollar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={answered}><div style={{width:answered/total*100+'%'}}/></div></div>
   <div className={panel+' space-y-4'}><QuestionStem text={current.question}/><div className="space-y-2">{current.options.map((option,i)=><button type="button" key={i} disabled={busy} aria-pressed={answers[current.id]===i} onClick={()=>setAnswers(a=>({...a,[current.id]:i}))} className={'inner-option '+(answers[current.id]===i?'inner-option-selected':'')}><span className="inner-option-letter">{String.fromCharCode(65+i)}</span><span className="min-w-0 flex-1 whitespace-pre-line leading-relaxed break-words">{option}</span>{answers[current.id]===i&&<span aria-hidden className="shrink-0 text-primary">✓</span>}</button>)}</div>
    <div className="flex gap-2 pt-2"><button type="button" disabled={idx===0||busy} className={secondary+' flex-1 disabled:opacity-40'} onClick={()=>setIdx(i=>i-1)}>← Oldingi</button>{idx<total-1?<button type="button" className={action+' flex-1'} disabled={busy} onClick={()=>setIdx(i=>i+1)}>Keyingi →</button>:<button type="button" className={action+' flex-1'} disabled={submitDisabled} onClick={submit}>{busy?'Saqlanmoqda…':'Yakunlash'}</button>}</div>
   </div>
   {error&&<p role="alert" className="text-destructive">{error}</p>}
   <div className="platform-card p-4 space-y-3"><div className="flex flex-wrap justify-between items-center gap-2"><h2 className="font-semibold">Savollar ro‘yxati</h2><span className="text-xs text-muted-foreground">{total-answered} ta javobsiz</span></div><div className="inner-question-grid">{session.questions.map((q,i)=><button type="button" key={q.id} className="inner-question-number" aria-label={`${i+1}-savol${answers[q.id]!==undefined?', javob berilgan':''}`} aria-current={idx===i?'step':undefined} data-answered={answers[q.id]!==undefined} disabled={busy} onClick={()=>setIdx(i)}>{i+1}</button>)}</div><button type="button" className={secondary+' w-full'} disabled={submitDisabled} onClick={submit}>{busy?'Saqlanmoqda…':'Testni topshirish'}</button></div>
  </section>
 }
 if(result){
  const reviewable=result.questions.filter(isReviewQuestion)
  const mistakes=reviewable.filter(q=>result.answers[q.id]!==q.answer)
  const resultSkills=summarizeSkills(updateSkillEvidence([],reviewable,result.answers,topicOf))
  const visible=result.questions.map((q,i)=>({q,i})).filter(({q})=>q.answer!==undefined&&(review==='all'||result.answers[q.id]!==q.answer))
  const unanswered=result.questions.filter(q=>result.answers[q.id]===undefined).length
  return <section className="inner-flow">{error&&<p role="alert" className="rounded-xl bg-amber-50 dark:bg-amber-950/30 p-3 text-amber-900 dark:text-amber-200">{error}</p>}<div className="brand-hero p-6"><p className="hero-muted text-sm">Sinov yakunlandi</p><h1 className="mt-1 text-lg font-semibold">{result.title}</h1><div className="my-4 text-5xl tabular-nums font-bold">{Math.round(result.correct/Math.max(1,result.total)*100)}%</div><p className="text-sm hero-muted">{Math.floor(result.duration/60)} daqiqa {result.duration%60} soniya</p></div>
  <div className="grid grid-cols-3 gap-2">{[['To‘g‘ri',result.correct,'text-primary'],['Xato',Math.max(0,result.total-result.correct-unanswered),'text-destructive'],['Javobsiz',unanswered,'text-muted-foreground']].map(([label,value,tone])=><div key={label} className="platform-card text-center px-2 py-4"><b className={'block text-2xl tabular-nums '+tone}>{value}</b><span className="text-xs text-muted-foreground">{label}</span></div>)}</div>
  <div className="grid grid-cols-2 gap-2"><button className={action} onClick={()=>{setResult(null);navigate('results')}}>Natijalarim</button><button className={secondary} onClick={()=>{setResult(null);if(tab!=='materials')navigate('tests')}}>{tab==='materials'?'Darsga qaytish':'Sinovlarga qaytish'}</button></div>
  {result.isReview&&<p className="text-sm text-muted-foreground">Bu mustahkamlash mashqi umumiy reytingga ta’sir qilmaydi.</p>}
  {mistakes.length>0&&<button type="button" className={action+' w-full'} onClick={()=>startReview(mistakes)}><ListChecks size={20}/> Xatolarni qayta ishlash ({mistakes.length})</button>}
  {resultSkills.length>0&&<Section title="Mavzular bo‘yicha natija"><SkillRows skills={resultSkills} names={topicNames} available={availableTopics} onPractice={startFocus}/></Section>}
  {!!reviewable.length&&<Section title="Javoblar tahlili"><div className="inner-filter">{([['wrong','Xato va javobsiz'],['all','Barcha savollar']] as const).map(([id,label])=><button type="button" key={id} aria-pressed={review===id} onClick={()=>setReview(id)}>{label}</button>)}</div>{!visible.length?<EmptyNotice title="Xato javoblar yo‘q" description="Barcha savollarni ko‘rish uchun yuqoridagi tugmani bosing."/>:visible.map(({q,i})=><details className="platform-card p-4" key={q.id}><summary className="cursor-pointer font-semibold break-words"><span className={result.answers[q.id]===q.answer?'text-primary':'text-destructive'}>{result.answers[q.id]===q.answer?'✓':'×'} {i+1}.</span> {q.question.split(/\r?\n/)[0].slice(0,100)}{q.question.length>100?'…':''}</summary><div className="mt-3 space-y-2"><QuestionStem text={q.question} compact/><p className={result.answers[q.id]===q.answer?'text-primary':'text-destructive'}>Siz: {q.options[result.answers[q.id]]??'Javob berilmadi'}</p><p className="text-primary font-semibold">To‘g‘ri: {q.options[q.answer!]}</p>{q.explanation&&<p className="text-sm text-muted-foreground">{q.explanation}</p>}</div></details>)}</Section>}
  </section>
 }
 return <div className="inner-flow pb-24">
 <div className="flex items-center justify-between gap-3"><div><button type="button" className="platform-link text-sm" onClick={openDirectory}>← {directorySector?institutionNames[directorySector]:'Barcha muassasalar'}</button><h1 className="text-2xl font-bold">{sector?sectors[sector]:'Menejerlik'}</h1></div><span className="rounded-xl bg-accent text-primary p-3"><GraduationCap size={24}/></span></div>
 <nav aria-label="Asosiy menyu" className="hub-nav hub-inner-navigation"><div className="hub-nav-inner" >{tabs.filter(([id])=>id!=='live'||sector==='school').map(([id,label,Icon])=><button key={id} onClick={()=>navigate(id)} aria-current={tab===id?'page':undefined} className='rounded-xl py-2 px-1'><Icon aria-hidden className="mx-auto mb-1 h-6 w-6" strokeWidth={tab===id?2.4:1.7}/>{label}</button>)}</div></nav>
 {tab==='tests'&&<>
 <div className="brand-hero p-5"><div className="flex items-center justify-between gap-3"><div><p className="text-sm text-emerald-100">Shaxsiy tayyorgarlik</p><h2 className="mt-1 text-2xl font-bold">Sinovlar</h2></div><div className="grid size-12 place-items-center rounded-2xl bg-white/15"><ClipboardList size={27}/></div></div><div className="mt-5 grid grid-cols-3 gap-2 text-center">{[['Sinov',sectorStats.count],['O‘rtacha',sectorStats.average+'%'],['Kunlik seriya',streak]].map(([name,value])=><div key={name} className="rounded-xl bg-white/10 py-3"><b className="block text-2xl tabular-nums">{value}</b><small className="text-emerald-100">{name}</small></div>)}</div></div>
 <StudyActivity attempts={sectorHistory} now={now} onPractice={()=>startExam(exams[0])}/>
 <div className="platform-card p-4 space-y-3"><div className="flex gap-3 items-start"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-primary"><BrainCircuit size={23}/></span><div className="flex-1"><h2 className="font-bold">{reviewQueue.length?'Shaxsiy takrorlash':'Tavsiya etilgan mashq'}</h2><p className="text-sm text-muted-foreground mt-1">{reviewQueue.length?reviewQueue.length+' ta xato yoki javobsiz savol. Ularni qayta ishlab mustahkamlang.':sectorHistory.length?'Keyingi mavzuni o‘rganing yoki yangi sinov ishlang.':'Avval 10 savollik tezkor sinov orqali bilim darajangizni aniqlang.'}</p></div></div><button type="button" className={action+' w-full'} disabled={!reviewQueue.length&&!pool.length} onClick={()=>reviewQueue.length?startReview():startExam(exams[0])}>{reviewQueue.length?'Xatolar ustida ishlash':'10 savollik mashq'}</button>{reviewQueue.length>0&&<p className="text-xs text-muted-foreground">Takrorlash shaxsiy mashq; reyting ballari o‘zgarmaydi.</p>}</div>
 {focus&&<div className="platform-card p-4 space-y-3"><div className="flex items-center gap-3"><BrainCircuit size={24} className="text-primary shrink-0"/><div><h2 className="font-bold">Shaxsiy tayyorgarlik rejasi</h2><p className="text-sm text-muted-foreground">Avval {topicNames.get(focus.topic)} mavzusini mustahkamlang.</p></div></div><p className="text-sm"><b>{focus.accuracy}%</b> · {focus.correct}/{focus.total} ta savol to‘g‘ri. Mashqqa xato va yangi savollar aralashtiriladi.</p><button type="button" className={action+' w-full'} onClick={()=>startFocus(focus.topic)}>10 tagacha moslashtirilgan savol</button></div>}
 
 <Section title="Imtihon va sinovlar">
 {sector==='school'&&<button type="button" className="w-full brand-hero p-5 text-left platform-card-button disabled:opacity-50" disabled={IMTIHON_TESTLARI.length<30} onClick={()=>startExam(exams[2])}><div className="flex items-start justify-between gap-2"><div className="grid size-12 place-items-center rounded-xl bg-white/15"><GraduationCap size={27}/></div><span className="flex items-center gap-1 text-xs font-medium text-emerald-100"><Clock3 size={14}/> 80 daqiqa</span></div><h3 className="mt-4 text-xl font-bold">Imtihon testlari</h3><p className="mt-1 text-sm text-emerald-100">{IMTIHON_TESTLARI.length} ta savoldan har safar 30 ta aralash test</p><span className="mt-4 flex items-center justify-between font-semibold">Imtihonni boshlash <ChevronRight size={20}/></span></button>}
 <div className="grid grid-cols-2 gap-3">{exams.filter(e=>sector!=='school'||e.n!==30).map(e=><button type="button" className={clickable+' min-w-0 text-left'} key={e.n} disabled={!examCount(e)} onClick={()=>startExam(e)}><ListChecks size={24} className="mb-3 text-primary"/><b className="block">{e.n===30?'Yakuniy sinov':e.title}</b><span className="mt-1 block text-xs text-muted-foreground">{examCount(e)} savol · {e.min} daqiqa</span></button>)}</div>
 {sector==='school'&&<button type="button" className={clickable+' flex w-full items-center gap-3 text-left'} onClick={startAdvanced}><Layers3 className="shrink-0 text-primary" size={25}/><span className="flex-1"><b>Murakkab aralash sinov</b><span className="block text-sm text-muted-foreground ">10 modul · 30 savol · 80 daqiqa</span></span><ChevronRight size={18}/></button>}</Section>
 <Section title="Muntazam mashg‘ulotlar"><button type="button" className={clickable+' flex w-full items-center gap-3 text-left'} onClick={startDaily} disabled={Boolean(daily[today])||!pool.length}><CalendarDays size={25} className="shrink-0 text-primary"/><span className="flex-1"><b>Kunlik bitta savol</b><span className="block text-sm text-muted-foreground">{daily[today]?'Bugun bajarildi':'Har kuni yangi mashq'} · {streak} kun</span></span><span className="text-emerald-600">{daily[today]?'✓':<ChevronRight size={18}/>}</span></button>
 <button type="button" className={clickable+' flex w-full items-center gap-3 text-left'} onClick={()=>navigate('materials')}><BookOpen size={25} className="shrink-0 text-primary"/><span className="flex-1"><b>Modullar va dars materiallari</b><span className="mt-1 block text-sm text-muted-foreground dark:text-slate-300">{sector==='school'?'10 modul · 36 mavzu':groups.flatMap(g=>g.topics).length+' mashq mavzusi'}</span></span><ChevronRight size={18}/></button></Section></>}

 {tab==='materials'&&<div className="inner-flow">
 {sector!=='school'?<>
  {sector==='technical'?<TechnicalCourseMaterials/>:<MttCourseMaterials/>}
  <h2 className="text-lg font-bold">Mustaqil test mashqlari</h2>
  <SearchField value={query} onChange={setQuery} placeholder="Mavzu yoki modulni qidiring"/>
  {groups.filter(g=>searchable(g.title+' '+g.topics.map(t=>t.title).join(' ')).includes(searchable(query))).length===0&&<EmptyNotice title="Mos mavzu topilmadi" description="Boshqa so‘z bilan qidiring."/>}
  {groups.filter(g=>searchable(g.title+' '+g.topics.map(t=>t.title).join(' ')).includes(searchable(query))).map(g=><Section key={g.id} title={g.title}>{g.topics.filter(t=>!query||searchable(g.title+' '+t.title).includes(searchable(query))).map(t=>{const qs=getTopicQuestions(t.id);return <ContentRow key={t.id} title={t.title} meta={qs.length+' savol · mustaqil mashq'} disabled={!qs.length} onClick={()=>begin({title:t.title,questions:qs,minutes:15,kind:'practice'})}/>})}</Section>)}
 </>:<>
  {module&&<Breadcrumb items={[{name:'Modullar',onClick:()=>{setModule(null);setTopic(null);setPreview(null)}},{name:module.title,...(topic||preview?{onClick:()=>{setTopic(null);setPreview(null)}}:{})},...(topic?[{name:topic.title,...(preview?{onClick:()=>setPreview(null)}:{})}]:[]),...(preview?[{name:'Material'}]:[])]}/>}
  {preview?<div className="inner-flow">
   <button className={secondary+' w-fit'} onClick={()=>setPreview(null)}>← Dars materiallari</button>
   <h2 className="text-xl font-bold break-words">{preview.title.replace(/^Копия\s+/i,'')}</h2>
   {preview.mime==='application/pdf'&&preview.url&&<iframe title={preview.title} className="w-full h-[65vh] rounded-xl border bg-white" src={preview.url.replace(/\/view(?:\?.*)?$/,'/preview')}/>}
   <a href={preview.url??module?.url} target="_blank" rel="noreferrer" className={action+' w-full'}>Google Drive’da ochish ↗</a>
  </div>:topic&&module?<div className="inner-flow">
   <div className="brand-hero p-5"><span className="hero-muted text-sm">Mavzu {module.number}.{topic.number}</span><h2 className="mt-2 text-xl font-bold">{topic.title}</h2><p className="hero-muted mt-2 text-sm">{topic.files.length} material · {getStructuredQuestions(topic.quizId).length} savol · {topic.audio.length} audio</p></div>
   <Section title="1. Dars materiallari"><MaterialList files={topic.files} folder={module.url} onPreview={setPreview}/></Section>
   {!!topic.audio.length&&<Section title="Audio dars">{topic.audio.map(a=><div className="platform-card p-4 space-y-2" key={a.url}><b>{a.title}</b><audio controls src={a.url} preload="none" className="w-full"/></div>)}</Section>}
   <Section title="2. Mustahkamlash testlari"><div className="grid grid-cols-1 sm:grid-cols-2 gap-2">{topicModes.map(({id,label})=>{const n=topicPool(topic,id).length;return <button key={id} disabled={!n} className={clickable+' text-left flex items-center gap-3'} onClick={()=>startTopic(topic,id)}><ListChecks size={22} className="shrink-0 text-primary"/><span className="min-w-0 flex-1"><b className="block">{label}</b><span className="block text-sm text-muted-foreground">{n?Math.min(n,30)+' savol · 40 daqiqa':'Savollar hali yo‘q'}</span></span><ChevronRight size={17}/></button>})}</div></Section>
   {!topic.audio.length&&<p className="text-sm text-muted-foreground">Audio dars fayli mavjud emas.</p>}
  </div>:module?<div className="inner-flow">
   <div className="brand-hero p-5"><p className="hero-muted text-sm">Modul {module.number}</p><h2 className="mt-2 text-xl font-bold">{module.title}</h2><p className="hero-muted mt-2 text-sm">{module.topics.length} mavzu · {module.files.length+module.topics.reduce((sum,t)=>sum+t.files.length,0)} dars materiali</p></div>
   <Section title="Mavzular">{module.topics.length?module.topics.map(t=><ContentRow key={t.id} number={module.number+'.'+t.number} title={t.title} meta={t.files.length+' material · '+getStructuredQuestions(t.quizId).length+' test savoli'+(t.audio.length?' · '+t.audio.length+' audio':'')} onClick={()=>setTopic(t)}/>):<EmptyNotice title="Mavzular hali kiritilmagan"/>}</Section>
   {!!module.files.length&&<Section title="Modulning umumiy materiallari"><MaterialList files={module.files} folder={module.url} onPreview={setPreview}/></Section>}
   <a href={module.url} target="_blank" rel="noreferrer" className={secondary+' w-full text-center'}>Modulning manba papkasi ↗</a>
  </div>:<>
   <div className="platform-card p-4"><h2 className="text-lg font-bold">O‘quv dasturi</h2><p className="mt-1 text-sm text-muted-foreground">{MATERIAL_MODULES.length} modul · {MATERIAL_MODULES.reduce((n,m)=>n+m.topics.length,0)} mavzu. Darsni o‘qing va mavzu bo‘yicha test ishlang.</p></div>
   <SearchField value={query} onChange={setQuery} placeholder="Modul yoki mavzuni qidiring"/>
   {query.trim()?<Section title="Qidiruv natijalari">{!MATERIAL_MODULES.some(m=>searchable(m.title+' '+m.topics.map(t=>t.title).join(' ')).includes(searchable(query)))?<EmptyNotice title="Mos modul yoki mavzu topilmadi" description="Boshqa so‘z bilan qidiring."/>:MATERIAL_MODULES.filter(m=>searchable(m.title+' '+m.topics.map(t=>t.title).join(' ')).includes(searchable(query))).map(m=><div key={m.number} className="space-y-2"><ContentRow number={String(m.number).padStart(2,'0')} title={m.title} meta={m.topics.length+' mavzu'} onClick={()=>setModule(m)}/>{m.topics.filter(t=>searchable(t.title).includes(searchable(query))).map(t=><div className="pl-4" key={t.id}><ContentRow number={m.number+'.'+t.number} title={t.title} meta={t.files.length+' material · '+getStructuredQuestions(t.quizId).length+' savol'} onClick={()=>{setModule(m);setTopic(t)}}/></div>)}</div>)}</Section>:<Section title="Modullar ketma-ketligi">{MATERIAL_MODULES.map(m=><ContentRow key={m.number} number={String(m.number).padStart(2,'0')} title={m.title} meta={m.topics.length+' mavzu · '+(m.files.length+m.topics.reduce((n,t)=>n+t.files.length,0))+' material'} onClick={()=>setModule(m)}/>)}</Section>}
   {!query.trim()&&<ContentRow title="Yakuniy murakkab aralash sinov" meta="10 modul · 30 savol · 80 daqiqa" onClick={startAdvanced}/>}
  </>}
 </>}
 </div>}
 {tab==='mentor'&&<><Section title="Shaxsiy murabbiy"><div className={panel}><p>Natijangiz: {sectorStats.average}%. {sectorStats.count===0?'Avval diagnostik sinov ishlang.':sectorStats.average<70?'Xato javoblarni tahlil qilib, mavzu darslarini qayta o‘qing.':'Murakkab savollar va vaqtli sinovlar bilan mashq qiling.'}</p><button className={action+' mt-4 w-full'} onClick={()=>startExam(exams[0])}>Diagnostik sinov</button></div><button className={panel+' w-full text-left'} onClick={onAI}><b>AI murabbiy</b><p className="text-sm mt-1">Savolingizni yozing, tushuntirish oling.</p></button><button className={panel+' w-full text-left'} onClick={()=>begin({title:'Interaktiv keys mashqi',questions:sample(pool.filter(q=>q.level==='case'),10),minutes:30,kind:'practice'})}><b>Interaktiv keyslar</b><p className="text-sm mt-1">Boshqaruv vaziyatlari va javob tahlili.</p></button></Section></>}
 {tab==='live'&&<Section title="Jonli bilim sinovi"><div className={panel+' space-y-3'}><b>Maktab boshqaruvi — jonli test</b><p className="text-sm">Toshkent vaqti bilan 05:00–22:00 oralig‘ida soatlik testlar, 23:00 da kunlik natijalar.</p>{sector==='school'?<button className={action+' w-full'} disabled={busy} onClick={()=>startLive()}>{busy?'Tekshirilmoqda…':'Faol testga qo‘shilish'}</button>:<><p className="text-sm text-muted-foreground">Jonli sinovlar hozircha maktab boshqaruvi yo‘nalishiga tegishli.</p><button className={action+' w-full'} onClick={()=>{choose('school');setTab('live')}}>Maktab jonli testiga o‘tish</button></>}</div><button className={secondary+' w-full'} onClick={onRanking}>Umumiy reyting</button></Section>}
 {tab==='results'&&<div className="inner-flow"><StudyActivity attempts={sectorHistory} now={now} onPractice={()=>{navigate('tests');startExam(exams[0])}}/><Section title="Mavzular bo‘yicha tayyorgarlik"><p className="text-xs text-muted-foreground">Har bir alohida savolga eng so‘nggi javob hisoblanadi. Bu rasmiy malaka bahosi emas.</p>{skills.length?<SkillRows skills={skills} names={topicNames} available={availableTopics} onPractice={startFocus}/>:<EmptyNotice title="Mavzular hali baholanmagan" description="Keyingi mashqlar natijalari shu yerda jamlanadi."/>}</Section><Section title="Mening natijalarim"><div className="grid grid-cols-3 gap-2">{[['Sinov',sectorStats.count],['O‘rtacha',sectorStats.average+'%'],['Eng yaxshi',sectorStats.best+'%']].map(([label,value])=><div key={label} className="platform-card text-center px-2 py-4"><b className="block text-xl tabular-nums text-primary">{value}</b><small className="text-muted-foreground">{label}</small></div>)}</div></Section><button type="button" className={action+' w-full'} onClick={onRanking}><Trophy size={19}/> Umumiy reyting</button><Section title="Sinovlar tarixi">{!sectorHistory.length?<EmptyNotice title="Hali sinov ishlanmadi" description="Birinchi sinovni tugatsangiz, natija shu yerda ko‘rinadi."/>:[...sectorHistory].sort((a,b)=>b.at-a.at).map(a=><div className="platform-card p-4 flex items-center gap-3" key={a.id}><span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent text-primary"><ClipboardList size={24}/></span><span className="min-w-0 flex-1"><b className="block break-words">{a.categoryId}</b><small className="block mt-1 text-muted-foreground">{new Date(a.at).toLocaleDateString('uz-UZ')} · {a.correct}/{a.total}</small></span><b className="text-primary tabular-nums">{Math.round(a.correct/Math.max(1,a.total)*100)}%</b></div>)}</Section>{unassignedHistory.length>0&&<details className={panel}><summary className="cursor-pointer font-semibold">Avvalgi natijalar ({unassignedHistory.length})</summary><p className="my-2 text-sm text-muted-foreground">Yo‘nalishi ko‘rsatilmagan avvalgi natijalar.</p>{unassignedHistory.map(a=><div key={a.id} className="flex justify-between gap-3 border-t py-2 text-sm"><span>{a.categoryId}</span><b>{a.correct}/{a.total}</b></div>)}</details>}</div>}
 {tab==='profile'&&<Section title="Profil"><div className={panel+' space-y-3'}><h2 className="text-xl font-bold">{[getTelegramUser()?.first_name,getTelegramUser()?.last_name].filter(Boolean).join(' ')||'Mehmon'}</h2><p>{gate==='ok'&&getInitData()?'Telefon raqami tasdiqlangan':getInitData()?'Telegram akkaunti':'Brauzer orqali mashq rejimi'}</p><p className="text-emerald-700 font-bold">Barcha xizmatlar bepul</p><button className={action+' w-full'} onClick={openCabinet}>Shaxsiy natijalarim</button><button className={secondary+' w-full'} onClick={onSchoolRanking}>Muassasam va hudud reytingi</button><button className={secondary+' w-full'} onClick={openCertificate}>Sertifikatlarim</button><button className={secondary+' w-full'} onClick={openDirectory}>Muassasa bo‘limlari</button></div><div className={panel}><b>Kunlik seriya: {streak} kun</b><div className="grid grid-cols-7 gap-1 mt-3">{Array.from({length:7},(_,i)=>{let d=isoDate(Date.parse(today+'T12:00:00Z')-(6-i)*86400000);return <div key={d} title={d} className={'rounded-lg p-2 text-center '+(daily[d]?'bg-emerald-600 text-white':'bg-muted text-muted-foreground')}>{d.slice(-2)}<br/>{daily[d]?'✓':'·'}</div>})}</div></div></Section>}
 {error&&<p className="rounded-xl border border-red-200 p-3 text-destructive" role="alert">{error}</p>}

 </div>
}

