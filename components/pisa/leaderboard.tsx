'use client'
import {useEffect,useState} from 'react'
import {Trophy,Medal,RefreshCw,ChevronLeft,ChevronRight,ShieldCheck,Users,Target,Info} from 'lucide-react'
import {getInitData} from '@/lib/telegram'
import {BackButton,SectionTitle} from './ui'
type Entry={userId:string;username:string|null;rank:number;totalXp:number;bestLevel:number;totalSessions:number;totalCorrect:number;totalQuestions:number;updatedAt:number}
type Data={leaderboard:Entry[];myId:string|null;me:Entry|null;totalUsers:number;page:number;totalPages:number}
const fmt=(n:number)=>new Intl.NumberFormat('uz-UZ').format(n)
const acc=(e:Entry)=>e.totalQuestions?Math.round(e.totalCorrect/e.totalQuestions*100):0
export default function Leaderboard({currentUserId,onBack}:{currentUserId:string|null;onBack:()=>void}){
 const [data,setData]=useState<Data|null>(null),[loading,setLoading]=useState(true),[error,setError]=useState(''),[page,setPage]=useState(1),[reload,setReload]=useState(0)
 useEffect(()=>{const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);let live=true;setLoading(true);setError('')
 fetch('/api/pisa/leaderboard?limit=20&page='+page,{headers:{'X-Telegram-Init-Data':getInitData()},cache:'no-store',signal:controller.signal}).then(async r=>{const d=await r.json();if(!r.ok||!Array.isArray(d.leaderboard))throw Error(d.error||'Reyting yuklanmadi.');if(live)setData(d)}).catch(e=>{if(live)setError(e instanceof Error?e.message:'Ulanish xatosi')}).finally(()=>{clearTimeout(timer);if(live)setLoading(false)})
 return()=>{live=false;controller.abort();clearTimeout(timer)}},[page,reload])
 const entries=data?.leaderboard??[],myId=data?.myId??currentUserId,me=data?.me
 return <section className="pisa-flow"><BackButton onClick={onBack} text="PISA akademiyasi"/><header className="pisa-result-hero pisa-rank-hero"><div><div className="pisa-brand"><Trophy size={18}/> PISA REYTINGI</div><h1>Bilim bellashuvi</h1><p>Faqat server tasdiqlagan test natijalari.</p></div><Trophy size={75} strokeWidth={1.15}/></header>
 <div className="pisa-mini-metrics pisa-card"><div><Users size={21}/><strong>{data?fmt(data.totalUsers):'—'}</strong><small>Ishtirokchilar</small></div><div><Medal size={21}/><strong>{me?'#'+me.rank:'—'}</strong><small>Mening o‘rnim</small></div><div><Target size={21}/><strong>{me?fmt(me.totalXp):'—'}</strong><small>Mening XP</small></div></div>
 <div className="pisa-card"><div className="pisa-rank-title"><SectionTitle title="Umumiy jadval" detail={data?data.totalUsers+' ishtirokchi':''}/><button className="pisa-icon-button" aria-label="Reytingni yangilash" disabled={loading} onClick={()=>setReload(n=>n+1)}><RefreshCw size={19}/></button></div>
 {loading?<div className="pisa-empty" role="status"><RefreshCw size={26}/> Reyting yuklanmoqda…</div>:error?<div className="pisa-empty" role="alert"><Info size={26}/><p>{error}</p><button className="pisa-btn pisa-btn-secondary" onClick={()=>setReload(n=>n+1)}>Qayta urinish</button></div>:!entries.length?<div className="pisa-empty"><Medal size={32}/><b>Hali tasdiqlangan natija yo‘q.</b></div>:<><div className="pisa-ranking-list">{entries.map((e,i)=>{const rank=e.rank??(page-1)*20+i+1,isMe=e.userId===myId;return <div className="pisa-rank-row" data-me={isMe} key={e.userId}><span className="pisa-rank-number" data-rank={rank}>{rank<=3?<Medal size={20}/>:rank}</span><div><b>{isMe?'Siz':'Ishtirokchi '+rank}</b><small>{e.totalSessions} sinov · {acc(e)}% · {e.bestLevel}/8</small></div><div><strong>{fmt(e.totalXp)}</strong><small>XP</small></div></div>})}</div><div className="pisa-pagination"><button className="pisa-btn pisa-btn-secondary" disabled={page<=1} onClick={()=>setPage(p=>p-1)}><ChevronLeft size={18}/> Oldingi</button><span>{page}/{data?.totalPages??1}</span><button className="pisa-btn pisa-btn-secondary" disabled={page>=(data?.totalPages??1)} onClick={()=>setPage(p=>p+1)}>Keyingi <ChevronRight size={18}/></button></div></>}
 </div><div className="pisa-note"><ShieldCheck size={20}/><p>Reyting XP bo‘yicha saralanadi. Ishtirokchilar maxfiyligi uchun ismlar ko‘rsatilmaydi. Mustaqil mashqlar umumiy reytingga kiritilmaydi.</p></div></section>
}
