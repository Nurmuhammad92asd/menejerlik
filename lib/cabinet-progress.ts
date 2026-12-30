import type {Attempt} from '@/hooks/use-history'
export const DIRECTIONS:Record<string,string>={student:'O‘quvchilar',teacher:'Maktab o‘qituvchilari',school:'Maktab direktorlari',preschool:'MTT boshqaruvi','mtt-teacher':'MTT pedagoglari','mtt-nurse':'MTT hamshiralari (AI kaliti)',technical:'Texnikum',matematika:'Matematika',english:'Ingliz tili',other:'Boshqa mashqlar'}
export type Period='all'|'7'|'30'
export function directionOf(a:Attempt){return a.direction&&Object.hasOwn(DIRECTIONS,a.direction)?a.direction:'other'}
const percent=(correct:number,total:number)=>total?Math.round(100*correct/total):null
export function cabinetSummary(attempts:readonly Attempt[],period:Period,direction:string,now=Date.now()){
 const unique=new Map<string,Attempt>()
 for(const a of attempts){if(!a||typeof a.id!=='string'||typeof a.categoryId!=='string'||!Number.isFinite(a.at)||a.at<=0||a.at>now||!Number.isInteger(a.total)||a.total<=0||!Number.isInteger(a.correct)||a.correct<0||a.correct>a.total)continue;if(!unique.has(a.id)||unique.get(a.id)!.at<a.at)unique.set(a.id,a)}
 const list=[...unique.values()].sort((a,b)=>b.at-a.at)
 const history=list.filter(a=>(period==='all'||a.at>=now-Number(period)*86400000)&&(direction==='all'||directionOf(a)===direction))
 const groups=new Map<string,{key:string;label:string;count:number;correct:number;total:number}>()
 const topics=new Map<string,{key:string;label:string;direction:string;score:number;at:number}>()
 let total=0,correct=0,best:number|null=null
 for(const a of history){const d=directionOf(a),g=groups.get(d)??{key:d,label:DIRECTIONS[d],count:0,correct:0,total:0};g.count++;g.correct+=a.correct;g.total+=a.total;groups.set(d,g);total+=a.total;correct+=a.correct;const score=percent(a.correct,a.total)!;best=Math.max(best??0,score);const key=d+'\0'+a.categoryId;if(!topics.has(key))topics.set(key,{key,label:a.categoryId,direction:d,score,at:a.at})}
 return {history,available:[...new Set(list.map(directionOf))],count:history.length,accuracy:percent(correct,total),best,correct,total,groups:[...groups.values()].map(g=>({...g,accuracy:percent(g.correct,g.total)})).sort((a,b)=>b.count-a.count),focus:[...topics.values()].filter(t=>t.score<80&&t.direction!=='mtt-nurse'&&t.direction!=='other').sort((a,b)=>a.score-b.score||b.at-a.at).slice(0,3)}
}

const calendarDay=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tashkent',year:'numeric',month:'2-digit',day:'2-digit'})
const dayKey=(at:number)=>{const parts=calendarDay.formatToParts(at);return ['year','month','day'].map(type=>parts.find(p=>p.type===type)?.value).join('-')}
export function cabinetActivity(attempts:readonly Attempt[],direction='all',now=Date.now()){
 const list=cabinetSummary(attempts,'all',direction,now).history
 const today=dayKey(now),anchor=Date.parse(today+'T12:00:00Z')
 const days=Array.from({length:14},(_,i)=>({date:dayKey(anchor-(13-i)*86400000),count:0,correct:0,total:0}))
 const map=new Map(days.map(d=>[d.date,d]))
 for(const a of list){const d=map.get(dayKey(a.at));if(d){d.count++;d.correct+=a.correct;d.total+=a.total}}
 const sum=(values:typeof days)=>values.reduce((acc,d)=>({count:acc.count+d.count,total:acc.total+d.total,correct:acc.correct+d.correct}),{count:0,total:0,correct:0})
 const recent=days.slice(7),current=sum(recent),previous=sum(days.slice(0,7))
 const accuracy=percent(current.correct,current.total),previousAccuracy=percent(previous.correct,previous.total)
 return {days:recent.map(d=>({...d,accuracy:percent(d.correct,d.total)})),count:current.count,activeDays:recent.filter(d=>d.count>0).length,todayCount:recent[6].count,accuracy,previousAccuracy,change:accuracy===null||previousAccuracy===null?null:accuracy-previousAccuracy}
}
export type HistorySort='recent'|'best'|'lowest'
const normalize=(value:string)=>value.toLocaleLowerCase('uz').replace(/ö/g,'o').replace(/ğ/g,'g').replace(/ş/g,'sh').replace(/ç/g,'ch').replace(/[‘’ʻʼ'`´]/g,'').trim()
export function filterCabinetHistory(attempts:readonly Attempt[],query:string,sort:HistorySort){
 const needle=normalize(query)
 const filtered=attempts.filter(a=>!needle||normalize(a.categoryId+' '+DIRECTIONS[directionOf(a)]).includes(needle))
 return filtered.sort((a,b)=>sort==='recent'?b.at-a.at:(sort==='best'?b.correct/b.total-a.correct/a.total:a.correct/a.total-b.correct/b.total)||b.at-a.at)
}
