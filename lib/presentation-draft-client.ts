import type {PresentationData} from '../components/slides/slide-types'
import {getInitData,getTelegramUser} from './telegram'
import {validateDraft,DRAFT_LIMIT,type DraftRecord,type DraftMeta} from './presentation-draft-shape'
const key=()=> 'bilim-presentation-drafts-v1:'+(getTelegramUser()?.id??'guest')
export function readLocalDrafts():DraftRecord[]{
 try{
  const raw=JSON.parse(localStorage.getItem(key())??'[]')
  if(!Array.isArray(raw))return []
  return raw.slice(0,DRAFT_LIMIT).flatMap(r=>{try{return [{deck:validateDraft(r.deck),revision:Number.isSafeInteger(r.revision)&&r.revision>=0?r.revision:0,updatedAt:typeof r.updatedAt==='number'?r.updatedAt:0}]}catch{return []}})
 }catch{return []}
}
export function saveLocalDraft(deck:PresentationData,revision:number):boolean{
 try{
  const data=validateDraft(deck),old=readLocalDrafts()
  if(!old.some(d=>d.deck.id===data.id)&&old.length>=DRAFT_LIMIT)return false
  localStorage.setItem(key(),JSON.stringify([{deck:data,revision,updatedAt:Date.now()},...old.filter(d=>d.deck.id!==data.id)]))
  return true
 }catch{return false}
}
export function deleteLocalDraft(id:string):boolean{
 try{localStorage.setItem(key(),JSON.stringify(readLocalDrafts().filter(d=>d.deck.id!==id)));return true}catch{return false}
}
async function call<T>(method:string,query='',body?:unknown):Promise<T>{
 const init=getInitData();if(!init)throw Error('Bulutda saqlash uchun Telegram botidan kiring.')
 const serialized=body!==undefined?JSON.stringify(body):undefined
 // A save has revision and payload checks on the server, so one retry after
 // a network failure is safe. Never retry authorization or conflict errors.
 const attempts=method==='PUT'?2:1
 for(let i=0;i<attempts;i++){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000)
  let res:Response
  try{res=await fetch('/api/presentation-drafts'+query,{method,headers:{'Content-Type':'application/json','X-Telegram-Init-Data':init},...(serialized!==undefined?{body:serialized}:{}),signal:controller.signal})}
  catch{if(i+1<attempts&&getInitData()===init)continue;throw Error('Ulanish uzildi. Qurilmadagi qoralamani saqlab, qayta urinib ko‘ring.')}
  finally{clearTimeout(timer)}
  const data=await res.json().catch(()=>null)
  if(res.ok&&!data&&i+1<attempts&&getInitData()===init)continue
  if(!res.ok||!data)throw Error(data?.error||'Taqdimotlar xizmatiga ulanib bo‘lmadi.')
  return data as T
 }
 throw Error('Taqdimotlar xizmatiga ulanib bo‘lmadi.')
}
export const listCloudDrafts=()=>call<{drafts:DraftMeta[]}>('GET')
export const openCloudDraft=(id:string)=>call<DraftRecord>('GET','?id='+encodeURIComponent(id))
export const saveCloudDraft=(deck:PresentationData,revision:number)=>call<{revision:number;updatedAt:number}>('PUT','',{deck,revision})
export const deleteCloudDraft=(id:string,revision:number)=>call<{ok:true}>('DELETE','?id='+encodeURIComponent(id)+'&revision='+revision)
