'use client'
import type {PresentationData,SlideData} from './slide-types'
import {resolveSlidePalette} from './slide-palette'
export function TitleSlide({data}:{data:PresentationData}){
 const d=resolveSlidePalette(data.design)
 return <div className="slide-art slide-title-art" style={{background:d.primary,color:d.onPrimary}}>
  <div className="slide-title-brand">Bilim AI · Taqdimot</div>
  <div className="slide-title-main"><h1>{data.topic}</h1><div className="slide-accent-line" style={{background:d.accent}}/></div>
  <div className="slide-title-meta"><div><span>Muallif</span><strong>{data.author}</strong><span>{data.group}</span></div><div>{data.city} {data.year}</div></div>
 </div>
}
export function ContentSlide({slide,design}:{slide:SlideData;design:PresentationData['design']}){
 const d=resolveSlidePalette(design)
 if(slide.type==='final')return <div className="slide-art slide-title-art" style={{background:d.primary,color:d.onPrimary}}><div className="slide-title-brand">Bilim AI</div><div className="slide-title-main"><h1>{slide.title}</h1><div className="slide-accent-line" style={{background:d.accent}}/></div><div className="slide-title-meta">{slide.content}</div></div>
 return <div className="slide-art slide-content-art" style={{background:d.secondary,color:d.textColor}}>
  <header style={{borderColor:d.accent,color:d.heading}}><h2>{slide.title||'Ma’lumot'}</h2></header>
  <div className="slide-content-body">
   {slide.content&&<p>{slide.content}</p>}
   {!!slide.bullets?.length&&<ul>{slide.bullets.map((b,i)=><li key={i}><span style={{background:d.primary,color:d.onPrimary}}>{i+1}</span><p>{b}</p></li>)}</ul>}
   {!!slide.foreignData?.length&&<div className="slide-foreign-grid">{slide.foreignData.map((f,i)=><article key={i} style={{borderColor:d.accent}}><h3 style={{color:d.heading}}>{f.flag} {f.country}</h3><p>{f.text}</p></article>)}</div>}
   {slide.tableData&&<div className="slide-table-scroll"><table><thead style={{background:d.primary,color:d.onPrimary}}><tr>{slide.tableData.headers.map((h,i)=><th key={i}>{h}</th>)}</tr></thead><tbody>{slide.tableData.rows.map((row,i)=><tr key={i}>{row.map((cell,j)=><td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>}
  </div>
 </div>
}
