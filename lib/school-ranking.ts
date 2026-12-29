export const RANK_ROLES=['student','teacher','director','mtt-teacher','mtt-director','technical'] as const
export type RankRole=typeof RANK_ROLES[number]
export type Member={role:RankRole;region:string;district:string;school:string}
type Question={id:string;question:string;options:string[];answer:number;explanation?:string}
type Catalog=Record<string,Record<string,string[]>>
type Deps={catalog:Catalog;makePaper:(role:RankRole,grade:number,subject:string)=>Question[]}
type Membership=Member & {changed_at:number;active:number}
type Session=Member & {id:string;started_at:number;paper:string;submitted_at:number|null}
const DAY=86400000
const TASHKENT=5*3600000
export const rankingDay=(n:number)=>new Date(n+TASHKENT).toISOString().slice(0,10)
const response=(v:unknown,status=200)=>Response.json(v,{status,headers:{'Cache-Control':'no-store'}})
const error=(message:string,status=400)=>response({error:message},status)
const roleValid=(role:unknown):role is RankRole=>RANK_ROLES.includes(role as RankRole)
const same=(a:Member,b:Member)=>a.role===b.role&&a.region===b.region&&a.district===b.district&&a.school===b.school
function normalizeMtt(value:unknown):string|null{
 if(typeof value!=='string')return null
 const clean=value.normalize('NFKC').trim().replace(/\s+/g,' ').toLocaleLowerCase('uz').replace(/[‘’ʻʼ]/g,"'")
 if(/^\d{1,5}$/.test(clean)&&Number(clean)>0)return Number(clean)+'-son DMTT'
 if(/^[\p{L}\p{N}][\p{L}\p{M}\p{N} .,'-]{2,79}$/u.test(clean)&&/\p{L}/u.test(clean))return 'Nodavlat MTT: '+clean
 return null
}
function validate(raw:Record<string,unknown>,catalog:Catalog):Member|null{
 const {role,region,district,school}=raw
 if(!roleValid(role)||typeof region!=='string'||typeof district!=='string'||!Object.hasOwn(catalog,region)||!Object.hasOwn(catalog[region],district))return null
 const mtt=role.startsWith('mtt-')
 const technical=role==='technical'&&typeof school==='string'?school.normalize('NFKC').trim().replace(/\s+/g,' ').toLocaleLowerCase('uz'):null
 const name=mtt?normalizeMtt(school):role==='technical'?(technical&&/^[\p{L}\p{N}][\p{L}\p{M}\p{N} .,'‘’ʻʼ-]{2,89}$/u.test(technical)?technical:null):typeof school==='string'&&catalog[region][district].includes(school)?school:null
 return name?{role,region,district,school:name}:null
}
export async function ensureSchoolRanking(db:D1Database){
 await db.batch([
 db.prepare('CREATE TABLE IF NOT EXISTS education_rank_members(owner TEXT PRIMARY KEY,role TEXT NOT NULL,region TEXT NOT NULL,district TEXT NOT NULL,school TEXT NOT NULL,active INTEGER NOT NULL,changed_at INTEGER NOT NULL)'),
 db.prepare('CREATE TABLE IF NOT EXISTS education_rank_days(owner TEXT NOT NULL,day TEXT NOT NULL,role TEXT NOT NULL,region TEXT NOT NULL,district TEXT NOT NULL,school TEXT NOT NULL,PRIMARY KEY(owner,day))'),
 db.prepare('CREATE INDEX IF NOT EXISTS education_rank_days_period ON education_rank_days(day,role,region,district,school)'),
 db.prepare('CREATE TABLE IF NOT EXISTS education_rank_sessions(id TEXT PRIMARY KEY,owner TEXT NOT NULL,role TEXT NOT NULL,region TEXT NOT NULL,district TEXT NOT NULL,school TEXT NOT NULL,started_at INTEGER NOT NULL,paper TEXT NOT NULL,submitted_at INTEGER)'),
 db.prepare('CREATE INDEX IF NOT EXISTS education_rank_sessions_owner ON education_rank_sessions(owner,started_at)')
 ])
}
export const getEducationMember=(db:D1Database,owner:string)=>db.prepare('SELECT role,region,district,school,active,changed_at FROM education_rank_members WHERE owner=?').bind(owner).first<Membership>()
async function publicMember(db:D1Database,owner:string,from:string,to:string){
 const m=await getEducationMember(db,owner)
 if(!m?.active)return null
 const own=await db.prepare('SELECT COUNT(*) AS days FROM education_rank_days WHERE owner=? AND day BETWEEN ? AND ? AND role=? AND region=? AND district=? AND school=?').bind(owner,from,to,m.role,m.region,m.district,m.school).first<{days:number}>()
 return {role:m.role,region:m.region,district:m.district,school:m.school,days:own?.days??0,changeAfter:m.changed_at+7*DAY}
}
export async function recordEducationActivity(db:D1Database,owner:string,now=Date.now(),expected?:Member|{role:RankRole}){
 await ensureSchoolRanking(db)
 let sql='INSERT OR IGNORE INTO education_rank_days(owner,day,role,region,district,school) SELECT owner,?,role,region,district,school FROM education_rank_members WHERE owner=? AND active=1'
 const args:(string|number)[]=[rankingDay(now),owner]
 if(expected){sql+=' AND role=?';args.push(expected.role);if('region' in expected){sql+=' AND region=? AND district=? AND school=?';args.push(expected.region,expected.district,expected.school)}}
 const r=await db.prepare(sql).bind(...args).run()
 return (r.meta.changes??0)>0
}
export async function schoolRankingApi(request:Request,db:D1Database,owner:string|null,deps:Deps,now=Date.now()){
 await ensureSchoolRanking(db)
 const from=rankingDay(now-6*DAY),to=rankingDay(now)
 if(request.method==='GET'){
  const u=new URL(request.url),scope=u.searchParams.get('scope')||'school',region=u.searchParams.get('region')||'',district=u.searchParams.get('district')||'',level=u.searchParams.get('level')||'institution'
  if(!['institution','district','region'].includes(level))return error('Reyting kesimi noto‘g‘ri.')
  if(scope!=='school'&&scope!=='mtt'&&!roleValid(scope))return error('Yo‘nalish noto‘g‘ri.')
  if(region&&!Object.hasOwn(deps.catalog,region)||district&&(!region||!Object.hasOwn(deps.catalog[region],district)))return error('Hudud noto‘g‘ri.')
  const roles=scope==='school'?['student','teacher','director']:scope==='mtt'?['mtt-teacher','mtt-director']:[scope]
  const args:(string|number)[]=[from,to,...roles];let where='day BETWEEN ? AND ? AND role IN ('+roles.map(()=>'?').join(',')+')'
  if(region){where+=' AND region=?';args.push(region)}if(district){where+=' AND district=?';args.push(district)}
  // Student-only and whole-school aggregates hide cohorts of fewer than three.
  const min=scope==='student'||scope==='school'?3:1
  const group=level==='region'?'region':level==='district'?'region,district':'region,district,school'
  const names=level==='region'?"region,'' AS district,'' AS school":level==='district'?"region,district,'' AS school":'region,district,school'
  const rows=await db.prepare('SELECT '+names+',COUNT(DISTINCT owner) AS active,COUNT(*) AS days FROM education_rank_days WHERE '+where+' GROUP BY '+group+' HAVING COUNT(DISTINCT owner)>=? ORDER BY active DESC,days DESC,region,district,school LIMIT 100').bind(...args,min).all<{region:string;district:string;school:string;active:number;days:number}>()
  return response({from,to,minimum:min,rows:(rows.results||[]).map((row,i)=>({...row,rank:i+1})),authenticated:!!owner,member:owner?await publicMember(db,owner,from,to):null})
 }
 if(request.method!=='POST')return error('Usul mavjud emas.',405)
 if(!owner)return error('Bot orqali kirib, telefon raqamingizni tasdiqlang.',401)
 let b:Record<string,unknown>
 try{const parsed=await request.json();if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))return error('So‘rov noto‘g‘ri.');b=parsed as Record<string,unknown>}catch{return error('So‘rov noto‘g‘ri.')}
 const m=await getEducationMember(db,owner)
 if(b.action==='join'){
  if(b.consent!==true)return error('Rozilik kerak.')
  const p=validate(b,deps.catalog);if(!p)return error('Muassasa yoki yo‘nalish noto‘g‘ri.')
  if(m?.active&&same(m,p))return response({ok:true,member:await publicMember(db,owner,from,to)})
  await db.prepare('INSERT INTO education_rank_members(owner,role,region,district,school,active,changed_at) VALUES(?,?,?,?,?,1,?) ON CONFLICT(owner) DO UPDATE SET role=excluded.role,region=excluded.region,district=excluded.district,school=excluded.school,active=1,changed_at=excluded.changed_at WHERE education_rank_members.changed_at<=?').bind(owner,p.role,p.region,p.district,p.school,now,now-7*DAY).run()
  const saved=await publicMember(db,owner,from,to)
  return saved&&same(saved,p)?response({ok:true,member:saved}):error('Muassasa yoki rolni 7 kunda bir marta almashtirish mumkin.',409)
 }
 if(b.action==='leave'){
  await db.batch([db.prepare("UPDATE education_rank_members SET active=0,region='',district='',school='',changed_at=? WHERE owner=? AND active=1").bind(now,owner),db.prepare('DELETE FROM education_rank_days WHERE owner=?').bind(owner),db.prepare('DELETE FROM education_rank_sessions WHERE owner=?').bind(owner)])
  return response({ok:true})
 }
 if(!m?.active)return error('Avval muassasangizni tanlang.',409)
 if(b.action==='start'){
  const count=await db.prepare('SELECT COUNT(*) AS n FROM education_rank_sessions WHERE owner=? AND started_at>=?').bind(owner,now-DAY).first<{n:number}>()
  if((count?.n??0)>=8)return error('Bugungi sinovlar limiti tugadi.',429)
  const bank=deps.makePaper(m.role,Number(b.grade),typeof b.subject==='string'?b.subject:'')
  const seen=new Set<string>(),stems=new Set<string>()
  const paper=bank.filter(q=>{if(!q||typeof q.id!=='string'||typeof q.question!=='string'||!q.question.trim()||!Array.isArray(q.options)||q.options.length!==4||!q.options.every(x=>typeof x==='string'&&x.trim())||new Set(q.options).size!==4||!Number.isInteger(q.answer)||q.answer<0||q.answer>3||seen.has(q.id)||stems.has(q.question))return false;seen.add(q.id);stems.add(q.question);return true}).slice(0,30).map((q)=>{
   const order=[0,1,2,3];for(let i=3;i>0;i--){const j=crypto.getRandomValues(new Uint32Array(1))[0]%(i+1);[order[i],order[j]]=[order[j],order[i]]}
   return {id:q.id,question:q.question,options:order.map(i=>q.options[i]),answer:order.indexOf(q.answer),explanation:q.explanation??''}
  })
  if(paper.length!==30)return error('Bu yo‘nalishda 30 ta yaroqli savol topilmadi. Boshqa fanni tanlang.',422)
  const id=crypto.randomUUID()
  await db.prepare('INSERT INTO education_rank_sessions(id,owner,role,region,district,school,started_at,paper) VALUES(?,?,?,?,?,?,?,?)').bind(id,owner,m.role,m.region,m.district,m.school,now,JSON.stringify(paper)).run()
  return response({id,deadline:now+60*60000,questions:paper.map(({id,question,options})=>({id,question,options}))})
 }
 if(b.action==='finish'){
  if(typeof b.id!=='string'||!Array.isArray(b.answers)||b.answers.length!==30||!b.answers.every(x=>Number.isInteger(x)&&x>=0&&x<4))return error('30 ta javobni belgilang.')
  const s=await db.prepare('SELECT * FROM education_rank_sessions WHERE id=? AND owner=?').bind(b.id,owner).first<Session>()
  if(!s||s.submitted_at!==null||now-s.started_at>60*60000||now-s.started_at<15000||!same(m,s)||m.changed_at>s.started_at)return error('Sinov yaroqsiz, tugagan yoki avval topshirilgan.',409)
  const paper=JSON.parse(s.paper) as Question[]
  const answers=b.answers as number[],correct=paper.filter((q,i)=>q.answer===answers[i]).length
  const batches=await db.batch([
   db.prepare('UPDATE education_rank_sessions SET submitted_at=? WHERE id=? AND owner=? AND submitted_at IS NULL AND EXISTS(SELECT 1 FROM education_rank_members m WHERE m.owner=? AND m.active=1 AND m.role=education_rank_sessions.role AND m.region=education_rank_sessions.region AND m.district=education_rank_sessions.district AND m.school=education_rank_sessions.school AND m.changed_at<=education_rank_sessions.started_at)').bind(now,s.id,owner,owner),
   db.prepare('INSERT OR IGNORE INTO education_rank_days(owner,day,role,region,district,school) SELECT s.owner,?,s.role,s.region,s.district,s.school FROM education_rank_sessions s JOIN education_rank_members m ON m.owner=s.owner AND m.active=1 AND m.role=s.role AND m.region=s.region AND m.district=s.district AND m.school=s.school AND m.changed_at<=s.started_at WHERE s.id=? AND s.owner=? AND s.submitted_at=?').bind(rankingDay(now),s.id,owner,now)
  ])
  if(!batches[0].meta.changes)return error('Sinov avval topshirilgan.',409)
  return response({ok:true,correct,total:30,credited:!!batches[1].meta.changes,questions:paper})
 }
 return error('Amal mavjud emas.')
}
