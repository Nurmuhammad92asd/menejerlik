'use client'
import { useState,useRef,useMemo,useEffect } from 'react'
import {useHistory} from '@/hooks/use-history'
import {preserveQuestion} from '@/lib/uzbek-alphabet'
import type { Question } from '@/lib/quiz-data'
import { SCHOOL_SUBJECTS, schoolSubjects, schoolSubjectPool, selectSchoolQuestions, type SchoolSubject } from '@/lib/school-bank'
import { ENGLISH_LEVELS } from '@/lib/group-english-bank'
import { randomSample, expandBank } from '@/lib/bank-expansion'
export default function SchoolBankPractice({onBack}:{onBack:()=>void}){
 const [grade,setGrade]=useState<number|null>(null),[subjects,setSubjects]=useState<SchoolSubject[]>([])
 const [questions,setQuestions]=useState<Question[]>([]),[answers,setAnswers]=useState<Record<number,number>>({}),[index,setIndex]=useState(0),[done,setDone]=useState(false)
 const [topicId,setTopicId]=useState<string|null>(null),[topicSearch,setTopicSearch]=useState('')
 const topics=useMemo(()=>grade&&subjects.length===1?getPracticeTopics(grade,subjects[0]):[],[grade,subjects])
 const topic=topics.find(t=>t.id===topicId)
 const topicPanel=useRef<HTMLDivElement>(null)
 useEffect(()=>{if(topicId&&!questions.length)topicPanel.current?.scrollIntoView({behavior:'smooth',block:'nearest'})},[topicId,questions.length])
 const category=(t?:PracticeTopic)=>grade+'-sinf · '+subjects.map(s=>SCHOOL_SUBJECTS[s]).join(', ')+(t?' · '+t.title:'')
 const [error,setError]=useState('')
 const [retry,setRetry]=useState(false),[wrongOnly,setWrongOnly]=useState(true),[saving,setSaving]=useState(false)
 const history=useHistory(),started=useRef(0),finishing=useRef(false)
 const visibleTopics=topics.filter(t=>(t.section+' '+t.title).toLocaleLowerCase('uz').includes(topicSearch.trim().toLocaleLowerCase('uz')))
 const completedTopics=topics.filter(t=>history.bestByCategory[category(t)]!==undefined)
 const weakTopic=[...completedTopics].filter(t=>history.bestByCategory[category(t)]<80).sort((a,b)=>history.bestByCategory[category(a)]-history.bestByCategory[category(b)])[0]
 const q=questions[index],score=questions.filter((q,i)=>answers[i]===q.answer).length
 const total=questions.length,answered=questions.filter((q,i)=>answers[i]!==undefined).length,wrong=questions.filter((q,i)=>answers[i]!==q.answer)
 const reports=subjects.map(s=>{const name=SCHOOL_SUBJECTS[s];const entries=questions.map((q,i)=>({q,i})).filter(({q})=>q.question.startsWith(name+' · '));return {name,total:entries.length,correct:entries.filter(({q,i})=>answers[i]===q.answer).length}}).filter(r=>r.total>0)
 function shuffle(q:Question){const right={text:q.options[q.answer],i:q.answer};const others=randomSample(q.options.map((text,i)=>({text,i})).filter(v=>v.i!==q.answer&&v.text!==right.text),3);const variants=randomSample([right,...others],others.length+1);return {...q,options:variants.map(v=>v.text),answer:variants.findIndex(v=>v.i===q.answer)}}
 function begin(list:Question[],repeat:boolean){setQuestions(list.map(shuffle));setAnswers({});setIndex(0);setDone(false);setRetry(repeat);setWrongOnly(true);setSaving(false);finishing.current=false;started.current=Date.now()}
 async function finish(){if(finishing.current||!total)return;if(answered<total&&!window.confirm((total-answered)+' ta savol javobsiz. Testni yakunlaysizmi?'))return;finishing.current=true;setSaving(true);if(!retry){try{await history.addAttempt({id:crypto.randomUUID(),categoryId:category(topic),direction:'student',correct:score,total,durationSec:Math.round((Date.now()-started.current)/1000),at:Date.now()})}catch{setError('Natijani tarixga saqlab bo‘lmadi.')}}setSaving(false);setDone(true)}
 function start(){
  if(!grade||!subjects.length)return
  const list=(topic?randomSample(topic.questions,30).map(q=>({...q,question:SCHOOL_SUBJECTS[subjects[0]]+' · '+q.question})):selectSchoolQuestions({grade,subjects})).filter(q=>Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length&&q.options.length>=2)
  if(list.length!==30){setError('Hozircha ushbu tanlovga 30 ta savol topilmadi.');return}
  setError('');begin(list,false)
 }
 function back(){if(saving)return;if(questions.length){if(!done&&answered>0&&!window.confirm('Joriy mashqni yakunlamasdan chiqasizmi?'))return;setQuestions([]);setDone(false);setError('')}else if(topicId){setTopicId(null);setError('')}else if(grade){setGrade(null);setSubjects([]);setTopicSearch('');setError('')}else onBack()}
 return <div className="sa-lesson-screen">
  <div className="sa-topbar"><div className="sa-brand">Fan testlari</div><button className="sa-back" onClick={back}>← Orqaga</button></div>
  {error&&<p role="alert">{error}</p>}
  {!questions.length?<><section className="sa-hero"><h1 className="sa-title">{grade?grade+'-sinf fanlari':'Sinfni tanlang'}</h1><p className="sa-subtitle">Fanlarni tanlang yoki bitta fanning bo‘lim va mavzularida mashq qiling. Har sinovda 30 ta savol.</p></section>
   {!grade?<div className="sa-grid sa-grid-4">{Array.from({length:11},(_,i)=>i+1).map(g=><button key={g} className="sa-card sa-level" onClick={()=>{setGrade(g);setSubjects([]);setTopicId(null);setTopicSearch('')}}><strong>{g}-sinf</strong></button>)}</div>:<>
    <div className="sa-grid sa-grid-2">{schoolSubjects(grade).map(s=><button key={s} className={'sa-option '+(subjects.includes(s)?'selected':'')} aria-pressed={subjects.includes(s)} onClick={()=>{setTopicId(null);setTopicSearch('');setSubjects(old=>old.includes(s)?old.filter(x=>x!==s):[...old,s])}}>{SCHOOL_SUBJECTS[s]}</button>)}</div>
    <div className="sa-hero-actions"><button className="sa-action secondary" onClick={()=>{setTopicId(null);setTopicSearch('');setSubjects(schoolSubjects(grade))}}>Hammasi</button><button className="sa-action secondary" onClick={()=>{setTopicId(null);setTopicSearch('');setSubjects([])}}>Tozalash</button><button className="sa-action" disabled={!subjects.length} onClick={()=>{setTopicId(null);const list=selectSchoolQuestions({grade,subjects});if(list.length!==30){setError('30 ta savol topilmadi.');return}setError('');begin(list,false)}}>Umumiy 30 ta test</button></div>
    {subjects.length===1&&<section className="sa-section"><h2 className="sa-section-title">{SCHOOL_SUBJECTS[subjects[0]]} · Bo‘limlar va mavzular</h2><p className="sa-small">Mavzuni tanlang, misollarni o‘rganing va 30 savollik nazoratni bajaring.</p>
    <div className="sa-card" style={{marginBlock:12}}><strong>Shaxsiy rivojlanish</strong><p className="sa-small">{completedTopics.length} / {topics.length} mavzu sinovi bajarilgan · {completedTopics.filter(t=>history.bestByCategory[category(t)]>=80).length} ta mavzu yaxshi o‘zlashtirilgan</p><div className="sa-progress" role="progressbar" aria-label="Bajarilgan mavzular" aria-valuemin={0} aria-valuemax={Math.max(1,topics.length)} aria-valuenow={completedTopics.length}><div style={{width:100*completedTopics.length/Math.max(1,topics.length)+'%'}}/></div>{weakTopic&&<button type="button" className="sa-action secondary" style={{marginTop:12}} onClick={()=>{setTopicSearch('');setTopicId(weakTopic.id)}}>Takrorlash tavsiyasi: {weakTopic.title} ({history.bestByCategory[category(weakTopic)]}%)</button>}</div>
    <input className="sa-search" aria-label="Mavzuni qidirish" placeholder="Mavzuni qidiring…" value={topicSearch} onChange={e=>{setTopicSearch(e.target.value);setTopicId(null)}}/>
    {!visibleTopics.length&&<p className="sa-empty">Mos mavzu topilmadi. Boshqa nom bilan qidiring.</p>}
    {[...new Set(visibleTopics.map(t=>t.section))].map(section=><div key={section} className="sa-section"><h3 className="sa-section-title">{section}</h3><div className="sa-grid sa-grid-2">{visibleTopics.filter(t=>t.section===section).map(t=>{const best=history.bestByCategory[category(t)];return <button key={t.id} className={'sa-card sa-level '+(topicId===t.id?'sa-level-active':'')} style={{textAlign:'left'}} aria-pressed={topicId===t.id} onClick={()=>{setTopicId(t.id);setError('')}}><strong>{t.title}</strong><p className="sa-small">{t.questions.length} ta savol banki · 30 ta sinov</p>{best!==undefined?<><p className="sa-small">Eng yaxshi natija: {best}% · {best>=80?'Yaxshi o‘zlashtirilgan':best>=60?'Mustahkamlash kerak':'Takrorlash tavsiya etiladi'}</p><div className="sa-progress" role="progressbar" aria-label={t.title} aria-valuemin={0} aria-valuemax={100} aria-valuenow={best}><div style={{width:best+'%'}}/></div></>:<p className="sa-small">Hali bajarilmagan</p>}</button>})}</div></div>)}
    {topic&&<div ref={topicPanel} className="sa-content-card" style={{marginTop:16}}><h3 className="sa-content-title">{topic.title}</h3><p>{topic.guide}</p><details style={{marginBlock:14}}><summary>Izohli misollarni o‘rganish</summary>{topic.questions.slice(0,3).map(q=><div className="sa-example" key={q.id} data-alphabet-preserve={preserveQuestion(q)?true:undefined}><strong>{q.question}</strong><p>Javob: {q.options[q.answer]}</p><p className="sa-small">{q.explanation}</p></div>)}</details><button className="sa-action" onClick={start}>Mavzu bo‘yicha 30 ta test</button></div>}
    </section>}
   </>}
  </>:done?<><section className="sa-hero"><h1 className="sa-title">{score}/{total} to‘g‘ri · {Math.round(score/Math.max(1,total)*100)}%</h1><p className="sa-subtitle">{answered-score} ta xato · {total-answered} ta javobsiz. {topic?topic.title+' · ':''}Mustaqil mashq natijasi.</p>{topic&&<p className="sa-subtitle">{score/total>=.8?'Mavzu yaxshi o‘zlashtirildi.':score/total>=.6?'Mavzuni mustahkamlash uchun xatolarni takrorlang.':'Avval izohli misollarni takrorlang, so‘ng yangi sinov ishlang.'}</p>}<div className="sa-hero-actions">{wrong.length>0&&<button className="sa-action" onClick={()=>begin(wrong,true)}>Xatolarni qayta ishlash ({wrong.length})</button>}<button className="sa-action secondary" onClick={start}>Yangi 30 savol</button></div></section><section className="sa-section"><h2>Fanlar kesimida natija</h2><div className="sa-grid sa-grid-2">{reports.map(r=><div key={r.name} className="sa-card"><strong>{r.name}</strong><p className="sa-small">{r.correct}/{r.total} to‘g‘ri</p><div className="sa-progress" role="progressbar" aria-label={r.name} aria-valuemin={0} aria-valuemax={r.total} aria-valuenow={r.correct}><div style={{width:100*r.correct/r.total+'%'}}/></div></div>)}</div></section><section className="sa-section"><h2>Javoblar tahlili</h2><div className="sa-test-nav"><button className="sa-action secondary" aria-pressed={wrongOnly} onClick={()=>setWrongOnly(true)}>Xato va javobsiz</button><button className="sa-action secondary" aria-pressed={!wrongOnly} onClick={()=>setWrongOnly(false)}>Barcha savollar</button></div>{wrongOnly&&!wrong.length&&<p className="sa-small">Xatolar yo‘q.</p>}{questions.map((item,i)=>({item,i})).filter(({item,i})=>!wrongOnly||answers[i]!==item.answer).map(({item,i})=><details key={item.id} data-alphabet-preserve={preserveQuestion(item)?true:undefined} className="sa-card" open={answers[i]!==item.answer}><summary>{i+1}. {answers[i]===item.answer?'✓':'×'} {item.question}</summary><p>Sizning javobingiz: {item.options[answers[i]]??'Belgilanmagan'}</p><p>To‘g‘ri: {item.options[item.answer]}</p><p>{item.explanation}</p></details>)}</section></>:q&&<>
   <div className="sa-test-header"><strong>{topic?topic.title+" · ":""}{index+1}/{total} · {answered} ta bajarildi</strong><div className="sa-progress" role="progressbar" aria-label="Bajarilgan savollar" aria-valuenow={answered} aria-valuemin={0} aria-valuemax={total}><div style={{width:(answered/total*100)+'%'}}/></div></div>
   <section key={q.id} data-alphabet-preserve={preserveQuestion(q)?true:undefined} className="sa-card"><h2 className="sa-test-question" style={{whiteSpace:'pre-line'}}>{q.question}</h2><div className="sa-options">{q.options.map((option,i)=><button key={i} className={'sa-option '+(answers[index]===i?'selected':'')} aria-pressed={answers[index]===i} disabled={saving} onClick={()=>setAnswers(old=>({...old,[index]:i}))}><span className="sa-option-letter">{String.fromCharCode(65+i)}</span><span>{option}</span>{answers[index]===i&&<span className="ml-auto text-primary">✓</span>}</button>)}</div></section>
   <div className="sa-test-nav"><button className="sa-action secondary" disabled={index===0||saving} onClick={()=>setIndex(Math.max(0,index-1))}>← Oldingi</button><button className="sa-action" disabled={saving} onClick={()=>index===total-1?void finish():setIndex(Math.min(index+1,total-1))}>{saving?'Saqlanmoqda…':index===total-1?'Yakunlash':'Keyingi →'}</button></div><div className="sa-card"><p className="sa-small">Savollar ro‘yxati</p><div style={{display:'grid',gridTemplateColumns:'repeat(6,minmax(0,1fr))',gap:6}}>{questions.map((item,i)=><button type="button" key={item.id} className="sa-back" aria-current={index===i?'step':undefined} aria-label={(i+1)+'-savol'+(answers[i]!==undefined?', bajarildi':'')} disabled={saving} onClick={()=>setIndex(i)} style={{padding:'8px 0',background:index===i?'var(--primary)':answers[i]!==undefined?'var(--accent)':undefined,color:index===i?'var(--primary-foreground)':undefined}}>{i+1}</button>)}</div><button type="button" className="sa-action secondary" disabled={saving} onClick={()=>void finish()} style={{marginTop:12}}>Testni topshirish</button></div>
  </>}
 </div>
}


// Practice-oriented topic catalogue. This does not claim textbook-edition alignment.
type PracticeTopic={id:string;section:string;title:string;questions:Question[];guide:string}
type TopicRule=[string,string,number[]]
const FACT_RULES:Record<string,TopicRule[]>={
 uzbek1:[['Til asoslari','Tovush, harf va bo‘g‘in',[4,5,9,10,11]],['Grammatika','So‘z turkumlari va ko‘plik',[0,1,2,3,13]],['Nutq','Gap, tinish belgisi va ma’nodosh so‘zlar',[6,7,8,12,14]]],
 uzbek2:[['Grammatika','Gap bo‘laklari',[4,5,6,7,8]],['So‘z tuzilishi','O‘zak, qo‘shimcha va so‘z yasalishi',[9,10,11,12]],['Lug‘at va nutq','So‘z ma’nolari va nutq birliklari',[0,1,2,3,13,14]]],
 uzbek3:[['Leksikologiya','Ko‘chma ma’no va uslub',[0,1,2,6,10]],['Til qoidalari','Fonetika, imlo va tinish belgilari',[3,4,5,7,8,9]],['Grammatika','Yordamchi so‘zlar va undalma',[11,12,13,14]]],
 science1:[['Tabiat','O‘simliklar va tuproq',[2,3,4,14]],['Tabiat hodisalari','Suv, yog‘in va shamol',[5,6,7,8,9]],['Atrofimizdagi olam','Osmon, fasllar va kuzatish asboblari',[0,1,10,11,12,13]]],
 science2:[['Tirik tabiat','Organizmlar va ekotizim',[0,5,6,7,8,12]],['Modda va energiya','Modda holatlari va fizik hodisalar',[1,2,3,4,9,10]],['Yer va atrof-muhit','Atmosfera, mineral va eroziya',[11,13,14]]],
 history:[['O‘zbekiston tarixi','Davlatlar, hukmdorlar va tarixiy davrlar',[0,1,6,7,8,9,10]],['Madaniyat va ilm','Olimlar, adabiyot va savdo yo‘llari',[2,3,4,5,11]],['Tarix asoslari','Tarixiy manbalar va tadqiqot',[12,13,14]]],
 geography:[['Geografik bilimlar','Xarita, koordinatalar va masshtab',[0,1,2,13]],['Tabiiy geografiya','Qit’alar, okeanlar va Yer qobiqlari',[3,4,5,10,11,12,14]],['O‘zbekiston geografiyasi','Daryolar, poytaxt va cho‘llar',[6,7,8,9]]],
 informatics:[['Kompyuter','Qurilmalar va axborot birliklari',[1,2,3,4,5]],['Raqamli savodxonlik','Dasturlar, fayllar va xavfsizlik',[6,7,8,9,10,11,12]],['Dasturlash','Algoritmlar, sikllar va shartlar',[0,13,14]]],
 physics:[['Mexanika','Harakat, kuch va impuls',[0,1,5,13]],['Modda va energiya','Zichlik, bosim, ish va quvvat',[2,3,4,6,7,8]],['Elektr va optika','Elektr kattaliklari, tebranish va optika',[9,10,11,12,14]]],
 chemistry:[['Modda tuzilishi','Atom, molekula va zarrachalar',[0,1,2,3,4,5]],['Kimyoviy bog‘lanish','Ionlar, bog‘lar va birikmalar',[7,8,9,10]],['Kimyoviy jarayonlar','Reaksiya, mol va ajratish usullari',[6,11,12,13,14]]],
 biology:[['Sitologiya','Hujayra va organoidlar',[0,1,2,3,4]],['Genetika','Irsiyat va hujayra bo‘linishi',[5,6,7,8]],['Organizm va ekologiya','Hujayra faoliyati, organizm va biosfera',[9,10,11,12,13,14]]],
 reading:[['Matn bilan ishlash','Matn tuzilishi va asosiy fikr',[0,7,9,15,16,17]],['Badiiy matn','Janrlar va qahramonlar',[1,2,3,4,5,6,13]],['Tahlil','Voqea, sabab, oqibat va dialog',[8,10,11,12,14]]],
 literature:[['Asar tahlili','Syujet, kompozitsiya va obrazlar',[0,1,2,3,4,5,16,17]],['Badiiy vositalar','Tasviriy ifoda vositalari',[6,7,8,9,10]],['Adabiy janrlar','She’riyat, nasr va drama',[11,12,13,14,15]]],
 russian:[['Лексика','Maktab va oila',[0,1,2,3,4,5,6,7]],['Лексика','Tabiat va shahar',[8,9,10,11,12,13]],['Общение','Vaqt va kundalik muloqot',[14,15,16,17,18,19,20,21]]],
 russianAdvanced:[['Грамматика','Части речи',[0,1,2,3,4]],['Синтаксис','Члены предложения и диалог',[5,6,7,8,9,17]],['Лексика и морфемика','Значение и состав слова',[10,11,12,13,14,15,16]]],
 music:[['Musiqa nazariyasi','Ritm, temp, nota va dinamika',[0,1,2,3,4,12,13,14,15,17]],['Ijrochilik','Cholg‘ular va ansambllar',[5,6,7,8,9,10,11,16]]],
 art:[['Tasvir asoslari','Chiziq, shakl va kompozitsiya',[0,1,2,3,4,5,11,12,15]],['San’at janrlari','Portret, natyurmort va peyzaj',[6,7,8]],['Material va texnika','Bo‘yoqlar, rang va tasvir texnikalari',[9,10,13,14,16,17]]],
 technology:[['Amaliy ish','Asbob, material va ishlov berish',[0,1,3,4,5,6,7,15]],['Loyiha','Chizma, loyiha va sifat nazorati',[2,8,9,10,11,16]],['Xavfsizlik','Ergonomika, xavfsizlik va resurslar',[12,13,14,17]]],
 sport:[['Jismoniy tayyorgarlik','Harakat sifatlari va mashqlar',[0,1,2,3,4,5,12,16,17]],['Sport turlari','Yugurish, jamoaviy o‘yinlar va qoidalar',[6,7,8,9,10,11,13,14,15]]],
 ethics:[['Shaxsiy rivojlanish','Qadriyatlar va mas’uliyat',[0,1,6,7,8,9,16,17]],['Ijtimoiy munosabatlar','Hurmat, hamkorlik va muloqot',[2,3,4,5,10,11,12]],['Xavfsiz muhit','Shaxsiy chegara, maxfiylik va tanqidiy fikrlash',[13,14,15]]],
 law:[['Davlat va huquq','Konstitutsiya, fuqarolik va saylov',[0,1,2,3,4,5,11,12,13,15]],['Huquqiy munosabatlar','Mulk, shartnoma va shaxsiy ma’lumot',[6,10,14]],['Odil sudlov','Sud, dalil, nizo va javobgarlik',[7,8,9,16,17]]],
 economics:[['Bozor','Talab, taklif, narx va raqobat',[0,1,6,9,10]],['Moliya','Budjet, daromad, xarajat va jamg‘arma',[2,3,4,5,7,8,15]],['Iqtisodiy faoliyat','Savdo, ishlab chiqarish va tadbirkorlik',[11,12,13,14,16,17]]],
 astronomy:[['Osmon jismlari','Quyosh tizimi va sayyoralar',[0,1,2,7,8,9,10,11,12]],['Koinot','Galaktikalar va masofa birliklari',[3,4,5,6]],['Kuzatish','Tutilishlar, teleskop va kichik osmon jismlari',[13,14,15,16,17]]],
 drawing:[['Chizma asoslari','Masshtab, chiziqlar va o‘lcham',[1,4,5,6,7,8,9,10,11,12,17]],['Texnik tasvir','Proyeksiya, qirqim va ko‘rinishlar',[0,2,3,13,14,15,16]]]
}
const mathRules=(grade:number):TopicRule[]=>grade<=2?[
 ['Sonlar','Sonlarni taqqoslash va tartiblash',[4,5,6,7]],['Arifmetika','Qo‘shish va ayirish',[0,1,8,9]],['Masalalar','Matnli masalalar',[2,3]],['Mantiq','Sonli ketma-ketliklar',[10,11]]
]:grade<=4?[
 ['Arifmetika','Ko‘paytirish va bo‘lish',[0,1,2,8]],['Arifmetika','Ko‘p xonali sonlarni qo‘shish',[7]],['Geometriya','Perimetr va yuza',[3,4,9]],['O‘lchov','Uzunlik va vaqt birliklari',[5,6]],['Mantiq','Ketma-ketlik va masalalar',[10,11]]
]:grade<=6?[
 ['Sonlar','Kasrlar va foizlar',[0,1,2]],['Sonlar','EKUB va EKUK',[3,4]],['Algebra asoslari','Butun sonlar va tenglamalar',[7,8]],['Geometriya','Yuza, hajm va o‘lchov',[5,6,9]],['Mantiq','Ketma-ketlik va hayotiy masalalar',[10,11]]
]:[
 ['Algebra','Chiziqli tenglamalar',grade>=10?[0]:[0,7]],['Algebra','Funksiyalar va grafiklar',[1,8]],['Algebra','Kvadrat ifodalar va tenglamalar',[2,6]],['Geometriya','Uchburchaklar',[3,4]],['Algebra','Progressiyalar',[5,9]],...(grade>=10?[['Algebra','Hosila',[7]] as TopicRule]:[]),['Mantiq','Kombinatorika va mantiq',[10,11]]
]
function makeOriginalAlgebra(grade:number):PracticeTopic[]{
 if(grade<7)return []
 const out:PracticeTopic[]=[]
 const defs=[['monomial','Birhadlar va ko‘phadlar','O‘xshash hadlarning koeffitsiyentlarini qo‘shamiz, daraja o‘zgarmaydi.'],
 ['identities','Qisqa ko‘paytirish formulalari','(a+b)²=a²+2ab+b²; (a−b)(a+b)=a²−b².'],
 ['inequality','Tengsizliklar','Musbat songa bo‘lganda tengsizlik belgisi o‘zgarmaydi.']]
 for(const [key,title,guide] of defs){
  const questions:Question[]=[]
  for(let n=1;n<=40;n++){
   const a=n+1,b=grade+1;let question='',value=0,why=''
   if(key==='monomial'){question=n%2===0?'('+a+'x² + '+b+'x²) ifodasida x² oldidagi koeffitsiyent?':'('+a+'x + '+b+'x) ifodasida x oldidagi koeffitsiyent?';value=a+b;why='O‘xshash hadlar koeffitsiyentlari qo‘shiladi.'}
   else if(key==='identities'){question=n%2===0?'('+a+' + '+b+')² ni hisoblang.':'('+a+' − '+b+')('+a+' + '+b+') ni hisoblang.';value=n%2===0?(a+b)**2:a*a-b*b;why=n%2===0?'Yig‘indi kvadrati formulasi.':'Kvadratlar ayirmasi formulasi.'}
   else{question=''+b+'x > '+(a*b)+'. x qaysi sondan katta?';value=a;why='Ikkala tomonni '+b+' ga bo‘lamiz.'}
   questions.push({id:'topic-'+grade+'-'+key+'-'+n,topicId:'school-'+key,level:n%3===0?'medium':'easy',question,options:[value,value+1,value-1,value+2].map(String),answer:0,explanation:why+' Javob: '+value+'.'})
  }
  out.push({id:key,section:'Algebra',title,guide,questions})
 }
 return out
}
function getPracticeTopics(grade:number,subject:SchoolSubject):PracticeTopic[]{
 const pool=schoolSubjectPool(subject,grade)
 const rules=subject==='math'?mathRules(grade):FACT_RULES[subject==='uzbek'?'uzbek'+(grade<=4?1:grade<=7?2:3):subject==='science'?'science'+(grade<=3?1:2):subject==='russian'&&grade>=7?'russianAdvanced':subject]??[]
 const result:PracticeTopic[]=[]
 const add=(id:string,section:string,title:string,base:Question[],guide='')=>{
  const terms=base.filter(q=>/^group-[a-z]+-\d+-\d+-1$/.test(q.id))
  const extra=terms.length>=3?terms.map((q,i)=>{
   const a=q.explanation.split(' — ')[0],b=terms[(i+1)%terms.length].explanation.split(' — ')[0],c=terms[(i+2)%terms.length].explanation.split(' — ')[0]
   const definition=q.options[q.answer],other=terms[(i+1)%terms.length].options[terms[(i+1)%terms.length].answer]
   return {...q,id:q.id+'-match',question:'«'+a+'» tushunchasiga tegishli to‘g‘ri juftlikni belgilang.',options:[a+' — '+definition,b+' — '+definition,c+' — '+definition,a+' — '+other],answer:0}
  }):[]
  const questions=expandBank([...base,...extra],'topic-'+grade+'-'+subject+'-'+id,30)
  if(questions.length>=30)result.push({id,section,title,questions,guide:guide||'Avval asosiy qoidalar va tushunchalarni takrorlang. Quyidagi izohli misollar mavzuni mustahkamlashga yordam beradi.'})
 }
 if(subject==='english'){
  const code=[0,12,13,13,14,14,15,15,16,16,17,17][grade]
  const level=ENGLISH_LEVELS.find(l=>l.code===code)
  level?.units.forEach((unit,i)=>{
   const base=pool.filter(q=>{
    const source=q.id.replace('school-english-'+grade+'-','')
    const original=source.match(/^english-\d+-(\d+)$/)
    return original?Math.floor((Number(original[1])-1)/10)===i:i===(code<=13?1:0)&&source.startsWith('english-new-')
   })
   add('english-'+i,'Ingliz tili',unit.title,base,unit.guide)
  })
 }else{
  rules.forEach(([section,title,indices],i)=>{
   const base=pool.filter(q=>{
    const m=subject==='math'?q.id.match(/^math-new-\d+-(\d+)-\d+$/):q.id.match(/^group-[a-z]+-\d+-(\d+)-[01]$/)
    return !!m&&indices.includes(Number(m[1]))
   })
   add('topic-'+i,section,title,base)
  })
  if(subject==='math')result.push(...makeOriginalAlgebra(grade))
  const applied=pool.filter(q=>q.id.startsWith('applied-'))
  const labels:Partial<Record<SchoolSubject,string[]>>={
  physics:['Tezlik va yo‘l','Kuch va tezlanish','Elektr toki va Om qonuni','Ish va quvvat'],
  chemistry:['Proton va elektron','Atomning massa soni','Molekulalardagi atomlar','Mol va molyar massa'],
  biology:grade>=9?['O‘simliklar','Mikroskop','DNK va komplementarlik']:['O‘simliklar','Mikroskop'],
  geography:['Xarita masshtabi','Xarita masofalari','Aholi zichligi'],
  informatics:['Bit va bayt','Sikllar va algoritmlar','Axborot hajmi'],
  science:['Tajriba va miqdorlar','Harorat']
 }
 labels[subject]?.forEach((label,i)=>add('applied-'+i,'Amaliy mashqlar',label,applied.filter(q=>q.id.endsWith('-'+i))))
 }
 // Always retain a full subject-wide exam, including older questions.
 add('general','Umumlashtirish','Fan bo‘yicha umumiy nazorat',pool)
 return result
}
