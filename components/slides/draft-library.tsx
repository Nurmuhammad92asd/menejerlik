'use client'
import {useEffect,useState,useRef} from 'react'
import {Cloud,FolderOpen,HardDrive,RefreshCw,Trash2,LoaderCircle,Upload} from 'lucide-react'
import {getInitData} from '@/lib/telegram'
import {readLocalDrafts,saveLocalDraft,deleteLocalDraft,listCloudDrafts,openCloudDraft,deleteCloudDraft} from '@/lib/presentation-draft-client'
import {restorePresentationBackup,MAX_DRAFT_BODY} from '@/lib/presentation-draft-shape'
import type {DraftMeta,DraftRecord} from '@/lib/presentation-draft-shape'
const date=new Intl.DateTimeFormat('uz-UZ',{timeZone:'Asia/Tashkent',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
export default function DraftLibrary({onOpen}:{onOpen:(draft:DraftRecord)=>void}){
 const inputRef=useRef<HTMLInputElement>(null)
 const [local,setLocal]=useState<DraftRecord[]>([]),[cloud,setCloud]=useState<DraftMeta[]>([]),[busy,setBusy]=useState(false),[error,setError]=useState(''),[cloudAvailable,setCloudAvailable]=useState(false)
 async function refresh(){
  setLocal(readLocalDrafts());setError('')
  const init=getInitData();setCloudAvailable(Boolean(init));if(!init)return
  setBusy(true)
  try{setCloud((await listCloudDrafts()).drafts)}catch(e){setError(e instanceof Error?e.message:'Bulut ro‘yxati ochilmadi.')}finally{setBusy(false)}
 }
 useEffect(()=>{void refresh()},[])
 async function restore(file:File|undefined){
  if(!file)return;setBusy(true);setError('')
  try{
   if(file.size>MAX_DRAFT_BODY*4)throw Error('Zaxira fayli juda katta.')
   const deck=restorePresentationBackup(await file.text())
   onOpen({deck,revision:0,updatedAt:Date.now()})
  }catch(e){setError(e instanceof Error?e.message:'Zaxira faylini ochib bo‘lmadi.')}
  finally{setBusy(false);if(inputRef.current)inputRef.current.value=''}
 }
 async function open(id:string){
  setBusy(true);setError('')
  try{
   const record=await openCloudDraft(id),localRecord=readLocalDrafts().find(r=>r.deck.id===id)
   if(localRecord&&JSON.stringify(localRecord.deck)!==JSON.stringify(record.deck)){
    if(!confirm('Qurilmada bu taqdimotning boshqa nusxasi bor. Uni alohida qoralama sifatida saqlab, bulutdagi nusxani ochasizmi?'))return
    const backup={...localRecord.deck,id:crypto.randomUUID(),topic:localRecord.deck.topic.slice(0,140)+' (qurilma nusxasi)'}
    if(!saveLocalDraft(backup,0))throw Error('Qoralamalar joyi to‘lgan. Avval joy bo‘shating yoki qurilmadagi nusxani oching.')
   }
   onOpen(record)
  }catch(e){setError(e instanceof Error?e.message:'Taqdimot ochilmadi.')}finally{setBusy(false)}
 }
 async function remove(id:string,where:'local'|'cloud',revision=0){
  if(!confirm(where==='cloud'?'Bulutdagi taqdimotni o‘chirasizmi? Qurilmadagi nusxa saqlanadi.':'Qurilmadagi nusxani o‘chirasizmi?'))return
  setBusy(true);setError('')
  try{if(where==='cloud')await deleteCloudDraft(id,revision);else if(!deleteLocalDraft(id))throw Error('Qurilmadagi nusxani o‘chirib bo‘lmadi.');await refresh()}catch(e){setError(e instanceof Error?e.message:'O‘chirib bo‘lmadi.')}finally{setBusy(false)}
 }
 const row=(id:string,topic:string,count:number,at:number,action:()=>void,removeAction:()=>void)=><div key={id} className="flex gap-2 items-center rounded-xl border p-3"><button disabled={busy} type="button" className="flex-1 min-w-0 text-left flex gap-2 items-center" onClick={action}><FolderOpen size={20} className="shrink-0 text-primary"/><span className="min-w-0"><b className="block truncate text-sm">{topic}</b><small className="text-muted-foreground">{count} slayd · {date.format(at)}</small></span></button><button disabled={busy} type="button" aria-label={topic+' — o‘chirish'} onClick={removeAction} className="platform-secondary p-2"><Trash2 size={15}/></button></div>
 return <section className="platform-card p-4 space-y-4">
 <div className="flex gap-2 items-center justify-between"><h2 className="text-lg font-bold">Taqdimotlarim</h2><button type="button" aria-label="Ro‘yxatni yangilash" disabled={busy} onClick={()=>void refresh()} className="platform-secondary p-2">{busy?<LoaderCircle size={17} className="animate-spin"/>:<RefreshCw size={17}/>}</button></div>
 <input ref={inputRef} type="file" accept=".json,application/json" className="hidden" onChange={e=>void restore(e.target.files?.[0])}/>
 <button type="button" disabled={busy} onClick={()=>inputRef.current?.click()} className="platform-secondary w-full flex justify-center items-center gap-2"><Upload size={17}/>Zaxira faylini ochish (.json)</button>
 {error&&<p role="alert" className="text-sm text-amber-700 dark:text-amber-300">{error}</p>}
 <div className="space-y-2"><h3 className="flex gap-2 text-sm font-semibold items-center"><HardDrive size={17}/> Qurilmadagi qoralamalar</h3>
 {local.length?local.map(r=>row(r.deck.id,r.deck.topic,r.deck.slides.length,r.updatedAt,()=>onOpen(r),()=>void remove(r.deck.id,'local'))):<p className="text-xs text-muted-foreground">Hozircha qoralama yo‘q.</p>}
 </div>
 <div className="space-y-2"><h3 className="flex gap-2 text-sm font-semibold items-center"><Cloud size={17}/> Bulutda saqlangan</h3>
 {!cloudAvailable?<p className="text-xs text-muted-foreground">Telegram botidan kirsangiz, taqdimotlaringizni boshqa qurilmada ham ochasiz.</p>:cloud.length?cloud.map(r=>row(r.id,r.topic,r.slideCount,r.updatedAt,()=>void open(r.id),()=>void remove(r.id,'cloud',r.revision))):<p className="text-xs text-muted-foreground">{busy?'Yuklanmoqda…':'Bulutda saqlangan taqdimot yo‘q.'}</p>}
 </div>
 </section>
}
