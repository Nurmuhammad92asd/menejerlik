'use client'
import {useEffect,useMemo,useState} from 'react'
import {ArrowLeft,ChevronLeft,ChevronRight,Clock3,Download,Play,Pause,RotateCcw,MessageCircleQuestion} from 'lucide-react'
import type {PresentationData} from './slide-types'
import {REHEARSAL_MINUTES,rehearsalPlan,rehearsalText,clockText} from '@/lib/presentation-rehearsal'
import {ContentSlide,TitleSlide} from './slide-renderer'

export default function RehearsalStudio({data,onBack}:{data:PresentationData;onBack:()=>void}){
 const [minutes,setMinutes]=useState(10),[current,setCurrent]=useState(0)
 const [startedAt,setStartedAt]=useState<number|null>(null),[accumulated,setAccumulated]=useState(0),[now,setNow]=useState(Date.now())
 const [showQuestion,setShowQuestion]=useState(false),[checklist,setChecklist]=useState<Record<string,boolean>>({})
 const [message,setMessage]=useState('')
 const plan=useMemo(()=>rehearsalPlan(data,minutes),[data,minutes])
 const slide=data.slides[current],step=plan[current],total=minutes*60
 const elapsed=Math.floor((accumulated+(startedAt===null?0:Math.max(0,now-startedAt)))/1000)
 const covered=plan.filter(p=>checklist[p.id]).length
 const running=startedAt!==null
 useEffect(()=>{
  if(!running)return
  const timer=setInterval(()=>setNow(Date.now()),250)
  return()=>clearInterval(timer)
 },[running])
 function toggle(){const time=Date.now();if(startedAt===null){setNow(time);setStartedAt(time)}else{setAccumulated(v=>v+Math.max(0,time-startedAt));setStartedAt(null);setNow(time)}}
 function reset(){setStartedAt(null);setAccumulated(0);setNow(Date.now());setCurrent(0);setShowQuestion(false);setChecklist({})}
 function move(i:number){setCurrent(Math.max(0,Math.min(data.slides.length-1,i)));setShowQuestion(false)}
 function download(){
  try{
   const url=URL.createObjectURL(new Blob([rehearsalText(data,minutes)],{type:'text/plain;charset=utf-8'})),a=document.createElement('a')
   a.href=url;a.download='Bilim-AI-himoya-rejasi.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)
   setMessage('Nutq rejasi yuklashga yuborildi.')
  }catch{setMessage('Nutq rejasini yuklab bo‘lmadi.')}
 }
 if(!step||!slide)return null
 return <section className="inner-flow space-y-4">
  <header className="platform-card p-4 space-y-3">
   <button type="button" onClick={()=>{if(!running||confirm('Mashqni yakunlab, muharrirga qaytasizmi?'))onBack()}} className="platform-link flex items-center gap-2"><ArrowLeft size={18}/>Muharrirga qaytish</button>
   <h1 className="text-xl font-bold">Himoyaga tayyorgarlik</h1>
   <p className="text-sm text-muted-foreground">{data.topic}</p>
   <label className="text-sm font-semibold block">Ajratilgan vaqt<select aria-label="Himoya uchun vaqt" className="w-full rounded-xl border bg-background p-3 mt-2" value={minutes} disabled={running||accumulated>0} onChange={e=>setMinutes(Number(e.target.value))}>{REHEARSAL_MINUTES.map(n=><option value={n} key={n}>{n} daqiqa</option>)}</select></label>
   <div className="grid grid-cols-2 gap-3">
    <div className="rounded-xl bg-muted p-3"><span className="text-xs text-muted-foreground">O‘tgan vaqt</span><b className="text-2xl block tabular-nums">{clockText(elapsed)}</b></div>
    <div className="rounded-xl bg-muted p-3"><span className="text-xs text-muted-foreground">{elapsed>total?'Ortiqcha vaqt':'Qolgan vaqt'}</span><b className={'text-2xl block tabular-nums '+(elapsed>total?'text-rose-600':'')}>{clockText(Math.abs(total-elapsed))}</b></div>
   </div>
   <div role="progressbar" aria-label="Himoya vaqti" aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.min(total,elapsed)} className="h-2 rounded-full bg-muted overflow-hidden"><div className="h-full bg-primary rounded-full" style={{width:Math.min(100,elapsed/total*100)+'%'}}/></div>
   <div className="grid grid-cols-2 gap-2"><button type="button" onClick={toggle} className="platform-action flex items-center justify-center gap-2">{running?<Pause size={18}/>:<Play size={18}/>} {running?'Pauza':'Boshlash'}</button><button type="button" onClick={reset} className="platform-secondary flex items-center justify-center gap-2"><RotateCcw size={18}/>Qayta boshlash</button></div>
  </header>
  <div className="slide-preview">{slide.type==='title'?<TitleSlide data={data}/>:<ContentSlide slide={slide} design={data.design}/>}</div>
  <section className="platform-card p-4 space-y-3">
   <div className="flex justify-between items-center gap-2"><span className="font-bold">{current+1} / {plan.length} · {step.title}</span><span className="text-xs shrink-0 flex items-center gap-1"><Clock3 size={15}/>{clockText(step.seconds)}</span></div>
   <p className="text-xs text-muted-foreground">Reja bo‘yicha shu slayd yakuni: {clockText(step.cumulative)} · {elapsed>step.cumulative?'Rejadan '+clockText(elapsed-step.cumulative)+' kech':'Rejagacha '+clockText(step.cumulative-elapsed)}</p>
   <h2 className="font-bold">Nutq uchun eslatma</h2><p className="text-sm whitespace-pre-wrap break-words">{step.notes}</p>
   <button type="button" onClick={()=>setShowQuestion(v=>!v)} className="platform-secondary w-full flex items-center justify-center gap-2"><MessageCircleQuestion size={18}/>{showQuestion?'Savolni yashirish':'Himoya savolini ko‘rsatish'}</button>
   {showQuestion&&<div className="rounded-xl border p-3 space-y-1"><p className="font-semibold text-sm">{step.question}</p><p className="text-xs text-muted-foreground">Og‘zaki javob berib, slayddagi dalil bilan asoslang.</p></div>}
   <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(checklist[step.id])} onChange={e=>setChecklist(old=>({...old,[step.id]:e.target.checked}))}/> Bu slaydga tayyorman</label>
   <p className="text-xs text-muted-foreground">Tayyor slaydlar: {covered}/{plan.length} (o‘z bahoyingiz)</p>
   <div className="grid grid-cols-2 gap-2"><button type="button" disabled={!current} onClick={()=>move(current-1)} className="platform-secondary"><ChevronLeft size={18}/>Oldingi</button><button type="button" disabled={current===plan.length-1} onClick={()=>move(current+1)} className="platform-action">Keyingi<ChevronRight size={18}/></button></div>
  </section>
  <button type="button" onClick={download} className="platform-secondary w-full flex items-center justify-center gap-2"><Download size={18}/>Nutq rejasini yuklash (.txt)</button>
  {message&&<p role="status" className="text-sm text-muted-foreground">{message}</p>}
 </section>
}
