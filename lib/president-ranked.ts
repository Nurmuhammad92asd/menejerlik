import {buildExam,PAPERS,type Paper,type Version} from '../components/president/president-exam-bank'
import {MATH_TOPICS,MATH_QUESTIONS} from '../components/president/president-data-math'
import {ENGLISH_TOPICS,ENGLISH_QUESTIONS} from '../components/president/president-data-english'
import {LOGIC_TOPICS,LOGIC_QUESTIONS} from '../components/president/president-data-logic'
import {NATIVE_TOPICS,NATIVE_QUESTIONS} from '../components/president/president-data-native'
const titles:Record<Paper,string>={math:'Matematika',thinking:'Fikrlash ko‘nikmalari',english:'Ingliz tili'}
const allTopics=[...MATH_TOPICS,...ENGLISH_TOPICS,...LOGIC_TOPICS,...NATIVE_TOPICS]
const allQuestions=[...MATH_QUESTIONS,...ENGLISH_QUESTIONS,...LOGIC_QUESTIONS,...NATIVE_QUESTIONS]
const sectionTitles={math:'Matematika',english:'Ingliz tili',logic:'Fikrlash ko‘nikmalari',native:'Ona tili',mock:'Sinov imtihoni'}
type Answer={id:string;option:string|null}
type BankQuestion={id:string;options:string[];answer:number}
export function presidentBank(category:string):{label:string;questions:BankQuestion[]}|null{
 const parts=category.split(':')
 if(parts[0]!=='president')return null
 if(parts[1]==='exam'&&parts.length===4&&Object.prototype.hasOwnProperty.call(PAPERS,parts[2])&&(parts[3]==='1'||parts[3]==='2')){
  const p=parts[2] as Paper,v=Number(parts[3]) as Version
  return {label:'Prezident maktabi · '+titles[p]+' · '+v+'-variant',questions:buildExam(p,v).map(q=>({id:q.id,options:q.options,answer:q.correct}))}
 }
 if(parts[1]==='topic'&&parts.length===3){
  const t=allTopics.find(t=>t.id===parts[2]);if(!t)return null
  const questions=allQuestions.filter(q=>q.topicId===t.id).map(q=>({id:q.id,options:q.options,answer:q.correct}))
  if(questions.length!==10)return null
  return {label:'Prezident maktabi · '+sectionTitles[t.sectionId]+' · '+t.title,questions}
 }
 return null
}
export function presidentSubmission(body:{kind:string;paper?:unknown;version?:unknown;topicId?:unknown;answers:Answer[]}):{category:string;bank:BankQuestion[]}|null{
 let category=''
 if(body.kind==='president-exam'&&typeof body.paper==='string'&&(body.version===1||body.version===2))category='president:exam:'+body.paper+':'+body.version
 else if(body.kind==='president-topic'&&typeof body.topicId==='string')category='president:topic:'+body.topicId
 else return null
 const value=presidentBank(category);if(!value||body.answers.length!==value.questions.length)return null
 const ids=new Set(body.answers.map(a=>a.id))
 if(ids.size!==body.answers.length||value.questions.some(q=>!ids.has(q.id)))return null
 return {category,bank:value.questions}
}
export function presidentAwardLabel(category:string,total:number):string|null{
 const value=presidentBank(category);return value&&value.questions.length===total?value.label:null
}
