// Shared education discussion rooms. Identity stays server-side; no private DMs.
export const CHAT_ROOMS=['study','school','preschool','technical'] as const
type Room=typeof CHAT_ROOMS[number]
type Actor={owner:string;admin:boolean}
const response=(body:unknown,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store'}})
const room=(value:unknown):value is Room=>typeof value==='string'&&(CHAT_ROOMS as readonly string[]).includes(value)
const week=7*86400000
export function validateChatText(value:unknown){
 if(typeof value!=='string')return null
 const text=value.normalize('NFKC').replace(/[\p{Cf}\p{Cc}]/gu,' ').replace(/\s+/g,' ').trim()
 if(!text||text.length>500)return null
 // Refuse common off-platform contact methods, URLs and phone-like sequences.
 if(/@|https?:|www\.|(?:t|telegram|wa|bit)\.me|\b(?:telegram|whatsapp|instagram|telefon|nomer|lichka|shaxsiy raqam)\b|\b[\p{L}\d-]+\.(?:com|net|org|uz|ru|io|me)\b|(?:\d[\s().+-]*){7,}/iu.test(text))return null
 return text
}
export async function purgeCommunityChat(db:D1Database){
 const before=Date.now()-week
 // Remove reports first, then expired messages in one atomic batch.
 await db.batch([db.prepare('DELETE FROM community_reports WHERE message_id IN (SELECT id FROM community_messages WHERE created_at<?)').bind(before),db.prepare('DELETE FROM community_messages WHERE created_at<?').bind(before)])
}
type Row={id:string;room:string;alias:string;body:string;created_at:number;mine:number;reports?:number}
function show(row:Row){return {id:row.id,room:row.room,alias:row.alias,body:row.body,at:row.created_at,mine:!!row.mine,reports:row.reports}}
export async function communityChatApi(request:Request,db:D1Database,actor:Actor|null){
 if(!actor)return response({error:'Chat uchun Telegram telefon raqamingizni tasdiqlang.'},401)
 const url=new URL(request.url),now=Date.now()
 if(request.method==='GET'){
  if(url.searchParams.get('view')==='reports'){
   if(!actor.admin)return response({error:'Ruxsat yo‘q.'},403)
   const rows=(await db.prepare(`SELECT m.id,m.room,m.alias,m.body,m.created_at,0 mine,COUNT(r.reporter) reports
     FROM community_messages m JOIN community_reports r ON r.message_id=m.id WHERE m.created_at>=? GROUP BY m.id ORDER BY reports DESC,m.created_at DESC LIMIT 50`).bind(now-week).all<Row>()).results??[]
   return response({items:rows.map(show),admin:true})
  }
  const channel=url.searchParams.get('room')??'study'
  if(!room(channel))return response({error:'Xona topilmadi.'},400)
  const rows=(await db.prepare(`SELECT m.id,m.room,m.alias,m.body,m.created_at,m.owner=? mine FROM community_messages m
    WHERE m.room=? AND m.created_at>=? AND m.hidden=0
    AND NOT EXISTS(SELECT 1 FROM community_blocks b WHERE b.owner=? AND b.blocked=m.owner)
    AND NOT EXISTS(SELECT 1 FROM community_reports r WHERE r.reporter=? AND r.message_id=m.id)
    ORDER BY m.created_at DESC,m.id DESC LIMIT 50`).bind(actor.owner,channel,now-week,actor.owner,actor.owner).all<Row>()).results??[]
  return response({items:rows.reverse().map(show),admin:actor.admin})
 }
 if(request.method!=='POST')return response({error:'Usul noto‘g‘ri.'},405)
 if(Number(request.headers.get('content-length')??0)>4096)return response({error:'Xabar juda uzun.'},413)
 let body: Record<string,unknown>
 try{const raw=await request.text();if(raw.length>4096)return response({error:'Xabar juda uzun.'},413);const parsed=JSON.parse(raw);if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))throw Error();body=parsed}catch{return response({error:'Noto‘g‘ri so‘rov.'},400)}
 if(body.action==='send'){
  if(!room(body.room))return response({error:'Xona topilmadi.'},400)
  const text=validateChatText(body.text)
  if(!text)return response({error:'1–500 belgili matn yozing. Havola, telefon, foydalanuvchi nomi yoki boshqa aloqa ma’lumotini yubormang.'},400)
  const id=crypto.randomUUID(),alias='Bilimdon '+actor.owner.slice(0,8).toUpperCase()
  const saved=await db.prepare(`INSERT INTO community_messages(id,room,owner,alias,body,created_at)
    SELECT ?,?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM community_messages WHERE owner=? AND created_at>?)
    AND (SELECT COUNT(*) FROM community_messages WHERE owner=? AND created_at>?)<8`).bind(id,body.room,actor.owner,alias,text,now,actor.owner,now-4000,actor.owner,now-60000).run()
  if(!saved.meta.changes)return response({error:'Biroz kutib, qayta yuboring.'},429)
  return response({ok:true,id},201)
 }
 const id=body.id
 if(typeof id!=='string'||!(/^[a-f0-9-]{36}$/i.test(id)))return response({error:'Xabar topilmadi.'},400)
 const target=await db.prepare('SELECT owner FROM community_messages WHERE id=? AND created_at>=?').bind(id,now-week).first<{owner:string}>()
 if(!target)return response({error:'Xabar topilmadi.'},404)
 if(body.action==='remove'){
  if(target.owner!==actor.owner&&!actor.admin)return response({error:'Ruxsat yo‘q.'},403)
  await db.prepare("UPDATE community_messages SET hidden=1 WHERE id=?").bind(id).run()
  return response({ok:true})
 }
 if(target.owner===actor.owner)return response({error:'O‘z xabaringizni o‘chirish mumkin.'},400)
 if(body.action==='block'){
  await db.prepare('INSERT OR IGNORE INTO community_blocks(owner,blocked) VALUES(?,?)').bind(actor.owner,target.owner).run()
  return response({ok:true})
 }
 if(body.action==='report'){
  await db.batch([
   db.prepare('INSERT OR IGNORE INTO community_reports(message_id,reporter,created_at) VALUES(?,?,?)').bind(id,actor.owner,now),
   db.prepare('UPDATE community_messages SET hidden=1 WHERE id=? AND (SELECT COUNT(*) FROM community_reports WHERE message_id=?)>=2').bind(id,id)
  ])
  return response({ok:true})
 }
 return response({error:'Noto‘g‘ri amal.'},400)
}
