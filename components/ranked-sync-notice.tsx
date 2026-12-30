'use client'
import {useEffect,useState} from 'react'
import {pendingRankedCount,retryRankedAttempts} from '@/lib/ranked-practice-sync'
export default function RankedSyncNotice({revision=0}:{revision?:number}){
 const [count,setCount]=useState(0),[busy,setBusy]=useState(false),[notice,setNotice]=useState('')
 useEffect(()=>{setCount(pendingRankedCount())},[revision])
 async function sync(){setBusy(true);setNotice('');try{const sent=await retryRankedAttempts();const left=pendingRankedCount();setCount(left);setNotice(sent?sent+' ta natija reytingga yuborildi.'+ (left?' Qolganlarini qayta urinib ko‘ring.':''):'Yuborilmadi. Internet va Telegram telefon tasdig‘ini tekshiring.')}finally{setBusy(false)}}
 if(!count&&!notice)return null
 return <div className="platform-card space-y-2 p-3 text-sm" role="status">{count>0&&<><p className="font-semibold">{count} ta natija reytingga yuborilmagan</p><p className="text-muted-foreground">Natijalar qurilmada saqlangan. Internet tiklangach qayta yuboring.</p><button type="button" className="platform-secondary w-full" disabled={busy} onClick={()=>void sync()}>{busy?'Yuborilmoqda…':'Reytingga qayta yuborish'}</button></>}{notice&&<p>{notice}</p>}</div>
}
