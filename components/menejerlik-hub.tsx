'use client'
import { ClipboardList, BrainCircuit, BookOpen, Radio, ChartNoAxesCombined, UserRound, School, Baby, Wrench, ChevronRight } from 'lucide-react'
import { IMTIHON_TESTLARI, takeExamQuestions } from '@/lib/imtihon-testlari'
import {useState,useEffect,useMemo,useRef,type ReactNode} from 'react'
import {CATEGORIES,PRESCHOOL_CATEGORIES,TECHNICAL_CATEGORIES,getTopicQuestions,getModuleQuestions,type Question} from '@/lib/quiz-data'
import {getStructuredQuestions,type PracticeFormat} from '@/lib/structured-practice'
import {MATERIAL_MODULES,type MaterialFile,type MaterialTopic,type MaterialModule} from '@/lib/material-catalog'
import {getTelegramUser,getInitData,getWebApp} from '@/lib/telegram'
import {useHistory} from '@/hooks/use-history'

type Sector='school'|'preschool'|'technical'
type Tab='tests'|'mentor'|'materials'|'live'|'results'|'profile'
type Q=Pick<Question,'id'|'question'|'options'> & Partial<Pick<Question,'answer'|'explanation'|'topicId'|'level'>>
type Session={title:string;categoryId?:string;questions:Q[];minutes:number;kind:'practice'|'daily'|'live';challengeId?:string;end?:number}
type Result={correct:number;total:number;duration:number;answers:Record<string,number>;questions:Q[];title:string}
const sectors={school:'Maktab',preschool:'Maktabgacha ta’lim',technical:'Texnikum'}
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
  return item?<div key={i} className="flex items-start gap-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 px-3 py-2"><span className="shrink-0 w-8 pt-0.5 text-center rounded font-semibold text-emerald-700 dark:text-emerald-300">{item[1]}</span><span className="flex-1 text-base leading-relaxed font-normal">{item[2]}</span></div>:<p key={i} className={(compact?'text-base':'text-lg')+' font-semibold leading-relaxed'}>{line}</p>
 })}</div>
}
function sample<T>(arr:T[],n:number){const a=[...arr];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)}
function unique(q:Q[]){return [...new Map(q.filter(x=>x.options?.length>=2).map(x=>[x.id,x])).values()]}
const panel='rounded-2xl border border-slate-200 bg-white p-4 shadow-sm text-slate-900 dark:bg-slate-900 dark:border-slate-700 dark:text-white'
const action='rounded-xl bg-emerald-700 px-4 py-3 font-bold text-white hover:bg-emerald-800 disabled:opacity-40 transition'
const secondary='rounded-xl border border-slate-300 px-4 py-3 font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800'
function Section({title,children}:{title:string;children:ReactNode}){return <section className="space-y-3"><h2 className="text-lg font-bold">{title}</h2>{children}</section>}
function MaterialList({files,folder,onPreview}:{files:MaterialFile[];folder:string;onPreview:(file:MaterialFile)=>void}){return <div className="space-y-2">{files.map((f,i)=><div className="flex items-center gap-3 rounded-xl border p-3" key={i}><span aria-hidden className="text-emerald-600">▧</span><div className="min-w-0 flex-1 break-words text-sm font-medium">{f.title}</div>{f.url?<button className="shrink-0 font-bold text-emerald-700 dark:text-emerald-300" onClick={()=>onPreview(f)}>Ochish</button>:<a href={folder} target="_blank" rel="noreferrer" className="text-emerald-700 shrink-0">Papka</a>}</div>)}</div>}

export function MenejerlikHub({onAI,onRanking,onLegacy,onSlides,onStudent}:{onAI:()=>void;onRanking:()=>void;onLegacy:()=>void;onSlides:()=>void;onStudent:()=>void}){
 const history=useHistory()
 const [sector,setSector]=useState<Sector|null>(null),[ready,setReady]=useState(false),[tab,setTab]=useState<Tab>('tests')
 const [gate,setGate]=useState<'checking'|'ok'|'phone'|'error'>('checking')
 const [daily,setDaily]=useState<Record<string,{correct:boolean}>>({})
 const [module,setModule]=useState<MaterialModule|null>(null),[topic,setTopic]=useState<MaterialTopic|null>(null),[preview,setPreview]=useState<MaterialFile|null>(null)
 const [query,setQuery]=useState(''),[session,setSession]=useState<Session|null>(null),[result,setResult]=useState<Result|null>(null)
 const [answers,setAnswers]=useState<Record<string,number>>({}),[idx,setIdx]=useState(0),[deadline,setDeadline]=useState(0),[now,setNow]=useState(Date.now()),[busy,setBusy]=useState(false),[error,setError]=useState('')
 const started=useRef(0),finishing=useRef(false),didLaunch=useRef(false)
 const today=isoDate(now)
 const groups=sector==='preschool'?PRESCHOOL_CATEGORIES:sector==='technical'?TECHNICAL_CATEGORIES:CATEGORIES.filter(c=>c.id!=='matematika')
 const legacySchoolPool=useMemo(()=>unique(CATEGORIES.filter(c=>c.id!=='matematika').flatMap(c=>getModuleQuestions(c.id))),[])
 const schoolPool=useMemo(()=>getStructuredQuestions(),[])
 const pool=useMemo(()=>sector==='school'||!sector?schoolPool:unique([...groups.flatMap(c=>getModuleQuestions(c.id)),...legacySchoolPool.filter(q=>['m6t1','m6t2','m6t3','m7t1','m7t2','m8t1','m8t2','m8t3','m9t1','m9t2'].includes(q.topicId??''))]),[sector,schoolPool,legacySchoolPool])
 const streak=useMemo(()=>{let n=0;let d=Date.parse(today+'T12:00:00Z');if(!daily[isoDate(d)])d-=86400000;while(daily[isoDate(d)]){n++;d-=86400000}return n},[daily,today])
 function choose(s:Sector){setSector(s);save('sector',s);setModule(null);setTopic(null);setTab('tests')}
 function navigate(t:Tab){setTab(t);setModule(null);setTopic(null);setPreview(null);setQuery('');setResult(null);setError('')}
 async function checkAccess(){
  const data=getInitData();if(!data){setGate('ok');return}
  setGate('checking')
  try{const r=await fetch('/api/access',{headers:{'X-Telegram-Init-Data':data}});const j=await r.json();setGate(!r.ok?'error':j.access?.phoneVerified?'ok':'phone')}catch{setGate('error')}
 }
 useEffect(()=>{const s=read<Sector|null>('sector',null);if(s&&s in sectors)setSector(s);setDaily(read('daily',{}));setReady(true);void checkAccess()},[])
 useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[])
 useEffect(()=>{if(!ready||didLaunch.current)return;didLaunch.current=true;const start=String(getWebApp()?.initDataUnsafe?.start_param??'');if(start.startsWith('challenge=')){setTab('live');void startLive(start.slice(10))}},[ready])
 function begin(s:Session){
  if(s.kind!=='live'){
   const questions=s.questions.filter(q=>q.question?.trim()&&q.options.length===4&&Number.isInteger(q.answer)&&(q.answer??-1)>=0&&(q.answer??-1)<q.options.length).map(q=>{
    const shuffled=sample(q.options.map((value,index)=>({value,index})),q.options.length)
    return {...q,options:shuffled.map(x=>x.value),answer:shuffled.findIndex(x=>x.index===q.answer)}
   })
   s={...s,questions}
  }
  if(!s.questions.length){setError('Bu mavzuda hozircha savol mavjud emas. Dars materialini o‘qing.');return}
  finishing.current=false;started.current=Date.now();setNow(started.current);setDeadline(s.end??started.current+s.minutes*60000);setSession(s);setAnswers({});setIdx(0);setResult(null);setError('')
 }
 function startExam(e:typeof exams[number]){const photo=sector==='school'&&e.n===30;begin({title:photo?'Imtihon testlari':e.title,categoryId:photo?'director-exam':sector??'school',questions:photo?takeExamQuestions(30,String(getTelegramUser()?.id??'guest')):sample(pool,e.n),minutes:e.min,kind:'practice'})}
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
   if(session.kind==='daily'){const next={...daily,[today]:{correct:correct===total}};setDaily(next);save('daily',next)}
   if(session.kind!=='live'&&getInitData()){
    try{const r=await fetch('/api/practice-result',{method:'POST',headers:{'Content-Type':'application/json','X-Telegram-Init-Data':getInitData()},body:JSON.stringify({categoryId:session.categoryId??sector??'school',answers:session.questions.map(q=>({id:q.id,option:q.options[answers[q.id]]??null})),durationSec:duration})});if(!r.ok)throw Error('Reytingga yuborilmadi')}catch{setError('Natija qurilmada saqlandi; umumiy reytingga yuborilmadi.')}
   }
   await history.addAttempt({id:crypto.randomUUID(),categoryId:session.kind==='live'?'live':session.kind==='daily'?'daily':session.title,correct,total,durationSec:duration,at:Date.now()})
   setResult({correct,total,duration,answers,questions:session.questions,title:session.title});setSession(null)
  }catch(e){setError(e instanceof Error?e.message:'Natijani saqlashda xatolik');finishing.current=Boolean(session.kind==='live'&&Date.now()>=deadline-3000)}finally{setBusy(false)}
 }
 useEffect(()=>{if(session&&now>=deadline-(session.kind==='live'?3000:0)&&!finishing.current&&!busy)void finish()},[now,deadline,session,busy])
 const current=session?.questions[idx]
 const remaining=Math.max(0,Math.ceil((deadline-now)/1000))
 if(!ready)return <div className={panel}>Yuklanmoqda…</div>

 if(!sector&&!session)return <section className="space-y-4"><div className="rounded-3xl bg-[#143c37] p-7 text-white"><p className="text-emerald-200 text-sm">Menejerlik akademiyasi</p><h1 className="mt-2 text-3xl font-bold">Yo‘nalishingizni tanlang</h1><p className="mt-2 text-emerald-50">Kasbiy tayyorgarlik, darslar va sinovlar.</p></div>{(Object.entries(sectors) as [Sector,string][]).map(([id,label],i)=><button className={panel+' flex w-full items-center gap-4 text-left'} onClick={()=>choose(id)} key={id}><span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100">{i===0?<School size={27}/>:i===1?<Baby size={27}/>:<Wrench size={27}/>}</span><span className="flex-1 font-bold">{label}</span><ChevronRight className="text-slate-400" size={20}/></button>)}</section>
 if(session&&current)return <section className="space-y-4"><div className="flex items-center justify-between"><button className={secondary} onClick={()=>{if(confirm('Sinovni yakunlamasdan chiqasizmi?')){setSession(null);setError('')}}}>← Chiqish</button><span className="font-mono text-lg font-bold text-emerald-700">{Math.floor(remaining/60)}:{String(remaining%60).padStart(2,'0')}</span></div><div className={panel+' space-y-4'}><div className="flex justify-between text-sm"><b>{session.title}</b><span>{idx+1}/{session.questions.length}</span></div><div className="h-2 rounded-full bg-slate-200"><div style={{width:(Object.keys(answers).length/session.questions.length*100)+'%'}} className="h-2 rounded-full bg-emerald-600"/></div><QuestionStem text={current.question}/>{current.options.map((option,i)=><button key={i} onClick={()=>setAnswers(a=>({...a,[current.id]:i}))} className={'flex items-start gap-3 w-full rounded-xl border p-4 text-left '+(answers[current.id]===i?'border-emerald-600 bg-emerald-50 text-emerald-900':'border-slate-300')}><span className="shrink-0 flex h-7 w-7 items-center justify-center rounded-full border text-sm font-bold">{String.fromCharCode(65+i)}</span><span className="flex-1 whitespace-pre-line leading-relaxed">{option}</span></button>)}</div>{error&&<p role="alert" className="text-red-600">{error}</p>}<div className="flex gap-2"><button disabled={idx===0} className={secondary+' flex-1 disabled:opacity-40'} onClick={()=>setIdx(i=>i-1)}>Oldingi</button>{idx<session.questions.length-1?<button className={action+' flex-1'} onClick={()=>setIdx(i=>i+1)}>Keyingi</button>:<button className={action+' flex-1'} disabled={busy||session.kind==='daily'&&answers[current.id]===undefined} onClick={finish}>{busy?'Saqlanmoqda…':'Yakunlash'}</button>}</div><button className="text-sm underline" disabled={busy||session.kind==='daily'&&answers[current.id]===undefined} onClick={finish}>Testni topshirish</button></section>
 if(result)return <section className="space-y-4">{error&&<p role="alert" className="rounded-xl bg-amber-50 p-3 text-amber-900">{error}</p>}<div className="rounded-3xl bg-[#143c37] p-7 text-white"><p>{result.title}</p><div className="my-3 text-5xl font-bold">{Math.round(result.correct/Math.max(1,result.total)*100)}%</div><p>{result.correct} / {result.total} to‘g‘ri · {Math.floor(result.duration/60)} daqiqa {result.duration%60} soniya</p></div><button className={action+' w-full'} onClick={()=>{setResult(null);navigate('results')}}>Natijalarim</button><button className={secondary+' w-full'} onClick={()=>{setResult(null);navigate('tests')}}>Bosh menyu</button>{result.questions.filter(q=>q.answer!==undefined).map((q,i)=><div className={panel} key={q.id}><p className="mb-2 text-sm font-bold">Savol {i+1}</p><QuestionStem text={q.question} compact/><p className={result.answers[q.id]===q.answer?'text-emerald-600 mt-2':'text-red-600 mt-2'}>Siz: {q.options[result.answers[q.id]]??'Javob berilmadi'}</p><p className="mt-1 text-emerald-700 dark:text-emerald-300">To‘g‘ri: {q.options[q.answer!]}</p><p className="text-sm mt-2">{q.explanation}</p></div>)}</section>
 return <div className="space-y-5 pb-24">
 <div className="flex items-center justify-between gap-3"><div><p className="text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-300 font-bold">Menejerlik akademiyasi</p><h1 className="text-2xl font-bold">{sector?sectors[sector]:'Menejerlik'}</h1></div><button className={secondary+' !py-2 text-sm'} onClick={()=>{setSector(null);save('sector',null)}}>Almashtirish</button></div>
 {tab==='tests'&&<><div className="rounded-3xl bg-[#143c37] p-6 text-white"><p className="text-emerald-200">Assalomu alaykum{getTelegramUser()?.first_name?', '+getTelegramUser()?.first_name:''}!</p><h2 className="text-3xl font-bold mt-2">Bilimingizni mustahkamlang</h2><div className="mt-5 grid grid-cols-3 gap-3 text-center"><div><b className="block text-2xl">{history.stats.count}</b><small>Sinov</small></div><div><b className="block text-2xl">{history.stats.average}%</b><small>O‘rtacha</small></div><div><b className="block text-2xl">{streak}</b><small>Kunlik seriya</small></div></div></div>
 <Section title="Sinov imtihonlari">{exams.map(e=><button className={panel+' flex items-center justify-between w-full text-left'} key={e.n} disabled={(sector==='school'&&e.n===30?IMTIHON_TESTLARI.length:pool.length)<e.n} onClick={()=>startExam(e)}><span><b>{sector==='school'&&e.n===30?'Imtihon testlari':e.title}</b><span className="block text-sm text-slate-500">{e.n} savol · {e.min} daqiqa{sector==='school'&&e.n===30?' · '+IMTIHON_TESTLARI.length+' ta tayyor savoldan':''}</span></span><span className="text-emerald-700">Boshlash →</span></button>)}{sector==='school'&&<button className={panel+' w-full text-left'} onClick={startAdvanced}><b>Yakuniy murakkab aralash sinov</b><p className="text-sm text-slate-500 mt-1">10 modul · 30 savol · 80 daqiqa · 3 tur</p></button>}</Section>
 <button className={panel+' w-full text-left flex items-center justify-between'} onClick={startDaily} disabled={Boolean(daily[today])}><span><b>Kunlik bitta savol</b><span className="block text-sm text-slate-500">{daily[today]?'Bugun bajarildi':'Har kuni yangi mashq'} · {streak} kun</span></span><span className="text-emerald-600">{daily[today]?'✓':'Boshlash →'}</span></button>
 <button className={panel+' w-full text-left'} onClick={()=>navigate('materials')}><b>Modullar va dars materiallari</b><span className="block text-sm text-slate-500 mt-1">{sector==='school'?'10 modul · 36 mavzu':groups.length+' mashq bo‘limi'} · Bepul</span></button>
 <button className={secondary+' w-full'} onClick={onLegacy}>Boshqa ta’lim xizmatlari</button></>}
 {tab==='materials'&&<>{sector!=='school'?<Section title="Boshlang‘ich kasbiy mashqlar">{groups.flatMap(g=>g.topics).map(t=><button className={panel+' w-full text-left'} key={t.id} onClick={()=>begin({title:t.title,questions:getTopicQuestions(t.id),minutes:15,kind:'practice'})}><b>{t.title}</b><p className="text-sm mt-1">{getTopicQuestions(t.id).length} savol · original mashq</p></button>)}<p className="text-sm">Ushbu yo‘nalish uchun rasmiy dars fayllari hali kelmagan.</p></Section>:<>
 {preview?<><button className={secondary} onClick={()=>setPreview(null)}>← Fayllar</button><h2 className="font-bold break-words">{preview.title}</h2>{preview.mime==='application/pdf'&&preview.url&&<iframe title={preview.title} className="w-full h-[65vh] rounded-xl border bg-white" src={preview.url.replace(/\/view(?:\?.*)?$/,'/preview')}/>}<a href={preview.url??module?.url} target="_blank" rel="noreferrer" className={action+' block text-center'}>Google Drive’da ochish</a></>:topic&&module?<><button className={secondary} onClick={()=>setTopic(null)}>← Mavzular</button><h2 className="text-xl font-bold">{module.number}.{topic.number}. {topic.title}</h2><div className="grid grid-cols-2 gap-3">{topicModes.map(({id,label})=>{const n=topicPool(topic,id).length;return <button key={id} disabled={!n} className={action+' text-left'} onClick={()=>startTopic(topic,id)}><b>{label}</b><span className="block text-sm">{n?Math.min(n,30)+' savol':'Savollar hali yo‘q'}</span></button>})}</div><Section title="Ma’ruza va taqdimotlar"><MaterialList files={topic.files} folder={module.url} onPreview={setPreview}/></Section><Section title="Audio dars">{topic.audio.length?topic.audio.map(a=><div key={a.url}><b>{a.title}</b><audio controls src={a.url} preload="none" className="w-full"/></div>):<p className="text-sm text-slate-500">Audio dars fayli hali yuklanmagan.</p>}</Section></>:module?<><button className={secondary} onClick={()=>setModule(null)}>← Modullar</button><h2 className="text-xl font-bold">{module.title}</h2>{module.topics.map(t=><button className={panel+' w-full text-left'} key={t.id} onClick={()=>setTopic(t)}><b>{module.number}.{t.number}. {t.title}</b><p className="text-sm text-slate-500 mt-1">{t.files.length} material · {getStructuredQuestions(t.quizId).length} test savoli</p></button>)}{module.files.length>0&&<MaterialList files={module.files} folder={module.url} onPreview={setPreview}/>}<a href={module.url} target="_blank" rel="noreferrer" className={secondary+' block text-center'}>Manba papkasi</a></>:<><input aria-label="Modul yoki mavzu qidirish" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Modul yoki mavzuni qidiring" className="w-full rounded-xl border p-3 bg-transparent"/><Section title="Menejerlik o‘quv modullari">{MATERIAL_MODULES.filter(m=>!query||(m.title+' '+m.topics.map(t=>t.title).join(' ')).toLowerCase().includes(query.toLowerCase())).map(m=><button className={panel+' w-full text-left'} onClick={()=>setModule(m)} key={m.number}><b>{m.title}</b><p className="text-sm text-slate-500 mt-1">{m.topics.length?m.topics.length+' mavzu · ':''}{m.files.length+m.topics.reduce((s,t)=>s+t.files.length,0)} material</p></button>)}{!query&&<button className={panel+' w-full text-left'} onClick={startAdvanced}><b>Yakuniy murakkab aralash sinov</b><p className="text-sm text-slate-500 mt-1">10 modul · 30 savol · 80 daqiqa · 3 tur</p></button>}</Section></>}
 </>}</>}
 {tab==='mentor'&&<><Section title="Shaxsiy murabbiy"><div className={panel}><p>Natijangiz: {history.stats.average}%. {history.stats.count===0?'Avval diagnostik sinov ishlang.':history.stats.average<70?'Xato javoblarni tahlil qilib, mavzu darslarini qayta o‘qing.':'Murakkab savollar va vaqtli sinovlar bilan mashq qiling.'}</p><button className={action+' mt-4 w-full'} onClick={()=>startExam(exams[0])}>Diagnostik sinov</button></div><button className={panel+' w-full text-left'} onClick={onAI}><b>AI murabbiy</b><p className="text-sm mt-1">Savolingizni yozing, tushuntirish oling.</p></button><button className={panel+' w-full text-left'} onClick={()=>begin({title:'Interaktiv keys mashqi',questions:sample(pool.filter(q=>q.level==='case'),10),minutes:30,kind:'practice'})}><b>Interaktiv keyslar</b><p className="text-sm mt-1">Boshqaruv vaziyatlari va javob tahlili.</p></button><button className={secondary+' w-full'} onClick={onSlides}>Taqdimot tayyorlash</button><button className={secondary+' w-full'} onClick={onStudent}>O‘quvchilar akademiyasi</button></Section></>}
 {tab==='live'&&<Section title="Jonli bilim sinovi"><div className={panel+' space-y-3'}><b>Soatlik challenge</b><p className="text-sm">Toshkent vaqti bilan 05:00–22:00 oralig‘ida soatlik testlar, 23:00 da kunlik natijalar.</p><button className={action+' w-full'} disabled={busy} onClick={()=>startLive()}>{busy?'Tekshirilmoqda…':'Faol testga qo‘shilish'}</button></div><button className={secondary+' w-full'} onClick={onRanking}>Umumiy reyting</button></Section>}
 {tab==='results'&&<Section title="Mening natijalarim"><div className={panel+' grid grid-cols-3 text-center gap-2'}>{[['Sinov',history.stats.count],['O‘rtacha',history.stats.average+'%'],['Rekord',history.stats.best+'%']].map(([label,value])=><div key={label}><strong className="block text-xl">{value}</strong><small>{label}</small></div>)}</div><button className={action+' w-full'} onClick={onRanking}>Umumiy reyting</button>{history.history.length===0?<p>Hali natija yo‘q.</p>:history.history.map(a=><div className={panel+' flex justify-between gap-2'} key={a.id}><span><b>{a.categoryId}</b><small className="block">{new Date(a.at).toLocaleDateString('uz-UZ')}</small></span><b>{a.correct}/{a.total}</b></div>)}</Section>}
 {tab==='profile'&&<Section title="Profil"><div className={panel+' space-y-3'}><h2 className="text-xl font-bold">{[getTelegramUser()?.first_name,getTelegramUser()?.last_name].filter(Boolean).join(' ')||'Mehmon'}</h2><p>{gate==='ok'&&getInitData()?'Telefon raqami tasdiqlangan':getInitData()?'Telegram akkaunti':'Brauzer orqali mashq rejimi'}</p><p className="text-emerald-700 font-bold">Barcha xizmatlar bepul</p><button className={secondary+' w-full'} onClick={()=>{setSector(null);save('sector',null)}}>Ta’lim yo‘nalishini almashtirish</button></div><div className={panel}><b>Kunlik seriya: {streak} kun</b><div className="grid grid-cols-7 gap-1 mt-3">{Array.from({length:7},(_,i)=>{let d=isoDate(Date.parse(today+'T12:00:00Z')-(6-i)*86400000);return <div key={d} title={d} className={'rounded-lg p-2 text-center '+(daily[d]?'bg-emerald-600 text-white':'bg-slate-100 text-slate-600')}>{d.slice(-2)}<br/>{daily[d]?'✓':'·'}</div>})}</div></div></Section>}
 {error&&<p className="rounded-xl border border-red-200 p-3 text-red-600" role="alert">{error}</p>}
 <nav aria-label="Asosiy menyu" className="fixed bottom-0 left-0 right-0 z-40 border-t bg-white/95 dark:bg-slate-950/95 backdrop-blur"><div className="mx-auto max-w-3xl grid grid-cols-6 gap-1 py-2 px-1" style={{paddingBottom:'max(8px,env(safe-area-inset-bottom))'}}>{tabs.map(([id,label,Icon])=><button key={id} onClick={()=>navigate(id)} aria-current={tab===id?'page':undefined} className={'rounded-xl py-2 px-1 text-[10px] sm:text-xs font-medium '+(tab===id?'bg-emerald-100 text-emerald-900':'text-slate-500 dark:text-slate-300')}><Icon aria-hidden className="mx-auto mb-1 h-6 w-6" strokeWidth={tab===id?2.4:1.7}/>{label}</button>)}</div></nav>
 </div>
}
