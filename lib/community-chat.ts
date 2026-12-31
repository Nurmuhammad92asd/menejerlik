// Shared education discussion rooms. Identity stays server-side; private rooms require a shared invite.
export const CHAT_ROOMS=['study','school','preschool','technical'] as const
type Room=typeof CHAT_ROOMS[number]
export const CHAT_STICKERS=['👏','🎉','👍','💡','📚','✅','🏆','😊','🤔','🙌','⭐','💯'] as const
type PrivateRoom={id:string;kind:'class'|'direct';title:string;owner:string;invite:string;meeting_url:string|null;meeting_at:number|null}
const roomId=(value:unknown):value is string=>typeof value==='string'&&/^r-[a-f0-9]{32}$/.test(value)
async function memberRoom(db:D1Database,id:string,owner:string){
 return db.prepare(`SELECT r.* FROM community_rooms r JOIN community_room_members m ON m.room_id=r.id WHERE r.id=? AND m.owner=? AND r.closed=0`).bind(id,owner).first<PrivateRoom>()
}
export function meetingLink(value:unknown){
 if(typeof value!=='string'||value.length>500)return null
 try{const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password||u.port)return null
 const host=u.hostname.toLowerCase()
 if((host==='zoom.us'||host.endsWith('.zoom.us'))&&/^\/j\/\d+(?:\/)?$/.test(u.pathname))return u.toString()
 if(host==='meet.google.com'&&/^\/[a-z]{3}-[a-z]{4}-[a-z]{3}\/?$/.test(u.pathname))return u.toString()
 return null
 }catch{return null}
}
type Actor={owner:string;admin:boolean}
const response=(body:unknown,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store'}})
const publicRoom=(value:unknown):value is Room=>typeof value==='string'&&(CHAT_ROOMS as readonly string[]).includes(value)
async function permittedRoom(db:D1Database,channel:unknown,owner:string){
 return publicRoom(channel)||(roomId(channel)&&!!await memberRoom(db,channel,owner))
}
const week=7*86400000
export function validateChatText(value:unknown,max=500){
 if(typeof value!=='string')return null
 const text=value.normalize('NFKC').replace(/[\p{Cf}\p{Cc}]/gu,' ').replace(/\s+/g,' ').trim()
 if(!text||text.length>max)return null
 // Refuse common off-platform contact methods, URLs and phone-like sequences.
 if(/\b[a-f0-9]{32}\b|@|https?:|www\.|(?:t|telegram|wa|bit)\.me|\b(?:telegram|whatsapp|instagram|telefon|nomer|lichka|shaxsiy raqam)\b|\b[\p{L}\d-]+\.(?:com|net|org|uz|ru|io|me)\b|(?:\d[\s().+-]*){7,}/iu.test(text))return null
 return text
}
export async function purgeCommunityChat(db:D1Database){
 const before=Date.now()-week
 // Remove reports first, then expired messages in one atomic batch.
 await db.batch([db.prepare('DELETE FROM community_reports WHERE message_id IN (SELECT id FROM community_messages WHERE created_at<?)').bind(before),db.prepare('DELETE FROM community_messages WHERE created_at<?').bind(before)])
}
type Row={id:string;room:string;alias:string;body:string;created_at:number;mine:number;reports?:number;kind?:string;attachment_name?:string|null}
function show(row:Row){return {id:row.id,room:row.room,alias:row.alias,body:row.body,at:row.created_at,mine:!!row.mine,reports:row.reports,kind:row.kind??'text',filename:row.attachment_name??null}}
export async function communityChatApi(request:Request,db:D1Database,actor:Actor|null){
 if(!actor)return response({error:'Chat uchun Telegram telefon raqamingizni tasdiqlang.'},401)
 const url=new URL(request.url),now=Date.now()
 if(request.method==='GET'){
  if(url.searchParams.get('view')==='rooms'){
   const rows=(await db.prepare(`SELECT r.id,r.kind,r.title,r.owner=? AS own,CASE WHEN r.owner=? THEN r.invite ELSE NULL END invite,r.meeting_url,r.meeting_at,
    (SELECT COUNT(*) FROM community_room_members n WHERE n.room_id=r.id) members
    FROM community_rooms r JOIN community_room_members m ON m.room_id=r.id WHERE m.owner=? AND r.closed=0 ORDER BY r.created_at DESC LIMIT 100`).bind(actor.owner,actor.owner,actor.owner).all()).results??[]
   return response({rooms:rows,admin:actor.admin})
  }
  if(url.searchParams.get('view')==='reports'){
   if(!actor.admin)return response({error:'Ruxsat yo‘q.'},403)
   const rows=(await db.prepare(`SELECT m.id,m.room,m.alias,m.body,m.created_at,m.kind,m.attachment_name,0 mine,COUNT(r.reporter) reports
     FROM community_messages m JOIN community_reports r ON r.message_id=m.id WHERE m.created_at>=? GROUP BY m.id ORDER BY reports DESC,m.created_at DESC LIMIT 50`).bind(now-week).all<Row>()).results??[]
   return response({items:rows.map(show),admin:true})
  }
  const channel=url.searchParams.get('room')??'study'
  if(!await permittedRoom(db,channel,actor.owner))return response({error:'Xona topilmadi yoki siz a’zo emassiz.'},403)
  const rows=(await db.prepare(`SELECT m.id,m.room,m.alias,m.body,m.created_at,m.kind,m.attachment_name,m.owner=? mine FROM community_messages m
    WHERE m.room=? AND m.created_at>=? AND m.hidden=0
    AND NOT EXISTS(SELECT 1 FROM community_blocks b WHERE b.owner=? AND b.blocked=m.owner)
    AND NOT EXISTS(SELECT 1 FROM community_reports r WHERE r.reporter=? AND r.message_id=m.id)
    ORDER BY m.created_at DESC,m.id DESC LIMIT 50`).bind(actor.owner,channel,now-week,actor.owner,actor.owner).all<Row>()).results??[]
  const detail=roomId(channel)?await memberRoom(db,channel,actor.owner):null
  return response({items:rows.reverse().map(show),admin:actor.admin,room:detail?{id:detail.id,title:detail.title,kind:detail.kind,own:detail.owner===actor.owner,invite:detail.owner===actor.owner?detail.invite:null,meetingUrl:detail.meeting_url,meetingAt:detail.meeting_at}:null})
 }
 if(request.method!=='POST')return response({error:'Usul noto‘g‘ri.'},405)
 if(Number(request.headers.get('content-length')??0)>16000)return response({error:'Xabar juda uzun.'},413)
 let body: Record<string,unknown>
 try{const raw=await request.text();if(raw.length>16000)return response({error:'Xabar juda uzun.'},413);const parsed=JSON.parse(raw);if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))throw Error();body=parsed}catch{return response({error:'Noto‘g‘ri so‘rov.'},400)}
 if(body.action==='create-room'){
  const kind=body.kind==='direct'?'direct':body.kind==='class'?'class':null
  const title=validateChatText(body.title)
  if(!kind||!title||title.length>60)return response({error:'Xona nomini 1–60 belgida yozing.'},400)
  const id='r-'+crypto.randomUUID().replace(/-/g,''),invite=crypto.randomUUID().replace(/-/g,'')
  const [created]=await db.batch([
    db.prepare(`INSERT INTO community_rooms(id,kind,title,owner,invite,created_at)
    SELECT ?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM community_rooms WHERE owner=? AND closed=0)<15`).bind(id,kind,title,actor.owner,invite,now,actor.owner),
    db.prepare('INSERT INTO community_room_members(room_id,owner,joined_at) SELECT id,?,? FROM community_rooms WHERE id=?').bind(actor.owner,now,id)
  ])
  if(!created.meta.changes)return response({error:'15 ta xona chegarasiga yetdingiz.'},429)
  return response({ok:true,id,invite},201)
 }
 if(body.action==='join-room'){
  const invite=typeof body.invite==='string'?body.invite.trim().toLowerCase():''
  if(!/^[a-f0-9]{32}$/.test(invite))return response({error:'Taklif kodini to‘g‘ri kiriting.'},400)
  const target=await db.prepare('SELECT * FROM community_rooms WHERE invite=? AND closed=0').bind(invite).first<PrivateRoom>()
  if(!target)return response({error:'Taklif kodi yaroqsiz.'},404)
  if(await memberRoom(db,target.id,actor.owner))return response({ok:true,id:target.id})
  const result=await db.prepare(`INSERT OR IGNORE INTO community_room_members(room_id,owner,joined_at)
   SELECT r.id,?,? FROM community_rooms r WHERE r.id=? AND r.closed=0
   AND (SELECT COUNT(*) FROM community_room_members m WHERE m.room_id=r.id)<CASE WHEN r.kind='direct' THEN 2 ELSE 100 END
   AND NOT EXISTS(SELECT 1 FROM community_blocks b WHERE (b.owner=r.owner AND b.blocked=?) OR (b.owner=? AND b.blocked=r.owner))
   AND (SELECT COUNT(*) FROM community_room_members m JOIN community_rooms x ON x.id=m.room_id WHERE m.owner=? AND x.closed=0)<100`).bind(actor.owner,now,target.id,actor.owner,actor.owner,actor.owner).run()
  if(!result.meta.changes)return response({error:'Xona to‘lgan yoki qo‘shilish cheklangan.'},409)
  return response({ok:true,id:target.id})
 }
 if(body.action==='leave-room'||body.action==='meeting'||body.action==='rotate-invite'){
  if(!roomId(body.room))return response({error:'Xona topilmadi.'},400)
  const target=await memberRoom(db,body.room,actor.owner)
  if(!target)return response({error:'Siz bu xonaga a’zo emassiz.'},403)
  if(body.action==='leave-room'){
   if(target.kind==='direct'||target.owner===actor.owner)await db.prepare('UPDATE community_rooms SET closed=1,meeting_url=NULL WHERE id=?').bind(target.id).run()
   else await db.prepare('DELETE FROM community_room_members WHERE room_id=? AND owner=?').bind(target.id,actor.owner).run()
   return response({ok:true})
  }
  if(target.owner!==actor.owner)return response({error:'Faqat xona egasi boshqaradi.'},403)
  if(body.action==='rotate-invite'){
   const invite=crypto.randomUUID().replace(/-/g,'')
   await db.prepare('UPDATE community_rooms SET invite=? WHERE id=?').bind(invite,target.id).run()
   return response({ok:true,invite})
  }
  if(target.kind!=='class')return response({error:'Video dars faqat sinf xonasiga qo‘shiladi.'},403)
  const url=body.url===''?null:meetingLink(body.url)
  if(body.url!==''&&!url)return response({error:'Zoom yoki Google Meet darsining haqiqiy HTTPS taklif havolasini kiriting.'},400)
  const at=body.at===null||body.at===''?null:Number(body.at)
  if(at!==null&&(!Number.isSafeInteger(at)||at<now-60000||at>now+90*86400000))return response({error:'Dars vaqtini 90 kun ichidan tanlang.'},400)
  await db.prepare('UPDATE community_rooms SET meeting_url=?,meeting_at=? WHERE id=? AND owner=?').bind(url,url?at:null,target.id,actor.owner).run()
  return response({ok:true})
 }
 if(body.action==='send'){
  if(!await permittedRoom(db,body.room,actor.owner))return response({error:'Xona topilmadi yoki siz a’zo emassiz.'},403)
  const sticker=body.kind==='sticker'&&typeof body.text==='string'&&(CHAT_STICKERS as readonly string[]).includes(body.text)
  const document=body.kind==='document'
  const fileName=document&&typeof body.filename==='string'&&/^[\p{L}\p{N} _.-]{1,75}\.txt$/iu.test(body.filename)?body.filename:null
  const text=sticker?String(body.text):document&&typeof body.text==='string'&&new TextEncoder().encode(body.text).length<=8192&&validateChatText(body.text,8192)?body.text.normalize('NFKC').replace(/[\p{Cf}\x00-\x08\x0B\x0C\x0E-\x1F]/gu,''):validateChatText(body.text)
  if(!text||body.kind==='sticker'&&!sticker||document&&!fileName)return response({error:'Xabarni tekshiring. TXT fayl 8 KB gacha; aloqa ma’lumotlari va havolalar taqiqlangan.'},400)
  const id=crypto.randomUUID(),alias='Bilimdon '+actor.owner.slice(0,8).toUpperCase()
  const saved=await db.prepare(`INSERT INTO community_messages(id,room,owner,alias,body,created_at,kind,attachment_name)
    SELECT ?,?,?,?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM community_messages WHERE owner=? AND created_at>?)
    AND (SELECT COUNT(*) FROM community_messages WHERE owner=? AND created_at>?)<8`).bind(id,body.room,actor.owner,alias,text,now,sticker?'sticker':document?'document':'text',fileName,actor.owner,now-4000,actor.owner,now-60000).run()
  if(!saved.meta.changes)return response({error:'Biroz kutib, qayta yuboring.'},429)
  return response({ok:true,id},201)
 }
 const id=body.id
 if(typeof id!=='string'||!(/^[a-f0-9-]{36}$/i.test(id)))return response({error:'Xabar topilmadi.'},400)
 const target=await db.prepare('SELECT owner,room FROM community_messages WHERE id=? AND created_at>=?').bind(id,now-week).first<{owner:string;room:string}>()
 if(!target||(!actor.admin&&!await permittedRoom(db,target.room,actor.owner)))return response({error:'Xabar topilmadi.'},404)
 if(body.action==='kick'){
  const current=roomId(target.room)?await memberRoom(db,target.room,actor.owner):null
  if(!current||current.kind!=='class'||current.owner!==actor.owner||target.owner===actor.owner)return response({error:'Faqat sinf egasi boshqa a’zoni chiqarishi mumkin.'},403)
  const invite=crypto.randomUUID().replace(/-/g,'')
  await db.batch([
   db.prepare('DELETE FROM community_room_members WHERE room_id=? AND owner=?').bind(current.id,target.owner),
   db.prepare('UPDATE community_rooms SET invite=? WHERE id=?').bind(invite,current.id)
  ])
  return response({ok:true})
 }
 if(body.action==='remove'){
  if(target.owner!==actor.owner&&!actor.admin){
   const member=roomId(target.room)?await memberRoom(db,target.room,actor.owner):null
   if(member?.kind!=='class'||member.owner!==actor.owner)return response({error:'Ruxsat yo‘q.'},403)
  }
  await db.prepare("UPDATE community_messages SET hidden=1 WHERE id=?").bind(id).run()
  return response({ok:true})
 }
 if(target.owner===actor.owner)return response({error:'O‘z xabaringizni o‘chirish mumkin.'},400)
 if(body.action==='block'){
  await db.prepare('INSERT OR IGNORE INTO community_blocks(owner,blocked) VALUES(?,?)').bind(actor.owner,target.owner).run()
  if(roomId(target.room)){const current=await memberRoom(db,target.room,actor.owner);if(current?.kind==='direct')await db.prepare('UPDATE community_rooms SET closed=1 WHERE id=?').bind(current.id).run()}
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
