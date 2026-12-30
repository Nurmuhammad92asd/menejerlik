'use client'
import {useState} from 'react'
import {ArrowLeft,ChevronLeft,ChevronRight,Download,LoaderCircle,Check,AlertTriangle} from 'lucide-react'
import type {PresentationData} from './slide-types'
import {PALETTES} from './slide-types'
import {resolveSlidePalette} from './slide-palette'
import {TitleSlide,ContentSlide} from './slide-renderer'
export default function SlideViewer({data,onBack}:{data:PresentationData;onBack:()=>void}){
 const [current,setCurrent]=useState(0)
 const [activeDesign,setActiveDesign]=useState(()=>PALETTES.find(p=>p.primary===data.design?.primary&&p.secondary===data.design?.secondary&&p.accent===data.design?.accent)??PALETTES[0])
 const [isDownloading,setIsDownloading]=useState(false),[error,setError]=useState('')
 const slide=data.slides[current],design=resolveSlidePalette(activeDesign)
 async function download(){
  if(isDownloading||!slide)return
  setIsDownloading(true);setError('')
  try{
   const res=await fetch('/api/download-pptx',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slides:data.slides,topic:data.topic,author:data.author,group:data.group,city:data.city,year:data.year,design:activeDesign})})
   if(!res.ok)throw Error('PPTX faylini yuklab bo‘lmadi.')
   const url=URL.createObjectURL(await res.blob()),a=document.createElement('a')
   a.href=url;a.download=(data.topic||'Taqdimot')+'.pptx';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)
  }catch(e){setError(e instanceof Error?e.message:'Faylni yuklab bo‘lmadi.')}finally{setIsDownloading(false)}
 }
 if(!slide)return <div className="platform-card p-4"><p>Slaydlar topilmadi.</p><button onClick={onBack} className="platform-secondary mt-3">Orqaga</button></div>
 return <section className="inner-flow">
  <header className="platform-card p-4 space-y-3"><button type="button" onClick={onBack} className="platform-link flex items-center gap-2 text-sm"><ArrowLeft size={18}/>Yangi taqdimot</button><h1 className="font-bold text-lg break-words">{data.topic}</h1><div className="flex flex-wrap items-center justify-between gap-2"><span className="text-sm text-muted-foreground">{current+1} / {data.slides.length} slayd</span><button type="button" onClick={download} disabled={isDownloading} aria-busy={isDownloading} className="platform-action text-sm">{isDownloading?<LoaderCircle size={18} className="animate-spin"/>:<Download size={18}/>} {isDownloading?'Yuklanmoqda…':'PPTX yuklash'}</button></div>{error&&<div role="alert" className="tool-alert" data-tone="rose"><AlertTriangle size={18}/><span>{error}</span></div>}</header>
  <section className="platform-card p-4 space-y-2"><h2 className="font-semibold">Dizayn</h2><p className="text-sm text-muted-foreground" aria-live="polite">{activeDesign.name}</p><div className="slide-palette-list" aria-label="Rang palitrasi">{PALETTES.map(opt=><button type="button" key={opt.name} aria-label={opt.name} aria-pressed={activeDesign.name===opt.name} onClick={()=>setActiveDesign(opt)} className="slide-palette-swatch" style={{backgroundColor:opt.primary,color:resolveSlidePalette(opt).onPrimary}}><span style={{backgroundColor:opt.accent}}/>{activeDesign.name===opt.name&&<Check size={18} aria-hidden="true"/>}</button>)}</div></section>
  <div className="slide-preview" style={{background:design.secondary}}>{slide.type==='title'?<TitleSlide data={{...data,design:activeDesign}}/>:<ContentSlide slide={slide} design={activeDesign}/>}</div>
  <div className="platform-card p-3 space-y-3"><div className="flex justify-between gap-2"><button type="button" onClick={()=>setCurrent(c=>Math.max(0,c-1))} disabled={current===0} className="platform-secondary flex items-center gap-1 flex-1"><ChevronLeft size={18}/>Oldingi</button><button type="button" onClick={()=>setCurrent(c=>Math.min(data.slides.length-1,c+1))} disabled={current===data.slides.length-1} className="platform-action flex-1">Keyingi<ChevronRight size={18}/></button></div><div className="slide-page-list" aria-label="Slaydni tanlash">{data.slides.map((s,i)=><button type="button" key={s.id??i} aria-label={(i+1)+'-slayd'} aria-current={i===current?'page':undefined} className="slide-page-number" onClick={()=>setCurrent(i)}>{i+1}</button>)}</div></div>
 </section>
}
