'use client'
import {useEffect,useRef,useState} from 'react'
import {CloudUpload,CheckCircle2,AlertTriangle,RefreshCw} from 'lucide-react'
import {pendingRankedCount,retryRankedAttempts} from '@/lib/ranked-practice-sync'
export default function RankedSyncNotice({revision=0,onSynced}:{revision?:number;onSynced?:()=>void}){
 const [count,setCount]=useState(0),[busy,setBusy]=useState(false),[notice,setNotice]=useState(''),[error,setError]=useState(false)
 const running=useRef(false)
 useEffect(()=>{setCount(pendingRankedCount())},[revision])
 async function sync(){
  if(running.current)return
  running.current=true;setBusy(true);setNotice('');setError(false)
  try{const sent=await retryRankedAttempts(),left=pendingRankedCount();setCount(left);setError(!sent&&left>0);setNotice(sent?sent+' ta natija reytingga yuborildi.'+(left?' Qolganlarini qayta yuboring.':''):left?'Yuborilmadi. Internet va Telegram telefon tasdig‘ini tekshiring.':'Yuborilmagan natija qolmadi.');if(sent||!left)onSynced?.()}
  catch{setError(true);setNotice('Natijalarni yuborib bo‘lmadi. Qayta urinib ko‘ring.');setCount(pendingRankedCount())}
  finally{running.current=false;setBusy(false)}
 }
 if(!count&&!notice)return null
 return <div className="platform-card space-y-2 p-3 text-sm" role="status">{count>0&&<><div className="flex items-start gap-2" data-tone="preschool"><CloudUpload size={20} className="shrink-0" style={{color:'var(--tone-ink)'}}/><div><p className="font-semibold">{count} ta natija reytingga yuborilmagan</p><p className="text-muted-foreground">Natijalar qurilmada saqlangan. Internet tiklangach qayta yuboring.</p></div></div><button type="button" className="platform-secondary w-full" disabled={busy} aria-busy={busy} onClick={()=>void sync()}><RefreshCw size={17} className={busy?'animate-spin':''}/>{busy?'Yuborilmoqda…':'Reytingga qayta yuborish'}</button></>}{notice&&<div className="tool-alert" data-tone={error?'rose':'school'}>{error?<AlertTriangle size={18}/>:<CheckCircle2 size={18}/>}<span>{notice}</span></div>}</div>
}
