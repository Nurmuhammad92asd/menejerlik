import {NextResponse} from 'next/server'
import PptxGenJS from 'pptxgenjs'
import {resolveSlidePalette} from '@/components/slides/slide-palette'
import type {SlideData} from '@/components/slides/slide-types'
export async function POST(req:Request){
 try{
  const data=await req.json(),{slides,topic,author,group,city,year}=data
  if(!Array.isArray(slides)||!slides.length||slides.length>50||slides.some(s=>!s||typeof s!=='object'))return NextResponse.json({error:'Slaydlar topilmadi'},{status:400})
  const palette=resolveSlidePalette(data.design),hex=(s:string)=>s.slice(1).toUpperCase()
  const pptx=new PptxGenJS();pptx.layout='LAYOUT_16x9'
  const str=(v:unknown)=>typeof v==='string'?v:''
  slides.forEach((slide:SlideData,i:number)=>{
   const s=pptx.addSlide(),title=slide.type==='title',bg=title?palette.primary:palette.secondary,fg=title?palette.onPrimary:palette.textColor
   s.background={color:hex(bg)}
   if(title){
    s.addText(str(topic)||str(slide.title)||'Taqdimot',{x:0.7,y:1.6,w:11.9,h:2.8,fontSize:36,bold:true,color:hex(fg),fit:'shrink',margin:0})
    s.addText([str(author),str(group),[str(city),(typeof year==='number'?String(year):str(year))].filter(Boolean).join(' ')].filter(Boolean).join('\n'),{x:0.7,y:4.8,w:11.9,h:1.5,fontSize:18,color:hex(fg),fit:'shrink',margin:0})
    return
   }
   s.addText(str(slide.title)||'Ma’lumot',{x:0.6,y:0.45,w:12.1,h:0.9,fontSize:28,bold:true,color:hex(palette.heading),fit:'shrink',margin:0})
   const bullets=Array.isArray(slide.bullets)?slide.bullets.map(b=>'• '+str(b)):[]
   const foreign=Array.isArray(slide.foreignData)?slide.foreignData.map(f=>str(f?.country)+': '+str(f?.text)):[]
   const body=[str(slide.content),...bullets,...foreign].filter(Boolean).join('\n\n')
   const table=slide.tableData,hasTable=Array.isArray(table?.headers)&&table.headers.length>0&&Array.isArray(table?.rows)
   if(body)s.addText(body,{x:0.6,y:1.5,w:12.1,h:hasTable?1.05:5.5,fontSize:18,color:hex(fg),fit:'shrink',margin:0})
   if(hasTable&&table){
    const rows=[table.headers.map(h=>({text:str(h),options:{bold:true,color:hex(palette.onPrimary),fill:{color:hex(palette.primary)}}})),...table.rows.filter(Array.isArray).map(row=>table.headers.map((_,j)=>({text:str(row[j]),options:{color:hex(fg),fill:{color:hex(bg)}}})))]
    s.addTable(rows,{x:0.6,y:body?2.7:1.5,w:12.1,fontSize:table.headers.length>4?10:13,border:{type:'solid',pt:0.6,color:hex(palette.accent)},margin:0.08})
   }
   s.addText(String(i+1),{x:12,y:7.07,w:0.7,h:0.25,fontSize:10,color:hex(fg),align:'right',margin:0})
  })
  const buffer=await pptx.write({outputType:'nodebuffer'})
  return new NextResponse(buffer,{headers:{'Content-Type':'application/vnd.openxmlformats-officedocument.presentationml.presentation','Content-Disposition':'attachment; filename="Bilim-AI.pptx"'}})
 }catch(error:unknown){console.error('PPTX export failed',error);return NextResponse.json({error:'Taqdimotni eksport qilib bo‘lmadi.'},{status:500})}
}
