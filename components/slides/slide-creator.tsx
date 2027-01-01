'use client'
import {LoaderCircle,Sparkles,AlertTriangle,FileText,ArrowLeft} from 'lucide-react'
import {IconBadge,serviceVisual} from '@/components/learning-icons'
import {getInitData} from '@/lib/telegram'
import {LIMITS,parsePresentationInput,templatePresentation} from '@/lib/presentation-content'
import {useState} from 'react'
import type {PresentationData} from './slide-types'
import SlideViewer from './slide-viewer'
import DraftLibrary from './draft-library'
import type {DraftRecord} from '@/lib/presentation-draft-shape'

const field='w-full rounded-xl border bg-background p-3 outline-none focus:border-primary'
export default function SlideCreator({onBack}:{onBack:()=>void}){
 const [topic,setTopic]=useState(''),[author,setAuthor]=useState(''),[group,setGroup]=useState('')
 const [city,setCity]=useState(''),[year,setYear]=useState(String(new Date().getFullYear())),[notes,setNotes]=useState('')
 const [busy,setBusy]=useState(false),[error,setError]=useState(''),[presentation,setPresentation]=useState<PresentationData|null>(null),[initialRevision,setInitialRevision]=useState(0),[view,setView]=useState<'new'|'library'>('new')
 const openDraft=(record:DraftRecord)=>{setInitialRevision(record.revision);setPresentation(record.deck)}
 async function generate(mode:'ai'|'template'){
  if(busy)return
  setError('')
  let input
  try{input=parsePresentationInput({topic,author,group,city,year,notes,mode})}catch{setError('Mavzu va yilni to‘g‘ri kiriting.');return}
  setInitialRevision(0)
  if(mode==='template'){setPresentation(templatePresentation(input));return}
  const init=getInitData();if(!init){setError('AI uchun bot orqali kiring. Tahrirlanuvchi qolip hozir ham mavjud.');return}
  setBusy(true)
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),70000)
  try{
   const res=await fetch('/api/generate-slides',{method:'POST',headers:{'Content-Type':'application/json','X-Telegram-Init-Data':init},body:JSON.stringify(input),signal:controller.signal})
   const data=await res.json()
   if(!res.ok)throw Error(data?.error||'AI taqdimotni tayyorlab bo‘lmadi.')
   if(!Array.isArray(data.slides)||data.slides.length!==12)throw Error('AI to‘liq 12 ta slayd qaytarmadi.')
   setPresentation(data)
  }catch(e){setError(e instanceof Error&&e.name==='AbortError'?'AI javobi uzoq davom etdi. Qolip orqali davom etishingiz mumkin.':e instanceof Error?e.message:'Taqdimotni tayyorlab bo‘lmadi.')}
  finally{clearTimeout(timer);setBusy(false)}
 }
 if(presentation)return <SlideViewer key={presentation.id} data={presentation} initialRevision={initialRevision} onBack={()=>{setPresentation(null);setView('library')}}/>
 return <section className="mx-auto w-full max-w-2xl space-y-4">
  <button type="button" onClick={onBack} className="platform-link flex items-center gap-2"><ArrowLeft size={18}/>Orqaga</button>
  <div className="brand-hero p-5 sm:p-7">
   <div className="flex gap-3 items-center"><IconBadge visual={serviceVisual('Taqdimot yaratish')} large/><div><h1 className="text-2xl font-bold">Taqdimot studiyasi</h1><p className="hero-muted text-sm">12 slayd · Menejerlik va ta’lim · PPTX</p></div></div>
  </div>
  <div className="grid grid-cols-2 gap-2" aria-label="Taqdimot bo‘limi"><button type="button" disabled={busy} onClick={()=>setView('new')} aria-pressed={view==='new'} className={view==='new'?'platform-action':'platform-secondary'}>Yangi taqdimot</button><button type="button" disabled={busy} onClick={()=>setView('library')} aria-pressed={view==='library'} className={view==='library'?'platform-action':'platform-secondary'}>Taqdimotlarim</button></div>
  {view==='library'?<DraftLibrary onOpen={openDraft}/>:<form className="platform-card p-5 space-y-5" onSubmit={e=>{e.preventDefault();void generate('ai')}}>
   <div><label htmlFor="slide-topic" className="font-semibold text-sm block mb-2">Mavzu nomi</label><textarea id="slide-topic" rows={2} required maxLength={LIMITS.topic} value={topic} onChange={e=>setTopic(e.target.value)} placeholder="Maktab rivojida manfaatdor tomonlar hamkorligi" className={field}/><p className="text-xs text-muted-foreground text-right">{topic.length}/{LIMITS.topic}</p></div>
   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
    <div><label htmlFor="slide-author" className="font-semibold text-sm block mb-2">Muallif</label><input id="slide-author" maxLength={LIMITS.author} value={author} onChange={e=>setAuthor(e.target.value)} placeholder="Ism-familiya" className={field}/></div>
    <div><label htmlFor="slide-group" className="font-semibold text-sm block mb-2">Guruh / lavozim</label><input id="slide-group" maxLength={LIMITS.group} value={group} onChange={e=>setGroup(e.target.value)} placeholder="Menejerlik kursi" className={field}/></div>
    <div><label htmlFor="slide-city" className="font-semibold text-sm block mb-2">Shahar / hudud</label><input id="slide-city" value={city} maxLength={LIMITS.city} onChange={e=>setCity(e.target.value)} placeholder="Namangan" className={field}/></div>
    <div><label htmlFor="slide-year" className="font-semibold text-sm block mb-2">Yil</label><input id="slide-year" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} value={year} onChange={e=>setYear(e.target.value)} className={field}/></div>
   </div>
   <div><label htmlFor="slide-notes" className="font-semibold text-sm block mb-2">Manbalar va qo‘shimcha talablar (ixtiyoriy)</label><textarea id="slide-notes" rows={4} maxLength={LIMITS.notes} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Tekshirilgan hujjatlar, aniq ma’lumotlar, muammolar yoki kerakli takliflarni kiriting." className={field}/><p className="text-xs text-muted-foreground">AI yaratgan manba va faktlarni taqdim etishdan oldin tekshiring. Maxfiy ma’lumot kiritmang.</p></div>
   {error&&<div role="alert" className="tool-alert" data-tone="rose"><AlertTriangle size={18}/><span>{error}</span></div>}
   <div className="grid gap-2">
    <button type="submit" aria-busy={busy} disabled={busy||!topic.trim()} className="platform-action w-full">{busy?<LoaderCircle size={18} className="animate-spin"/>:<Sparkles size={18}/>} {busy?'AI mazmun tayyorlamoqda…':'AI yordamida yaratish'}</button>
    <button type="button" disabled={busy||!topic.trim()} onClick={()=>void generate('template')} className="platform-secondary w-full flex items-center justify-center gap-2"><FileText size={18}/> Tahrirlanuvchi bo‘sh qolip</button>
   </div>
  </form>}
 </section>
}
