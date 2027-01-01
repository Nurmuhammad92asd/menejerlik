'use client'
import {useState,useEffect} from 'react'
import {ArrowLeft,ChevronLeft,ChevronRight,Download,LoaderCircle,Check,AlertTriangle,Pencil,CloudUpload,Plus,Trash2,ArrowUp,ArrowDown,Copy,Play,X,Mic} from 'lucide-react'
import {saveLocalDraft,saveCloudDraft} from '@/lib/presentation-draft-client'
import {editSlideList,presentationBackup} from '@/lib/presentation-draft-shape'
import {LIMITS} from '@/lib/presentation-content'
import type {PresentationData,SlideData} from './slide-types'
import {PALETTES} from './slide-types'
import {resolveSlidePalette} from './slide-palette'
import {TitleSlide,ContentSlide} from './slide-renderer'
import RehearsalStudio from './rehearsal-studio'
import {slideSpeech} from '@/lib/presentation-rehearsal'
export default function SlideViewer({data:initial,initialRevision=0,onBack}:{data:PresentationData;initialRevision?:number;onBack:()=>void}){
 const [data,setData]=useState(initial),[editing,setEditing]=useState(false)
 const [current,setCurrent]=useState(0),[revision,setRevision]=useState(initialRevision)
 const [localSaved,setLocalSaved]=useState(false),[saving,setSaving]=useState(false),[saveMessage,setSaveMessage]=useState(''),[presenting,setPresenting]=useState(false),[rehearsing,setRehearsing]=useState(false)
 const [activeDesign,setActiveDesign]=useState(()=>PALETTES.find(p=>p.primary===data.design?.primary&&p.secondary===data.design?.secondary&&p.accent===data.design?.accent)??PALETTES[0])
 const [isDownloading,setIsDownloading]=useState(false),[error,setError]=useState('')
 const slide=data.slides[current],design=resolveSlidePalette(activeDesign)
 useEffect(()=>{setLocalSaved(saveLocalDraft({...data,design:activeDesign},revision))},[data,activeDesign,revision])
 useEffect(()=>{
  if(!presenting)return
  const key=(e:KeyboardEvent)=>{if(e.key==='Escape')setPresenting(false);else if(e.key==='ArrowRight'){e.preventDefault();setCurrent(c=>Math.min(data.slides.length-1,c+1))}else if(e.key==='ArrowLeft'){e.preventDefault();setCurrent(c=>Math.max(0,c-1))}}
  window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)
 },[presenting,data.slides.length])
 async function saveCloud(){
  if(saving)return;setSaving(true);setSaveMessage('')
  try{const r=await saveCloudDraft({...data,design:activeDesign},revision);setRevision(r.revision);setSaveMessage('Bulutga nusxa saqlandi. Keyingi tahrirlarni ham saqlashni unutmang.')}
  catch(e){setSaveMessage(e instanceof Error?e.message:'Bulutga saqlab bo‘lmadi.')}
  finally{setSaving(false)}
 }
 function copyDeck(){
  const copy={...data,id:crypto.randomUUID(),topic:(data.topic.slice(0,LIMITS.topic-8)+' (nusxa)')}
  if(!saveLocalDraft({...copy,design:activeDesign},0)){setSaveMessage('Qurilmada joy yetarli emas yoki mavzu bo‘sh.');return}
  setData(copy);setRevision(0);setSaveMessage('Yangi nusxa yaratildi. Uni alohida bulutga saqlashingiz mumkin.')
 }
 function manage(action:'add'|'delete'|'up'|'down'){
  if(action==='delete'&&!confirm('Ushbu slaydni o‘chirasizmi?'))return
  const next=editSlideList(data.slides,current,action)
  setData(d=>({...d,slides:next.slides}));setCurrent(next.index)
  if(action==='add')setEditing(true)
 }
 const updateSlide=(patch:Partial<SlideData>)=>setData(d=>({...d,slides:d.slides.map((s,i)=>i===current?{...s,...patch}:s)}))
 function downloadBackup(){
  try{
   const raw=presentationBackup({...data,design:activeDesign})
   const url=URL.createObjectURL(new Blob([raw],{type:'application/json'})),a=document.createElement('a')
   a.href=url;a.download='Bilim-AI-zaxira-'+data.id.slice(0,8)+'.json'
   document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)
   setSaveMessage('Tahrirlanadigan zaxira fayli yuklashga yuborildi. Uni Taqdimotlarim bo‘limida qayta oching.')
  }catch{setSaveMessage('Zaxira faylini tayyorlab bo‘lmadi. Mavzu va matnlarni tekshiring.')}
 }
 async function download(){
  if(isDownloading||!slide)return
  setIsDownloading(true);setError('')
  try{
   const res=await fetch('/api/download-pptx',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slides:data.slides,topic:data.topic,author:data.author,group:data.group,city:data.city,year:data.year,design:activeDesign})})
   if(!res.ok){const body=await res.json().catch(()=>null);throw Error(body?.error||'PPTX faylini yuklab bo‘lmadi.')}
   const url=URL.createObjectURL(await res.blob()),a=document.createElement('a')
   a.href=url;a.download=(data.topic||'Taqdimot').replace(/[\\/:*?"<>|]/g,'_').slice(0,100)+'.pptx';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)
  }catch(e){setError(e instanceof Error?e.message:'Faylni yuklab bo‘lmadi.')}finally{setIsDownloading(false)}
 }
 if(!slide)return <div className="platform-card p-4"><p>Slaydlar topilmadi.</p><button onClick={onBack} className="platform-secondary mt-3">Orqaga</button></div>
 if(rehearsing)return <RehearsalStudio data={{...data,design:activeDesign}} onBack={()=>setRehearsing(false)}/>
 if(presenting)return <div role="dialog" aria-label="Taqdimot namoyishi" aria-modal="true" className="fixed inset-0 z-[100] bg-background flex flex-col p-3 gap-3">
  <div className="flex justify-between items-center gap-2"><b className="truncate">{data.topic}</b><button autoFocus type="button" onClick={()=>setPresenting(false)} className="platform-secondary flex items-center gap-1"><X size={18}/>Yopish</button></div>
  <div className="flex-1 min-h-0 flex items-center justify-center"><div className="slide-preview" style={{background:design.secondary,maxWidth:'min(100%, calc(177.777dvh - 266px))'}}>{slide.type==='title'?<TitleSlide data={{...data,design:activeDesign}}/>:<ContentSlide slide={slide} design={activeDesign}/>}</div></div>
  <div className="flex gap-3 items-center justify-center"><button type="button" disabled={current===0} onClick={()=>setCurrent(c=>Math.max(0,c-1))} className="platform-secondary"><ChevronLeft size={20}/>Oldingi</button><span className="text-sm tabular-nums">{current+1} / {data.slides.length}</span><button type="button" disabled={current===data.slides.length-1} onClick={()=>setCurrent(c=>Math.min(data.slides.length-1,c+1))} className="platform-action">Keyingi<ChevronRight size={20}/></button></div>
 </div>
 return <section className="inner-flow">
  <header className="platform-card p-4 space-y-3"><button type="button" onClick={()=>{if(saveLocalDraft({...data,design:activeDesign},revision)||confirm('Qurilmaga saqlab bo‘lmadi. Tahrirlarni yo‘qotish xavfi bor. Chiqasizmi?'))onBack()}} className="platform-link flex items-center gap-2 text-sm"><ArrowLeft size={18}/>Taqdimotlarim</button><h1 className="font-bold text-lg break-words">{data.topic}</h1><div className="flex flex-wrap items-center justify-between gap-2"><span className="text-sm text-muted-foreground">{current+1} / {data.slides.length} slayd</span><button type="button" onClick={download} disabled={isDownloading} aria-busy={isDownloading} className="platform-action text-sm">{isDownloading?<LoaderCircle size={18} className="animate-spin"/>:<Download size={18}/>} {isDownloading?'Yuklanmoqda…':'PPTX yuklash'}</button></div><div className="grid grid-cols-2 gap-2"><button type="button" disabled={saving} onClick={()=>void saveCloud()} className="platform-secondary flex items-center justify-center gap-2">{saving?<LoaderCircle size={17} className="animate-spin"/>:<CloudUpload size={17}/>}Bulutga saqlash</button><button type="button" disabled={saving} onClick={copyDeck} className="platform-secondary flex items-center justify-center gap-2"><Copy size={17}/>Nusxa yaratish</button></div><button type="button" onClick={downloadBackup} className="platform-secondary w-full flex items-center justify-center gap-2"><Download size={17}/>Tahrirlanadigan zaxira (.json)</button><button type="button" onClick={()=>setPresenting(true)} className="platform-secondary w-full flex items-center justify-center gap-2"><Play size={17}/>Taqdimotni namoyish qilish</button><button type="button" onClick={()=>setRehearsing(true)} className="platform-action w-full flex items-center justify-center gap-2"><Mic size={17}/>Himoyaga tayyorgarlik</button><p role="status" className="text-xs text-muted-foreground">{localSaved?'Qoralama qurilmaga avtomatik saqlandi.':'Qoralama saqlanmadi: joy, mavzu yoki slayd uzunligini tekshiring.'}</p>{saveMessage&&<p role="status" className="text-sm text-muted-foreground">{saveMessage}</p>}{data.source==='template'&&<p className="text-xs text-muted-foreground">Bo‘sh qolip · matn va jadvallarni o‘zingiz to‘ldiring.</p>}{data.source==='ai'&&<p className="text-xs text-muted-foreground">AI qoralamasi · manbalar va faktlarni tekshiring.</p>}{error&&<div role="alert" className="tool-alert" data-tone="rose"><AlertTriangle size={18}/><span>{error}</span></div>}</header>
  <section className="platform-card p-4 space-y-2"><h2 className="font-semibold">Dizayn</h2><p className="text-sm text-muted-foreground" aria-live="polite">{activeDesign.name}</p><div className="slide-palette-list" aria-label="Rang palitrasi">{PALETTES.map(opt=><button type="button" key={opt.name} aria-label={opt.name} aria-pressed={activeDesign.name===opt.name} onClick={()=>setActiveDesign(opt)} className="slide-palette-swatch" style={{backgroundColor:opt.primary,color:resolveSlidePalette(opt).onPrimary}}><span style={{backgroundColor:opt.accent}}/>{activeDesign.name===opt.name&&<Check size={18} aria-hidden="true"/>}</button>)}</div></section>
  <div className="flex items-center justify-between gap-2"><span className="font-semibold text-sm">{slide.type==='title'?'Titul varaq':slide.title}</span><button type="button" className="platform-secondary flex items-center gap-2" onClick={()=>setEditing(v=>!v)}><Pencil size={16}/>{editing?'Tahrirni yopish':'Slaydni tahrirlash'}</button></div>
  <div className="platform-card p-3 flex flex-wrap items-center gap-2" aria-label="Slayd boshqaruvi">
   <button type="button" disabled={data.slides.length>=20} onClick={()=>manage('add')} className="platform-secondary flex items-center gap-1"><Plus size={16}/>Slayd qo‘shish</button>
   <button type="button" aria-label="Oldinga siljitish" disabled={current<=1||current===data.slides.length-1} onClick={()=>manage('up')} className="platform-secondary p-2"><ArrowUp size={17}/></button>
   <button type="button" aria-label="Orqaga siljitish" disabled={current===0||current>=data.slides.length-2} onClick={()=>manage('down')} className="platform-secondary p-2"><ArrowDown size={17}/></button>
   <button type="button" disabled={current===0||current===data.slides.length-1} onClick={()=>manage('delete')} className="platform-secondary flex items-center gap-1"><Trash2 size={16}/>O‘chirish</button>
  </div>
  {editing&&<SlideEditor data={data} slide={slide} update={updateSlide} updateTopic={topic=>setData(d=>({...d,topic}))} updateMeta={patch=>setData(d=>({...d,...patch}))}/>}
  <div className="slide-preview" style={{background:design.secondary}}>{slide.type==='title'?<TitleSlide data={{...data,design:activeDesign}}/>:<ContentSlide slide={slide} design={activeDesign}/>}</div>
  <div className="platform-card p-3 space-y-3"><div className="flex justify-between gap-2"><button type="button" onClick={()=>setCurrent(c=>Math.max(0,c-1))} disabled={current===0} className="platform-secondary flex items-center gap-1 flex-1"><ChevronLeft size={18}/>Oldingi</button><button type="button" onClick={()=>setCurrent(c=>Math.min(data.slides.length-1,c+1))} disabled={current===data.slides.length-1} className="platform-action flex-1">Keyingi<ChevronRight size={18}/></button></div><div className="slide-page-list" aria-label="Slaydni tanlash">{data.slides.map((s,i)=><button type="button" key={s.id??i} aria-label={(i+1)+'-slayd'} aria-current={i===current?'page':undefined} className="slide-page-number" onClick={()=>setCurrent(i)}>{i+1}</button>)}</div></div>
 </section>
}

function SlideEditor({data,slide,update,updateTopic,updateMeta}:{data:PresentationData;slide:SlideData;update:(p:Partial<SlideData>)=>void;updateTopic:(s:string)=>void;updateMeta:(p:Partial<PresentationData>)=>void}){
 const cls='w-full border rounded-lg p-2.5 bg-background text-sm'
 return <section className="platform-card p-4 space-y-4">
  <label className="block text-sm font-semibold">Sarlavha<input className={cls+' mt-1'} maxLength={slide.type==='title'?LIMITS.topic:LIMITS.title} value={slide.type==='title'?data.topic:slide.title??''} onChange={e=>slide.type==='title'?updateTopic(e.target.value):update({title:e.target.value})}/></label>
  {slide.type==='title'&&<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{([{key:'author',label:'Muallif',max:LIMITS.author},{key:'group',label:'Guruh / lavozim',max:LIMITS.group},{key:'city',label:'Hudud',max:LIMITS.city},{key:'year',label:'Yil',max:4}] as const).map(f=><label key={f.key} className="text-sm font-semibold">{f.label}<input className={cls+' mt-1'} value={data[f.key]} maxLength={f.max} onChange={e=>updateMeta({[f.key]:e.target.value})}/></label>)}</div>}
  <div className="space-y-2"><label className="block text-sm font-semibold">Ma’ruzachi eslatmasi<textarea className={cls+' mt-1'} rows={4} maxLength={LIMITS.speakerNotes} value={slide.speakerNotes??''} onChange={e=>update({speakerNotes:e.target.value})} placeholder="Slaydni himoya qilayotganda aytadigan nutqingiz"/></label><button type="button" className="platform-secondary text-sm" onClick={()=>{if(!slide.speakerNotes?.trim()||confirm('Mavjud eslatmani slayd asosida tuzilgan yangi eslatma bilan almashtirasizmi?'))update({speakerNotes:slideSpeech({...slide,speakerNotes:''},data.topic).slice(0,LIMITS.speakerNotes)})}}>Slayd asosida eslatma tayyorlash</button><p className="text-xs text-muted-foreground">Eslatma PPTX faylining ma’ruzachi qaydlariga tushadi, slaydda ko‘rinmaydi.</p></div>
  {slide.type!=='title'&&slide.content!==undefined&&<label className="block text-sm font-semibold">Matn<textarea className={cls+' mt-1'} rows={4} maxLength={LIMITS.content} value={slide.content} onChange={e=>update({content:e.target.value})}/></label>}
  {slide.bullets?.map((b,i)=><label className="block text-sm font-semibold" key={i}>{i+1}-band<textarea className={cls+' mt-1'} rows={2} maxLength={LIMITS.bullet} value={b} onChange={e=>update({bullets:slide.bullets!.map((v,j)=>j===i?e.target.value:v)})}/></label>)}
  {slide.foreignData?.map((f,i)=><div key={i} className="rounded-xl border p-3 space-y-2"><label className="block text-sm font-semibold">Davlat / tajriba {i+1}<input className={cls+' mt-1'} maxLength={LIMITS.country} value={f.country} onChange={e=>update({foreignData:slide.foreignData!.map((v,j)=>j===i?{...v,country:e.target.value}:v)})}/></label><textarea aria-label={i+1+'-tajriba matni'} className={cls} rows={3} maxLength={LIMITS.foreign} value={f.text} onChange={e=>update({foreignData:slide.foreignData!.map((v,j)=>j===i?{...v,text:e.target.value}:v)})}/></div>)}
  {slide.tableData?.rows.map((row,i)=><div key={i} className="rounded-xl border p-3 space-y-2"><p className="font-semibold text-sm">{i+1}-qator</p>{row.map((cell,j)=><label key={j} className="block text-xs font-semibold">{slide.tableData!.headers[j]}<textarea rows={2} className={cls+' mt-1'} maxLength={LIMITS.cell} value={cell} onChange={e=>update({tableData:{...slide.tableData!,rows:slide.tableData!.rows.map((r,k)=>k===i?r.map((c,m)=>m===j?e.target.value:c):r)}})}/></label>)}</div>)}
 </section>
}
