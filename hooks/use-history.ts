'use client'

import useSWR from 'swr'
import { getWebApp, getTelegramUser, supports } from '@/lib/telegram'

export type Attempt = {
  id: string
  categoryId: string
  direction?: string
  correct: number
  total: number
  durationSec: number
  at: number
}

type Snapshot = {history:Attempt[];bestByCategory:Record<string,number>}
type Storage = {
 getItems:(keys:string[],callback:(error:unknown,values?:Record<string,string>)=>void)=>void
 setItem:(key:string,value:string,callback:(error:unknown,stored?:boolean)=>void)=>void
}
const LEGACY='menejerlik_history_v1'
const PREFIX='bilim_history_v2_'
const MAX_ATTEMPTS=100
const CHUNKS=12
const BUCKETS=128
// Keep each value below Telegram's CloudStorage limit, including Unicode text.
const LIMIT=3500
const historyKeys=Array.from({length:CHUNKS},(_,i)=>PREFIX+'h'+i)
const bestKeys=Array.from({length:BUCKETS},(_,i)=>PREFIX+'b'+i)
const empty=():Snapshot=>({history:[],bestByCategory:Object.create(null)})
const snapshots=new Map<string,Snapshot>()
const queues=new Map<string,Promise<unknown>>()

function scope(){return String(getTelegramUser()?.id??'guest')}
function cloud():Storage|undefined{
 const storage=getWebApp()?.CloudStorage as Partial<Storage>|undefined
 return supports('6.9')&&getTelegramUser()&&storage&&typeof storage.getItems==='function'&&typeof storage.setItem==='function'?storage as Storage:undefined
}
function validAttempt(x:unknown):x is Attempt{
 if(!x||typeof x!=='object')return false
 const a=x as Attempt
 return typeof a.id==='string'&&!!a.id&&typeof a.categoryId==='string'&&!!a.categoryId&&Number.isFinite(a.correct)&&Number.isFinite(a.total)&&a.total>0&&a.correct>=0&&a.correct<=a.total&&Number.isFinite(a.at)&&Number.isFinite(a.durationSec)
}
function parse(raw:string|undefined|null):unknown{try{return raw?JSON.parse(raw):null}catch{return null}}
function merge(...parts:Snapshot[]):Snapshot{
 const out=empty(),ids=new Map<string,Attempt>()
 for(const p of parts){
  for(const a of p.history.filter(validAttempt)){ids.set(a.id,a);const pct=Math.round(a.correct/a.total*100);out.bestByCategory[a.categoryId]=Math.max(out.bestByCategory[a.categoryId]??0,pct)}
  for(const [category,pct] of Object.entries(p.bestByCategory??{}))if(Number.isFinite(pct)&&pct>=0&&pct<=100)out.bestByCategory[category]=Math.max(out.bestByCategory[category]??0,pct)
 }
 out.history=[...ids.values()].sort((a,b)=>b.at-a.at).slice(0,MAX_ATTEMPTS)
 return out
}
function parsedSnapshot(raw:unknown):Snapshot{
 if(Array.isArray(raw))return merge({history:raw.filter(validAttempt),bestByCategory:{}})
 if(!raw||typeof raw!=='object')return empty()
 const p=raw as Partial<Snapshot>
 return merge({history:Array.isArray(p.history)?p.history.filter(validAttempt):[],bestByCategory:p.bestByCategory&&typeof p.bestByCategory==='object'&&!Array.isArray(p.bestByCategory)?p.bestByCategory:{}})
}
function readLocal(id:string):Snapshot{
 try{return merge(parsedSnapshot(parse(localStorage.getItem(PREFIX+id))),id==='guest'?parsedSnapshot(parse(localStorage.getItem(LEGACY))):empty())}catch{return empty()}
}
function writeLocal(id:string,data:Snapshot):boolean{
 try{localStorage.setItem(PREFIX+id,JSON.stringify(data));return true}catch{return false}
}
function callbackRead(storage:Storage):Promise<Record<string,string>|null>{
 return new Promise(resolve=>{const timeout=setTimeout(()=>resolve(null),4500);try{storage.getItems([LEGACY,...historyKeys,...bestKeys],(error,values)=>{clearTimeout(timeout);resolve(error||!values?null:values)})}catch{clearTimeout(timeout);resolve(null)}})
}
function callbackWrite(storage:Storage,key:string,value:string):Promise<boolean>{
 return new Promise(resolve=>{const timeout=setTimeout(()=>resolve(false),4500);try{storage.setItem(key,value,(error,stored)=>{clearTimeout(timeout);resolve(!error&&stored!==false)})}catch{clearTimeout(timeout);resolve(false)}})
}
function fromCloud(values:Record<string,string>):Snapshot{
 const parts=[parsedSnapshot(parse(values[LEGACY]))]
 for(const key of historyKeys)parts.push(parsedSnapshot(parse(values[key])))
 for(const key of bestKeys){const value=parse(values[key]);if(value&&typeof value==='object'&&!Array.isArray(value))parts.push(parsedSnapshot({bestByCategory:value}))}
 return merge(...parts)
}
function bucket(category:string){let h=2166136261;for(let i=0;i<category.length;i++){h^=category.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0)%BUCKETS}
function bytes(value:string){return new TextEncoder().encode(value).length}
function cloudPayload(data:Snapshot):Record<string,string>{
 const payload:Record<string,string>={}
 let group:Attempt[]=[],n=0
 for(const a of data.history){
  if(bytes(JSON.stringify([a]))>LIMIT)continue
  if(bytes(JSON.stringify([...group,a]))>LIMIT){payload[historyKeys[n++]]=JSON.stringify(group);group=[];if(n>=CHUNKS)break}
  group.push(a)
 }
 if(n<CHUNKS)payload[historyKeys[n++]]=JSON.stringify(group)
 while(n<CHUNKS)payload[historyKeys[n++]]='[]'
 const groups=Array.from({length:BUCKETS},()=>Object.create(null) as Record<string,number>)
 for(const [category,pct] of Object.entries(data.bestByCategory))groups[bucket(category)][category]=pct
 for(const [i,group] of groups.entries()){const value=JSON.stringify(group);if(bytes(value)<=LIMIT)payload[bestKeys[i]]=value}
 return payload
}
async function loadHistory(id:string):Promise<Snapshot>{
 const local=merge(readLocal(id),snapshots.get(id)??empty())
 const storage=scope()===id?cloud():undefined
 const values=storage?await callbackRead(storage):null
 const data=merge(local,values?fromCloud(values):empty(),snapshots.get(id)??empty())
 snapshots.set(id,data);writeLocal(id,data)
 return data
}
async function persist(id:string,attempt:Attempt):Promise<Snapshot>{
 if(!validAttempt(attempt))throw Error('Natija ma’lumotlari noto‘g‘ri.')
 const storage=scope()===id?cloud():undefined
 const values=storage?await callbackRead(storage):null
 const data=merge(readLocal(id),snapshots.get(id)??empty(),values?fromCloud(values):empty(),{history:[attempt],bestByCategory:{}})
 snapshots.set(id,data)
 const savedLocal=writeLocal(id,data)
 // If the cloud read failed, do not overwrite potentially newer remote records.
 let savedCloud=false
 if(storage&&values&&scope()===id){
  const payload=cloudPayload(data),changes=Object.entries(payload).filter(([key,value])=>value!==(values[key]|| (key.includes(PREFIX+'h')?'[]':'{}')))
  const success=await Promise.all(changes.map(([key,value])=>callbackWrite(storage,key,value)))
  savedCloud=success.every(Boolean)&&Object.hasOwn(payload,bestKeys[bucket(attempt.categoryId)])
 }
 if(!savedLocal&&!savedCloud)throw Error('Natijani saqlab bo‘lmadi. Internetni tekshiring.')
 return data
}
export function useHistory(){
 const id=scope()
 const {data,isLoading,mutate}=useSWR(['quiz-history-v2',id],()=>loadHistory(id),{revalidateOnFocus:false})
 const {history,bestByCategory}=data??snapshots.get(id)??empty()
 async function addAttempt(attempt:Attempt){
  const previous=queues.get(id)??Promise.resolve()
  const job=previous.catch(()=>{}).then(()=>persist(id,attempt))
  queues.set(id,job)
  try{const next=await job;await mutate(next,{revalidate:false})}
  finally{if(queues.get(id)===job)queues.delete(id)}
 }
 const stats={
  count:history.length,
  average:history.length?Math.round(history.reduce((sum,a)=>sum+a.correct/a.total*100,0)/history.length):0,
  best:history.length?Math.max(...history.map(a=>Math.round(a.correct/a.total*100))):0
 }
 return {history,isLoading,stats,bestByCategory,addAttempt}
}
