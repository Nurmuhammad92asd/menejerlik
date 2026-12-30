'use client'
import {useEffect,useState} from 'react'
import {CheckCircle2,ClipboardList,Users,RefreshCw,ChevronLeft,ChevronRight,Smartphone,Filter} from 'lucide-react'
import {getInitData} from '@/lib/telegram'
import {HISTORY_DIRECTIONS} from '@/lib/history-directions'
type Item={id:string;source:'app'|'group';direction:keyof typeof HISTORY_DIRECTIONS;title:string;correct:number;total:number;answered:number|null;at:number;durationSec:number|null;score:number}
type Data={items:Item[];total:number;hasNext:boolean;groupCount:number;appCount:number;accuracy:number|null}
const initial:Data={items:[],total:0,hasNext:false,groupCount:0,appCount:0,accuracy:null}
const day=new Intl.DateTimeFormat('uz-UZ',{timeZone:'Asia/Tashkent',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
export default function VerifiedHistory({revision=0,onCertificates}:{revision?:number;onCertificates:()=>void}){
 const [source,setSource]=useState('all'),[period,setPeriod]=useState('all'),[direction,setDirection]=useState('all'),[sort,setSort]=useState('recent'),[page,setPage]=useState(1),[refresh,setRefresh]=useState(0),[status,setStatus]=useState<'loading'|'guest'|'ok'|'error'>('loading'),[data,setData]=useState<Data>(initial),[error,setError]=useState(''),[filters,setFilters]=useState(false)
 useEffect(()=>{
  const init=getInitData();setData(initial);setError('');if(!init){setStatus('guest');return}
  const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),12000);let live=true;setStatus('loading')
  const params=new URLSearchParams({source,period,direction,sort,page:String(page)})
  fetch('/api/my-history?'+params,{headers:{'X-Telegram-Init-Data':init},cache:'no-store',signal:controller.signal}).then(async r=>{const j=await r.json();if(!r.ok||!Array.isArray(j.items))throw Error(j.error||'Natijalar yuklanmadi');if(live){setData(j);setStatus('ok')}}).catch(e=>{if(live){setStatus('error');setError(e instanceof Error?e.message:'Ulanish xatosi')}}).finally(()=>clearTimeout(timeout))
  return()=>{live=false;clearTimeout(timeout);controller.abort()}
 },[source,period,direction,sort,page,refresh,revision])
 const filter=(fn:(s:string)=>void,value:string)=>{setPage(1);fn(value)}
 return <section className="platform-card verified-history p-4 space-y-3">
 <div className="flex items-start gap-3"><span className="verified-icon"><CheckCircle2 size={22}/></span><div className="flex-1 min-w-0"><h2 className="font-bold">Tasdiqlangan natijalarim</h2><p className="text-xs text-muted-foreground">Serverda hisoblangan ilova va guruh sinovlari.</p></div><button type="button" className="platform-secondary" aria-label="Natijalarni yangilash" disabled={status==='loading'} onClick={()=>setRefresh(n=>n+1)}><RefreshCw size={16}/></button></div>
 {status==='guest'?<p className="text-sm text-muted-foreground">Telegram bot orqali kirsangiz, shaxsiy guruh va ilova natijalaringiz ko‘rinadi.</p>:<>
 <div role="group" aria-label="Natija manbasi" className="inner-filter verified-source">{[['all','Barchasi'],['app','Ilova'],['group','Guruh']].map(([id,name])=><button key={id} type="button" aria-pressed={source===id} onClick={()=>filter(setSource,id)}>{name}</button>)}</div>
 <div className="flex gap-2"><select className="verified-select flex-1" aria-label="Natija davri" value={period} onChange={e=>filter(setPeriod,e.target.value)}><option value="all">Barcha vaqt</option><option value="7">7 kun</option><option value="30">30 kun</option></select><button className="platform-secondary" type="button" aria-expanded={filters} onClick={()=>setFilters(v=>!v)}><Filter size={15}/> Filtrlar{direction!=='all'||sort!=='recent'?' •':''}</button></div>
 {filters&&<div className="grid gap-2 sm:grid-cols-2"><select className="verified-select" aria-label="Yo‘nalish" value={direction} onChange={e=>filter(setDirection,e.target.value)}><option value="all">Barcha yo‘nalishlar</option>{Object.entries(HISTORY_DIRECTIONS).map(([id,label])=><option key={id} value={id}>{label}</option>)}</select><select className="verified-select" aria-label="Saralash" value={sort} onChange={e=>filter(setSort,e.target.value)}><option value="recent">Eng yangi</option><option value="best">Eng yuqori ball</option><option value="lowest">Eng past ball</option></select></div>}
 {status==='loading'?<div className="verified-skeleton" role="status">Natijalar yuklanmoqda…</div>:status==='error'?<div className="tool-alert" data-tone="rose" role="alert">{error}<button className="ml-auto underline" onClick={()=>setRefresh(n=>n+1)}>Qayta urinish</button></div>:<>
 <div className="verified-stats">{[[data.total,'Sinov'],[data.groupCount,'Guruh'],[data.accuracy===null?'—':data.accuracy+'%','Aniqlik']].map(([v,l])=><div key={l}><strong>{v}</strong><span>{l}</span></div>)}</div>
 {!data.items.length?<p className="py-3 text-center text-sm text-muted-foreground">Tanlangan filtrda tasdiqlangan natija topilmadi.</p>:<div className="divide-y divide-border">{data.items.map(item=><div key={item.id} className="verified-row"><span className={'verified-row-icon '+(item.source==='group'?'verified-group':'verified-app')}>{item.source==='group'?<Users size={18}/>:<Smartphone size={18}/>}</span><div className="min-w-0 flex-1"><b className="block break-words text-sm">{item.title}</b><p className="text-xs text-muted-foreground">{item.source==='group'?'Guruh':'Ilova'} · {day.format(item.at)}{item.answered!==null?' · '+item.answered+' javob':''}</p></div><div className="shrink-0 text-right"><b className={'verified-score '+(item.score>=80?'verified-good':item.score>=60?'verified-mid':'verified-low')}>{item.score}%</b><small className="block text-muted-foreground">{item.correct}/{item.total}</small></div></div>)}</div>}
 {(page>1||data.hasNext)&&<div className="flex justify-between items-center gap-2"><button className="platform-secondary" disabled={page===1} onClick={()=>setPage(p=>p-1)}><ChevronLeft size={16}/> Oldingi</button><span className="text-xs">{page}-sahifa</span><button className="platform-secondary" disabled={!data.hasNext} onClick={()=>setPage(p=>p+1)}>Keyingi <ChevronRight size={16}/></button></div>}
 <button className="platform-secondary w-full" type="button" onClick={onCertificates}><ClipboardList size={17}/> Sertifikatlarim</button>
 </>}
 </>}
 </section>
}
