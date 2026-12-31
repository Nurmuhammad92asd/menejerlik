'use client'
import {useCallback,useEffect,useRef,useState} from 'react'
import {ArrowLeft,MessageCircle,RefreshCw,Send,ShieldCheck,Flag,Trash2,UserX} from 'lucide-react'
import {getInitData} from '@/lib/telegram'

const rooms=[['study','O‘quv va testlar'],['school','Maktab'],['preschool','MTT'],['technical','Texnikum']] as const
type Room=typeof rooms[number][0]
type Message={id:string;room:string;alias:string;body:string;at:number;mine:boolean;reports?:number}
export default function CommunityChat({onBack}:{onBack:()=>void}){
 const [room,setRoom]=useState<Room>('study'),[messages,setMessages]=useState<Message[]>([]),[text,setText]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false),[loading,setLoading]=useState(true),[admin,setAdmin]=useState(false),[reports,setReports]=useState(false),[notice,setNotice]=useState('')
 const epoch=useRef(0),sending=useRef(false),active=useRef<AbortController|null>(null)
 const load=useCallback(async()=>{
  const init=getInitData()
  if(!init){setError('Chatdan foydalanish uchun @topmenejerbot orqali kiring.');setLoading(false);return}
  const id=++epoch.current;active.current?.abort();const controller=new AbortController();active.current=controller
  try{
   const res=await fetch('/api/community-chat?'+(reports?'view=reports':'room='+room),{headers:{'x-telegram-init-data':init},cache:'no-store',signal:controller.signal})
   const data=await res.json()
   if(!res.ok)throw new Error(data.error??'Chat vaqtincha mavjud emas.')
   if(id===epoch.current){setMessages(data.items??[]);setAdmin(!!data.admin);setError('')}
  }catch(e){if(id===epoch.current&&!controller.signal.aborted)setError(e instanceof Error?e.message:'Chatni yuklab bo‘lmadi.')}
  finally{if(id===epoch.current)setLoading(false)}
 },[room,reports])
 useEffect(()=>{setMessages([]);setLoading(true);void load();const timer=setInterval(()=>{if(document.visibilityState==='visible'&&!sending.current)void load()},10000);return()=>{clearInterval(timer);epoch.current++;active.current?.abort()}},[load])
 async function act(payload:Record<string,unknown>){
  if(sending.current)return false;sending.current=true;setBusy(true);setError('');setNotice('')
  try{
   const res=await fetch('/api/community-chat',{method:'POST',headers:{'Content-Type':'application/json','x-telegram-init-data':getInitData()},body:JSON.stringify(payload)})
   const data=await res.json();if(!res.ok)throw new Error(data.error??'Amal bajarilmadi.')
   if(payload.action==='send')setText('')
   else setNotice(payload.action==='report'?'Shikoyat qabul qilindi.':payload.action==='block'?'Foydalanuvchi xabarlari yashirildi.':'Xabar yashirildi.')
   await load();return true
  }catch(e){setError(e instanceof Error?e.message:'Amal bajarilmadi.');return false}
  finally{sending.current=false;setBusy(false)}
 }
 return <section className="hub-directory space-y-3">
  <header className="platform-card flex items-center gap-3 p-4"><button type="button" aria-label="Orqaga" className="p-2 rounded-xl border" onClick={onBack}><ArrowLeft size={20}/></button><div className="flex-1"><h1 className="text-xl font-bold flex items-center gap-2"><MessageCircle size={22}/> Bilim Chat</h1><p className="text-xs text-muted-foreground">Mavzuli suhbat va savol-javob</p></div><button type="button" onClick={()=>void load()} className="p-2 rounded-xl border" aria-label="Yangilash"><RefreshCw size={18}/></button></header>
  <aside className="platform-card p-3 text-xs flex gap-2 items-start"><ShieldCheck size={20} className="shrink-0 text-primary"/><span>Faqat ta’limga oid suhbat. Ism, telefon, manzil va ijtimoiy tarmoq havolalarini yozmang. Taxallus avtomatik beriladi. Nojo‘ya xabarni belgilab shikoyat qiling.</span></aside>
  <nav className="grid grid-cols-2 gap-2" aria-label="Chat xonalari">{rooms.map(([id,label])=><button key={id} type="button" disabled={busy} aria-pressed={!reports&&room===id} onClick={()=>{setReports(false);setRoom(id)}} className={'p-3 rounded-xl border text-sm font-semibold '+(!reports&&room===id?'bg-primary text-primary-foreground':'bg-card')}>{label}</button>)}</nav>
  {admin&&<button type="button" className="w-full p-3 rounded-xl border text-sm font-bold" onClick={()=>setReports(v=>!v)}>{reports?'Suhbatga qaytish':'🛡 Shikoyatlar ro‘yxati'}</button>}
  {error&&<p role="alert" className="rounded-xl bg-destructive/10 text-destructive p-3 text-sm">{error}</p>}
  {notice&&<p role="status" className="text-sm text-primary">{notice}</p>}
  <div className="platform-card p-3 space-y-3 max-h-[55vh] min-h-[180px] overflow-y-auto" aria-label={reports?'Shikoyatlar':'Xabarlar'}>
   {loading?<p className="p-4 text-center text-muted-foreground">Yuklanmoqda…</p>:!messages.length?<p className="p-4 text-center text-muted-foreground">{reports?'Shikoyatlar yo‘q.':'Hozircha xabar yo‘q. Birinchi savolingizni yozing!'}</p>:messages.map(m=><article key={m.id} className={'rounded-2xl p-3 max-w-[92%] '+(m.mine?'ml-auto bg-primary/10':'mr-auto bg-muted')}><div className="flex gap-2 items-baseline justify-between"><b className="text-xs text-primary">{m.mine?'Siz':m.alias}</b><time className="text-[11px] text-muted-foreground">{new Date(m.at).toLocaleTimeString('uz-UZ',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Tashkent'})}</time></div><p className="text-sm py-2 break-words whitespace-pre-wrap">{m.body}</p>{m.reports!==undefined&&<p className="text-xs">Shikoyatlar: {m.reports}</p>}<div className="flex flex-wrap gap-3 text-xs text-muted-foreground">{(m.mine||admin)&&<button disabled={busy} type="button" onClick={()=>{if(confirm('Xabarni yashirasizmi?'))void act({action:'remove',id:m.id})}} className="inline-flex items-center gap-1"><Trash2 size={14}/> O‘chirish</button>}{!m.mine&&!reports&&<><button disabled={busy} type="button" onClick={()=>{if(confirm('Bu xabardan shikoyat qilasizmi?'))void act({action:'report',id:m.id})}} className="inline-flex items-center gap-1"><Flag size={14}/> Shikoyat</button><button disabled={busy} type="button" onClick={()=>{if(confirm('Bu foydalanuvchi xabarlarini yashirasizmi?'))void act({action:'block',id:m.id})}} className="inline-flex items-center gap-1"><UserX size={14}/> Bloklash</button></>}</div></article>)}
  </div>
  {!reports&&<form className="platform-card p-3 space-y-2" onSubmit={e=>{e.preventDefault();if(text.trim())void act({action:'send',room,text})}}><label htmlFor="chat-message" className="text-sm font-semibold">Xabar yozing</label><textarea id="chat-message" className="w-full rounded-xl bg-background border p-3 text-sm resize-none" rows={3} value={text} maxLength={500} onChange={e=>setText(e.target.value)} placeholder="Ta’limga oid savol yoki javob…"/><div className="flex items-center justify-between"><span className="text-xs text-muted-foreground">{text.length}/500 · 7 kunlik tarix</span><button type="submit" disabled={busy||!text.trim()||!getInitData()} className="rounded-xl px-4 py-2 bg-primary text-primary-foreground font-semibold flex items-center gap-2 disabled:opacity-50"><Send size={16}/> {busy?'Kuting…':'Yuborish'}</button></div></form>}
 </section>
}
