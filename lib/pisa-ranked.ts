import {QUESTIONS} from '../components/pisa/data'
import {clampDifficulty, nextDifficulty, pickRankedQuestion, xpForAnswer, TEST_LENGTH} from '../components/pisa/engine'
import type {Difficulty,Domain} from '../components/pisa/types'
const domains:Domain[]=['mathematics','reading','science','problem-solving']
const duration=15*60_000
const response=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}})
const err=(error:string,status=400)=>response({error},status)
type Session={id:string;owner:string;domain:Domain|null;initial_level:number;started_at:number;submitted_at:number|null}
export async function pisaOwner(telegramId:string,secret:string){
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign'])
 const mac=await crypto.subtle.sign('HMAC',key,new TextEncoder().encode('pisa-owner:'+telegramId))
 return [...new Uint8Array(mac)].map(b=>b.toString(16).padStart(2,'0')).join('')
}
async function ensure(db:D1Database){
 await db.prepare(`CREATE TABLE IF NOT EXISTS pisa_ranked_sessions (
 id TEXT PRIMARY KEY, owner TEXT NOT NULL, domain TEXT, initial_level INTEGER NOT NULL,
 started_at INTEGER NOT NULL, submitted_at INTEGER, xp INTEGER, correct INTEGER, total INTEGER, best_level INTEGER
 )`).run()
 await db.prepare('CREATE INDEX IF NOT EXISTS pisa_ranked_owner ON pisa_ranked_sessions(owner,started_at)').run()
}
export function rankAnswers(session:Session, input:unknown, now:number){
 const pool=session.domain?QUESTIONS.filter(q=>q.domain===session.domain):QUESTIONS
 const total=Math.min(TEST_LENGTH,pool.length)
 if(!Array.isArray(input)||!input.length||input.length>total||now>session.started_at+duration+60_000||now<session.started_at)return null
 if(input.length<total&&now<session.started_at+duration-5000)return null
 let difficulty=clampDifficulty(session.initial_level), streak=0, xp=0, correct=0, best=difficulty
 const used:string[]=[]
 for(const a of input){
  const q=pickRankedQuestion(pool,difficulty,used,session.id)
  if(!q||!a||typeof a!=='object'||a.questionId!==q.id||!Number.isInteger(a.selected)||a.selected<0||a.selected>=q.options.length||typeof a.usedHint!=='boolean')return null
  const right=a.selected===q.correct
  if(right){correct++;const points=xpForAnswer(q,q.difficulty);xp+=a.usedHint?Math.max(1,Math.floor(points/2)):points}
  used.push(q.id)
  const next=nextDifficulty(difficulty,right,streak); difficulty=next.difficulty;streak=next.streak
  best=Math.max(best,q.difficulty,difficulty) as Difficulty
 }
 return {xp,correct,total,answered:input.length,bestLevel:best}
}
export async function pisaRankedApi(request:Request, db:D1Database, owner:string|null){
 await ensure(db)
 if(request.method==='GET'){
  const params=new URL(request.url).searchParams,raw=Number(params.get('limit')??50),rawPage=Number(params.get('page')??1)
  const limit=Number.isInteger(raw)?Math.max(1,Math.min(raw,100)):50,page=Number.isInteger(rawPage)?Math.max(1,Math.min(rawPage,10000)):1
  const start=(page-1)*limit+1,end=page*limit
  const rows=await db.prepare(`WITH totals AS (SELECT owner,SUM(xp) totalXp,MAX(best_level) bestLevel,
   COUNT(*) totalSessions,SUM(correct) totalCorrect,SUM(total) totalQuestions,MAX(submitted_at) updatedAt
   FROM pisa_ranked_sessions WHERE submitted_at IS NOT NULL GROUP BY owner), ranked AS (
   SELECT *,ROW_NUMBER() OVER(ORDER BY totalXp DESC,bestLevel DESC,totalCorrect DESC,owner ASC) rank,COUNT(*) OVER() population FROM totals)
   SELECT * FROM ranked WHERE rank BETWEEN ? AND ? OR owner=? OR rank=1 ORDER BY rank`).bind(start,end,owner??'').all<Record<string,unknown>>()
  const list:Record<string,unknown>[]=rows.results??[],format=({owner,population,...row}:Record<string,unknown>)=>({userId:String(owner),username:null,...row})
  const me=owner?list.find(r=>r.owner===owner):undefined,totalUsers=Number(list[0]?.population??0)
  const leaderboard=list.filter(r=>Number(r.rank)>=start&&Number(r.rank)<=end).map(format)
  return response({leaderboard,myId:owner,me:me?format(me):null,totalUsers,page,totalPages:Math.max(1,Math.ceil(totalUsers/limit))})
 }
 if(request.method!=='POST')return err('Usul ruxsat etilmagan.',405)
 if(!owner)return err('Botda telefon raqamingizni tasdiqlang.',401)
 const raw=await request.text()
 if(raw.length>10000)return err('So‘rov juda uzun.',413)
 let body:any
 try{body=JSON.parse(raw)}catch{return err('So‘rov noto‘g‘ri.')}
 if(!body||typeof body!=='object')return err('So‘rov noto‘g‘ri.')
 const now=Date.now()
 if(body.action==='start'){
  if(body.domain!==null&&!domains.includes(body.domain))return err('Yo‘nalishni tanlang.')
  const id=crypto.randomUUID()
  const initial=clampDifficulty(Math.max(3,Number.isInteger(body.initialLevel)?Number(body.initialLevel):3))
  const row=await db.prepare(`INSERT INTO pisa_ranked_sessions(id,owner,domain,initial_level,started_at)
  SELECT ?,?,?,?,? WHERE (SELECT COUNT(*) FROM pisa_ranked_sessions WHERE owner=? AND started_at>=?)<20`).bind(id,owner,body.domain,initial,now,owner,now-86400000).run()
  if(!row.meta.changes)return err('Reyting uchun kunlik 20 ta urinish limiti. Oddiy mashqlar bepul davom etadi.',429)
  return response({id,initialLevel:initial,remainingMs:duration})
 }
 if(body.action==='finish'){
  if(typeof body.id!=='string'||!/^[0-9a-f-]{36}$/i.test(body.id))return err('Sessiya noto‘g‘ri.')
  const session=await db.prepare('SELECT id,owner,domain,initial_level,started_at,submitted_at FROM pisa_ranked_sessions WHERE id=? AND owner=?').bind(body.id,owner).first<Session>()
  if(!session)return err('Sessiya topilmadi.',404)
  if(session.submitted_at!==null)return err('Natija avval saqlangan.',409)
  const score=rankAnswers(session,body.answers,now)
  if(!score)return err('Natijani tekshirib bo‘lmadi. Mashq natijasi qurilmada saqlanadi.',422)
  const update=await db.prepare('UPDATE pisa_ranked_sessions SET submitted_at=?,xp=?,correct=?,total=?,best_level=? WHERE id=? AND owner=? AND submitted_at IS NULL').bind(now,score.xp,score.correct,score.total,score.bestLevel,body.id,owner).run()
  if(!update.meta.changes)return err('Natija avval saqlangan.',409)
  return response({ok:true,...score})
 }
 return err('Amal topilmadi.')
}

