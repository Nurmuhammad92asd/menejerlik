'use client'
import {useEffect,useRef,useState} from 'react'
import {CloudUpload,CheckCircle2,AlertTriangle,RefreshCw} from 'lucide-react'
import {pendingRankedCount,rejectedRankedCount,retryRankedAttempts,retryRejectedRankedAttempts,RANKED_SYNC_EVENT} from '@/lib/ranked-practice-sync'
export default function RankedSyncNotice({revision=0,onSynced}:{revision?:number;onSynced?:()=>void}){
 const [count,setCount]=useState(0),[rejected,setRejected]=useState(0),[busy,setBusy]=useState(false),[notice,setNotice]=useState(''),[error,setError]=useState(false)
 const running=useRef(false),callback=useRef(onSynced);callback.current=onSynced
 useEffect(()=>{const update=(e?:Event)=>{setCount(pendingRankedCount());setRejected(rejectedRankedCount());if(e instanceof CustomEvent&&e.detail?.synced>0)callback.current?.()};update();window.addEventListener(RANKED_SYNC_EVENT,update);return()=>window.removeEventListener(RANKED_SYNC_EVENT,update)},[revision])
 async function sync(checkRejected=false){
  if(running.current)return
  running.current=true;setBusy(true);setNotice('');setError(false)
  try{
   const sent=await (checkRejected?retryRejectedRankedAttempts():retryRankedAttempts()),left=pendingRankedCount(),bad=rejectedRankedCount();setCount(left);setRejected(bad);setError(!sent&&(checkRejected?bad:left)>0)
   setNotice(sent?sent+' ta natija reytingga yuborildi.':checkRejected&&bad?'Server ayrim eski natijalarni qabul qilmadi. Ular qurilmada saqlangan.':left?'Yuborilmadi. Internet va Telegram telefon tasdig‘ini tekshiring.':'Yuborilmagan natija qolmadi.')
  }catch{setError(true);setNotice('Natijalarni yuborib bo‘lmadi. Qayta urinib ko‘ring.');setCount(pendingRankedCount());setRejected(rejectedRankedCount())}
  finally{running.current=false;setBusy(false)}
 }
 if(!count&&!rejected&&!notice)return null
 return <div className="platform-card space-y-2 p-3 text-sm" role="status">
 {count>0&&<><div className="flex items-start gap-2"><CloudUpload size={20} className="shrink-0 text-primary"/><div><p className="font-semibold">{count} ta natija yuborish navbatida</p><p className="text-muted-foreground">Internet tiklanganda avtomatik yuboriladi. Hozir ham qayta urinishingiz mumkin.</p></div></div><button type="button" className="platform-secondary w-full" disabled={busy} aria-busy={busy} onClick={()=>void sync()}><RefreshCw size={17} className={busy?'animate-spin':''}/>{busy?'Yuborilmoqda…':'Reytingga qayta yuborish'}</button></>}
 {rejected>0&&<div className="rounded-xl border p-3 space-y-2"><div className="flex gap-2"><AlertTriangle size={18} className="shrink-0 text-amber-600"/><p className="text-sm">{rejected} ta natija server tomonidan rad etilgan, ammo qurilmada saqlangan. Boshqa natijalar yuborilishiga to‘sqinlik qilmaydi.</p></div><button className="platform-secondary w-full" type="button" disabled={busy} onClick={()=>void sync(true)}>Eski natijalarni qayta tekshirish</button></div>}
 {notice&&<div className="tool-alert" data-tone={error?'rose':'school'}>{error?<AlertTriangle size={18}/>:<CheckCircle2 size={18}/>}<span>{notice}</span></div>}</div>
}
