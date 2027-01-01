import {NextResponse} from 'next/server'
import PptxGenJS from 'pptxgenjs'
import {resolveSlidePalette} from '@/components/slides/slide-palette'
import {slideSpeech} from '@/lib/presentation-rehearsal'
import {LIMITS} from '@/lib/presentation-content'
import type {SlideData} from '@/components/slides/slide-types'

const bad=(message:string)=>NextResponse.json({error:message},{status:400})
const str=(v:unknown,max:number)=>v===undefined||v===null?'':typeof v==='string'&&v.length<=max?v:undefined
export async function POST(req:Request){
 try{
  const raw=await req.text()
  if(raw.length>80000)return bad('Taqdimot hajmi juda katta.')
  let data
  try{data=JSON.parse(raw)}catch{return bad('Ma’lumotlar shakli noto‘g‘ri.')}
  if(!data||typeof data!=='object')return bad('Ma’lumotlar shakli noto‘g‘ri.')
  const {slides}=data
  if(!Array.isArray(slides)||!slides.length||slides.length>20||slides.some(s=>!s||typeof s!=='object'))return bad('Slaydlar topilmadi.')
  const topic=str(data.topic,LIMITS.topic),author=str(data.author,LIMITS.author),group=str(data.group,LIMITS.group),city=str(data.city,LIMITS.city),year=str(String(data.year??''),4)
  if(!topic?.trim()||author===undefined||group===undefined||city===undefined||year===undefined)return bad('Titul ma’lumotlari noto‘g‘ri.')
  for(const s of slides){
   if(str(s.speakerNotes,LIMITS.speakerNotes)===undefined)return bad('Ma’ruzachi eslatmasi juda uzun.')
   if(str(s.title,s.type==='title'?LIMITS.topic:LIMITS.title)===undefined||str(s.content,LIMITS.content)===undefined)return bad('Slayd matni juda uzun.')
   if(s.bullets!==undefined&&(!Array.isArray(s.bullets)||s.bullets.length>4||s.bullets.some((b:unknown)=>typeof b!=='string'||b.length>LIMITS.bullet)))return bad('Bandlar soni yoki uzunligi chegaradan oshgan.')
   if(s.foreignData!==undefined&&(!Array.isArray(s.foreignData)||s.foreignData.length>3||s.foreignData.some((f:{country?:unknown;text?:unknown})=>!f||typeof f.country!=='string'||typeof f.text!=='string'||f.country.length>LIMITS.country||f.text.length>LIMITS.foreign)))return bad('Xorijiy tajriba shakli noto‘g‘ri.')
   const t=s.tableData
   if(t&&(!Array.isArray(t.headers)||t.headers.length<2||t.headers.length>6||t.headers.some((h:unknown)=>typeof h!=='string'||h.length>50)||!Array.isArray(t.rows)||t.rows.length>3||t.rows.some((r:unknown)=>!Array.isArray(r)||r.length!==t.headers.length||r.some(c=>typeof c!=='string'||c.length>LIMITS.cell))))return bad('Jadval kataklari juda katta yoki noto‘g‘ri.')
  }
  const palette=resolveSlidePalette(data.design),hex=(s:string)=>s.slice(1).toUpperCase()
  const pptx=new PptxGenJS();pptx.defineLayout({name:'BILIM_WIDE',width:13.333,height:7.5});pptx.layout='BILIM_WIDE';pptx.author=author||'Bilim AI';pptx.title=topic; pptx.subject=topic
  const primary=hex(palette.primary),secondary=hex(palette.secondary),accent=hex(palette.accent),fg=hex(palette.textColor),heading=hex(palette.heading),onPrimary=hex(palette.onPrimary)
  const fontFace='Aptos'
  slides.forEach((slide:SlideData,i:number)=>{
   const s=pptx.addSlide(),title=slide.type==='title',final=slide.type==='final'
   s.addNotes(slideSpeech(slide,topic))
   const box=(text:string,x:number,y:number,w:number,h:number,opts:{size?:number;color?:string;bold?:boolean;fill?:string;border?:boolean;align?:'left'|'center'|'right'}={})=>s.addText(text,{x,y,w,h,fontFace,fontSize:opts.size??18,color:opts.color??fg,bold:opts.bold??false,align:opts.align??'left',fit:'shrink',margin:opts.size===undefined&&opts.fill?0:5,...(opts.fill?{fill:{color:opts.fill}}:{}),...(opts.border?{line:{color:accent,width:0.6}}:{})})
   s.background={color:title||final?primary:secondary}
   if(title||final){
    box(title?'BILIM AI  /  TAQDIMOT':'BILIM AI',0.65,0.4,12,0.45,{size:15,color:onPrimary,bold:true})
    box(title?topic:slide.title||'E’tiboringiz uchun rahmat!',0.7,1.6,11.9,3.0,{size:36,color:onPrimary,bold:true})
    box(' ',0.72,4.7,2.1,0.12,{fill:accent})
    box(title?[author,group,[city,year].filter(Boolean).join(' ')].filter(Boolean).join('\n'):slide.content||'',0.72,5.05,11.8,1.7,{size:19,color:onPrimary})
    return
   }
   box(' ',0,0,13.333,0.12,{fill:accent})
   box(slide.title||'Ma’lumot',0.62,0.35,12.1,1.0,{size:28,color:heading,bold:true})
   const table=slide.tableData
   if(table){
    const weights=table.headers.length===6?[0.5,2.05,3.2,1.75,1.5,3.1]:Array(table.headers.length).fill(1)
    const sum=weights.reduce((a,b)=>a+b,0),widths=weights.map(v=>v/sum*12.1)
    let x=0.62
    table.headers.forEach((h,j)=>{box(h,x,1.56,widths[j]-0.04,0.72,{size:table.headers.length===6?12:15,color:onPrimary,fill:primary,bold:true});x+=widths[j]})
    const rowHeight=Math.min(1.42,4.3/Math.max(1,table.rows.length))
    table.rows.forEach((row,r)=>{let cx=0.62;row.forEach((cell,j)=>{box(cell,cx,2.34+r*rowHeight,widths[j]-0.04,rowHeight-0.05,{size:table.headers.length===6?12:16,color:fg,fill:secondary,border:true});cx+=widths[j]})})
   }else if(slide.foreignData?.length){
    const cards=slide.foreignData,w=12.1/cards.length
    cards.forEach((f,j)=>{const x=0.62+j*w;box(f.country,x,1.65,w-0.12,0.75,{size:20,color:onPrimary,fill:primary,bold:true});box(f.text,x,2.48,w-0.12,3.9,{size:20,color:fg})})
   }else if(slide.bullets?.length){
    const bullets=slide.bullets,top=1.67,h=Math.min(1.2,4.8/bullets.length)
    bullets.forEach((b,j)=>{const y=top+j*h;box(String(j+1).padStart(2,'0'),0.65,y,0.75,h-0.12,{size:20,color:onPrimary,fill:primary,bold:true,align:'center'});box(b,1.62,y,11.05,h-0.12,{size:20,color:fg})})
   }else{
    box(slide.content||'',0.75,1.65,11.8,4.8,{size:25,color:fg})
   }
   box('Bilim AI',0.62,6.95,3.0,0.3,{size:10,color:fg})
   box(String(i+1)+' / '+slides.length,11.2,6.95,1.5,0.3,{size:10,color:fg,align:'right'})
  })
  const buffer=await pptx.write({outputType:'nodebuffer'})
  return new NextResponse(buffer,{headers:{'Content-Type':'application/vnd.openxmlformats-officedocument.presentationml.presentation','Content-Disposition':'attachment; filename="Bilim-AI.pptx"','Cache-Control':'no-store'}})
 }catch(error:unknown){console.error('PPTX export failed',error instanceof Error?error.name:'Error');return NextResponse.json({error:'Taqdimotni eksport qilib bo‘lmadi.'},{status:500})}
}
