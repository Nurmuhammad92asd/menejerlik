// components/slides/slide-creator.tsx
'use client'

import {LoaderCircle,Sparkles,AlertTriangle} from 'lucide-react'
import {IconBadge,serviceVisual} from '@/components/learning-icons'
import { useState } from 'react'
import type { PresentationData } from './slide-types'
import SlideViewer from './slide-viewer'

export default function SlideCreator({ onBack }: { onBack: () => void }) {
  const [topic, setTopic] = useState('')
  const [author, setAuthor] = useState('')
  const [group, setGroup] = useState('')
  
  const [isGenerating, setIsGenerating] = useState(false)
  const [error,setError]=useState('')
  const [presentation, setPresentation] = useState<PresentationData | null>(null)

  // 🧠 AI orqali yaratish
  const handleGenerate = async () => {
    if(isGenerating)return
    setError('')
    if (!topic.trim() || !author.trim() || !group.trim()) {
      setError("Iltimos, mavzu, ism va guruhni to‘ldiring!")
      return
    }
    
    setIsGenerating(true)
    try {
      const res = await fetch('/api/generate-slides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic:topic.trim(), author:author.trim(), group:group.trim() })
      })
      
      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.error || "AI bilan bog'lanishda xatolik")
      }
      
      const data = await res.json()
      if(!Array.isArray(data.slides)||!data.slides.length)throw Error('Slaydlar topilmadi. Qayta urinib ko‘ring.')
      setPresentation(data)
    } catch (error: unknown) {
      setError(error instanceof Error?error.message:'Taqdimotni tayyorlab bo‘lmadi.')
    } finally {
      setIsGenerating(false)
    }
  }

  // Slayd tayyor bo'lsa ko'rsatish
  if (presentation) {
    return <SlideViewer data={presentation} onBack={() => setPresentation(null)} />
  }

  // Forma qismi
  return (
    <section className="mx-auto w-full max-w-2xl">
      <button onClick={onBack} className="mb-6 text-sm font-bold text-primary">← Orqaga</button>

      <div className="platform-card p-5 sm:p-8">
        <div className="flex items-center gap-3 mb-3"><IconBadge visual={serviceVisual('Taqdimot yaratish')} large/><h1 className="text-2xl font-bold">Taqdimot yaratish</h1></div>
        <p className="text-sm text-muted-foreground mb-8">
          Mavzuni kiriting, Sun'iy Intellekt sizga 12 ta professional slaydni tayyorlab beradi.
        </p>

        <form className="space-y-5" onSubmit={e=>{e.preventDefault();void handleGenerate()}}>{error&&<div role="alert" className="tool-alert" data-tone="rose"><AlertTriangle size={18}/><span>{error}</span></div>}
          <div>
            <label htmlFor="slide-topic" className="text-sm font-bold mb-2 block">Mavzu nomi</label>
            <input id="slide-topic" required type="text" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Masalan: Maktab maslahatchisini baholash diagnostika qilish" className="w-full rounded-xl border p-3 outline-none focus:border-primary" />
          </div>
          <div>
            <label htmlFor="slide-author" className="text-sm font-bold mb-2 block">Muallif (Ism-familiya)</label>
            <input id="slide-author" required type="text" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Masalan: TALATBEKOV NURMUHAMMAD" className="w-full rounded-xl border p-3 outline-none focus:border-primary" />
          </div>
          <div>
            <label htmlFor="slide-group" className="text-sm font-bold mb-2 block">Guruh / Kurs</label>
            <input id="slide-group" required type="text" value={group} onChange={(e) => setGroup(e.target.value)} placeholder="Masalan: Menejerlik 2-kurs" className="w-full rounded-xl border p-3 outline-none focus:border-primary" />
          </div>

          <button
            type="submit"
            aria-busy={isGenerating}
            disabled={!topic.trim() || !author.trim() || !group.trim() || isGenerating}
            className="w-full platform-action mt-4 text-sm"
          >
            {isGenerating?<LoaderCircle className="animate-spin" size={18}/>:<Sparkles size={18}/>} {isGenerating ? 'Taqdimot tayyorlanmoqda…' : 'Slaydni yaratish'}
          </button>
        </form>
      </div>
    </section>
  )
}
