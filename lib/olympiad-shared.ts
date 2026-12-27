import rawCatalog from './data/olympiad-schools.json'
export const schoolsCatalog:Record<string,Record<string,string[]>>=rawCatalog
export const STAGES=['Maktab','Tuman','Viloyat','Respublika finali']
export const QUEST_COUNT=30
export const LIMIT_MS=30*60*1000
export function weekInfo(now=Date.now()){
 const d=new Date(now+5*3600000),day=(d.getUTCDay()+6)%7
 const monday=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()-day)
 const week=new Date(monday).toISOString().slice(0,10)
 const stage=day<4?day+1:0
 const start=stage?monday+(stage-1)*86400000+4*3600000:0
 const end=stage?monday+(stage-1)*86400000+17*3600000:0
 return {week,stage,start,end,canStart:stage>0&&now>=start&&now<=end-LIMIT_MS}
}
export function stageEnd(week:string,stage:number){return Date.parse(week+'T00:00:00Z')+(stage-1)*86400000+17*3600000}
export type Profile={lastName:string;firstName:string;patronymic:string;region:string;district:string;school:string;role:'student'|'teacher'|'director';grade:number;subject:string}
export function validName(s:unknown):s is string{return typeof s==='string'&&s.trim().length>=2&&s.trim().length<=70&&/^[\p{L}\p{M}\s‘’ʻʼ'\-]+$/u.test(s.trim())}
export function validSchool(region:string,district:string,school:string){return typeof region==='string'&&typeof district==='string'&&typeof school==='string'&&Object.hasOwn(schoolsCatalog,region)&&Object.hasOwn(schoolsCatalog[region],district)&&schoolsCatalog[region][district].includes(school)}
export function trackId(p:Profile){return p.role+':'+p.grade+':'+p.subject}
export function fullName(p:Profile){return [p.lastName,p.firstName,p.patronymic].join(' ')}
