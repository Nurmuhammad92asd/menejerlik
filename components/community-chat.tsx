'use client'
import {useCallback,useEffect,useRef,useState} from 'react'
import {ArrowLeft,MessageCircle,RefreshCw,Send,ShieldCheck,Flag,Trash2,UserX,Users,Video,Smile,Plus,Link2,Copy,Paperclip,Download} from 'lucide-react'
import {getInitData} from '@/lib/telegram'

const rooms=[['study','O‘quv va testlar'],['school','Maktab'],['preschool','MTT'],['technical','Texnikum']] as const
type Room=string
const stickers=['👏','🎉','👍','💡','📚','✅','🏆','😊','🤔','🙌','⭐','💯']
type RoomDetail={id:string;title:string;kind:'class'|'direct';own:boolean;invite:string|null;meetingUrl:string|null;meetingAt:number|null}
type JoinedRoom={id:string;title:string;kind:'class'|'direct';own:boolean;members:number}
type Message={id:string;room:string;alias:string;body:string;at:number;mine:boolean;reports?:number;kind?:string;filename?:string|null}
export default function CommunityChat({onBack}:{onBack:()=>void}){
 const [room,setRoom]=useState<Room>('study'),[messages,setMessages]=useState<Message[]>([]),[text,setText]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false),[loading,setLoading]=useState(true),[admin,setAdmin]=useState(false),[reports,setReports]=useState(false),[notice,setNotice]=useState('')
 const [myRooms,setMyRooms]=useState<JoinedRoom[]>([]),[detail,setDetail]=useState<RoomDetail|null>(null),[createKind,setCreateKind]=useState<'class'|'direct'>('class'),[title,setTitle]=useState(''),[invite,setInvite]=useState(''),[manage,setManage]=useState(false),[stickerOpen,setStickerOpen]=useState(false),[meeting,setMeeting]=useState(''),[meetingTime,setMeetingTime]=useState('')
 const fileInput=useRef<HTMLInputElement|null>(null)
 const epoch=useRef(0),sending=useRef(false),active=useRef<AbortController|null>(null)
 const load=useCallback(async()=>{
  const init=getInitData()
  if(!init){setError('Chatdan foydalanish uchun @topmenejerbot orqali kiring.');setLoading(false);return}
  const id=++epoch.current;active.current?.abort();const controller=new AbortController();active.current=controller
  try{
   const res=await fetch('/api/community-chat?'+(reports?'view=reports':'room='+room),{headers:{'x-telegram-init-data':init},cache:'no-store',signal:controller.signal})
   const data=await res.json()
   if(!res.ok)throw new Error(data.error??'Chat vaqtincha mavjud emas.')
   if(id===epoch.current){setMessages(data.items??[]);setAdmin(!!data.admin);setDetail(data.room??null);setError('')}
  }catch(e){if(id===epoch.current&&!controller.signal.aborted)setError(e instanceof Error?e.message:'Chatni yuklab bo‘lmadi.')}
  finally{if(id===epoch.current)setLoading(false)}
 },[room,reports])
 const loadRooms=useCallback(async()=>{try{const init=getInitData();if(!init)return;const res=await fetch('/api/community-chat?view=rooms',{headers:{'x-telegram-init-data':init},cache:'no-store'});if(res.ok){const data=await res.json();setMyRooms(data.rooms??[])}}catch{}},[])
 useEffect(()=>{void loadRooms()},[loadRooms])
 useEffect(()=>{setMessages([]);setDetail(null);setLoading(true);void load();const timer=setInterval(()=>{if(document.visibilityState==='visible'&&!sending.current)void load()},10000);return()=>{clearInterval(timer);epoch.current++;active.current?.abort()}},[load])
 function downloadText(m:Message){
  const objectUrl=URL.createObjectURL(new Blob([m.body],{type:'text/plain;charset=utf-8'}))
  const link=document.createElement('a');link.href=objectUrl;link.download=m.filename??'matn.txt';link.click();setTimeout(()=>URL.revokeObjectURL(objectUrl),1000)
 }
 async function uploadText(file:File|undefined){
  if(!file)return
  if(!file.name.toLowerCase().endsWith('.txt')||file.size>8192){setError('Faqat 8 KB gacha TXT fayl yuklash mumkin.');return}
  try{await act({action:'send',room,kind:'document',filename:file.name,text:await file.text()})}catch{setError('Faylni o‘qib bo‘lmadi.')}
 }
 async function act(payload:Record<string,unknown>){
  if(sending.current)return false;sending.current=true;setBusy(true);setError('');setNotice('')
  try{
   const res=await fetch('/api/community-chat',{method:'POST',headers:{'Content-Type':'application/json','x-telegram-init-data':getInitData()},body:JSON.stringify(payload)})
   const data=await res.json();if(!res.ok)throw new Error(data.error??'Amal bajarilmadi.')
   if(payload.action==='send')setText('')
   else setNotice(payload.action==='report'?'Shikoyat qabul qilindi.':payload.action==='block'?'Foydalanuvchi xabarlari yashirildi.':payload.action==='kick'?'A’zo chiqarildi va yangi taklif kodi yaratildi.':'Xabar yashirildi.')
   if(payload.action==='create-room'||payload.action==='join-room'){setRoom(data.id);setReports(false);setManage(false);setTitle('');setInvite('');await loadRooms()}
   else if(payload.action==='leave-room'){setRoom('study');setReports(false);await loadRooms()}
   else if(payload.action==='block'&&detail?.kind==='direct'){setRoom('study');await loadRooms()}
   else {await load();if(payload.action==='meeting'||payload.action==='rotate-invite')await loadRooms()}
   return true
  }catch(e){setError(e instanceof Error?e.message:'Amal bajarilmadi.');return false}
  finally{sending.current=false;setBusy(false)}
 }
 return <section className="hub-directory space-y-3">
  <header className="platform-card flex items-center gap-3 p-4"><button type="button" aria-label="Orqaga" className="p-2 rounded-xl border" onClick={onBack}><ArrowLeft size={20}/></button><div className="flex-1"><h1 className="text-xl font-bold flex items-center gap-2"><MessageCircle size={22}/> Bilim Chat</h1><p className="text-xs text-muted-foreground">Mavzuli suhbat va savol-javob</p></div><button type="button" onClick={()=>void load()} className="p-2 rounded-xl border" aria-label="Yangilash"><RefreshCw size={18}/></button></header>
  <aside className="platform-card p-3 text-xs flex gap-2 items-start"><ShieldCheck size={20} className="shrink-0 text-primary"/><span>Faqat ta’limga oid suhbat. Ism, telefon, manzil va ijtimoiy tarmoq havolalarini yozmang. Taxallus avtomatik beriladi. Nojo‘ya xabarni belgilab shikoyat qiling.</span></aside>
  <nav className="grid grid-cols-2 gap-2" aria-label="Chat xonalari">{rooms.map(([id,label])=><button key={id} type="button" disabled={busy} aria-pressed={!reports&&room===id} onClick={()=>{setReports(false);setRoom(id)}} className={'p-3 rounded-xl border text-sm font-semibold '+(!reports&&room===id?'bg-primary text-primary-foreground':'bg-card')}>{label}</button>)}</nav>
  <section className="platform-card p-3 space-y-3">
   <div className="flex items-center justify-between gap-2"><h2 className="font-bold flex items-center gap-2"><Users size={18}/> Mening xonalarim</h2><button className="rounded-xl bg-primary text-primary-foreground px-3 py-2 flex items-center gap-1 text-sm" type="button" onClick={()=>setManage(v=>!v)}><Plus size={16}/> Xona</button></div>
   {myRooms.length>0&&<div className="space-y-2">{myRooms.map(r=><button key={r.id} type="button" disabled={busy} onClick={()=>{setRoom(r.id);setReports(false)}} className={'rounded-xl border p-3 w-full text-left flex items-center gap-2 '+(room===r.id&&!reports?'border-primary bg-primary/10':'')}><MessageCircle size={19}/><span className="flex-1"><b className="block text-sm">{r.title}</b><small className="text-muted-foreground">{r.kind==='class'?'Sinf xonasi':'Alohida suhbat'} · {r.members} a’zo</small></span></button>)}</div>}
   {manage&&<div className="border-t pt-3 space-y-3">
    <div className="grid grid-cols-2 gap-2"><button type="button" aria-pressed={createKind==='class'} onClick={()=>setCreateKind('class')} className={'p-2 rounded-xl border text-sm '+(createKind==='class'?'bg-primary text-primary-foreground':'')}>Sinf yaratish</button><button type="button" aria-pressed={createKind==='direct'} onClick={()=>setCreateKind('direct')} className={'p-2 rounded-xl border text-sm '+(createKind==='direct'?'bg-primary text-primary-foreground':'')}>Alohida suhbat</button></div>
    <form onSubmit={e=>{e.preventDefault();void act({action:'create-room',kind:createKind,title:title.trim()||'Alohida suhbat'})}} className="space-y-2"><label htmlFor="room-title" className="text-sm font-semibold">Xona nomi</label><input id="room-title" maxLength={60} value={title} onChange={e=>setTitle(e.target.value)} placeholder={createKind==='class'?'Masalan, 7-A sinf':'Suhbat nomi'} className="w-full p-3 text-sm rounded-xl border bg-background"/><button disabled={busy||createKind==='class'&&!title.trim()} type="submit" className="rounded-xl p-3 w-full bg-primary text-primary-foreground font-semibold">Yaratish</button></form>
    <form onSubmit={e=>{e.preventDefault();void act({action:'join-room',invite})}} className="space-y-2"><label htmlFor="invite-code" className="text-sm font-semibold">Taklif kodi bilan qo‘shilish</label><input id="invite-code" maxLength={32} value={invite} onChange={e=>setInvite(e.target.value.trim())} placeholder="32 belgili kod" className="w-full p-3 text-sm rounded-xl border bg-background"/><button type="submit" disabled={busy||invite.length!==32} className="rounded-xl p-3 w-full border font-semibold flex items-center justify-center gap-2"><Link2 size={17}/> Qo‘shilish</button></form>
    <p className="text-xs text-muted-foreground">Alohida suhbat faqat ikki kishi uchun. Taklif kodini faqat tanigan odamingizga bering. Shikoyat qilingan xabarni moderator ko‘rishi mumkin.</p>
   </div>}
  </section>
  {detail&&!reports&&<section className="platform-card p-3 space-y-3"><div className="flex justify-between gap-2 items-center"><b>{detail.title}</b><button type="button" disabled={busy} className="text-sm text-destructive" onClick={()=>{if(confirm(detail.own?'Xonani butunlay yopasizmi?':'Xonadan chiqasizmi?'))void act({action:'leave-room',room})}}>{detail.own?'Xonani yopish':'Chiqish'}</button></div>
   {detail.own&&detail.invite&&<div className="space-y-1"><label className="text-xs font-semibold">Taklif kodi</label><div className="flex gap-2"><input readOnly value={detail.invite} onFocus={e=>e.target.select()} className="min-w-0 flex-1 rounded-xl border p-2 font-mono text-xs bg-background"/><button type="button" aria-label="Kodni nusxalash" className="p-2 rounded-xl border" onClick={()=>{navigator.clipboard?.writeText(detail.invite!).then(()=>setNotice('Taklif kodi nusxalandi.')).catch(()=>setNotice('Kodni belgilang va nusxalang.'))}}><Copy size={17}/></button></div><button type="button" className="text-xs text-primary" onClick={()=>void act({action:'rotate-invite',room})} disabled={busy}>Yangi taklif kodi</button></div>}
   {detail.kind==='class'&&<div className="border-t pt-3 space-y-2"><h3 className="font-bold flex items-center gap-2 text-sm"><Video size={18}/> Video dars</h3>{detail.meetingUrl?<><p className="text-xs text-muted-foreground">{detail.meetingAt?new Date(detail.meetingAt).toLocaleString('uz-UZ',{timeZone:'Asia/Tashkent'}):'Dars havolasi tayyor'}</p><a href={detail.meetingUrl} target="_blank" rel="noopener noreferrer" className="block text-center rounded-xl p-3 bg-primary text-primary-foreground font-semibold">Video darsga qo‘shilish</a></>:<p className="text-xs text-muted-foreground">Hali video dars rejalashtirilmagan.</p>}
   {detail.own&&<form className="space-y-2" onSubmit={e=>{e.preventDefault();void act({action:'meeting',room,url:meeting.trim(),at:meetingTime?new Date(meetingTime).getTime():null})}}><input aria-label="Zoom yoki Google Meet havolasi" placeholder="Zoom / Google Meet taklif havolasi" value={meeting} onChange={e=>setMeeting(e.target.value)} type="url" className="p-2 rounded-xl border w-full text-sm bg-background"/><input aria-label="Video dars vaqti" type="datetime-local" value={meetingTime} onChange={e=>setMeetingTime(e.target.value)} className="p-2 rounded-xl border w-full text-sm bg-background"/><button type="submit" disabled={busy||!meeting.trim()} className="w-full p-2 rounded-xl border font-semibold text-sm">Video dars havolasini saqlash</button>{detail.meetingUrl&&<button type="button" disabled={busy} onClick={()=>void act({action:'meeting',room,url:'',at:null})} className="text-xs text-destructive">Dars havolasini olib tashlash</button>}</form>}
   </div>}
  </section>}
  {admin&&<button type="button" className="w-full p-3 rounded-xl border text-sm font-bold" onClick={()=>setReports(v=>!v)}>{reports?'Suhbatga qaytish':'🛡 Shikoyatlar ro‘yxati'}</button>}
  {error&&<p role="alert" className="rounded-xl bg-destructive/10 text-destructive p-3 text-sm">{error}</p>}
  {notice&&<p role="status" className="text-sm text-primary">{notice}</p>}
  <div className="platform-card p-3 space-y-3 max-h-[55vh] min-h-[180px] overflow-y-auto" aria-label={reports?'Shikoyatlar':'Xabarlar'}>
   {loading?<p className="p-4 text-center text-muted-foreground">Yuklanmoqda…</p>:!messages.length?<p className="p-4 text-center text-muted-foreground">{reports?'Shikoyatlar yo‘q.':'Hozircha xabar yo‘q. Birinchi savolingizni yozing!'}</p>:messages.map(m=><article key={m.id} className={'rounded-2xl p-3 max-w-[92%] '+(m.mine?'ml-auto bg-primary/10':'mr-auto bg-muted')}><div className="flex gap-2 items-baseline justify-between"><b className="text-xs text-primary">{m.mine?'Siz':m.alias}</b><time className="text-[11px] text-muted-foreground">{new Date(m.at).toLocaleTimeString('uz-UZ',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Tashkent'})}</time></div>{m.kind==='document'?<button type="button" onClick={()=>downloadText(m)} className="flex gap-2 items-center text-sm rounded-xl border p-3 my-2 text-left"><Download size={18}/><span className="break-all">{m.filename??'matn.txt'}<small className="block text-muted-foreground">TXT fayl · yuklab olish</small></span></button>:<p className={m.kind==='sticker'?'text-5xl py-3 motion-safe:hover:animate-bounce':'text-sm py-2 break-words whitespace-pre-wrap'}>{m.body}</p>}{m.reports!==undefined&&<p className="text-xs">Shikoyatlar: {m.reports}</p>}<div className="flex flex-wrap gap-3 text-xs text-muted-foreground">{(m.mine||admin||detail?.kind==='class'&&detail.own)&&<button disabled={busy} type="button" onClick={()=>{if(confirm('Xabarni yashirasizmi?'))void act({action:'remove',id:m.id})}} className="inline-flex items-center gap-1"><Trash2 size={14}/> O‘chirish</button>}{!m.mine&&detail?.kind==='class'&&detail.own&&<button disabled={busy} type="button" onClick={()=>{if(confirm('A’zoni sinfdan chiqarasizmi? Taklif kodi ham yangilanadi.'))void act({action:'kick',id:m.id})}} className="inline-flex items-center gap-1"><Users size={14}/> Sinfdan chiqarish</button>}{!m.mine&&!reports&&<><button disabled={busy} type="button" onClick={()=>{if(confirm('Bu xabardan shikoyat qilasizmi?'))void act({action:'report',id:m.id})}} className="inline-flex items-center gap-1"><Flag size={14}/> Shikoyat</button><button disabled={busy} type="button" onClick={()=>{if(confirm('Bu foydalanuvchi xabarlarini yashirasizmi?'))void act({action:'block',id:m.id})}} className="inline-flex items-center gap-1"><UserX size={14}/> Bloklash</button></>}</div></article>)}
  </div>
  {!reports&&<form className="platform-card p-3 space-y-2" onSubmit={e=>{e.preventDefault();if(text.trim())void act({action:'send',room,text})}}><div className="flex justify-between items-center"><label htmlFor="chat-message" className="text-sm font-semibold">Xabar yozing</label><div className="flex gap-2"><input type="file" hidden ref={fileInput} accept=".txt,text/plain" onChange={e=>{void uploadText(e.target.files?.[0]);e.target.value=''}}/><button aria-label="TXT fayl biriktirish" title="TXT fayl (8 KB)" type="button" disabled={busy} onClick={()=>fileInput.current?.click()} className="p-2 rounded-xl border"><Paperclip size={20}/></button><button aria-label="Stikerlar" type="button" onClick={()=>setStickerOpen(v=>!v)} className="p-2 rounded-xl border"><Smile size={20}/></button></div></div>{stickerOpen&&<div className="grid grid-cols-6 gap-1">{stickers.map(s=><button key={s} type="button" disabled={busy} onClick={()=>{setStickerOpen(false);void act({action:'send',room,text:s,kind:'sticker'})}} className="text-3xl p-2 rounded-lg hover:bg-muted">{s}</button>)}</div>}<textarea id="chat-message" className="w-full rounded-xl bg-background border p-3 text-sm resize-none" rows={3} value={text} maxLength={500} onChange={e=>setText(e.target.value)} placeholder="Ta’limga oid savol yoki javob…"/><div className="flex items-center justify-between"><span className="text-xs text-muted-foreground">{text.length}/500 · 7 kunlik tarix</span><button type="submit" disabled={busy||!text.trim()||!getInitData()} className="rounded-xl px-4 py-2 bg-primary text-primary-foreground font-semibold flex items-center gap-2 disabled:opacity-50"><Send size={16}/> {busy?'Kuting…':'Yuborish'}</button></div></form>}
 </section>
}
