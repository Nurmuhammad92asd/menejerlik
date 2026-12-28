import {SCHOOL_SUBJECTS,schoolSubjectPool,type SchoolSubject} from './school-bank'
import {randomSample} from './bank-expansion'
import {originalLevels} from './original-practice'
import {IMTIHON_TESTLARI} from './imtihon-testlari'
import {takePreschoolQuestions} from './preschool-practice'
import {technicalCompetitionBank} from './technical-competition'
import {attestationBank,ATTESTATION_TRACKS} from './attestation-practice'
import {QUESTIONS as PISA} from '../components/pisa/data'
import {IQ_BANK,type IQLevel} from '../components/logic/iq-bank'
import {MATH_QUESTIONS} from '../components/president/president-data-math'
import {ENGLISH_QUESTIONS} from '../components/president/president-data-english'
import {NATIVE_QUESTIONS} from '../components/president/president-data-native'
import {LOGIC_QUESTIONS} from '../components/president/president-data-logic'
type Q={question:string;options:string[];answer:number;explanation:string;level?:string}
const key=(s:string)=>s.toLowerCase().replace(/[‘’ʻʼ'\x60]/g,'').replace(/ö/g,'o').replace(/ğ/g,'g').replace(/ş/g,'sh').replace(/ç/g,'ch').trim()
export function bankPractice(subject:string,grade:number,count:number,difficulty:string,topic:string):Q[]{
 const school=Object.entries(SCHOOL_SUBJECTS).find(([,label])=>key(label)===key(subject))
 let pool:Q[]=[]
 const level=difficulty==='oson'?'easy':difficulty==='murakkab'?'hard':'medium'
 if(subject==='Ona tili va adabiyot')pool=[...schoolSubjectPool('uzbek',grade),...schoolSubjectPool('literature',grade)]
 else if(school)pool=schoolSubjectPool(school[0] as SchoolSubject,grade)
 else if(subject==='Mantiq va IQ')pool=IQ_BANK.filter(q=>q.level===level as IQLevel).map(q=>({question:q.question.uz,options:q.options,answer:q.correct,explanation:q.explanation.uz}))
 else if(subject==='PISA')pool=PISA.filter(q=>level==='easy'?q.difficulty<=3:level==='hard'?q.difficulty>=6:q.difficulty>=3&&q.difficulty<=6).map(q=>({question:(q.stimulus?q.stimulus+'\n':'')+q.question,options:q.options,answer:q.correct,explanation:q.explanation}))
 else if(subject==='Prezident maktabi')pool=[...MATH_QUESTIONS,...ENGLISH_QUESTIONS,...NATIVE_QUESTIONS,...LOGIC_QUESTIONS].map(q=>({question:q.question,options:q.options,answer:q.correct,explanation:q.explanation}))
 else if(subject==='Maktab direktorlari')pool=[...['m5t1','m5t2','m6t1','m6t2','m6t3','m7t1','m7t2','m8t1','m8t2','m8t3','m9t1','m9t2','m9t3','m10t1','m10t2','m10t3','m10t4'].flatMap(id=>originalLevels(id)[level]),...IMTIHON_TESTLARI]
 else if(subject==='Maktabgacha ta’lim')pool=takePreschoolQuestions(Math.max(count,60))
 else if(subject==='Texnikum')pool=technicalCompetitionBank([])
 else if(subject==='Pedagoglar va attestatsiya')pool=attestationBank(ATTESTATION_TRACKS.find(t=>t.id==='boshlangich')?.id??'boshlangich').filter(q=>q.part!=='specialty')
 if(pool.some(q=>q.level))pool=pool.filter(q=>q.level===level||(level==='hard'&&q.level==='case'))
 if(topic.trim())pool=pool.filter(q=>key(q.question+' '+q.explanation).includes(key(topic)))
 const valid=pool.filter(q=>typeof q.question==='string'&&q.question.trim()&&typeof q.explanation==='string'&&Array.isArray(q.options)&&q.options.length===4&&new Set(q.options.map(key)).size===4&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4)
 const seen=new Set<string>()
 return randomSample(valid,count*10).filter(q=>{const k=key(q.question);if(seen.has(k))return false;seen.add(k);return true}).slice(0,count).map(q=>{
  const options=randomSample(q.options.map((value,i)=>({value,i})),4)
  return {question:q.question,options:options.map(o=>o.value),answer:options.findIndex(o=>o.i===q.answer),explanation:q.explanation}
 })
}
