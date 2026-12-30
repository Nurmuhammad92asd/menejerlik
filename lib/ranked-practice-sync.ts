import type {AttestationPart} from '@/lib/attestation-practice'
import {getInitData,getTelegramUser} from '@/lib/telegram'

type Answer={id:string;option:string|null}
export type RankedAttempt={attemptId:string;answers:Answer[];durationSec:number}&({kind:'student';grade:number|null;subjects:string[];topicId:string|null}|{kind:'attestation';track:string;part?:AttestationPart|null}|{kind:'president-exam';paper:'math'|'thinking'|'english';version:1|2}|{kind:'president-topic';topicId:string})
export type SyncResult='synced'|'queued'|'failed'|'guest'
const prefix='bilim-ranked-pending-v1:',rejectedPrefix='bilim-ranked-rejected-v1:'
export const RANKED_SYNC_EVENT='bilim-ranked-sync'
function keys(){const id=getTelegramUser()?.id;return id&&getInitData()?{pending:prefix+id,rejected:rejectedPrefix+id}:null}
function read(k:string):RankedAttempt[]{try{const items=JSON.parse(localStorage.getItem(k)??'[]');return Array.isArray(items)?items.filter((a:RankedAttempt)=>a&&typeof a.attemptId==='string'&&['student','attestation','president-exam','president-topic'].includes(a.kind)&&Array.isArray(a.answers)):[]}catch{return []}}
function write(k:string,items:RankedAttempt[]){try{if(items.length)localStorage.setItem(k,JSON.stringify(items));else localStorage.removeItem(k);return true}catch{return false}}
function add(k:string,attempt:RankedAttempt){const items=read(k);if(items.some(a=>a.attemptId===attempt.attemptId))return true;return write(k,[...items,attempt])}
function remove(k:string,id:string){write(k,read(k).filter(a=>a.attemptId!==id))}
function notify(synced=0){if(typeof window!=='undefined')window.dispatchEvent(new CustomEvent(RANKED_SYNC_EVENT,{detail:{synced}}))}
type Reply='synced'|'rejected'|'retry'
async function send(attempt:RankedAttempt,init:string):Promise<Reply>{
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000)
 try{
  const r=await fetch('/api/ranked-practice',{method:'POST',headers:{'Content-Type':'application/json','X-Telegram-Init-Data':init},body:JSON.stringify(attempt),signal:controller.signal})
  if([400,409,422].includes(r.status))return 'rejected'
  if(!r.ok)return 'retry'
  const data=await r.json();return data?.success===true?'synced':'retry'
 }catch{return 'retry'}finally{clearTimeout(timeout)}
}
// Invalid/obsolete payloads are kept separately, never thrown away. One old
// rejected attempt cannot prevent later valid results from reaching the server.
export function pendingRankedCount(){const k=keys();return k?read(k.pending).length:0}
export function rejectedRankedCount(){const k=keys();return k?read(k.rejected).length:0}
const sending=new Map<string,Promise<Reply>>()
function sendOnce(attempt:RankedAttempt,init:string,scope:string){
 const id=scope+':'+attempt.attemptId,old=sending.get(id);if(old)return old
 const job=send(attempt,init).finally(()=>{if(sending.get(id)===job)sending.delete(id)})
 sending.set(id,job);return job
}
export async function submitRankedAttempt(attempt:RankedAttempt):Promise<SyncResult>{
 const init=getInitData();if(!init)return 'guest'
 const k=keys(),saved=k?add(k.pending,attempt):false;notify()
 const result=await sendOnce(attempt,init,k?.pending??init)
 if(result==='synced'){if(k){remove(k.pending,attempt.attemptId);remove(k.rejected,attempt.attemptId)}notify(1);return 'synced'}
 if(result==='rejected'){if(k&&add(k.rejected,attempt))remove(k.pending,attempt.attemptId);notify();return 'failed'}
 return saved?'queued':'failed'
}
const flushes=new Map<string,Promise<number>>()
function flush(rejected=false){
 const k=keys(),init=getInitData();if(!k||!init)return Promise.resolve(0)
 const source=rejected?k.rejected:k.pending,old=flushes.get(source);if(old)return old
 const job=(async()=>{
  let sent=0
  for(const item of read(source).slice(0,10)){
   if(keys()?.pending!==k.pending||getInitData()!==init)break
   const result=await sendOnce(item,init,k.pending)
   if(result==='synced'){remove(k.pending,item.attemptId);remove(k.rejected,item.attemptId);sent++}
   else if(result==='rejected'){if(!rejected&&add(k.rejected,item))remove(k.pending,item.attemptId)}
   else break
  }
  notify(sent);return sent
 })().finally(()=>{if(flushes.get(source)===job)flushes.delete(source)})
 flushes.set(source,job);return job
}
export function retryRankedAttempts(){return flush()}
export function retryRejectedRankedAttempts(){return flush(true)}
