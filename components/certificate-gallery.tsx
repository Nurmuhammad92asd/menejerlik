'use client'
import {useState,useEffect,useRef} from 'react'
import {ArrowLeft,Award,ChevronLeft,ChevronRight,Download,RefreshCw,X} from 'lucide-react'
import {getInitData,getWebApp} from '@/lib/telegram'
import {drawAwardArt,certificateTheme,AWARD_W,AWARD_H,type Point} from '@/lib/certificate-art'
import {certificateQr} from '@/lib/certificate-qr'

type AwardItem={id:string;kind:'achievement'|'olympiad';subject:string;name?:string|null;school?:string|null;region?:string|null;district?:string|null;detail?:string|null;role?:string|null;correct:number;total:number;date:string;stage?:string;rank?:number;issued:boolean;preview:boolean}
function bot(payload:string){const url='https://t.me/topmenejerbot?start='+payload;const web=getWebApp() as (ReturnType<typeof getWebApp>&{openTelegramLink?:(url:string)=>void});if(web?.openTelegramLink)web.openTelegramLink(url);else window.open(url,'_blank','noopener,noreferrer')}
function isDiploma(a:AwardItem){return a.kind==='olympiad'&&a.correct>0&&(a.rank??0)>=1&&(a.rank??0)<=3}
function CanvasAward({item,large=false}:{item:AwardItem;large?:boolean}){
 const ref=useRef<HTMLCanvasElement>(null),w=large?AWARD_W:480,h=Math.round(w*AWARD_H/AWARD_W)
 useEffect(()=>{
  const ctx=ref.current?.getContext('2d');if(!ctx)return
  ctx.setTransform(w/AWARD_W,0,0,h/AWARD_H,0,0);ctx.clearRect(0,0,AWARD_W,AWARD_H)
  const rect=(x:number,y:number,w:number,h:number,color:string)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
  const frame=(x:number,y:number,w:number,h:number,color:string,width:number)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.strokeRect(x,y,w,h)}
  const line=(x:number,y:number,x2:number,y2:number,color:string,width:number)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke()}
  const poly=(points:Point[],fill:string|null,stroke?:string,width=1)=>{if(!points.length)return;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}}
  const text=(s:string,x:number,y:number,size:number,color:string,bold=false,max=1280,left=false)=>{ctx.textAlign=left?'left':'center';ctx.textBaseline='alphabetic';ctx.font=(bold?'bold ':'')+size+'px '+(bold?'Georgia, "Times New Roman", serif':'Arial, sans-serif');ctx.fillStyle=color;ctx.fillText(s,x,y,max)}
  const verify=item.kind==='olympiad'?'https://menejerlik.nurmuhammadtalatbekov.workers.dev/api/olympiad/verify?code='+item.id:'https://t.me/topmenejerbot?start=verify_'+item.id
  drawAwardArt({rect,frame,line,poly,text},{kind:item.kind,subject:item.subject,name:item.name??'',school:item.school??'',region:item.region??'',district:item.district??'',detail:item.detail??undefined,role:item.role??undefined,correct:item.correct,total:item.total,id:item.id,date:item.date,rank:item.rank,stage:item.stage,qr:certificateQr(verify)})
 },[item,w,h])
 return <canvas ref={ref} width={w} height={h} role="img" aria-label={item.subject+' · '+(isDiploma(item)?'Diplom':'Sertifikat')} className="block h-auto w-full rounded-md"/>
}
function Placeholder({item}:{item:AwardItem}){
 const t=certificateTheme(item.subject)
 return <div className="flex aspect-[1600/1131] flex-col items-center justify-center gap-1 rounded-md border-4 text-center" style={{background:t.paper,borderColor:t.deep,color:t.deep}}><Award size={28}/><span className="px-1 text-[10px] font-bold">{item.issued?'PDF Telegramda':'OLISH KERAK'}</span></div>
}
export default function CertificateGallery({onBack}:{onBack:()=>void}){
 const [kind,setKind]=useState<'achievement'|'olympiad'>('achievement'),[page,setPage]=useState(1),[items,setItems]=useState<AwardItem[]>([]),[hasNext,setHasNext]=useState(false),[status,setStatus]=useState<'loading'|'ok'|'guest'|'error'>('loading'),[error,setError]=useState(''),[refresh,setRefresh]=useState(0),[selected,setSelected]=useState<AwardItem|null>(null)
 const dialog=useRef<HTMLDialogElement>(null)
 useEffect(()=>{const init=getInitData();setItems([]);setHasNext(false);setError('');if(!init){setStatus('guest');return}let alive=true;const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),15000);setStatus('loading')
  fetch('/api/my-certificates?kind='+kind+'&page='+page,{headers:{'X-Telegram-Init-Data':init},cache:'no-store',signal:controller.signal}).then(async r=>{const j=await r.json();if(!r.ok||!Array.isArray(j.items))throw Error(j.error||'Yuklab bo‘lmadi');if(alive){setItems(j.items);setHasNext(j.hasNext===true);setStatus('ok')}}).catch(e=>{if(alive){setError(e instanceof Error?e.message:'Ulanishda xatolik');setStatus('error')}}).finally(()=>clearTimeout(timer))
  return()=>{alive=false;controller.abort();clearTimeout(timer)}
 },[kind,page,refresh])
 useEffect(()=>{if(selected&&!dialog.current?.open)dialog.current?.showModal();if(!selected&&dialog.current?.open)dialog.current.close()},[selected])
 function switchKind(k:typeof kind){if(k===kind)return;setItems([]);setStatus('loading');setPage(1);setKind(k)}
 function changePage(p:number){setItems([]);setStatus('loading');setPage(p);window.scrollTo({top:0,behavior:'auto'})}
 return <section className="inner-flow pb-8">
  <div className="flex items-center justify-between"><button type="button" className="platform-link flex items-center gap-1 text-sm" onClick={onBack}><ArrowLeft size={18}/> Orqaga</button><button type="button" aria-label="Yangilash" disabled={status==='loading'} className="platform-secondary" onClick={()=>setRefresh(r=>r+1)}><RefreshCw size={17} className={status==='loading'?'animate-spin':''}/></button></div>
  <div><h1 className="text-2xl font-bold">Sertifikatlarim</h1><p className="text-sm text-muted-foreground">Kattalashtirish uchun rasmni bosing.</p></div>
  <div role="group" aria-label="Hujjat turi" className="grid grid-cols-2 gap-2"><button type="button" aria-pressed={kind==='achievement'} className={kind==='achievement'?'platform-action':'platform-secondary'} onClick={()=>switchKind('achievement')}>Sertifikatlar</button><button type="button" aria-pressed={kind==='olympiad'} className={kind==='olympiad'?'platform-action':'platform-secondary'} onClick={()=>switchKind('olympiad')}>Olimpiada va diplomlar</button></div>
  {status==='loading'?<div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{[0,1,2,3].map(n=><div key={n} className="aspect-[1600/1131] animate-pulse rounded-lg bg-muted"/>)}</div>:status==='guest'?<div className="platform-card p-4 space-y-2"><p>Shaxsiy sertifikatlarni ko‘rish uchun Telegram bot orqali kiring.</p><button className="platform-action w-full" onClick={()=>bot('certificates')}>Botni ochish</button></div>:status==='error'?<div className="platform-card p-4 space-y-2"><p role="alert">{error}</p><button className="platform-secondary w-full" onClick={()=>setRefresh(r=>r+1)}>Qayta urinish</button></div>:items.length===0?<div className="platform-card p-6 text-center"><Award className="mx-auto mb-2 text-muted-foreground" size={34}/><p className="font-semibold">Hozircha hujjat yo‘q</p><p className="mt-1 text-sm text-muted-foreground">{kind==='achievement'?'Testda 70% dan yuqori natija oling.':'Olimpiada bosqichi yakunlangach hujjatlar shu yerda chiqadi.'}</p></div>:<div className="grid grid-cols-2 items-start gap-2 sm:grid-cols-3 lg:grid-cols-4">{items.map(item=><button key={item.id} type="button" onClick={()=>setSelected(item)} className="min-w-0 overflow-hidden rounded-xl border bg-card p-2 text-left transition hover:border-primary focus-visible:outline-primary">
   {item.preview?<CanvasAward item={item}/>:<Placeholder item={item}/>}
   <p className="mt-1.5 line-clamp-2 text-xs font-bold leading-tight">{item.subject}</p><div className="mt-1 flex flex-wrap items-center justify-between gap-1 text-[10px]"><span className="font-semibold text-primary">{isDiploma(item)?item.rank+'-o‘rin':Math.floor(item.correct/Math.max(1,item.total)*100)+'%'}</span><span className="text-muted-foreground">{item.date}</span></div>
   <p className="mt-1 text-[10px] text-muted-foreground">{item.kind==='olympiad'?(isDiploma(item)?'Diplom':'Ishtirok sertifikati'):item.issued?'Berilgan':'Olish kerak'}</p>
  </button>)}</div>}
  {status==='ok'&&(page>1||hasNext)&&<div className="flex items-center justify-between gap-2"><button className="platform-secondary" disabled={page===1} onClick={()=>changePage(page-1)}><ChevronLeft size={16}/> Oldingi</button><span className="text-sm">{page}-sahifa</span><button className="platform-secondary" disabled={!hasNext} onClick={()=>changePage(page+1)}>Keyingi <ChevronRight size={16}/></button></div>}
  <dialog ref={dialog} onClose={()=>setSelected(null)} onClick={e=>{if(e.target===e.currentTarget)setSelected(null)}} className="fixed inset-0 m-auto w-[96%] max-w-3xl rounded-2xl border bg-card p-3 text-foreground shadow-xl backdrop:bg-black/70">{selected&&<div className="space-y-3"><div className="flex items-center justify-between gap-2"><h2 className="text-sm font-bold">{selected.subject}</h2><button type="button" aria-label="Yopish" className="platform-secondary shrink-0" onClick={()=>setSelected(null)}><X size={20}/></button></div>{selected.preview?<CanvasAward item={selected} large/>:<Placeholder item={selected}/>}<div className="flex justify-between gap-2 text-sm"><span>{selected.correct}/{selected.total} · {Math.floor(selected.correct/Math.max(1,selected.total)*100)}%</span><span>{selected.date}</span></div>{selected.kind==='achievement'&&<><p className="text-xs text-muted-foreground">{selected.issued&&!selected.preview?'Eski hujjatning asl ma’lumotlari saqlanmagan. Avval yuborilgan PDFni Telegram tarixidan toping.':selected.issued?'Ko‘rinish asl ma’lumotlar asosida qayta chizilgan. PDFni botdan oling.':'Sertifikatni olish uchun botda ma’lumotlaringizni tasdiqlang.'}</p><button className="platform-action w-full" onClick={()=>bot('cert_'+selected.id)}><Download size={17}/> {selected.issued?'PDFni botdan olish':'Sertifikatni olish'}</button></>}{selected.kind==='olympiad'&&<p className="text-xs text-muted-foreground">Olimpiada hujjati. PDFni olimpiada bo‘limidan yoki botdagi xabardan olishingiz mumkin.</p>}</div>}</dialog>
 </section>
}
