'use client'
import {useCallback,useEffect,useState} from 'react'
import {getTelegramUser} from '@/lib/telegram'

export type DraftQuestion={id:string;question:string;options:string[];answer:number}
export type PracticeDraft<Q extends DraftQuestion,S>={questions:Q[];answers:Record<number,number>;index:number;selection:S;attemptId:string;elapsedSec:number;retry:boolean;savedAt:number}
type Kind='student'|'teacher'|'mtt-teacher'|'mtt-nurse'
const prefix='bilim-practice-draft-v1:'
const maxAge=7*86400000
function key(kind:Kind){return prefix+String(getTelegramUser()?.id??'guest')+':'+kind}
export function readPracticeDraft<Q extends DraftQuestion,S>(kind:Kind):PracticeDraft<Q,S>|null{
 try{
  const value=JSON.parse(localStorage.getItem(key(kind))??'null') as PracticeDraft<Q,S>|null
  if(!value||!Array.isArray(value.questions)||!value.questions.length||value.questions.length>50||!value.questions.every(q=>q&&typeof q.id==='string'&&typeof q.question==='string'&&Array.isArray(q.options)&&q.options.length>=2&&q.options.every(o=>typeof o==='string')&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length)||new Set(value.questions.map(q=>q.id)).size!==value.questions.length||!value.answers||typeof value.answers!=='object'||Array.isArray(value.answers)||!Object.entries(value.answers).every(([i,a])=>Number.isInteger(Number(i))&&Number(i)>=0&&Number(i)<value.questions.length&&Number.isInteger(a)&&a>=0&&a<value.questions[Number(i)].options.length)||!Number.isInteger(value.index)||value.index<0||value.index>=value.questions.length||typeof value.attemptId!=='string'||!/^[-a-f0-9]{36}$/.test(value.attemptId)||!Number.isFinite(value.elapsedSec)||value.elapsedSec<0||typeof value.retry!=='boolean'||!Number.isFinite(value.savedAt)||Date.now()-value.savedAt>maxAge||value.savedAt>Date.now()+60000)return null
  return value
 }catch{return null}
}
export function writePracticeDraft<Q extends DraftQuestion,S>(kind:Kind,draft:PracticeDraft<Q,S>){try{localStorage.setItem(key(kind),JSON.stringify(draft));return true}catch{return false}}
export function clearPracticeDraft(kind:Kind,expectedAttemptId?:string){try{if(expectedAttemptId&&readPracticeDraft(kind)?.attemptId!==expectedAttemptId)return false;localStorage.removeItem(key(kind));return true}catch{return false}}
export function usePracticeDraft<Q extends DraftQuestion,S>(kind:Kind){
 const [draft,setDraft]=useState<PracticeDraft<Q,S>|null>(null),[ready,setReady]=useState(false),[saved,setSaved]=useState<boolean|null>(null)
 useEffect(()=>{setDraft(readPracticeDraft<Q,S>(kind));setSaved(null);setReady(true)},[kind])
 const save=useCallback((value:PracticeDraft<Q,S>)=>{const ok=writePracticeDraft(kind,value);setSaved(ok);if(ok)setDraft(value);return ok},[kind])
 const clear=useCallback((expectedAttemptId?:string)=>{const ok=clearPracticeDraft(kind,expectedAttemptId);if(ok)setDraft(null);return ok},[kind])
 return {draft,ready,saved,save,clear}
}
