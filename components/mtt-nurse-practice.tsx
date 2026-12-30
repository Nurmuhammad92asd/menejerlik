'use client'
import {useState,useRef,useLayoutEffect} from 'react'
import {useHistory} from '@/hooks/use-history'
import {usePracticeDraft} from '@/lib/practice-draft'
import PracticeDraftCard from '@/components/practice-draft-card'

import { NURSE_QUESTIONS, type NurseQuestion } from '@/lib/mtt-nurse-bank'

const card = 'platform-card p-4 sm:p-5 space-y-3'
const action = 'platform-action'
const secondary = 'platform-secondary'
const title = 'Bolalar psixologiyasi va psixodiagnostikasi'

function sample<T>(items: T[], count: number): T[] {
  const list = [...items]
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list.slice(0, count)
}

export default function MttNursePractice({ onBack }: { onBack: () => void }) {
  const [questions, setQuestions] = useState<NurseQuestion[]>([])
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [index, setIndex] = useState(0)
  const [finished, setFinished] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const [label, setLabel] = useState('')
  const attemptId=useRef(''),started=useRef(0),locked=useRef(false),history=useHistory()
  const [saving,setSaving]=useState(false),[notice,setNotice]=useState('')
  const {draft,ready:draftReady,saved,save:saveDraft,clear:clearDraft}=usePracticeDraft<NurseQuestion,{label:string}>('mtt-nurse')
  useLayoutEffect(()=>{if(!draftReady||!questions.length||finished)return;const selections:Record<number,number>={};questions.forEach((q,i)=>{if(answers[q.id]!==undefined)selections[i]=answers[q.id]});saveDraft({questions,answers:selections,index,selection:{label},attemptId:attemptId.current,elapsedSec:Math.max(0,Math.round((Date.now()-started.current)/1000)),retry:false,savedAt:Date.now()})},[draftReady,questions,answers,index,label,finished,saveDraft])
  function resumeDraft(){if(!draft)return;const converted:Record<string,number>={};draft.questions.forEach((q,i)=>{if(draft.answers[i]!==undefined)converted[q.id]=draft.answers[i]});setQuestions(draft.questions);setAnswers(converted);setIndex(draft.index);setLabel(typeof draft.selection?.label==='string'?draft.selection.label:'Saqlangan mashq');setFinished(false);setShowAll(false);attemptId.current=draft.attemptId;locked.current=false;setNotice('');started.current=Date.now()-draft.elapsedSec*1000}
  const total = questions.length
  const answered = questions.filter(q => answers[q.id] !== undefined).length
  const correct = questions.filter(q => answers[q.id] === q.answer).length
  const missed = questions.filter(q => answers[q.id] !== q.answer)
  const current = questions[index]
  const start = (items: NurseQuestion[], name: string) => {
    if(!draftReady)return;if(items.length&&draft&&!finished&&!questions.length&&!confirm('Saqlangan test o‘rniga yangisini boshlaysizmi?'))return;
    attemptId.current=crypto.randomUUID();started.current=Date.now();locked.current=false;setNotice('');setQuestions(items); setAnswers({}); setIndex(0); setFinished(false); setShowAll(false); setLabel(name)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const reset = () => start([], '')
  const submit = async () => {
    if(locked.current||!total)return;
    if (answered < total && !window.confirm(`${total - answered} ta javobsiz savol bor. Yakunlaysizmi?`)) return
    locked.current=true;setSaving(true);setFinished(true);window.scrollTo({top:0,behavior:'smooth'});if(label==='Xatolar ustida ishlash'){clearDraft(attemptId.current);setNotice('Takrorlash shaxsiy mashq; test tarixiga qo‘shilmaydi.');setSaving(false);return}try{await history.addAttempt({id:attemptId.current,categoryId:'Hamshira · '+label+' (AI kaliti)',direction:'mtt-nurse',correct,total,durationSec:Math.max(0,Math.round((Date.now()-started.current)/1000)),at:Date.now()});clearDraft(attemptId.current);setNotice('Shaxsiy tarixga saqlandi. Umumiy reytingga qo‘shilmaydi.')}catch{setNotice('Tarixga saqlanmadi. Saqlangan testni qayta ochib urinishingiz mumkin.')}finally{setSaving(false)}
  }

  return <section className="inner-flow pb-8">
    <button type="button" className={secondary + ' w-fit'} onClick={() => {
      if(saving)return;
      if (!total || finished || window.confirm(saved===false?'Saqlash imkoni bo‘lmadi. Testdan chiqasizmi?':'Testni saqlab chiqasizmi? Keyin davom ettirish mumkin.')) onBack()
    }}>← Maktabgacha ta’lim</button>
    <div className="brand-hero p-5">
      <p className="hero-muted text-sm">MTT · Kasbiy tayyorgarlik</p>
      <h1 className="mt-1 text-2xl font-bold">MTT hamshiralari</h1>
      <h2 className="mt-2 text-lg font-semibold">{title}</h2>
      <p className="mt-2 text-sm hero-muted">{NURSE_QUESTIONS.length} ta savol · 4 variant</p>
    </div>
    <p className="rounded-xl border bg-muted p-3 text-sm text-muted-foreground">Javob kaliti AI tomonidan tuzilgan, rasmiy kalit bilan tasdiqlanmagan. Natija shaxsiy mashq uchun, umumiy reyting va sertifikatga hisoblanmaydi.</p>
    {!total&&draft&&<PracticeDraftCard description={draft.selection?.label??'Hamshira mashqi'} answered={Object.keys(draft.answers).length} total={draft.questions.length} onResume={resumeDraft} onDiscard={()=>clearDraft()}/>} {total>0&&!finished&&<p className="text-xs text-muted-foreground" role="status">{saved===false?'Qurilmada saqlab bo‘lmadi.':saved?'Javoblar qurilmada saqlanmoqda.':''}</p>}
    {!total ? <>
      <button type="button" className={action + ' w-full'} onClick={() => start(sample(NURSE_QUESTIONS, 30), '30 ta aralash savol')}>30 ta aralash testni boshlash</button>
      <h2 className="text-lg font-bold">Barcha savollar — ketma-ket variantlar</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {Array.from({length: Math.ceil(NURSE_QUESTIONS.length / 20)}, (_, i) => {
          const items = NURSE_QUESTIONS.slice(i * 20, (i + 1) * 20)
          return <button type="button" key={i} className="platform-card platform-card-button p-4 text-left" onClick={() => start(items, (i + 1) + '-variant')}>
            <b className="block">{i + 1}-variant</b>
            <span className="text-sm text-muted-foreground">{i * 20 + 1}–{i * 20 + items.length}-savollar</span>
          </button>
        })}
      </div>
    </> : finished ? <>
      <div className={card}>
        <h2 className="font-semibold">{label} · Natija</h2>
        <div className="text-4xl font-bold text-primary">{Math.round(correct / total * 100)}%</div>
        <div className="grid grid-cols-3 gap-2 text-center">
          {[['To‘g‘ri', correct], ['Xato', answered - correct], ['Javobsiz', total - answered]].map(([name, value]) => <div key={name} className="rounded-xl bg-muted p-3"><b className="block text-xl">{value}</b><span className="text-xs">{name}</span></div>)}
        </div>
        <p role="status" className="text-sm text-muted-foreground">{saving?'Saqlanmoqda…':notice}</p><button type="button" disabled={saving} className={action + ' w-full'} onClick={reset}>Variantlar ro‘yxati</button>
        {!!missed.length && <button type="button" className={secondary + ' w-full'} disabled={saving} onClick={() => start(missed, 'Xatolar ustida ishlash')}>Xatolarni qayta ishlash ({missed.length})</button>}
      </div>
      <div className="flex items-center justify-between gap-2"><h2 className="font-bold">Javoblar tahlili</h2><button type="button" className={secondary} onClick={() => setShowAll(v => !v)}>{showAll ? 'Faqat xatolar' : 'Barcha savollar'}</button></div>
      {!showAll && !missed.length && <p className={card}>Barcha javoblar AI kalitiga mos.</p>}
      {(showAll ? questions : missed).map(q => <div key={q.id} className={card}>
        <p className="font-semibold">{q.question}</p>
        <p className={answers[q.id] === q.answer ? 'text-primary' : 'text-destructive'}>Siz: {q.options[answers[q.id]] ?? 'Javobsiz'}</p>
        <p className="font-semibold text-primary">AI kaliti: {q.options[q.answer]}</p>
      </div>)}
    </> : current && <>
      <div className={card}>
        <div className="flex justify-between gap-2 text-sm text-muted-foreground"><b>{label} · {index + 1}/{total}</b><span>{answered} ta bajarildi</span></div>
        <div className="inner-progress" role="progressbar" aria-label="Javoblar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={answered}><div style={{ width: answered / total * 100 + '%' }} /></div>
        <h2 className="text-lg font-semibold leading-relaxed break-words">{current.question}</h2>
        <div className="space-y-2">{current.options.map((option, i) => <button type="button" key={i} aria-pressed={answers[current.id] === i} className={'inner-option ' + (answers[current.id] === i ? 'inner-option-selected' : '')} onClick={() => setAnswers(a => ({ ...a, [current.id]: i }))}><span className="inner-option-letter">{'ABCD'[i]}</span><span className="flex-1 min-w-0 break-words">{option}</span></button>)}</div>
        <div className="flex gap-2"><button type="button" className={secondary + ' flex-1 disabled:opacity-40'} disabled={index === 0} onClick={() => setIndex(v => v - 1)}>← Oldingi</button>{index < total - 1 ? <button type="button" className={action + ' flex-1'} onClick={() => setIndex(v => v + 1)}>Keyingi →</button> : <button type="button" className={action + ' flex-1'} onClick={submit}>Yakunlash</button>}</div>
      </div>
      <div className={card}><div className="inner-question-grid">{questions.map((q, i) => <button type="button" key={q.id} className="inner-question-number" aria-label={`${i + 1}-savol`} aria-current={i === index ? 'step' : undefined} data-answered={answers[q.id] !== undefined} onClick={() => setIndex(i)}>{i + 1}</button>)}</div><button type="button" className={secondary + ' w-full'} onClick={submit}>Testni topshirish</button></div>
    </>}
  </section>
}
