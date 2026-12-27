import { ATTESTATION_TRACKS, attestationBank } from './attestation-practice'
import { SCHOOL_SUBJECTS, schoolSubjects, schoolSubjectPool, type SchoolSubject } from './school-bank'
import { randomSample } from './bank-expansion'
import { weekInfo, stageEnd, validName, validSchool, trackId, fullName, STAGES, QUEST_COUNT, LIMIT_MS, type Profile } from './olympiad-shared'

type Q={id:string;question:string;options:string[];answer:number}
type Entry={user_id:string;week:string;track:string;region:string;district:string;school:string;profile:string}
type Attempt={user_id:string;week:string;stage:number;track:string;started_at:number;deadline:number;submitted_at:number|null;score:number|null;duration:number|null;code:string|null}
const respond=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}})
const err=(error:string,status=400)=>respond({error},status)
export async function ensureOlympiad(db:D1Database){
 await db.batch([
  db.prepare('CREATE TABLE IF NOT EXISTS olympiad_profiles(user_id TEXT PRIMARY KEY,profile TEXT NOT NULL)'),
  db.prepare('CREATE TABLE IF NOT EXISTS olympiad_entries(user_id TEXT NOT NULL,week TEXT NOT NULL,track TEXT NOT NULL,region TEXT NOT NULL,district TEXT NOT NULL,school TEXT NOT NULL,profile TEXT NOT NULL,PRIMARY KEY(user_id,week))'),
  db.prepare('CREATE TABLE IF NOT EXISTS olympiad_papers(week TEXT NOT NULL,stage INTEGER NOT NULL,track TEXT NOT NULL,questions TEXT NOT NULL,PRIMARY KEY(week,stage,track))'),
  db.prepare('CREATE TABLE IF NOT EXISTS olympiad_attempts(user_id TEXT NOT NULL,week TEXT NOT NULL,stage INTEGER NOT NULL,track TEXT NOT NULL,started_at INTEGER NOT NULL,deadline INTEGER NOT NULL,submitted_at INTEGER,score INTEGER,duration INTEGER,code TEXT UNIQUE,PRIMARY KEY(user_id,week,stage))'),
  db.prepare('CREATE INDEX IF NOT EXISTS olympiad_rank ON olympiad_attempts(week,stage,track,score DESC,duration)')])
}
function cleanProfile(raw:unknown):Profile|null{
 if(!raw||typeof raw!=='object')return null
 const p=raw as Profile
 if(!validName(p.lastName)||!validName(p.firstName)||!validName(p.patronymic)||!validSchool(p.region,p.district,p.school))return null
 if(p.role==='student'){if(!schoolSubjects(p.grade).includes(p.subject as SchoolSubject))return null}
 else if(p.role==='teacher'){if(p.grade!==0||!ATTESTATION_TRACKS.some(t=>t.area==='school'&&t.id===p.subject))return null}
 else if(p.role==='director'){if(p.grade!==0||p.subject!=='management')return null}else return null
 return {lastName:p.lastName.trim(),firstName:p.firstName.trim(),patronymic:p.patronymic.trim(),region:p.region,district:p.district,school:p.school,role:p.role,grade:p.grade,subject:p.subject}
}
function scope(entry:Entry,stage:number){
 return stage===1?{where:' AND e.region=? AND e.district=? AND e.school=?',args:[entry.region,entry.district,entry.school]}:stage===2?{where:' AND e.region=? AND e.district=?',args:[entry.region,entry.district]}:stage===3?{where:' AND e.region=?',args:[entry.region]}:{where:'',args:[]}
}
async function rank(db:D1Database, e:Entry,a:Attempt){
 const sc=scope(e,a.stage)
 const r=await db.prepare('SELECT COUNT(*) AS better FROM olympiad_attempts a JOIN olympiad_entries e ON e.user_id=a.user_id AND e.week=a.week WHERE a.week=? AND a.stage=? AND a.track=? AND a.submitted_at IS NOT NULL AND (a.score>? OR (a.score=? AND a.duration<?))'+sc.where).bind(a.week,a.stage,a.track,a.score,a.score,a.duration,...sc.args).first<{better:number}>()
 return (r?.better??0)+1
}
const entryFor=(db:D1Database,id:string,week:string)=>db.prepare('SELECT * FROM olympiad_entries WHERE user_id=? AND week=?').bind(id,week).first<Entry>()
const attemptFor=(db:D1Database,id:string,week:string,stage:number)=>db.prepare('SELECT * FROM olympiad_attempts WHERE user_id=? AND week=? AND stage=?').bind(id,week,stage).first<Attempt>()
async function eligible(db:D1Database,e:Entry,stage:number,now:number){
 if(stage===1)return true
 const previous=await attemptFor(db,e.user_id,e.week,stage-1)
 return Boolean(previous&&previous.submitted_at!==null&&(previous.score??0)>0&&now>=stageEnd(e.week,stage-1)&&await rank(db,e,previous)<=3)
}
function label(p:Profile){return p.role==='student'?p.grade+'-sinf · '+SCHOOL_SUBJECTS[p.subject as SchoolSubject]:p.role==='teacher'?'Pedagog · '+(ATTESTATION_TRACKS.find(t=>t.id===p.subject)?.title??p.subject):'Direktor · Menejerlik'}
async function getPaper(db:D1Database,week:string,stage:number,track:string,p:Profile,directorPool:()=>Q[]){
 let paper=await db.prepare('SELECT questions FROM olympiad_papers WHERE week=? AND stage=? AND track=?').bind(week,stage,track).first<{questions:string}>()
 if(!paper){
  const pool=p.role==='student'?schoolSubjectPool(p.subject as SchoolSubject,p.grade):p.role==='teacher'?attestationBank(p.subject):directorPool()
  const unique=[...new Map(pool.filter(q=>q.options.length===4&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4&&new Set(q.options).size===4).map(q=>[q.question.trim().toLowerCase(),q])).values()]
  if(unique.length<QUEST_COUNT)return null
  const qs=randomSample(unique,QUEST_COUNT).map(q=>({id:q.id,question:q.question,options:q.options,answer:q.answer}))
  await db.prepare('INSERT OR IGNORE INTO olympiad_papers(week,stage,track,questions) VALUES(?,?,?,?)').bind(week,stage,track,JSON.stringify(qs)).run()
  paper=await db.prepare('SELECT questions FROM olympiad_papers WHERE week=? AND stage=? AND track=?').bind(week,stage,track).first<{questions:string}>()
 }
 return paper?JSON.parse(paper.questions) as Q[]:null
}
function publicQuestions(qs:Q[]){return qs.map(({id,question,options})=>({id,question,options}))}
export async function olympiadVerify(request:Request,db:D1Database){
 const code=new URL(request.url).searchParams.get('code')??''
 if(!/^[a-f0-9]{32}$/.test(code))return err('Sertifikat kodi noto‘g‘ri',404)
 await ensureOlympiad(db)
 const a=await db.prepare('SELECT * FROM olympiad_attempts WHERE code=? AND submitted_at IS NOT NULL').bind(code).first<Attempt>()
 if(!a||Date.now()<stageEnd(a.week,a.stage))return err('Sertifikat topilmadi yoki bosqich yakunlanmagan',404)
 const e=await entryFor(db,a.user_id,a.week);if(!e)return err('Sertifikat topilmadi',404)
 return respond({valid:true,week:a.week,stage:STAGES[a.stage-1],track:label(JSON.parse(e.profile)),score:a.score,total:QUEST_COUNT,rank:await rank(db,e,a),issuer:'BILIM AI mustaqil onlayn olimpiadasi'})
}
export async function olympiadApi(request:Request,db:D1Database,id:string,directorPool:()=>Q[]){
 await ensureOlympiad(db)
 const now=Date.now(), info=weekInfo(now),week=info.week,stage=info.stage
 const row=await db.prepare('SELECT profile FROM olympiad_profiles WHERE user_id=?').bind(id).first<{profile:string}>()
 let entry=await entryFor(db,id,week)
 const profile:Profile|null=row?JSON.parse(row.profile):null
 if(request.method==='GET'){
  const a=stage?await attemptFor(db,id,week,stage):null
  const history=(await db.prepare('SELECT week,stage,score,duration,code,submitted_at FROM olympiad_attempts WHERE user_id=? AND submitted_at IS NOT NULL ORDER BY week DESC,stage DESC LIMIT 32').bind(id).all<Attempt>()).results??[]
  const results=history.map(x=>({week:x.week,stage:x.stage,score:x.score,code:now>=stageEnd(x.week,x.stage)?x.code:null}))
  return respond({info,profile,locked:!!entry,eligible:stage===1||Boolean(entry&&stage&&await eligible(db,entry,stage,now)),attempt:a?{submitted:a.submitted_at!==null,score:a.score,deadline:a.deadline,expired:now>a.deadline}:null,results})
 }
 if(request.method!=='POST')return err('Usul noto‘g‘ri',405)
 const body=await request.json() as {action?:string;profile?:unknown;answers?:unknown;code?:string}
 if(body.action==='profile'){
  if(entry)return err('Bu hafta ro‘yxat tasdiqlangan. Keyingi haftada o‘zgartiring.')
  const p=cleanProfile(body.profile);if(!p)return err('Ism, sharif, maktab va yo‘nalishni to‘g‘ri to‘ldiring.')
  await db.prepare('INSERT INTO olympiad_profiles(user_id,profile) VALUES(?,?) ON CONFLICT(user_id) DO UPDATE SET profile=excluded.profile').bind(id,JSON.stringify(p)).run()
  return respond({ok:true,profile:p})
 }
 if(body.action==='leaderboard'){
  if(typeof body.code!=='string'||!/^[a-f0-9]{32}$/.test(body.code))return err('Kod noto‘g‘ri')
  const a=await db.prepare('SELECT * FROM olympiad_attempts WHERE user_id=? AND code=? AND submitted_at IS NOT NULL').bind(id,body.code).first<Attempt>()
  if(!a||now<stageEnd(a.week,a.stage))return err('Reyting bosqich tugagandan keyin chiqadi')
  const e=await entryFor(db,id,a.week);if(!e)return err('Natija topilmadi')
  const sc=scope(e,a.stage)
  const top=(await db.prepare('SELECT e.school,e.district,e.region,a.score,a.duration,RANK() OVER(ORDER BY a.score DESC,a.duration ASC) AS place FROM olympiad_attempts a JOIN olympiad_entries e ON e.user_id=a.user_id AND e.week=a.week WHERE a.week=? AND a.stage=? AND a.track=? AND a.submitted_at IS NOT NULL'+sc.where+' ORDER BY a.score DESC,a.duration ASC LIMIT 10').bind(a.week,a.stage,a.track,...sc.args).all()).results??[]
  return respond({place:await rank(db,e,a),top})
 }
 if(body.action==='certificate'){
  if(typeof body.code!=='string'||!/^[a-f0-9]{32}$/.test(body.code))return err('Kod noto‘g‘ri')
  const a=await db.prepare('SELECT * FROM olympiad_attempts WHERE user_id=? AND code=? AND submitted_at IS NOT NULL').bind(id,body.code).first<Attempt>()
  if(!a||now<stageEnd(a.week,a.stage))return err('Bosqich tugagandan keyin sertifikat chiqadi')
  const e=await entryFor(db,id,a.week);if(!e)return err('Natija topilmadi')
  const p:Profile=JSON.parse(e.profile)
  return respond({name:fullName(p),school:p.school,region:p.region,district:p.district,track:label(p),stage:STAGES[a.stage-1],week:a.week,score:a.score,total:QUEST_COUNT,rank:await rank(db,e,a),code:a.code})
 }
 if(!stage)return err('Musobaqalar dushanbadan payshanbagacha o‘tkaziladi.')
 if(body.action==='start'){
  if(!profile)return err('Avval ishtirokchi anketasini to‘ldiring.')
  if(!entry){
   if(stage!==1||!info.canStart)return err('Maktab bosqichi dushanba kuni 09:00–22:00. Yangi ro‘yxat keyingi haftada.')
   await db.prepare('INSERT OR IGNORE INTO olympiad_entries(user_id,week,track,region,district,school,profile) VALUES(?,?,?,?,?,?,?)').bind(id,week,trackId(profile),profile.region,profile.district,profile.school,JSON.stringify(profile)).run()
   entry=await entryFor(db,id,week)
  }
  if(!entry||!await eligible(db,entry,stage,now))return err('Oldingi bosqichdagi kuchli uchlikka kirish talab qilinadi.')
  let a=await attemptFor(db,id,week,stage)
  if(a?.submitted_at!=null)return err('Bu bosqichda test topshirilgan.')
  if(a&&now>=a.deadline)return err('Test vaqti tugagan.')
  if(!a&&!info.canStart)return err('Bosqich 09:00 da ochiladi. 21:30 dan keyin yangi test boshlanmaydi.')
  const paper=await getPaper(db,week,stage,entry.track,JSON.parse(entry.profile),directorPool)
  if(!paper)return err('Bu yo‘nalishda savollar yetarli emas',503)
  if(!a){await db.prepare('INSERT OR IGNORE INTO olympiad_attempts(user_id,week,stage,track,started_at,deadline) VALUES(?,?,?,?,?,?)').bind(id,week,stage,entry.track,now,Math.min(now+LIMIT_MS,info.end)).run();a=await attemptFor(db,id,week,stage)}
  if(!a||a.submitted_at!==null||Date.now()>=a.deadline)return err('Test yopilgan.')
  return respond({questions:publicQuestions(paper),deadline:a.deadline,week,stage})
 }
 if(body.action==='submit'){
  if(!entry)return err('Ishtirokchi topilmadi')
  const a=await attemptFor(db,id,week,stage)
  if(!a||a.submitted_at!==null||now>=a.deadline)return err('Test topshirilgan yoki vaqti tugagan.')
  if(!Array.isArray(body.answers)||body.answers.length!==QUEST_COUNT||!body.answers.every(x=>Number.isInteger(x)&&x>=-1&&x<=3))return err('Javoblar noto‘g‘ri.')
  const paper=await db.prepare('SELECT questions FROM olympiad_papers WHERE week=? AND stage=? AND track=?').bind(week,stage,entry.track).first<{questions:string}>()
  if(!paper)return err('Savollar topilmadi',503)
  const qs:Q[]=JSON.parse(paper.questions),answers=body.answers as number[]
  const score=qs.reduce((n,q,i)=>n+(q.answer===answers[i]?1:0),0),duration=Math.max(0,now-a.started_at),code=crypto.randomUUID().replace(/-/g,'')
  const w=await db.prepare('UPDATE olympiad_attempts SET submitted_at=?,score=?,duration=?,code=? WHERE user_id=? AND week=? AND stage=? AND submitted_at IS NULL AND deadline>?').bind(now,score,duration,code,id,week,stage,now).run()
  if(!w.meta.changes)return err('Bu test allaqachon topshirilgan.')
  return respond({score,total:QUEST_COUNT})
 }
 return err('Noma’lum amal')
}
