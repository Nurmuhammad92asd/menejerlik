"use client";
import {IconBadge,institutionVisuals} from "@/components/learning-icons";
import {MetricTile} from "@/components/achievement-ui";
import { useMemo,useState } from "react";
import { BookOpen, ChevronDown, ExternalLink, FileText, Presentation, Search } from "lucide-react";
import { MTT_MODULES, MTT_TOPIC_RESOURCES, MTT_CATALOG_SOURCE } from "@/lib/mtt-course-materials";

export default function MttCourseMaterials(){
  const [query,setQuery]=useState("");
  const [open,setOpen]=useState<number|null>(null);
  const normalized=query.trim().toLocaleLowerCase("uz");
  const all=useMemo(()=>MTT_MODULES.map((module,i)=>({...module,number:i+1,topics:module.topics.map((title,j)=>({title,id:(i+1)+"."+(j+1)}))})),[]);
  const visible=all.map(module=>({...module,topics:module.topics.filter(topic=>!normalized||[module.title,topic.title,topic.id].some(s=>s.toLocaleLowerCase("uz").includes(normalized)))})).filter(module=>module.topics.length);
  const direct=Object.values(MTT_TOPIC_RESOURCES).flat().filter(r=>r.kind==="pdf"||r.kind==="ppt").length;
  return <section className="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-4">
    <div className="flex gap-3 items-start"><IconBadge visual={institutionVisuals.preschool} large/><div><h2 className="text-lg font-bold">MTT o‘quv materiallari</h2><p className="text-sm text-muted-foreground">{all.length} modul · {all.reduce((n,m)=>n+m.topics.length,0)} mavzu</p></div></div>
    <p className="text-sm leading-relaxed text-muted-foreground">Mavzular kursning e’lon qilingan ro‘yxati asosida tartiblangan. Asl PDF va PPT fayllari hali yuklanmagan. Modulning Telegramdagi manbasi va topilgan tashqi ma’ruza havolalarini ochishingiz mumkin.</p>
    <div className="grid grid-cols-2 gap-2"><MetricTile kind="tests" label="Biriktirilgan PDF / PPT" value={direct}/><MetricTile kind="location" label="Modul manbalari" value={all.length}/></div>
    <div className="relative"><Search className="absolute left-3 top-3 size-4 text-muted-foreground"/><input aria-label="Mavzuni qidirish" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Mavzu yoki raqamini qidiring" className="w-full rounded-xl border border-border bg-background py-2.5 pl-9 pr-3 text-sm"/></div>
    {normalized&&<p role="status" className="text-xs text-muted-foreground">{visible.reduce((n,m)=>n+m.topics.length,0)} ta mos mavzu</p>}<div className="space-y-2">{visible.map(module=><article key={module.number} className="rounded-xl border border-border overflow-hidden"><button type="button" className="w-full text-left p-3 flex gap-3 items-center hover:bg-muted/40" aria-expanded={open===module.number||!!normalized} onClick={()=>setOpen(open===module.number?null:module.number)}><span className="learning-icon learning-number" data-tone="preschool">{module.number}</span><span className="min-w-0 flex-1"><span className="block font-semibold text-sm">{module.title}</span><span className="block text-xs text-muted-foreground mt-1">{module.topics.length} mavzu</span></span><ChevronDown className={"size-4 shrink-0 "+(open===module.number||normalized?"rotate-180":"")}/></button>
    {(open===module.number||normalized)&&<div className="border-t border-border p-3 space-y-3"><a href={"https://t.me/MenejerlikSertifikatiMTT/"+module.post} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium text-primary"><ExternalLink className="size-4"/> Telegramdagi modul manbasi</a>
      {module.topics.map(topic=>{const resources=MTT_TOPIC_RESOURCES[topic.id]??[];return <div key={topic.id} className="rounded-lg bg-muted/40 p-3"><h3 className="text-sm font-medium leading-relaxed"><span className="text-primary font-bold mr-2">{topic.id}</span>{topic.title}</h3><div className="mt-2 flex flex-wrap gap-2">{(["pdf","ppt"] as const).map(kind=>{const found=resources.filter(r=>r.kind===kind);const Icon=kind==="pdf"?FileText:Presentation;return found.length?found.map(r=><a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-xs text-primary"><Icon className="size-3"/>{r.label}</a>):<span key={kind} className="inline-flex items-center gap-1 text-xs text-muted-foreground"><Icon className="size-3"/>{kind.toUpperCase()} biriktirilmagan</span>})}</div>{resources.filter(r=>r.kind==="external").map(r=><a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="mt-2 block text-xs font-medium text-primary underline underline-offset-2">{r.label} ↗</a>)}</div>})}</div>}</article>)}</div>
    {!visible.length&&<p className="text-sm text-muted-foreground text-center py-3">Mos mavzu topilmadi.</p>}
    <p className="text-xs text-muted-foreground">Ro‘yxat manbasi: <a href={MTT_CATALOG_SOURCE} target="_blank" rel="noopener noreferrer" className="underline">MTT Menejerlik Kursi</a>. Tashqi havolalarga kirish xizmatning ruxsatiga bog‘liq.</p>
  </section>
}
