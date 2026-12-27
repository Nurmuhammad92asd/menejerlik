'use client'
import {useState} from 'react'
import {BookOpen,ChevronDown,ExternalLink,FileText,Presentation,Search} from 'lucide-react'
import {TECHNICAL_MODULES,type TechnicalFile} from '@/lib/technical-course-materials'

const normalize=(s:string)=>s.toLocaleLowerCase('uz').replace(/[ʻ‘’ʼ`']/g,"'").trim()
const countFiles=(m:typeof TECHNICAL_MODULES[number])=>m.files.length+m.topics.reduce((n,t)=>n+t.files.length,0)
function Files({files}:{files:TechnicalFile[]}){
  return <div className="space-y-2">{files.map(file=>{
    const Icon=file.kind==='PDF'?FileText:Presentation
    return <a key={file.url} href={file.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl border border-border bg-background p-3 hover:bg-muted/40">
      <Icon className="size-5 shrink-0 text-primary"/><span className="min-w-0 flex-1"><span className="block break-words text-sm font-medium">{file.title}</span><span className="text-xs text-muted-foreground">{file.kind} · Google Drive</span></span><ExternalLink className="size-4 shrink-0 text-muted-foreground"/>
    </a>
  })}</div>
}
export default function TechnicalCourseMaterials(){
  const [query,setQuery]=useState('')
  const [open,setOpen]=useState<number|null>(null)
  const q=normalize(query)
  const matches=(s:string)=>!q||normalize(s).includes(q)
  const visible=TECHNICAL_MODULES.map(m=>{
    const moduleMatch=matches(m.number+'-modul '+m.title)
    return {...m,topics:m.topics.filter(t=>moduleMatch||matches(t.number+'-mavzu '+t.title+' '+t.files.map(f=>f.title).join(' '))),files:m.files.filter(f=>moduleMatch||matches(f.title)),moduleMatch}
  }).filter(m=>m.moduleMatch||m.topics.length||m.files.length)
  const topics=TECHNICAL_MODULES.reduce((n,m)=>n+m.topics.length,0)
  const files=TECHNICAL_MODULES.reduce((n,m)=>n+countFiles(m),0)
  return <section className="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-4">
    <div className="flex items-start gap-3"><span className="rounded-xl bg-primary/10 p-3 text-primary"><BookOpen className="size-6"/></span><div><h2 className="text-lg font-bold">Texnikum rahbarlari o‘quv materiallari</h2><p className="text-sm text-muted-foreground">Menejerlik kursi · modullar bo‘yicha</p></div></div>
    <div className="grid grid-cols-3 gap-2">{[[TECHNICAL_MODULES.length,'Modul'],[topics,'Mavzu'],[files,'Fayl']].map(([n,label])=><div key={label} className="rounded-xl border border-border p-2 sm:p-3"><div className="text-xl font-bold text-primary">{n}</div><div className="text-xs text-muted-foreground">{label}</div></div>)}</div>
    <p className="text-sm leading-relaxed text-muted-foreground">Mavjud ma’ruzalar, PDF taqdimotlar va yakuniy sinov materiallari manba papkalari bo‘yicha joylandi. Google Drive fayllarini ochish uchun ruxsat talab qilinishi mumkin.</p>
    <div className="relative"><Search className="absolute left-3 top-3 size-4 text-muted-foreground"/><input aria-label="Texnikum materiallarini izlash" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Modul, mavzu yoki faylni qidiring" className="w-full rounded-xl border border-border bg-background py-2.5 pl-9 pr-3 text-sm"/></div>
    <div className="space-y-2">{visible.map(m=>{
      const expanded=open===m.number||!!q
      const total=countFiles(m)
      return <article key={m.number} className="overflow-hidden rounded-xl border border-border">
        <button type="button" aria-expanded={expanded} onClick={()=>setOpen(open===m.number?null:m.number)} className="flex items-center gap-3 w-full p-3 text-left hover:bg-muted/40">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 font-bold text-primary">{m.number}</span><span className="min-w-0 flex-1"><span className="block font-semibold text-sm">{m.title}</span><span className="mt-1 block text-xs text-muted-foreground">{total?m.topics.length+' mavzu · '+total+' fayl':'Material hozircha mavjud emas'}</span></span><ChevronDown className={'size-4 shrink-0 '+(expanded?'rotate-180':'')}/>
        </button>
        {expanded&&<div className="border-t border-border p-3 space-y-4">
          <a href={m.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-medium text-sm text-primary"><ExternalLink className="size-4"/> Modulning manba papkasi</a>
          {!total&&<p className="text-sm text-muted-foreground">Manba papkasida hozircha material ko‘rinmadi.</p>}
          {m.topics.map(t=><div key={t.number} className="space-y-2"><h3 className="text-sm font-semibold">{m.number}.{t.number}. {t.title}</h3><Files files={t.files}/></div>)}
          {!!m.files.length&&<div className="space-y-2"><h3 className="text-sm font-semibold">Yakuniy sinov materiallari</h3><Files files={m.files}/></div>}
        </div>}
      </article>
    })}{!visible.length&&<p className="p-3 text-sm text-muted-foreground">Mos modul yoki fayl topilmadi.</p>}</div>
  </section>
}
