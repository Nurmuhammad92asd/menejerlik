import type {AttestationPart} from '@/lib/attestation-practice'
import {getInitData,getTelegramUser} from '@/lib/telegram'

type Answer={id:string;option:string|null}
export type RankedAttempt={attemptId:string;answers:Answer[];durationSec:number}&({kind:'student';grade:number|null;subjects:string[];topicId:string|null}|{kind:'attestation';track:string;part?:AttestationPart|null}|{kind:'president-exam';paper:'math'|'thinking'|'english';version:1|2}|{kind:'president-topic';topicId:string})
export type SyncResult='synced'|'queued'|'failed'|'guest'
const prefix='bilim-ranked-pending-v1:'
function key(){const id=getTelegramUser()?.id;return id&&getInitData()?prefix+id:null}
function read(k:string):RankedAttempt[]{try{const items=JSON.parse(localStorage.getItem(k)??'[]');return Array.isArray(items)?items.filter((a:RankedAttempt)=>a&&typeof a.attemptId==='string'&&['student','attestation','president-exam','president-topic'].includes(a.kind)&&Array.isArray(a.answers)):[]}catch{return []}}
function write(k:string,items:RankedAttempt[]){try{if(items.length)localStorage.setItem(k,JSON.stringify(items));else localStorage.removeItem(k);return true}catch{return false}}
function add(k:string,attempt:RankedAttempt){const items=read(k);if(items.some(a=>a.attemptId===attempt.attemptId))return true;return write(k,[...items,attempt])}
function remove(k:string,id:string){write(k,read(k).filter(a=>a.attemptId!==id))}
async function send(attempt:RankedAttempt,init:string){
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000)
 try{const r=await fetch('/api/ranked-practice',{method:'POST',headers:{'Content-Type':'application/json','X-Telegram-Init-Data':init},body:JSON.stringify(attempt),signal:controller.signal});if(!r.ok)return false;const data=await r.json();return data?.success===true}catch{return false}finally{clearTimeout(timeout)}
}
export function pendingRankedCount(){const k=key();return k?read(k).length:0}
export async function submitRankedAttempt(attempt:RankedAttempt):Promise<SyncResult>{
 const init=getInitData();if(!init)return 'guest'
 const k=key(),saved=k?add(k,attempt):false
 if(await send(attempt,init)){if(k)remove(k,attempt.attemptId);return 'synced'}
 return saved?'queued':'failed'
}
let flushing:Promise<number>|null=null
export function retryRankedAttempts(){
 if(flushing)return flushing
 const k=key(),init=getInitData();if(!k||!init)return Promise.resolve(0)
 flushing=(async()=>{let sent=0;for(const item of read(k).slice(0,10)){if(key()!==k||getInitData()!==init)break;if(await send(item,init)){remove(k,item.attemptId);sent++}else break}return sent})().finally(()=>{flushing=null})
 return flushing
}
