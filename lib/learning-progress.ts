/** Local learning summaries, intentionally independent of competitive rankings. */
export type StudyAttempt = { at:number; correct:number; total:number };
const dateFormat=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tashkent',year:'numeric',month:'2-digit',day:'2-digit'});
export const learningDate=(at:number)=>dateFormat.format(at);
export function learningSummary(attempts:readonly StudyAttempt[], now=Date.now()){
 const today=learningDate(now);
 const end=Date.parse(today+'T12:00:00Z');
 const days=Array.from({length:7},(_,i)=>({date:learningDate(end-(6-i)*86400000),count:0}));
 const byDay=new Map(days.map(day=>[day.date,day]));
 let total=0,correct=0,count=0;
 for(const a of attempts){
  if(!Number.isFinite(a.at)||a.at<=0||a.at>now||!Number.isFinite(a.total)||a.total<=0||!Number.isFinite(a.correct))continue;
  const day=byDay.get(learningDate(a.at));
  if(!day)continue;
  day.count++;count++;total+=a.total;correct+=Math.max(0,Math.min(a.total,a.correct));
 }
 return {days,activeDays:days.filter(d=>d.count>0).length,todayCount:days[6].count,count,total,accuracy:total?Math.round(100*correct/total):null};
}
export type ReviewQuestion={id:string;question:string;options:string[];answer?:number;explanation?:string};
export function isReviewQuestion(value:unknown):value is ReviewQuestion {
 if(!value||typeof value!=='object')return false;
 const q=value as ReviewQuestion;
 return typeof q.id==='string'&&q.id.length>0&&typeof q.question==='string'&&q.question.trim().length>0&&Array.isArray(q.options)&&q.options.length===4&&q.options.every(o=>typeof o==='string')&&Number.isInteger(q.answer)&&q.answer!>=0&&q.answer!<4;
}
export function normalizeReviewQueue(value:unknown):ReviewQuestion[]{
 if(!Array.isArray(value))return [];
 const map=new Map<string,ReviewQuestion>();
 for(const q of value)if(isReviewQuestion(q)&&!map.has(q.id))map.set(q.id,q);
 return [...map.values()].slice(0,60);
}
export function updateReviewQueue(previous:unknown,questions:readonly ReviewQuestion[],answers:Readonly<Record<string,number>>){
 const map=new Map(normalizeReviewQueue(previous).map(q=>[q.id,q]));
 for(const q of questions){
  if(!isReviewQuestion(q))continue;
  map.delete(q.id);
  if(answers[q.id]!==q.answer)map.set(q.id,q);
 }
 return [...map.values()].reverse().slice(0,60);
}
