import type {PresentationData,SlideData,SlideType} from '../components/slides/slide-types'
import {LIMITS,PRESENTATION_SECTIONS} from './presentation-content'
export type DraftMeta={id:string;topic:string;slideCount:number;updatedAt:number;revision:number}
export type DraftRecord={deck:PresentationData;revision:number;updatedAt:number}
export const DRAFT_LIMIT=20
export const MAX_DRAFT_BODY=80000
export const validDraftId=(id:unknown):id is string=>typeof id==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(id)
function obj(v:unknown):Record<string,unknown>{if(!v||typeof v!=='object'||Array.isArray(v))throw Error('Noto‘g‘ri shakl');return v as Record<string,unknown>}
function text(v:unknown,max:number,required=false){if(v===undefined||v===null){if(required)throw Error('Majburiy maydon');return ''}if(typeof v!=='string'||v.length>max||required&&!v.trim())throw Error('Matn chegarasi');return v}
function arr(v:unknown,max:number){if(!Array.isArray(v)||v.length>max)throw Error('Ro‘yxat chegarasi');return v}
function color(v:unknown){if(typeof v!=='string'||!/^#[a-f0-9]{6}$/i.test(v))throw Error('Rang noto‘g‘ri');return v}
export function validateDraft(raw:unknown):PresentationData{
 const d=obj(raw),design=obj(d.design)
 if(!validDraftId(d.id))throw Error('Taqdimot identifikatori noto‘g‘ri')
 const types=new Set(PRESENTATION_SECTIONS.map(s=>s.type))
 const seen=new Set<string>()
 const slides=arr(d.slides,20).map((rawSlide):SlideData=>{
  const s=obj(rawSlide),id=text(s.id,64,true),type=s.type as SlideType
  if(seen.has(id)||!types.has(type))throw Error('Slayd identifikatori yoki turi noto‘g‘ri')
  seen.add(id)
  const slide:SlideData={id,type,title:text(s.title,type==='title'?LIMITS.topic:LIMITS.title)}
  if(s.content!==undefined)slide.content=text(s.content,LIMITS.content)
  if(s.speakerNotes!==undefined)slide.speakerNotes=text(s.speakerNotes,LIMITS.speakerNotes)
  if(s.bullets!==undefined)slide.bullets=arr(s.bullets,4).map(v=>text(v,LIMITS.bullet))
  if(s.foreignData!==undefined)slide.foreignData=arr(s.foreignData,3).map(v=>{const f=obj(v);return {country:text(f.country,LIMITS.country),text:text(f.text,LIMITS.foreign)}})
  if(s.tableData!==undefined){
   const t=obj(s.tableData),headers=arr(t.headers,6).map(v=>text(v,50,true))
   if(headers.length<2)throw Error('Jadval shakli')
   slide.tableData={headers,rows:arr(t.rows,3).map(v=>{const cells=arr(v,6);if(cells.length!==headers.length)throw Error('Jadval qatori');return cells.map(x=>text(x,LIMITS.cell))})}
  }
  return slide
 })
 if(slides.length<2||slides[0].type!=='title'||slides.at(-1)?.type!=='final'||slides.slice(1,-1).some(s=>s.type==='title'||s.type==='final'))throw Error('Titul va yakuniy slaydlar saqlanishi kerak')
 const year=text(d.year,4);if(year&&!/^\d{4}$/.test(year))throw Error('Yil noto‘g‘ri')
 return {id:d.id,topic:text(d.topic,LIMITS.topic,true),author:text(d.author,LIMITS.author),group:text(d.group,LIMITS.group),city:text(d.city,LIMITS.city),year,source:d.source==='ai'?'ai':'template',design:{primary:color(design.primary),secondary:color(design.secondary),accent:color(design.accent),textColor:color(design.textColor)},slides}
}
// Keep cover and final slide fixed. Changes are immutable and bounded.
export function editSlideList(slides:SlideData[],index:number,action:'add'|'delete'|'up'|'down'):{slides:SlideData[];index:number}{
 if(!Number.isInteger(index)||index<0||index>=slides.length)return {slides,index:0}
 if(action==='add'){
  if(slides.length>=20)return {slides,index}
  const next=Math.min(index+1,slides.length-1),list=[...slides]
  list.splice(next,0,{id:crypto.randomUUID(),type:'relevance',title:'Yangi slayd',content:''})
  return {slides:list,index:next}
 }
 if(index===0||index===slides.length-1)return {slides,index}
 if(action==='delete')return {slides:slides.filter((_,i)=>i!==index),index:Math.min(index,slides.length-2)}
 const next=action==='up'?index-1:index+1
 if(next<=0||next>=slides.length-1)return {slides,index}
 const list=[...slides];[list[index],list[next]]=[list[next],list[index]]
 return {slides:list,index:next}
}

// Portable editable backup, never tied to a cloud owner or revision.
export function presentationBackup(deck:PresentationData):string{
 const raw=JSON.stringify({format:'bilim-presentation',version:1,deck:validateDraft(deck)})
 if(raw.length>MAX_DRAFT_BODY)throw Error('Zaxira fayli juda katta.')
 return raw
}
export function restorePresentationBackup(raw:string):PresentationData{
 if(raw.length>MAX_DRAFT_BODY)throw Error('Zaxira fayli juda katta.')
 const input=obj(JSON.parse(raw))
 if(input.format!=='bilim-presentation'||input.version!==1)throw Error('Bilim AI taqdimot zaxirasi emas.')
 // A restored backup is always a new draft; it cannot overwrite a cloud copy.
 return {...validateDraft(input.deck),id:crypto.randomUUID()}
}
