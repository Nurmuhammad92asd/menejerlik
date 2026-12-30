'use client'
import {useEffect,useState} from 'react'
import {submitRankedAttempt,type RankedAttempt,type SyncResult} from '@/lib/ranked-practice-sync'
export default function PresidentAwardNotice({attempt,correct,total}:{attempt:RankedAttempt;correct:number;total:number}){
 const [status,setStatus]=useState<SyncResult|'saving'>('saving')
 const [retry,setRetry]=useState(0)
 const eligible=total>0&&correct*100>total*70
 useEffect(()=>{let alive=true;setStatus('saving');submitRankedAttempt(attempt).then(s=>{if(alive)setStatus(s)}).catch(()=>{if(alive)setStatus('failed')});return()=>{alive=false}},[attempt,retry])
 return <div className="rounded-2xl border bg-card p-4">
  <p className="font-bold">{eligible?'🎓 Sertifikatga nomzod natija':'Natijani saqlash'}</p>
  <p className="mt-2 text-sm text-muted-foreground">{status==='saving'?'Javoblar serverda tekshirilmoqda…':status==='synced'?eligible?'Natija saqlandi. Sertifikat Telegram botidagi navbatga qo‘shildi. Profil ma’lumotlaringizni to‘ldirib, PDFni oling.':'Natija reytingga saqlandi. Sertifikat uchun 70% dan yuqori natija kerak.':status==='guest'?'Natijani tasdiqlash va sertifikat olish uchun ilovani @topmenejerbot orqali oching.':status==='queued'?'Javoblar qurilmada saqlandi. Server bilan aloqa tiklangach qayta yuboriladi.':'Natija saqlanmadi. Qayta urinib ko‘ring.'}</p>
  {status==='synced'&&eligible&&<a className="mt-3 block rounded-xl bg-teal-700 px-4 py-3 text-center text-sm font-bold text-white" href="https://t.me/topmenejerbot?start=certificate" target="_blank" rel="noreferrer">Sertifikat olish · /sertifikat →</a>}
  {status==='guest'&&<a className="mt-3 block rounded-xl border px-4 py-3 text-center text-sm font-bold text-primary" href="https://t.me/topmenejerbot" target="_blank" rel="noreferrer">Botni ochish</a>}
  {(status==='queued'||status==='failed')&&<button className="mt-3 w-full rounded-xl border px-4 py-3 text-sm font-bold" onClick={()=>setRetry(n=>n+1)}>Qayta yuborish</button>}
 </div>
}
