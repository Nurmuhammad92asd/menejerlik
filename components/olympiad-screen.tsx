'use client'
import {useEffect,useRef,useState} from 'react'
import {drawCertificate,SAMPLE_CERT,SAMPLE_DIPLOMA,CERT_WIDTH,CERT_HEIGHT,type Cert} from '@/lib/olympiad-certificate'
import {ArrowLeft,Award,Trophy,Clock,School} from 'lucide-react'
import {getInitData,getTelegramUser} from '@/lib/telegram'
import {schoolsCatalog,STAGES,type Profile} from '@/lib/olympiad-shared'
import {schoolSubjects,SCHOOL_SUBJECTS,type SchoolSubject} from '@/lib/school-bank'
import {ATTESTATION_TRACKS} from '@/lib/attestation-practice'
type Question={id:string;question:string;options:string[]}
type Result={week:string;stage:number;score:number;code:string|null}
type Data={info:{week:string;stage:number;start:number;end:number;canStart:boolean};profile:Profile|null;locked:boolean;eligible:boolean;attempt:{submitted:boolean;score:number;deadline:number;expired:boolean}|null;results:Result[]}
type Session={questions:Question[];deadline:number;week:string;stage:number}
const initial:Profile={firstName:'',lastName:'',patronymic:'',region:'',district:'',school:'',role:'student',grade:1,subject:'math'}
const field='w-full rounded-xl border bg-background px-3 py-3 text-sm'
const caption='block text-sm font-semibold mb-1.5'
async function call(body?:unknown){
 const res=await fetch('/api/olympiad',{method:body?'POST':'GET',headers:{'X-Telegram-Init-Data':getInitData(),...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})})
 const data=await res.json();if(!res.ok)throw Error(data.error??'Ulanishda xatolik');return data
}
const sessionKey=(s:Session)=>'olympiad-answer:'+getTelegramUser()?.id+':'+s.week+':'+s.stage
function readAnswers(s:Session){try{const arr=JSON.parse(localStorage.getItem(sessionKey(s))??'[]');if(Array.isArray(arr)&&arr.length===s.questions.length&&arr.every(x=>Number.isInteger(x)&&x>=-1&&x<4))return arr as number[]}catch{}return s.questions.map(()=>-1)}
// Raster PDF keeps Uzbek Unicode names intact without external fonts or services.
function downloadCertificate(c:Cert,sample=false){
 const canvas=document.createElement('canvas');canvas.width=CERT_WIDTH;canvas.height=CERT_HEIGHT;
 const ctx=canvas.getContext('2d');if(!ctx)throw Error('Sertifikatni yaratib bo‘lmadi');
 drawCertificate(ctx,c,sample);
 const img=atob(canvas.toDataURL('image/jpeg',0.92).split(',')[1]);const bytes=Uint8Array.from(img,ch=>ch.charCodeAt(0))
 const enc=new TextEncoder(),chunks:Uint8Array[]=[];let len=0;const offsets:number[]=[0]
 const push=(s:string|Uint8Array)=>{const v=typeof s==='string'?enc.encode(s):s;chunks.push(v);len+=v.length}
 const obj=(n:number,body:string)=>{offsets[n]=len;push(n+' 0 obj\n'+body+'\nendobj\n')}
 push('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>')
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>')
 offsets[4]=len;push('4 0 obj\n<< /Type /XObject /Subtype /Image /Width 1600 /Height 1131 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bytes.length+' >>\nstream\n');push(bytes);push('\nendstream\nendobj\n')
 const commands='q 842 0 0 595 0 0 cm /Im0 Do Q';obj(5,'<< /Length '+commands.length+' >>\nstream\n'+commands+'\nendstream')
 const xref=len;push('xref\n0 6\n0000000000 65535 f \n');for(let i=1;i<6;i++)push(String(offsets[i]).padStart(10,'0')+' 00000 n \n');push('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF')
 const all=new Uint8Array(len);let pos=0;for(const chunk of chunks){all.set(chunk,pos);pos+=chunk.length}
 const url=URL.createObjectURL(new Blob([all.buffer],{type:'application/pdf'}));const link=document.createElement('a');link.href=url;link.download=sample?(c.rank<=3?'diplom-namuna.pdf':'sertifikat-namuna.pdf'):'bilim-ai-'+c.code+'.pdf';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
}
function CertificateSamples(){
 const [kind,setKind]=useState<'certificate'|'diploma'>('certificate')
 const ref=useRef<HTMLCanvasElement>(null),c=kind==='certificate'?SAMPLE_CERT:SAMPLE_DIPLOMA
 useEffect(()=>{const ctx=ref.current?.getContext('2d');if(ctx)drawCertificate(ctx,c,true)},[c])
 return <section className="platform-card p-4 space-y-3">
  <h2 className="font-bold text-lg">Sertifikat va diplom namunalari</h2>
  <div className="grid grid-cols-2 gap-2"><button type="button" onClick={()=>setKind('certificate')} aria-pressed={kind==='certificate'} className={kind==='certificate'?'platform-action':'platform-secondary'}>Sertifikat</button><button type="button" onClick={()=>setKind('diploma')} aria-pressed={kind==='diploma'} className={kind==='diploma'?'platform-action':'platform-secondary'}>Diplom</button></div>
  <canvas ref={ref} width={CERT_WIDTH} height={CERT_HEIGHT} aria-label={kind==='certificate'?'Ishtirok sertifikati namunasi':'G‘olib diplomi namunasi'} className="w-full h-auto rounded-lg border"/>
  <button type="button" className="platform-secondary w-full" onClick={()=>downloadCertificate(c,true)}>Namuna PDF yuklash</button>
  <p className="text-xs text-muted-foreground">Namuna haqiqiy hujjat emas. Bosqich tugagach shaxsiy natijangiz asosida tekshiriladigan hujjat beriladi.</p>
 </section>
}
export function OlympiadScreen({onBack}:{onBack:()=>void}){
 const [data,setData]=useState<Data|null>(null),[form,setForm]=useState<Profile>(initial),[edit,setEdit]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(''),[session,setSession]=useState<Session|null>(null),[answers,setAnswers]=useState<number[]>([]),[idx,setIdx]=useState(0),[now,setNow]=useState(Date.now()),[result,setResult]=useState<{score:number;total:number}|null>(null)
 const [leaderboard,setLeaderboard]=useState<{place:number;top:{school:string;district:string;region:string;score:number;place:number}[]}|null>(null)
 const sending=useRef(false)
 async function refresh(){const d:Data=await call();setData(d);if(d.profile)setForm(d.profile);return d}
 useEffect(()=>{refresh().catch(e=>setError(e.message));},[])
 useEffect(()=>{if(!session)return;const t=setInterval(()=>setNow(Date.now()),500);return()=>clearInterval(t)},[session])
 async function submit(){
  if(!session||sending.current)return;sending.current=true;setBusy(true);setError('')
  try{const r=await call({action:'submit',answers});setResult(r);try{localStorage.removeItem(sessionKey(session))}catch{}setSession(null);await refresh()}catch(e){setError(e instanceof Error?e.message:'Xatolik')}finally{setBusy(false);sending.current=false}
 }
 useEffect(()=>{if(session&&session.deadline-now<=4000&&session.deadline>now&&!sending.current)void submit()},[now,session])
 const update=(p:Partial<Profile>)=>setForm(v=>({...v,...p}))
 async function save(){setBusy(true);setError('');try{await call({action:'profile',profile:form});setEdit(false);await refresh()}catch(e){setError(e instanceof Error?e.message:'Xatolik')}finally{setBusy(false)}}
 async function start(){setBusy(true);setError('');try{const s:Session=await call({action:'start'});setAnswers(readAnswers(s));setIdx(0);setNow(Date.now());setSession(s);setResult(null)}catch(e){setError(e instanceof Error?e.message:'Xatolik')}finally{setBusy(false)}}
 async function certificate(code:string){setBusy(true);setError('');try{const c:Cert=await call({action:'certificate',code});downloadCertificate(c)}catch(e){setError(e instanceof Error?e.message:'Xatolik')}finally{setBusy(false)}}
 async function showRanking(code:string){setBusy(true);setError('');try{setLeaderboard(await call({action:'leaderboard',code}))}catch(e){setError(e instanceof Error?e.message:'Xatolik')}finally{setBusy(false)}}
 const back=()=>{if(session&&!window.confirm('Test davom etmoqda. Vaqt to‘xtamaydi. Chiqasizmi?'))return;onBack()}
 const remaining=session?Math.max(0,Math.ceil((session.deadline-now)/1000)):0
 return <main className="mx-auto max-w-3xl space-y-4 pb-10">
 <button onClick={back} className="platform-secondary flex items-center gap-2"><ArrowLeft size={18}/> Bosh sahifa</button>
 <header className="rounded-2xl bg-gradient-to-br from-teal-950 to-emerald-800 p-6 text-white"><Trophy className="mb-3 text-amber-300" size={34}/><h1 className="text-2xl font-bold">BILIM AI olimpiadasi</h1><p className="mt-2 text-sm text-emerald-100">Maktabdan respublika finaligacha. Bepul, mustaqil bilim sinovi.</p></header>
 {error&&<div role="alert" className="rounded-xl border border-red-400/40 bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-300">{error}</div>}
 {session?<section className="platform-card space-y-4 p-4">
 <div className="flex justify-between font-bold"><span>Savol {idx+1}/{session.questions.length}</span><span className="flex items-center gap-1"><Clock size={18}/>{Math.floor(remaining/60)}:{String(remaining%60).padStart(2,'0')}</span></div>
 <p className="text-lg font-semibold">{session.questions[idx].question}</p>
 {session.questions[idx].options.map((o,i)=><button key={i} disabled={busy||remaining===0} className={'w-full rounded-xl border p-3 text-left '+(answers[idx]===i?'border-emerald-600 bg-emerald-500/15 font-semibold':'bg-card')} onClick={()=>{const next=[...answers];next[idx]=i;setAnswers(next);try{localStorage.setItem(sessionKey(session),JSON.stringify(next))}catch{}}}>{String.fromCharCode(65+i)}. {o}</button>)}
 <div className="grid grid-cols-2 gap-2"><button className="platform-secondary" disabled={idx===0} onClick={()=>setIdx(i=>i-1)}>Oldingi</button><button className="platform-secondary" disabled={idx===session.questions.length-1} onClick={()=>setIdx(i=>i+1)}>Keyingi</button></div>
 <div className="grid grid-cols-6 gap-1">{answers.map((v,i)=><button key={i} onClick={()=>setIdx(i)} className={'rounded-lg border p-2 text-sm '+(idx===i?'ring-2 ring-emerald-500 ':'')+(v>=0?'bg-emerald-500/20':'')}>{i+1}</button>)}</div>
 <button className="platform-action w-full" disabled={busy||remaining===0} onClick={()=>{if(window.confirm('Javoblarni yakunlaysizmi?'))void submit()}}>{busy?'Yuborilmoqda…':'Testni topshirish ('+answers.filter(x=>x>=0).length+'/30)'}</button>
 {remaining===0&&<button className="platform-secondary w-full" onClick={()=>{setSession(null);void refresh()}}>Vaqt tugadi · Natijalarga qaytish</button>}
 </section>:<>
 {result&&<div className="platform-card p-4"><h2 className="font-bold text-xl">Natijangiz: {result.score}/{result.total}</h2><p className="text-sm text-muted-foreground">Reyting va sertifikat bosqich tugagandan keyin aniqlanadi.</p></div>}
 {data&&(!data.profile||edit)?<form className="platform-card space-y-3 p-4" onSubmit={e=>{e.preventDefault();void save()}}>
 <h2 className="text-lg font-bold">Ishtirokchi anketasi</h2><p className="text-sm text-muted-foreground">Ism-sharif sertifikatga yoziladi. Maktab va yo‘nalish bu haftadagi birinchi testdan keyin o‘zgarmaydi.</p>
 {([['lastName','Familiya'],['firstName','Ism'],['patronymic','Otasining ismi / sharifi']] as const).map(([key,label])=><label key={key} className={caption}>{label}<input required maxLength={70} className={field+' mt-1'} value={form[key]} onChange={e=>update({[key]:e.target.value})}/></label>)}
 <label className={caption}>Viloyat / hudud<select required className={field+' mt-1'} value={form.region} onChange={e=>update({region:e.target.value,district:'',school:''})}><option value="">Hududni tanlang</option>{Object.keys(schoolsCatalog).map(r=><option key={r}>{r}</option>)}</select></label>
 <label className={caption}>Tuman / shahar<select required disabled={!form.region} className={field+' mt-1'} value={form.district} onChange={e=>update({district:e.target.value,school:''})}><option value="">Tumanni tanlang</option>{Object.keys(schoolsCatalog[form.region]??{}).map(d=><option key={d}>{d}</option>)}</select></label>
 <label className={caption}>Maktab<select required disabled={!form.district} className={field+' mt-1'} value={form.school} onChange={e=>update({school:e.target.value})}><option value="">Maktabni tanlang</option>{(schoolsCatalog[form.region]?.[form.district]??[]).map(s=><option key={s}>{s}</option>)}</select></label>
 <label className={caption}>Kim sifatida qatnashasiz?<select className={field+' mt-1'} value={form.role} onChange={e=>{const role=e.target.value as Profile['role'];update({role,grade:role==='student'?1:0,subject:role==='student'?'math':role==='teacher'?'matematika':'management'})}}><option value="student">O‘quvchi</option><option value="teacher">O‘qituvchi</option><option value="director">Direktor</option></select></label>
 {form.role==='student'&&<label className={caption}>Sinf<select className={field+' mt-1'} value={form.grade} onChange={e=>update({grade:Number(e.target.value),subject:'math'})}>{Array.from({length:11},(_,i)=><option value={i+1} key={i}>{i+1}-sinf</option>)}</select></label>}
 {form.role!=='director'&&<label className={caption}>Fan<select className={field+' mt-1'} value={form.subject} onChange={e=>update({subject:e.target.value})}>{form.role==='student'?schoolSubjects(form.grade).map(s=><option key={s} value={s}>{SCHOOL_SUBJECTS[s as SchoolSubject]}</option>):ATTESTATION_TRACKS.filter(t=>t.area==='school').map(t=><option value={t.id} key={t.id}>{t.title}</option>)}</select></label>}
 <button type="submit" className="platform-action w-full" disabled={busy}>Anketani saqlash</button>
 <p className="text-xs text-muted-foreground">Ma’lumotlar faqat ishtirok va sertifikat uchun saqlanadi. Maktablar ochiq katalogdan olingan; ayrim yangi maktablar yetishmasligi mumkin.</p>
 </form>:data?.profile&&<section className="platform-card space-y-3 p-4"><div className="flex items-center gap-3"><School size={25} className="text-emerald-600"/><div><h2 className="font-bold">{data.profile.lastName} {data.profile.firstName}</h2><p className="text-sm text-muted-foreground">{data.profile.district} · {data.profile.school}</p></div></div>{!data.locked&&<button className="platform-secondary" onClick={()=>setEdit(true)}>Anketani tahrirlash</button>}<h3 className="font-bold text-lg">{data.info.stage?STAGES[data.info.stage-1]+' bosqichi':'Keyingi olimpiada dushanba kuni'}</h3><p className="text-sm">30 savol · 30 daqiqa · Bir urinish</p><p className="text-xs text-muted-foreground">Bosqich 09:00–22:00 (Toshkent vaqti). Yangi test 21:30 gacha. Kuchli uchlik keyingi bosqichga o‘tadi.</p>
 {data.attempt?.submitted?<p className="font-semibold text-emerald-600">Natijangiz: {data.attempt.score}/30</p>:<button className="platform-action w-full" disabled={busy||!data.info.stage||!data.eligible||!!data.attempt?.expired||(!data.info.canStart&&!data.attempt)} onClick={()=>void start()}>{data.attempt&&!data.attempt.expired?'Testni davom ettirish':'Musobaqani boshlash'}</button>}
 {!data.eligible&&data.info.stage>1&&<p className="text-sm text-muted-foreground">Keyingi bosqich uchun avvalgi bosqichda kuchli uchlikka kirish kerak.</p>}
 </section>}
 {!data&&!error&&<p className="platform-card p-4">Yuklanmoqda…</p>}
 <section className="platform-card p-4 space-y-2"><h2 className="font-bold text-lg">Haftalik olimpiada jadvali</h2>{STAGES.map((s,i)=><div className="flex justify-between border-b py-2 last:border-0 text-sm" key={s}><span>{['Dushanba','Seshanba','Chorshanba','Payshanba'][i]}</span><span className="font-semibold">{s}</span></div>)}<p className="text-xs text-muted-foreground">Har haftada yangi olimpiada. Mustaqil platforma, davlat olimpiadasi emas.</p></section>
 <CertificateSamples/>
 <section className="platform-card p-4 space-y-3"><h2 className="flex gap-2 items-center font-bold text-lg"><Award size={20}/> Natijalar va sertifikatlar</h2>{data?.results.length?data.results.map(r=><div className="flex items-center gap-3 border-b pb-2" key={r.week+':'+r.stage}><div className="flex-1"><p className="font-semibold">{STAGES[r.stage-1]} · {r.score}/30</p><p className="text-xs text-muted-foreground">{r.week}</p></div>{r.code?<div className="flex flex-wrap gap-1"><button className="platform-secondary" disabled={busy} onClick={()=>void certificate(r.code!)}>PDF</button><button className="platform-secondary" disabled={busy} onClick={()=>void showRanking(r.code!)}>Reyting</button></div>:<span className="text-xs">Bosqich yakuni kutilmoqda</span>}</div>):<p className="text-sm text-muted-foreground">Natijalar shu yerda ko‘rinadi.</p>}</section>
 {leaderboard&&<section className="platform-card p-4 space-y-2"><h2 className="font-bold">Reyting · O‘rningiz: {leaderboard.place}</h2>{leaderboard.top.map((row,i)=><div key={i} className="flex justify-between border-b py-2 text-sm"><span>{row.place}. {row.school} · {row.district}</span><strong>{row.score}/30</strong></div>)}<button className="platform-secondary" onClick={()=>setLeaderboard(null)}>Yopish</button></section>}
 </>}
 </main>
}
