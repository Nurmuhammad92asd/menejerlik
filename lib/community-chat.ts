// Shared education discussion rooms. Identity stays server-side; private rooms require a shared invite.
export const CHAT_ROOMS=['study','school','preschool','technical'] as const
type Room=typeof CHAT_ROOMS[number]
export const CHAT_STICKERS=["👏","🎉","👍","💡","📚","✅","🏆","😊","🤔","🙌","⭐","💯","😀","😄","😂","🥳","😍","😎","🤩","😉","😇","😅","😮","😴","📝","✏️","📖","📐","🔬","🧪","🧬","🌍","💻","🧮","🎓","🎨","🔥","🚀","💪","🎯","🥇","🏅","🌟","✨","🎁","💎","🤝","🫶","❤️","💙","💚","💛","❗","❓","💬","🔔","📌","⏰","📅","✔️","🌈","☀️","🌙","☁️","🌻","🌷","🍀","🌿","🐱","🐶","🦋","🐝","🧠","🧲","🔭","🧫","⚗️","🪐","🗺️","📊","📏","🔍","🧑‍🔬","🧑‍🏫","⚽","🏀","🏐","🎾","🏓","🏸","♟️","🥊","🏃","🚴","🏊","🤸","😆","😬","😌","😋","😜","🤗","😤","😢","😱","🙃","😺","🫡","🎈","🎊","🎂","🪄","🕊️","🌸","🌺","🍎","🍉","🍒","🍫","🧁"] as const
export const CHAT_REACTIONS=['👍','❤️','👏','🔥','😂','🤔','🎉','✅'] as const
type PrivateRoom={id:string;kind:'class'|'direct';title:string;owner:string;invite:string;meeting_url:string|null;meeting_at:number|null;announce_only:number;join_approval:number;images_allowed:number}
function normalizeInvite(value:unknown){if(typeof value!=='string')return '';const code=value.trim().toLowerCase();return /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(code)?code.replace(/-/g,''):code}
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
type Actor={owner:string;admin:boolean;notificationId?:string}
type NotifyKind='message'|'invite'|'accepted'|'meeting'
type Notify=(telegramId:string,kind:NotifyKind,room?:string)=>void
const response=(body:unknown,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store'}})
const publicRoom=(value:unknown):value is Room=>typeof value==='string'&&(CHAT_ROOMS as readonly string[]).includes(value)
async function permittedRoom(db:D1Database,channel:unknown,owner:string){
 return publicRoom(channel)||(roomId(channel)&&!!await memberRoom(db,channel,owner))
}
async function roomPinAllowed(db:D1Database,channel:unknown,actor:Actor){
 if(publicRoom(channel))return actor.admin
 if(!roomId(channel))return false
 const detail=await memberRoom(db,channel,actor.owner)
 return !!detail&&(detail.kind==='direct'||detail.owner===actor.owner||actor.admin)
}
const week=7*86400000,reviewRetention=30*86400000
const activityRetention=30*86400000
const MAX_VOICE_BYTES=128*1024
const MAX_IMAGE_BYTES=192*1024
const MAX_CHAT_BODY=270000
const VOICE_MIMES=['audio/webm','audio/ogg','audio/mp4'] as const
function voicePayload(data:unknown,mime:unknown,duration:unknown){
 if(typeof mime!=='string'||!(VOICE_MIMES as readonly string[]).includes(mime)||typeof data!=='string'||data.length>Math.ceil(MAX_VOICE_BYTES/3)*4||data.length%4!==0||!/^[A-Za-z0-9+/]+={0,2}$/.test(data)||typeof duration!=='number'||!Number.isFinite(duration)||duration<1||duration>20)return null
 try{const raw=atob(data);if(raw.length<16||raw.length>MAX_VOICE_BYTES)return null;const valid=mime==='audio/webm'?raw.charCodeAt(0)===0x1a&&raw.charCodeAt(1)===0x45&&raw.charCodeAt(2)===0xdf&&raw.charCodeAt(3)===0xa3:mime==='audio/ogg'?raw.slice(0,4)==='OggS':raw.slice(4,8)==='ftyp';return valid?{data,mime,duration:Math.ceil(duration)}:null}catch{return null}
}
function imagePayload(data:unknown){
 if(typeof data!=='string'||data.length>Math.ceil(MAX_IMAGE_BYTES/3)*4||data.length%4!==0||!/^[A-Za-z0-9+/]+={0,2}$/.test(data))return null
 try{const raw=atob(data),b=(i:number)=>raw.charCodeAt(i)
  if(raw.length<40||raw.length>MAX_IMAGE_BYTES||b(0)!==255||b(1)!==216||b(raw.length-2)!==255||b(raw.length-1)!==217)return null
  let i=2,width=0,height=0
  while(i<raw.length-2){if(b(i++)!==255)return null;while(b(i)===255)i++;const marker=b(i++),len=b(i)*256+b(i+1)
   if(!Number.isFinite(len)||len<2||i+len>raw.length-2)return null
   if(marker===0xe0){if(len!==16||raw.slice(i+2,i+7)!=='JFIF\x00'||b(i+14)!==0||b(i+15)!==0)return null}
   else if(marker===0xe2){if(len>8192||raw.slice(i+2,i+14)!=='ICC_PROFILE\x00')return null}
   else if(marker>=0xe0&&marker<=0xef||marker===0xfe)return null
   if(marker===0xc0||marker===0xc2){if(len<8||b(i+2)!==8)return null;height=b(i+3)*256+b(i+4);width=b(i+5)*256+b(i+6);if(width<1||height<1||width>1280||height>1280)return null}
   if(marker===0xda){
    if(!width||!height||len<6)return null
    i+=len
    while(i<raw.length-2){if(b(i)!==255){i++;continue}let j=i+1;while(b(j)===255)j++;if(b(j)===0||(b(j)>=0xd0&&b(j)<=0xd7)){i=j+1;continue}break}
    if(i===raw.length-2&&b(i)===255&&b(i+1)===217)return {data,width,height}
    continue
   }
   i+=len
  }
  return null
 }catch{return null}
}
const reportReasons=['spam','abuse','unsafe','personal-info','other'] as const
const aliasFor=(owner:string)=>'Bilimdon '+owner.slice(0,8).toUpperCase()
async function suspension(db:D1Database,owner:string,now:number){return (await db.prepare('SELECT until_at FROM community_chat_suspensions WHERE owner=? AND until_at>?').bind(owner,now).first<{until_at:number}>())?.until_at??null}
async function directBlocked(db:D1Database,channel:unknown,owner:string){
 if(!roomId(channel))return false
 const result=await db.prepare(`SELECT 1 blocked FROM community_rooms r JOIN community_room_members m ON m.room_id=r.id JOIN community_contact_settings s ON ((s.owner=? AND s.target=m.owner) OR (s.owner=m.owner AND s.target=?)) WHERE r.id=? AND r.kind='direct' AND m.owner<>? AND s.mode='block' LIMIT 1`).bind(owner,owner,channel,owner).first()
 return !!result
}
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
 // Preserve pending reports for up to 30 days; ordinary chat history stays seven days.
 const expired="created_at<? AND (created_at<? OR NOT EXISTS(SELECT 1 FROM community_report_tickets t WHERE t.message_id=community_messages.id AND t.status='pending'))"
 await db.batch([
  db.prepare('DELETE FROM community_reports WHERE message_id IN (SELECT id FROM community_messages WHERE '+expired+')').bind(before,Date.now()-reviewRetention),
  db.prepare('DELETE FROM community_messages WHERE '+expired).bind(before,Date.now()-reviewRetention),
  db.prepare('DELETE FROM community_report_tickets WHERE NOT EXISTS(SELECT 1 FROM community_messages m WHERE m.id=community_report_tickets.message_id)'),
  db.prepare("UPDATE community_report_receipts SET status='expired',updated_at=? WHERE status='pending' AND NOT EXISTS(SELECT 1 FROM community_report_tickets t WHERE t.message_id=community_report_receipts.message_id)").bind(Date.now()),
  db.prepare('DELETE FROM community_report_receipts WHERE updated_at<?').bind(Date.now()-reviewRetention),
  db.prepare('DELETE FROM community_chat_suspensions WHERE until_at<=?').bind(Date.now()),
  db.prepare("DELETE FROM community_voice_clips WHERE NOT EXISTS(SELECT 1 FROM community_messages m WHERE m.id=community_voice_clips.message_id AND (m.hidden=0 OR EXISTS(SELECT 1 FROM community_report_tickets t WHERE t.message_id=m.id AND t.status='pending')))"),
  db.prepare("DELETE FROM community_image_clips WHERE NOT EXISTS(SELECT 1 FROM community_messages m WHERE m.id=community_image_clips.message_id AND (m.hidden=0 OR EXISTS(SELECT 1 FROM community_report_tickets t WHERE t.message_id=m.id AND t.status='pending')))"),
  db.prepare('DELETE FROM community_message_reactions WHERE NOT EXISTS(SELECT 1 FROM community_messages m WHERE m.id=community_message_reactions.message_id AND m.hidden=0 AND m.created_at>=?)').bind(before),
  db.prepare("DELETE FROM community_intro_requests WHERE status<>'accepted' AND updated_at<?").bind(Date.now()-30*86400000),
  db.prepare("UPDATE community_class_join_requests SET status='expired',updated_at=? WHERE status='pending' AND (created_at<? OR NOT EXISTS(SELECT 1 FROM community_rooms r WHERE r.id=community_class_join_requests.room AND r.closed=0))").bind(Date.now(),before),
  db.prepare("DELETE FROM community_class_join_requests WHERE status<>'pending' AND updated_at<?").bind(Date.now()-reviewRetention),
  db.prepare("DELETE FROM community_direct_meetings WHERE expires_at<? OR NOT EXISTS(SELECT 1 FROM community_rooms r WHERE r.id=community_direct_meetings.room AND r.closed=0)").bind(Date.now()-86400000),
  db.prepare("DELETE FROM community_class_board WHERE NOT EXISTS(SELECT 1 FROM community_messages m JOIN community_rooms r ON r.id=m.room WHERE m.id=community_class_board.message_id AND m.room=community_class_board.room AND r.closed=0 AND m.hidden=0 AND m.created_at>=?)").bind(before),
  db.prepare('DELETE FROM community_typing WHERE expires_at<=?').bind(Date.now()),
  db.prepare('DELETE FROM community_room_favorites WHERE room NOT IN (\'study\',\'school\',\'preschool\',\'technical\') AND NOT EXISTS(SELECT 1 FROM community_room_members m JOIN community_rooms r ON r.id=m.room_id WHERE m.owner=community_room_favorites.owner AND m.room_id=community_room_favorites.room AND r.closed=0)'),
  db.prepare('DELETE FROM community_room_archive WHERE room NOT IN (\'study\',\'school\',\'preschool\',\'technical\') AND NOT EXISTS(SELECT 1 FROM community_room_members m JOIN community_rooms r ON r.id=m.room_id WHERE m.owner=community_room_archive.owner AND m.room_id=community_room_archive.room AND r.closed=0)'),
  db.prepare('DELETE FROM community_room_reminders WHERE room NOT IN (\'study\',\'school\',\'preschool\',\'technical\') AND NOT EXISTS(SELECT 1 FROM community_room_members m JOIN community_rooms r ON r.id=m.room_id WHERE m.owner=community_room_reminders.owner AND m.room_id=community_room_reminders.room AND r.closed=0)'),
  db.prepare('DELETE FROM community_activity_responses WHERE activity_id IN (SELECT a.id FROM community_class_activities a LEFT JOIN community_rooms r ON r.id=a.room WHERE a.created_at<? OR r.closed=1 OR r.id IS NULL)').bind(Date.now()-activityRetention),
  db.prepare('DELETE FROM community_class_activities WHERE created_at<? OR room IN (SELECT id FROM community_rooms WHERE closed=1) OR NOT EXISTS(SELECT 1 FROM community_rooms r WHERE r.id=community_class_activities.room)').bind(Date.now()-activityRetention),
  db.prepare('DELETE FROM community_saved_messages WHERE NOT EXISTS(SELECT 1 FROM community_messages m WHERE m.id=community_saved_messages.message_id AND m.hidden=0 AND m.created_at>=?)').bind(before),
  db.prepare('DELETE FROM community_room_pins WHERE NOT EXISTS(SELECT 1 FROM community_messages m WHERE m.id=community_room_pins.message_id AND m.hidden=0 AND m.created_at>=?)').bind(before)
 ])
}
type Row={forwarded?:number;id:string;room:string;alias:string;body:string;created_at:number;mine:number;reports?:number;kind?:string;attachment_name?:string|null;report_status?:string|null;reasons?:string|null;reply_id?:string|null;reply_alias?:string|null;reply_body?:string|null;reply_kind?:string|null;edited_at?:number|null;reaction_json?:string|null;saved?:number}
function show(row:Row){return {forwarded:!!row.forwarded,id:row.id,room:row.room,alias:row.alias,body:row.body,at:row.created_at,mine:!!row.mine,reports:row.reports,kind:row.kind??'text',filename:row.attachment_name??null,reportStatus:row.report_status??null,reasons:row.reasons??null,editedAt:row.edited_at??null,saved:!!row.saved,reactions:row.reaction_json?JSON.parse(row.reaction_json):[],reply:row.reply_id?{id:row.reply_id,alias:row.reply_alias,body:row.reply_body,kind:row.reply_kind}:null}}
function blockCleanup(db:D1Database,owner:string,target:string,now:number){
 const rooms="SELECT r.id FROM community_rooms r JOIN community_room_members m1 ON m1.room_id=r.id AND m1.owner=? JOIN community_room_members m2 ON m2.room_id=r.id AND m2.owner=? WHERE r.kind='direct' AND r.closed=0"
 return [
  db.prepare("UPDATE community_intro_requests SET status='cancelled',updated_at=? WHERE pair=? AND status='pending'").bind(now,[owner,target].sort().join(':')),
  db.prepare("UPDATE community_room_members SET voice_enabled=0,image_enabled=0,meeting_enabled=0 WHERE owner=? AND room_id IN ("+rooms+")").bind(owner,owner,target),
  db.prepare("UPDATE community_direct_meetings SET status='cancelled',updated_at=? WHERE status IN ('pending','accepted') AND room IN ("+rooms+")").bind(now,owner,target)
 ]
}
async function notifyChat(db:D1Database,recipient:string,sender:string,kind:NotifyKind,now:number,notify?:Notify,room?:string){
 if(!notify||recipient===sender)return
 try{
  const route=await db.prepare(`SELECT telegram_id FROM community_chat_notifications n WHERE n.owner=? AND n.enabled=1 AND NOT EXISTS(SELECT 1 FROM community_contact_settings c WHERE (c.owner=? AND c.target=?) OR (c.owner=? AND c.target=? AND c.mode='block'))`).bind(recipient,recipient,sender,sender,recipient).first<{telegram_id:string}>()
  if(!route||!/^\d{1,16}$/.test(route.telegram_id))return
  if(room){const member=await db.prepare('SELECT notification_muted FROM community_room_members WHERE room_id=? AND owner=?').bind(room,recipient).first<{notification_muted:number}>();if(!member||member.notification_muted)return}
  const minute=Math.floor((now+5*3600000)/60000)%1440
  const claimed=await db.prepare(`UPDATE community_chat_notifications SET last_sent_at=? WHERE owner=? AND enabled=1 AND last_sent_at<=?
    AND NOT (quiet_start IS NOT NULL AND quiet_end IS NOT NULL AND ((quiet_start<quiet_end AND ?>=quiet_start AND ?<quiet_end) OR (quiet_start>quiet_end AND (?>=quiet_start OR ?<quiet_end))))`).bind(now,recipient,now-180000,minute,minute,minute,minute).run()
  if(claimed.meta.changes)notify(route.telegram_id,kind,room)
 }catch{ /* notification is best-effort; never fail the chat action */ }
}
export async function communityChatApi(request:Request,db:D1Database,actor:Actor|null,onNewReport?:()=>void,onNotify?:Notify){
 if(!actor)return response({error:'Chat uchun Telegram telefon raqamingizni tasdiqlang.'},401)
 const url=new URL(request.url),now=Date.now()
 if(request.method==='GET'){
  if(url.searchParams.get('view')==='image'){
   const id=url.searchParams.get('id')
   if(typeof id!=='string'||!(/^[a-f0-9-]{36}$/i.test(id)))return response({error:'Rasm topilmadi.'},404)
   const row=await db.prepare("SELECT m.owner,m.room,m.hidden,m.created_at,v.data FROM community_messages m JOIN community_image_clips v ON v.message_id=m.id WHERE m.id=? AND m.kind='image'").bind(id).first<{owner:string;room:string;hidden:number;created_at:number;data:string}>()
   if(!row)return response({error:'Rasm topilmadi.'},404)
   const memberAccess=!row.hidden&&row.created_at>=now-week&&await permittedRoom(db,row.room,actor.owner)&&!await db.prepare('SELECT 1 FROM community_contact_settings WHERE owner=? AND target=?').bind(actor.owner,row.owner).first()
   const reportAccess=actor.admin&&row.created_at>=now-reviewRetention&&!!await db.prepare("SELECT 1 FROM community_report_tickets WHERE message_id=? AND status='pending'").bind(id).first()
   if(!memberAccess&&!reportAccess)return response({error:'Rasm topilmadi.'},404)
   return new Response(Uint8Array.from(atob(row.data),c=>c.charCodeAt(0)),{headers:{'Content-Type':'image/jpeg','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Content-Disposition':'inline'}})
  }
  if(url.searchParams.get('view')==='voice'){
   const id=url.searchParams.get('id')
   if(typeof id!=='string'||!(/^[a-f0-9-]{36}$/i.test(id)))return response({error:'Ovozli xabar topilmadi.'},404)
   const row=await db.prepare(`SELECT m.owner,m.room,m.hidden,m.created_at,v.mime,v.data FROM community_messages m JOIN community_voice_clips v ON v.message_id=m.id WHERE m.id=? AND m.kind='voice'`).bind(id).first<{owner:string;room:string;hidden:number;created_at:number;mime:string;data:string}>()
   if(!row)return response({error:'Ovozli xabar topilmadi.'},404)
   const memberAccess=!row.hidden&&row.created_at>=now-week&&await permittedRoom(db,row.room,actor.owner)&&!await db.prepare('SELECT 1 FROM community_contact_settings WHERE owner=? AND target=?').bind(actor.owner,row.owner).first()
   const reportAccess=actor.admin&&row.created_at>=now-reviewRetention&&!!await db.prepare("SELECT 1 FROM community_report_tickets WHERE message_id=? AND status='pending'").bind(id).first()
   if(!memberAccess&&!reportAccess)return response({error:'Ovozli xabar topilmadi.'},404)
   return new Response(Uint8Array.from(atob(row.data),c=>c.charCodeAt(0)),{headers:{'Content-Type':row.mime,'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Content-Disposition':'inline'}})
  }
  if(url.searchParams.get('view')==='notification-settings'){
   const row=await db.prepare('SELECT enabled,quiet_start,quiet_end FROM community_chat_notifications WHERE owner=?').bind(actor.owner).first<{enabled:number;quiet_start:number|null;quiet_end:number|null}>()
   return response({enabled:!!row?.enabled,quietStart:row?.quiet_start??null,quietEnd:row?.quiet_end??null})
  }
  if(url.searchParams.get('view')==='class-board'){
   const id=url.searchParams.get('room'),detail=roomId(id)?await memberRoom(db,id,actor.owner):null
   if(!detail||detail.kind!=='class')return response({error:'Sinf doskasiga a’zo bo‘lish kerak.'},403)
   const rows=(await db.prepare(`SELECT m.id,m.room,COALESCE(n.display_name,d.alias,m.alias) alias,m.body,m.created_at,m.kind,m.forwarded,m.attachment_name,m.owner=? mine,b.category,b.created_at board_at
      FROM community_class_board b JOIN community_messages m ON m.id=b.message_id AND m.room=b.room LEFT JOIN community_room_members n ON n.room_id=m.room AND n.owner=m.owner LEFT JOIN community_discovery d ON d.owner=m.owner
      WHERE b.room=? AND m.hidden=0 AND m.created_at>=? AND NOT EXISTS(SELECT 1 FROM community_contact_settings c WHERE c.owner=? AND c.target=m.owner)
      ORDER BY b.created_at DESC,b.message_id DESC LIMIT 12`).bind(actor.owner,id,now-week,actor.owner).all<Row&{category:string;board_at:number}>()).results??[]
   return response({items:rows.map(row=>({...show(row),category:row.category,boardAt:row.board_at})),canManage:detail.owner===actor.owner})
  }
  if(url.searchParams.get('view')==='class-join-requests'){
   const room=url.searchParams.get('room')
   if(room){const detail=roomId(room)?await memberRoom(db,room,actor.owner):null
    if(!detail||detail.kind!=='class'||detail.owner!==actor.owner)return response({error:'Faqat sinf egasi so‘rovlarni ko‘radi.'},403)
    const items=(await db.prepare(`SELECT j.id,j.status,j.created_at at,COALESCE(d.alias,'Bilimdon '||UPPER(SUBSTR(j.requester,1,8))) alias FROM community_class_join_requests j LEFT JOIN community_discovery d ON d.owner=j.requester WHERE j.room=? AND j.status='pending' AND j.created_at>=? ORDER BY j.created_at ASC LIMIT 100`).bind(room,now-week).all()).results??[]
    return response({items})
   }
   const items=(await db.prepare(`SELECT j.id,r.title,CASE WHEN j.status='pending' AND (j.created_at<? OR r.closed=1) THEN 'expired' ELSE j.status END status,j.created_at at,CASE WHEN r.closed=0 AND EXISTS(SELECT 1 FROM community_room_members m WHERE m.room_id=r.id AND m.owner=j.requester) THEN r.id ELSE NULL END room FROM community_class_join_requests j JOIN community_rooms r ON r.id=j.room WHERE j.requester=? AND j.updated_at>=? ORDER BY j.updated_at DESC LIMIT 100`).bind(now-week,actor.owner,now-reviewRetention).all()).results??[]
   return response({items})
  }
  if(url.searchParams.get('view')==='profile-card'){
   const message=url.searchParams.get('message'),token=url.searchParams.get('token')
   let target:{owner:string;alias:string;displayAlias:string}|null=null
   if(message&&/^[a-f0-9-]{36}$/i.test(message)){
    const row=await db.prepare(`SELECT m.owner,m.room,COALESCE(d.alias,m.alias) alias,COALESCE(n.display_name,d.alias,m.alias) displayAlias
      FROM community_messages m LEFT JOIN community_discovery d ON d.owner=m.owner LEFT JOIN community_room_members n ON n.room_id=m.room AND n.owner=m.owner
      WHERE m.id=? AND m.hidden=0 AND m.created_at>=? AND NOT EXISTS(SELECT 1 FROM community_contact_settings c WHERE c.owner=? AND c.target=m.owner)`).bind(message,now-week,actor.owner).first<{owner:string;room:string;alias:string;displayAlias:string}>()
    if(row&&await permittedRoom(db,row.room,actor.owner))target=row
   }else if(token&&/^[a-f0-9]{32}$/i.test(token)){
    target=await db.prepare('SELECT owner,alias,alias displayAlias FROM community_discovery d WHERE token=? AND enabled=1 AND NOT EXISTS(SELECT 1 FROM community_contact_settings c WHERE (c.owner=? AND c.target=d.owner) OR (c.mode=\'block\' AND c.owner=d.owner AND c.target=?))').bind(token,actor.owner,actor.owner).first<{owner:string;alias:string;displayAlias:string}>()
   }
   if(!target||target.owner===actor.owner)return response({error:'Profil mavjud emas.'},404)
   const blocked=!!await db.prepare("SELECT 1 FROM community_contact_settings WHERE mode='block' AND ((owner=? AND target=?) OR (owner=? AND target=?))").bind(actor.owner,target.owner,target.owner,actor.owner).first()
   const direct=blocked?null:await db.prepare("SELECT r.id FROM community_rooms r JOIN community_room_members a ON a.room_id=r.id AND a.owner=? JOIN community_room_members b ON b.room_id=r.id AND b.owner=? WHERE r.kind='direct' AND r.closed=0 ORDER BY r.created_at DESC LIMIT 1").bind(actor.owner,target.owner).first<{id:string}>()
   const profile=blocked||direct?null:await db.prepare('SELECT token FROM community_discovery WHERE owner=? AND enabled=1').bind(target.owner).first<{token:string}>()
   return response({profile:{alias:target.alias,displayAlias:target.displayAlias,directRoom:direct?.id??null,contactToken:profile?.token??null}})
  }
  if(url.searchParams.get('view')==='people'){
   const q=(url.searchParams.get('q')??'').trim().slice(0,40),offset=Math.max(0,Math.min(3000,Math.floor(Number(url.searchParams.get('offset'))||0)))
   const mine=await db.prepare('SELECT alias,enabled FROM community_discovery WHERE owner=?').bind(actor.owner).first<{alias:string;enabled:number}>()
   const rows=(await db.prepare(`SELECT d.token,d.alias FROM community_discovery d WHERE d.enabled=1 AND d.owner<>? AND (?='' OR instr(lower(d.alias),lower(?))>0)
    AND NOT EXISTS(SELECT 1 FROM community_contact_settings c WHERE c.mode='block' AND ((c.owner=? AND c.target=d.owner) OR (c.owner=d.owner AND c.target=?)))
    ORDER BY d.alias,d.token LIMIT 31 OFFSET ?`).bind(actor.owner,q,q,actor.owner,actor.owner,offset).all<{token:string;alias:string}>()).results??[]
   return response({profile:{alias:mine?.alias??aliasFor(actor.owner),enabled:!!mine?.enabled},items:rows.slice(0,30),nextOffset:rows.length>30?offset+30:null})
  }
  if(url.searchParams.get('view')==='requests'){
   const rows=(await db.prepare(`SELECT r.id,CASE WHEN r.status='pending' AND r.created_at<? THEN 'expired' ELSE r.status END status,r.created_at at,r.sender=? outgoing,COALESCE(d.alias,'Bilimdon '||UPPER(SUBSTR(CASE WHEN r.sender=? THEN r.recipient ELSE r.sender END,1,8))) alias,CASE WHEN x.closed=0 THEN r.room ELSE NULL END room
    FROM community_intro_requests r LEFT JOIN community_discovery d ON d.owner=CASE WHEN r.sender=? THEN r.recipient ELSE r.sender END LEFT JOIN community_rooms x ON x.id=r.room
    WHERE (r.sender=? OR r.recipient=?) AND (r.status='accepted' OR r.updated_at>=?) ORDER BY (r.status='pending' AND r.created_at>=?) DESC,r.updated_at DESC LIMIT 100`).bind(now-week,actor.owner,actor.owner,actor.owner,actor.owner,actor.owner,now-30*86400000,now-week).all()).results??[]
   return response({items:rows})
  }
  if(url.searchParams.get('view')==='typing'){
   const id=url.searchParams.get('room'),detail=roomId(id)?await memberRoom(db,id,actor.owner):null
   if(!detail)return response({error:'Xona topilmadi.'},403)
   if(await directBlocked(db,id,actor.owner))return response({names:[]})
   const rows=(await db.prepare(`SELECT COALESCE(m.display_name,(SELECT d.alias FROM community_discovery d WHERE d.owner=t.owner),'Bilimdon '||UPPER(SUBSTR(t.owner,1,8))) alias FROM community_typing t JOIN community_room_members m ON m.room_id=t.room AND m.owner=t.owner WHERE t.room=? AND t.owner<>? AND t.expires_at>? AND m.typing_enabled=1 AND NOT EXISTS(SELECT 1 FROM community_contact_settings c WHERE (c.owner=? AND c.target=t.owner) OR (c.owner=t.owner AND c.target=?)) ORDER BY t.expires_at DESC LIMIT 3`).bind(id,actor.owner,now,actor.owner,actor.owner).all<{alias:string}>()).results??[]
   return response({names:rows.map(r=>r.alias)})
  }
  if(url.searchParams.get('view')==='class-agenda'){
   // Only current, non-closed class memberships. No answers, feedback, identities or meeting URLs leave their room.
   const activities=(await db.prepare(`SELECT a.id,a.room,a.kind,a.title,a.created_at,a.due_at,a.closed,r.title room_title,r.owner=? own,
     CASE WHEN v.owner IS NOT NULL THEN 1 ELSE 0 END completed,v.score,
     CASE WHEN r.owner=? THEN (SELECT COUNT(*) FROM community_activity_responses x JOIN community_room_members m2 ON m2.room_id=r.id AND m2.owner=x.owner WHERE x.activity_id=a.id) ELSE NULL END response_count
     FROM community_class_activities a JOIN community_rooms r ON r.id=a.room AND r.kind='class' AND r.closed=0
     JOIN community_room_members m ON m.room_id=r.id AND m.owner=?
     LEFT JOIN community_activity_responses v ON v.activity_id=a.id AND v.owner=?
     WHERE a.created_at>=?
     ORDER BY CASE WHEN a.closed=1 OR a.due_at<=? OR v.owner IS NOT NULL THEN 1 ELSE 0 END ASC,COALESCE(a.due_at,9223372036854775807),a.created_at DESC,a.id LIMIT 101`)
     .bind(actor.owner,actor.owner,actor.owner,actor.owner,now-activityRetention,now).all<{id:string;room:string;kind:'assignment'|'poll';title:string;created_at:number;due_at:number|null;closed:number;room_title:string;own:number;completed:number;score:number|null;response_count:number|null}>()).results??[]
   const meetings=(await db.prepare(`SELECT r.id room,r.title room_title,r.meeting_at due_at,r.owner=? own FROM community_rooms r JOIN community_room_members m ON m.room_id=r.id AND m.owner=?
     WHERE r.kind='class' AND r.closed=0 AND r.meeting_url IS NOT NULL AND r.meeting_at IS NOT NULL AND r.meeting_at>=? AND r.meeting_at<=?
     ORDER BY r.meeting_at,r.id LIMIT 101`).bind(actor.owner,actor.owner,now-3600000,now+activityRetention).all<{room:string;room_title:string;due_at:number;own:number}>()).results??[]
   return response({limited:activities.length>100||meetings.length>100,items:[...activities.slice(0,100).map(a=>({id:a.id,room:a.room,kind:a.kind,title:a.title,roomTitle:a.room_title,dueAt:a.due_at,createdAt:a.created_at,closed:!!a.closed||!!a.due_at&&a.due_at<=now,completed:!!a.completed,own:!!a.own,score:a.score,responseCount:a.response_count})),...meetings.slice(0,100).map(m=>({id:'meeting-'+m.room,room:m.room,kind:'meeting',title:'Video dars',roomTitle:m.room_title,dueAt:m.due_at,createdAt:m.due_at,closed:false,completed:false,own:!!m.own,score:null,responseCount:null}))]})
  }
  if(url.searchParams.get('view')==='activities'){
   const id=url.searchParams.get('room'),detail=roomId(id)?await memberRoom(db,id,actor.owner):null
   if(!detail||detail.kind!=='class')return response({error:'Sinf xonasiga a’zo bo‘lish kerak.'},403)
   const rows=(await db.prepare(`SELECT a.id,a.kind,a.title,a.options,a.created_at,a.due_at,a.closed,
    (SELECT choice FROM community_activity_responses v WHERE v.activity_id=a.id AND v.owner=?) my_choice,
    (SELECT answer FROM community_activity_responses v WHERE v.activity_id=a.id AND v.owner=?) my_answer,
    (SELECT score FROM community_activity_responses v WHERE v.activity_id=a.id AND v.owner=?) my_score,
    (SELECT feedback FROM community_activity_responses v WHERE v.activity_id=a.id AND v.owner=?) my_feedback,
    (SELECT json_group_array(json_object('choice',choice,'count',n)) FROM (SELECT choice,COUNT(*) n FROM community_activity_responses v JOIN community_room_members m ON m.owner=v.owner AND m.room_id=a.room WHERE v.activity_id=a.id AND choice IS NOT NULL GROUP BY choice)) counts,
    (SELECT COUNT(*) FROM community_activity_responses v JOIN community_room_members m ON m.owner=v.owner AND m.room_id=a.room WHERE v.activity_id=a.id) total
    FROM community_class_activities a WHERE a.room=? AND a.created_at>=? ORDER BY a.created_at DESC LIMIT 30`) .bind(actor.owner,actor.owner,actor.owner,actor.owner,id,now-activityRetention).all<{id:string;kind:'poll'|'assignment';title:string;options:string|null;created_at:number;due_at:number|null;closed:number;my_choice:number|null;my_answer:string|null;my_score:number|null;my_feedback:string|null;counts:string;total:number}>()).results??[]
   return response({own:detail.owner===actor.owner,items:rows.map(a=>({id:a.id,kind:a.kind,title:a.title,options:a.options?JSON.parse(a.options):[],createdAt:a.created_at,dueAt:a.due_at,closed:!!a.closed||!!a.due_at&&a.due_at<=now,myChoice:a.my_choice,myAnswer:a.my_answer,myScore:a.my_score,myFeedback:a.my_feedback,counts:JSON.parse(a.counts||'[]'),total:a.total}))})
  }
  if(url.searchParams.get('view')==='submissions'){
   const id=url.searchParams.get('room'),activity=url.searchParams.get('activity'),detail=roomId(id)?await memberRoom(db,id,actor.owner):null
   if(!detail||detail.kind!=='class'||detail.owner!==actor.owner)return response({error:'Faqat sinf egasi javoblarni ko‘radi.'},403)
   const rows=(await db.prepare(`SELECT COALESCE(m.display_name,(SELECT d.alias FROM community_discovery d WHERE d.owner=v.owner),'Bilimdon '||UPPER(SUBSTR(v.owner,1,8))) alias,v.answer,v.updated_at at,m.member_token token,v.score,v.feedback FROM community_activity_responses v JOIN community_class_activities a ON a.id=v.activity_id JOIN community_room_members m ON m.room_id=a.room AND m.owner=v.owner WHERE a.room=? AND a.id=? AND a.kind='assignment' AND a.created_at>=? ORDER BY v.updated_at DESC LIMIT 100`).bind(id,activity,now-activityRetention).all()).results??[]
   return response({items:rows})
  }
  if(url.searchParams.get('view')==='global-search'){
   const search=(url.searchParams.get('q')??'').normalize('NFKC').trim(),rawBefore=url.searchParams.get('before'),cursor=rawBefore?.match(/^(\d{1,15}):([a-f0-9-]{36})$/i)
   const kind=url.searchParams.get('kind')??'all'
   if(!['all','text','document','voice','sticker','image'].includes(kind)||search.length>100||(!search&&kind==='all')||rawBefore&&!cursor)return response({error:'Qidiruv so‘rovini tekshiring.'},400)
   const beforeAt=cursor?Number(cursor[1]):now+1,beforeId=cursor?.[2]??'ffffffff-ffff-ffff-ffff-ffffffffffff'
   const rows=(await db.prepare(`SELECT m.id,m.room,COALESCE((SELECT n.display_name FROM community_room_members n WHERE n.room_id=m.room AND n.owner=m.owner),(SELECT d.alias FROM community_discovery d WHERE d.owner=m.owner),m.alias) alias,m.body,m.created_at,m.kind,m.forwarded,m.attachment_name,m.edited_at,m.owner=? mine
     FROM community_messages m WHERE m.hidden=0 AND m.created_at>=?
     AND (m.room IN ('study','school','preschool','technical') OR EXISTS(SELECT 1 FROM community_room_members n JOIN community_rooms r ON r.id=n.room_id WHERE n.owner=? AND n.room_id=m.room AND r.closed=0))
     AND NOT EXISTS(SELECT 1 FROM community_contact_settings c WHERE c.owner=? AND c.target=m.owner)
     AND (m.created_at<? OR (m.created_at=? AND m.id<?))
     AND (?='all' OR m.kind=?)
     AND (?='' OR instr(lower(m.body),lower(?))>0 OR instr(lower(COALESCE(m.attachment_name,'')),lower(?))>0)
     ORDER BY m.created_at DESC,m.id DESC LIMIT 31`).bind(actor.owner,now-week,actor.owner,actor.owner,beforeAt,beforeAt,beforeId,kind,kind,search,search,search).all<Row>()).results??[]
   const page=rows.slice(0,30),last=page.at(-1)
   return response({items:page.map(show),nextCursor:rows.length>30&&last?last.created_at+':'+last.id:null})
  }
  if(url.searchParams.get('view')==='saved'){
   const rows=(await db.prepare(`SELECT m.id,m.room,COALESCE((SELECT n.display_name FROM community_room_members n WHERE n.room_id=m.room AND n.owner=m.owner),(SELECT d.alias FROM community_discovery d WHERE d.owner=m.owner),m.alias) alias,m.body,m.created_at,m.kind,m.forwarded,m.attachment_name,m.edited_at,m.owner=? mine,1 saved,s.note personal_note
     FROM community_saved_messages s JOIN community_messages m ON m.id=s.message_id
     WHERE s.owner=? AND m.hidden=0 AND m.created_at>=? AND (m.room IN ('study','school','preschool','technical') OR EXISTS(SELECT 1 FROM community_room_members n JOIN community_rooms r ON r.id=n.room_id WHERE n.owner=? AND n.room_id=m.room AND r.closed=0))
     AND NOT EXISTS(SELECT 1 FROM community_contact_settings c WHERE c.owner=? AND c.target=m.owner)
     ORDER BY s.saved_at DESC LIMIT 200`).bind(actor.owner,actor.owner,now-week,actor.owner,actor.owner).all<Row&{personal_note:string|null}>()).results??[]
   return response({items:rows.map(row=>({...show(row),personalNote:row.personal_note??''}))})
  }
  if(url.searchParams.get('view')==='members'){
   const id=url.searchParams.get('room')
   const detail=roomId(id)?await memberRoom(db,id,actor.owner):null
   if(!detail)return response({error:'Xonaga a’zo emassiz.'},403)
   const rows=(await db.prepare('SELECT m.owner,m.joined_at,m.member_token,m.display_name,d.alias profile_alias,CASE WHEN d.enabled=1 AND m.owner<>? AND NOT EXISTS(SELECT 1 FROM community_contact_settings c WHERE (c.owner=? AND c.target=m.owner) OR (c.mode=\'block\' AND c.owner=m.owner AND c.target=?)) THEN d.token ELSE NULL END contact_token FROM community_room_members m LEFT JOIN community_discovery d ON d.owner=m.owner WHERE m.room_id=? ORDER BY (m.owner=?) DESC,m.joined_at ASC LIMIT 100').bind(actor.owner,actor.owner,actor.owner,id,detail.owner).all<{owner:string;joined_at:number;member_token:string;display_name:string|null;profile_alias:string|null;contact_token:string|null}>()).results??[]
   return response({members:rows.map(m=>({alias:m.display_name??m.profile_alias??aliasFor(m.owner),originalAlias:m.profile_alias??aliasFor(m.owner),joinedAt:m.joined_at,own:m.owner===actor.owner,role:m.owner===detail.owner?'owner':'member',token:detail.owner===actor.owner&&detail.kind==='class'?m.member_token:null,contactToken:m.contact_token}))})
  }
  if(url.searchParams.get('view')==='directory'){
   const rows=(await db.prepare(`WITH accessible(id,kind,title,own,members) AS (
      SELECT 'study','public','O‘quv va testlar',0,0 UNION ALL SELECT 'school','public','Maktab',0,0
      UNION ALL SELECT 'preschool','public','MTT',0,0 UNION ALL SELECT 'technical','public','Texnikum',0,0
      UNION ALL SELECT r.id,r.kind,r.title,r.owner=?, (SELECT COUNT(*) FROM community_room_members m WHERE m.room_id=r.id)
      FROM community_rooms r JOIN community_room_members m ON m.room_id=r.id WHERE m.owner=? AND r.closed=0
    ), summaries AS (
     SELECT a.*, (SELECT m.id FROM community_messages m INDEXED BY community_room_visible_time WHERE m.room=a.id AND m.hidden=0 AND m.created_at>=?
       AND NOT EXISTS(SELECT 1 FROM community_contact_settings c WHERE c.owner=? AND c.target=m.owner)
       ORDER BY m.created_at DESC,m.id DESC LIMIT 1) last_id,
      (SELECT COUNT(*) FROM community_messages m INDEXED BY community_room_visible_time WHERE m.room=a.id AND m.hidden=0 AND m.created_at>=? AND m.owner<>?
       AND m.created_at>COALESCE((SELECT s.read_at FROM community_read_state s WHERE s.owner=? AND s.room=a.id),0)
       AND NOT EXISTS(SELECT 1 FROM community_contact_settings c WHERE c.owner=? AND c.target=m.owner)) unread
     FROM accessible a
    )
    SELECT s.id,s.kind,CASE WHEN s.kind='direct' THEN COALESCE((SELECT COALESCE(d.alias,'Bilimdon '||UPPER(SUBSTR(p.owner,1,8))) FROM community_intro_requests i JOIN community_room_members p ON p.room_id=i.room AND p.owner<>? LEFT JOIN community_discovery d ON d.owner=p.owner WHERE i.room=s.id AND i.status='accepted'),s.title) ELSE s.title END title,s.own,s.members,s.unread,m.created_at latestAt,COALESCE((SELECT n.display_name FROM community_room_members n WHERE n.room_id=m.room AND n.owner=m.owner),(SELECT d.alias FROM community_discovery d WHERE d.owner=m.owner),m.alias) latestAlias,
      CASE WHEN m.kind='document' THEN COALESCE(m.attachment_name,'TXT fayl') ELSE SUBSTR(m.body,1,140) END preview,
      m.kind latestKind,m.owner=? latestMine,EXISTS(SELECT 1 FROM community_room_favorites f WHERE f.owner=? AND f.room=s.id) favorite,EXISTS(SELECT 1 FROM community_room_archive ar WHERE ar.owner=? AND ar.room=s.id) archived,EXISTS(SELECT 1 FROM community_room_reminders rr WHERE rr.owner=? AND rr.room=s.id) reminder,CASE WHEN s.kind='class' AND s.own=1 THEN (SELECT COUNT(*) FROM community_class_join_requests j WHERE j.room=s.id AND j.status='pending' AND j.created_at>=?) ELSE 0 END pendingJoins FROM summaries s LEFT JOIN community_messages m ON m.id=s.last_id
    ORDER BY favorite DESC,COALESCE(m.created_at,0) DESC,s.title ASC LIMIT 104`).bind(actor.owner,actor.owner,now-week,actor.owner,now-week,actor.owner,actor.owner,actor.owner,actor.owner,actor.owner,actor.owner,actor.owner,actor.owner,now-week).all()).results??[]
   const invites=await db.prepare("SELECT COUNT(*) n FROM community_intro_requests WHERE recipient=? AND status='pending' AND created_at>=?").bind(actor.owner,now-week).first<{n:number}>()
   return response({rooms:rows,admin:actor.admin,invitations:invites?.n??0})
  }
  if(url.searchParams.get('view')==='contacts'){
   const rows=(await db.prepare('SELECT c.id,c.target,c.mode,d.alias profile_alias FROM community_contact_settings c LEFT JOIN community_discovery d ON d.owner=c.target WHERE c.owner=? ORDER BY c.created_at DESC LIMIT 200').bind(actor.owner).all<{id:string;target:string;mode:string;profile_alias:string|null}>()).results??[]
   return response({contacts:rows.map(r=>({id:r.id,alias:r.profile_alias??aliasFor(r.target),mode:r.mode}))})
  }
  if(url.searchParams.get('view')==='suspensions'){
   if(!actor.admin)return response({error:'Ruxsat yo‘q.'},403)
   const rows=(await db.prepare('SELECT id,alias,until_at FROM community_chat_suspensions WHERE until_at>? ORDER BY until_at DESC LIMIT 100').bind(now).all()).results??[]
   return response({suspensions:rows})
  }
  if(url.searchParams.get('view')==='rooms'){
   const rows=(await db.prepare(`SELECT r.id,r.kind,r.title,r.owner=? AS own,CASE WHEN r.owner=? THEN r.invite ELSE NULL END invite,r.meeting_url,r.meeting_at,
    (SELECT COUNT(*) FROM community_room_members n WHERE n.room_id=r.id) members
    FROM community_rooms r JOIN community_room_members m ON m.room_id=r.id WHERE m.owner=? AND r.closed=0 ORDER BY r.created_at DESC LIMIT 100`).bind(actor.owner,actor.owner,actor.owner).all()).results??[]
   return response({rooms:rows,admin:actor.admin})
  }
  if(url.searchParams.get('view')==='my-reports'){
   const rows=(await db.prepare('SELECT message_id id,reason,status,created_at at,reviewed_at reviewedAt FROM community_report_receipts WHERE reporter=? AND updated_at>=? ORDER BY updated_at DESC,message_id DESC LIMIT 100').bind(actor.owner,now-reviewRetention).all()).results??[]
   return response({items:rows})
  }
  if(url.searchParams.get('view')==='reports'){
   if(!actor.admin)return response({error:'Ruxsat yo‘q.'},403)
   const resolved=url.searchParams.get('status')==='resolved',reason=url.searchParams.get('reason')??'all',sort=url.searchParams.get('sort')??'oldest',offset=Math.max(0,Math.min(5000,Math.floor(Number(url.searchParams.get('offset'))||0)))
   if(reason!=='all'&&!(reportReasons as readonly string[]).includes(reason)||!['oldest','priority'].includes(sort))return response({error:'Saralash noto‘g‘ri.'},400)
   const counts=await db.prepare("SELECT SUM(t.status='pending') pending,SUM(t.status<>'pending') resolved FROM community_report_tickets t JOIN community_messages m ON m.id=t.message_id WHERE m.created_at>=?").bind(now-reviewRetention).first<{pending:number|null;resolved:number|null}>()
   const rows=(await db.prepare(`SELECT m.id,m.room,m.alias,m.body,m.created_at,m.kind,m.forwarded,m.attachment_name,0 mine,COUNT(r.reporter) reports,t.status report_status,GROUP_CONCAT(DISTINCT r.reason) reasons
     FROM community_messages m JOIN community_reports r ON r.message_id=m.id JOIN community_report_tickets t ON t.message_id=m.id
     WHERE m.created_at>=? AND (CASE WHEN ?=1 THEN t.status<>'pending' ELSE t.status='pending' END)
     AND (?='all' OR EXISTS(SELECT 1 FROM community_reports rr WHERE rr.message_id=m.id AND rr.reason=?))
     GROUP BY m.id ORDER BY CASE WHEN ?='priority' THEN MAX(CASE WHEN r.reason='unsafe' OR r.reason='personal-info' THEN 1 ELSE 0 END) ELSE 0 END DESC,CASE WHEN ?='priority' THEN COUNT(r.reporter) ELSE 0 END DESC,t.created_at ASC,m.id ASC LIMIT 51 OFFSET ?`).bind(now-reviewRetention,resolved?1:0,reason,reason,sort,sort,offset).all<Row>()).results??[]
   return response({items:rows.slice(0,50).map(show),admin:true,summary:{pending:counts?.pending??0,resolved:counts?.resolved??0},nextOffset:rows.length>50?offset+50:null})
  }
  const channel=url.searchParams.get('room')??'study'
  if(!await permittedRoom(db,channel,actor.owner))return response({error:'Xona topilmadi yoki siz a’zo emassiz.'},403)
  const rawBefore=url.searchParams.get('before'),rawSearch=url.searchParams.get('q'),search=(rawSearch??'').normalize('NFKC').trim(),single=url.searchParams.get('message'),rawKind=url.searchParams.get('kind'),filterKind=rawKind??'all'
  if(single!==null&&!(/^[a-f0-9-]{36}$/i.test(single)))return response({error:'Xabar topilmadi.'},400)
  if(!['all','text','document','voice','sticker','image'].includes(filterKind)||search.length>100||(rawSearch!==null&&!search&&filterKind==='all'))return response({error:'Qidiruv matni yoki xabar turini tekshiring.'},400)
  const cursor=rawBefore?.match(/^(\d{1,15}):([a-f0-9-]{36})$/i)
  if(rawBefore&&!cursor)return response({error:'Tarix ko‘rsatkichi noto‘g‘ri.'},400)
  const beforeAt=cursor?Number(cursor[1]):now+1,beforeId=cursor?.[2]??'ffffffff-ffff-ffff-ffff-ffffffffffff'
  const rows=(await db.prepare(`SELECT m.id,m.room,COALESCE((SELECT n.display_name FROM community_room_members n WHERE n.room_id=m.room AND n.owner=m.owner),(SELECT d.alias FROM community_discovery d WHERE d.owner=m.owner),m.alias) alias,m.body,m.created_at,m.kind,m.forwarded,m.attachment_name,m.edited_at,m.owner=? mine,
    (SELECT 1 FROM community_saved_messages s WHERE s.owner=? AND s.message_id=m.id) saved,
    (SELECT json_group_array(json_object('emoji',emoji,'count',n,'mine',mine)) FROM (SELECT emoji,COUNT(*) n,MAX(owner=?) mine FROM community_message_reactions z WHERE z.message_id=m.id AND NOT EXISTS(SELECT 1 FROM community_contact_settings c WHERE c.owner=? AND c.target=z.owner) GROUP BY emoji)) reaction_json,
    q.id reply_id,COALESCE((SELECT n.display_name FROM community_room_members n WHERE n.room_id=q.room AND n.owner=q.owner),(SELECT d.alias FROM community_discovery d WHERE d.owner=q.owner),q.alias) reply_alias,CASE WHEN q.kind='document' THEN q.attachment_name ELSE SUBSTR(q.body,1,120) END reply_body,q.kind reply_kind,
    (SELECT t.status FROM community_reports r JOIN community_report_tickets t ON t.message_id=r.message_id WHERE r.reporter=? AND r.message_id=m.id) report_status
    FROM community_messages m LEFT JOIN community_messages q ON q.id=m.reply_to AND q.room=m.room AND q.hidden=0 AND q.created_at>=?
      AND NOT EXISTS(SELECT 1 FROM community_contact_settings c WHERE c.owner=? AND c.target=q.owner)
    WHERE m.room=? AND m.created_at>=? AND m.hidden=0
    AND NOT EXISTS(SELECT 1 FROM community_contact_settings b WHERE b.owner=? AND b.target=m.owner)
    AND (m.created_at<? OR (m.created_at=? AND m.id<?))
    AND (?='' OR instr(lower(m.body),lower(?))>0 OR instr(lower(COALESCE(m.attachment_name,'')),lower(?))>0)
    AND (?='all' OR m.kind=?)
    AND (? IS NULL OR m.id=?)
    ORDER BY m.created_at DESC,m.id DESC LIMIT 51`).bind(actor.owner,actor.owner,actor.owner,actor.owner,actor.owner,now-week,actor.owner,channel,now-week,actor.owner,beforeAt,beforeAt,beforeId,search,search,search,filterKind,filterKind,single,single).all<Row>()).results??[]
  const page=rows.slice(0,50),oldest=page.at(-1),nextCursor=rows.length>50&&oldest?oldest.created_at+':'+oldest.id:null
  if(rawSearch!==null||rawKind!==null)return response({items:page.map(show),nextCursor,admin:actor.admin})
  if(single!==null)return response({items:page.map(show),admin:actor.admin})
  const detail=roomId(channel)?await memberRoom(db,channel,actor.owner):null
  const suspendedUntil=await suspension(db,actor.owner,now),blocked=await directBlocked(db,channel,actor.owner)
  const pinned=await db.prepare(`SELECT m.id,COALESCE((SELECT n.display_name FROM community_room_members n WHERE n.room_id=m.room AND n.owner=m.owner),(SELECT d.alias FROM community_discovery d WHERE d.owner=m.owner),m.alias) alias,m.kind,CASE WHEN m.kind='document' THEN m.attachment_name ELSE SUBSTR(m.body,1,140) END body FROM community_room_pins p JOIN community_messages m ON m.id=p.message_id AND m.room=p.room
    WHERE p.room=? AND m.hidden=0 AND m.created_at>=? AND NOT EXISTS(SELECT 1 FROM community_contact_settings c WHERE c.owner=? AND c.target=m.owner)`).bind(channel,now-week,actor.owner).first<{id:string;alias:string;kind:string;body:string}>()
  const announcementsOnly=!!detail?.announce_only&&detail.kind==='class'&&detail.owner!==actor.owner
  let voiceEnabled=false,voiceMutual=false,imageEnabled=false,imageMutual=false,meetingEnabled=false,meetingMutual=false
  let directMeeting:{id:string;status:string;mine:boolean;provider:string;expiresAt:number;url:string|null}|null=null
  if(detail?.kind==='direct'){
   const voicePrefs=await db.prepare('SELECT COUNT(*) total,SUM(voice_enabled=1) enabled,MAX(CASE WHEN owner=? THEN voice_enabled ELSE 0 END) own,SUM(image_enabled=1) image_count,MAX(CASE WHEN owner=? THEN image_enabled ELSE 0 END) image_own,SUM(meeting_enabled=1) meeting_count,MAX(CASE WHEN owner=? THEN meeting_enabled ELSE 0 END) meeting_own FROM community_room_members WHERE room_id=?').bind(actor.owner,actor.owner,actor.owner,channel).first<{total:number;enabled:number;own:number;image_count:number;image_own:number;meeting_count:number;meeting_own:number}>()
   voiceEnabled=!!voicePrefs?.own;voiceMutual=voicePrefs?.total===2&&voicePrefs?.enabled===2;imageEnabled=!!voicePrefs?.image_own;imageMutual=voicePrefs?.total===2&&voicePrefs?.image_count===2;meetingEnabled=!!voicePrefs?.meeting_own;meetingMutual=voicePrefs?.total===2&&voicePrefs?.meeting_count===2
   if(meetingMutual&&!blocked){const offer=await db.prepare('SELECT id,sender,status,provider,expires_at,url FROM community_direct_meetings WHERE room=? AND expires_at>? ORDER BY created_at DESC,id DESC LIMIT 1').bind(channel,now).first<{id:string;sender:string;status:string;provider:string;expires_at:number;url:string}>();if(offer)directMeeting={id:offer.id,status:offer.status,mine:offer.sender===actor.owner,provider:offer.provider,expiresAt:offer.expires_at,url:offer.status==='accepted'?offer.url:null}}
  }
  const notificationMuted=detail?!!(await db.prepare('SELECT notification_muted FROM community_room_members WHERE room_id=? AND owner=?').bind(channel,actor.owner).first<{notification_muted:number}>())?.notification_muted:false
  const typingEnabled=detail?!!(await db.prepare('SELECT typing_enabled FROM community_room_members WHERE room_id=? AND owner=?').bind(channel,actor.owner).first<{typing_enabled:number}>())?.typing_enabled:false
  let receiptsEnabled=false,receiptsMutual=false,seenAt=0,receiptSince=0
  if(detail?.kind==='direct'){
   const ownReceipt=await db.prepare('SELECT receipt_since FROM community_room_members WHERE room_id=? AND owner=?').bind(channel,actor.owner).first<{receipt_since:number|null}>()
   receiptsEnabled=!!ownReceipt?.receipt_since
   if(receiptsEnabled&&!blocked){
    const peer=await db.prepare(`SELECT m.receipt_since,s.read_at FROM community_room_members m LEFT JOIN community_read_state s ON s.room=m.room_id AND s.owner=m.owner WHERE m.room_id=? AND m.owner<>? AND NOT EXISTS(SELECT 1 FROM community_contact_settings c WHERE (c.owner=m.owner AND c.target=?) OR (c.owner=? AND c.target=m.owner))`).bind(channel,actor.owner,actor.owner,actor.owner).first<{receipt_since:number|null;read_at:number|null}>()
    if(peer?.receipt_since){receiptsMutual=true;seenAt=peer.read_at??0;receiptSince=Math.max(ownReceipt?.receipt_since??0,peer.receipt_since)}
   }
  }
  const canPin=!suspendedUntil&&!blocked&&(publicRoom(channel)?actor.admin:!!detail&&(detail.kind==='direct'||detail.owner===actor.owner||actor.admin))
  return response({items:page.reverse().map(row=>({...show(row),seen:receiptsMutual&&!!row.mine&&row.created_at>=receiptSince&&row.created_at<=seenAt})),nextCursor,pinned,canPin,admin:actor.admin,suspendedUntil,canSend:!suspendedUntil&&!blocked&&!announcementsOnly,canReact:!suspendedUntil&&!blocked,announcementsOnly,room:detail?{id:detail.id,title:detail.title,kind:detail.kind,own:detail.owner===actor.owner,invite:detail.owner===actor.owner?detail.invite:null,meetingUrl:detail.meeting_url,meetingAt:detail.meeting_at,announceOnly:!!detail.announce_only,joinApproval:!!detail.join_approval,typingEnabled,notificationMuted,voiceEnabled,voiceMutual,imageEnabled,imageMutual,imagesAllowed:!!detail.images_allowed,meetingEnabled,meetingMutual,directMeeting,receiptsEnabled,receiptsMutual}:null})
 }
 if(request.method!=='POST')return response({error:'Usul noto‘g‘ri.'},405)
 if(Number(request.headers.get('content-length')??0)>MAX_CHAT_BODY)return response({error:'Xabar juda uzun.'},413)
 let body: Record<string,unknown>
 try{const raw=await request.text();if(raw.length>MAX_CHAT_BODY)return response({error:'Xabar juda uzun.'},413);const parsed=JSON.parse(raw);if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))throw Error();if(raw.length>16000&&!(parsed.action==='send'&&(parsed.kind==='voice'||parsed.kind==='image')))return response({error:'Xabar juda uzun.'},413);body=parsed}catch{return response({error:'Noto‘g‘ri so‘rov.'},400)}
 if(body.action==='mark-read'){
  const at=Number(body.at)
  if(!await permittedRoom(db,body.room,actor.owner)||!Number.isSafeInteger(at)||at<=0||at>now)return response({error:'Xona yoki vaqt noto‘g‘ri.'},400)
  await db.prepare('INSERT INTO community_read_state(owner,room,read_at) VALUES(?,?,?) ON CONFLICT(owner,room) DO UPDATE SET read_at=MAX(community_read_state.read_at,excluded.read_at)').bind(actor.owner,body.room,at).run()
  return response({ok:true})
 }
 if(body.action==='contact-update'){
  if(typeof body.id!=='string'||!(/^[a-f0-9-]{32,36}$/i.test(body.id))||!['mute','block','none'].includes(String(body.mode)))return response({error:'Sozlama noto‘g‘ri.'},400)
  const contact=await db.prepare('SELECT target FROM community_contact_settings WHERE id=? AND owner=?').bind(body.id,actor.owner).first<{target:string}>()
  if(!contact)return response({error:'Sozlama topilmadi.'},404)
  const [res]=await db.batch([body.mode==='none'?db.prepare('DELETE FROM community_contact_settings WHERE id=? AND owner=?').bind(body.id,actor.owner):db.prepare('UPDATE community_contact_settings SET mode=? WHERE id=? AND owner=?').bind(body.mode,body.id,actor.owner),...(body.mode==='block'?blockCleanup(db,actor.owner,contact.target,now):[])])
  return res.meta.changes?response({ok:true}):response({error:'Sozlama topilmadi.'},404)
 }
 if(body.action==='lift-suspension'){
  if(!actor.admin)return response({error:'Ruxsat yo‘q.'},403)
  if(typeof body.id!=='string')return response({error:'Cheklov topilmadi.'},400)
  const res=await db.prepare('DELETE FROM community_chat_suspensions WHERE id=?').bind(body.id).run()
  return res.meta.changes?response({ok:true}):response({error:'Cheklov topilmadi.'},404)
 }
 if(['send','forward','edit','create-room','join-room','meeting','rotate-invite','pin','unpin','rename-room','remove-member','rename-member','room-mode','react'].includes(String(body.action))&&await suspension(db,actor.owner,now))return response({error:'Administrator chat yozish va xona boshqaruvini vaqtincha cheklagan.'},403)
 if(body.action==='unpin'){
  if(!await roomPinAllowed(db,body.room,actor)||await directBlocked(db,body.room,actor.owner))return response({error:'Mahkamlashni boshqarishga ruxsat yo‘q.'},403)
  await db.prepare('DELETE FROM community_room_pins WHERE room=?').bind(body.room).run()
  return response({ok:true})
 }
 if(body.action==='class-board-add'||body.action==='class-board-remove'){
  const detail=roomId(body.room)?await memberRoom(db,body.room,actor.owner):null
  if(!detail||detail.kind!=='class'||detail.owner!==actor.owner||await suspension(db,actor.owner,now))return response({error:'Faqat sinf egasi doskani boshqaradi.'},403)
  if(typeof body.id!=='string'||!(/^[a-f0-9-]{36}$/i.test(body.id)))return response({error:'Xabar topilmadi.'},404)
  if(body.action==='class-board-remove'){await db.prepare('DELETE FROM community_class_board WHERE room=? AND message_id=?').bind(detail.id,body.id).run();return response({ok:true})}
  if(!['lesson','homework','announcement','resource'].includes(String(body.category)))return response({error:'Doska toifasini tanlang.'},400)
  const target=await db.prepare('SELECT id FROM community_messages m WHERE m.id=? AND m.room=? AND m.hidden=0 AND m.created_at>=? AND NOT EXISTS(SELECT 1 FROM community_contact_settings c WHERE c.owner=? AND c.target=m.owner)').bind(body.id,detail.id,now-week,actor.owner).first()
  if(!target)return response({error:'Xabar topilmadi.'},404)
  const result=await db.prepare(`INSERT INTO community_class_board(room,message_id,category,created_at)
   SELECT ?,?,?,? WHERE EXISTS(SELECT 1 FROM community_class_board WHERE room=? AND message_id=?)
   OR (SELECT COUNT(*) FROM community_class_board b JOIN community_messages m ON m.id=b.message_id WHERE b.room=? AND m.hidden=0 AND m.created_at>=?)<12
   ON CONFLICT(room,message_id) DO UPDATE SET category=excluded.category,created_at=excluded.created_at`).bind(detail.id,body.id,body.category,now,detail.id,body.id,detail.id,now-week).run()
  return result.meta.changes?response({ok:true}):response({error:'Doska 12 ta faol material bilan cheklangan.'},409)
 }
 if(body.action==='direct-meeting-setting'){
  const detail=roomId(body.room)?await memberRoom(db,body.room,actor.owner):null
  if(!detail||detail.kind!=='direct'||typeof body.enabled!=='boolean'||body.enabled&&await directBlocked(db,detail.id,actor.owner))return response({error:'Uchrashuv sozlamasiga ruxsat yo‘q.'},403)
  await db.batch([db.prepare('UPDATE community_room_members SET meeting_enabled=? WHERE room_id=? AND owner=?').bind(body.enabled?1:0,detail.id,actor.owner),db.prepare("UPDATE community_direct_meetings SET status='cancelled',updated_at=? WHERE room=? AND status IN ('pending','accepted') AND ?=0").bind(now,detail.id,body.enabled?1:0)])
  return response({ok:true})
 }
 if(body.action==='direct-meeting-offer'||body.action==='direct-meeting-answer'){
  const detail=roomId(body.room)?await memberRoom(db,body.room,actor.owner):null
  if(!detail||detail.kind!=='direct'||await suspension(db,actor.owner,now)||await directBlocked(db,detail.id,actor.owner))return response({error:'Shaxsiy uchrashuvga ruxsat yo‘q.'},403)
  const consent=await db.prepare('SELECT COUNT(*) n FROM community_room_members WHERE room_id=? AND meeting_enabled=1').bind(detail.id).first<{n:number}>()
  if(consent?.n!==2)return response({error:'Uchrashuvlarga ikkala tomon ruxsat berishi kerak.'},403)
  if(body.action==='direct-meeting-offer'){
   const link=meetingLink(body.url);if(!link)return response({error:'Haqiqiy Zoom yoki Google Meet HTTPS havolasini kiriting.'},400)
   const host=new URL(link).hostname,provider=host==='meet.google.com'?'Google Meet':'Zoom',id=crypto.randomUUID()
   const result=await db.prepare(`INSERT INTO community_direct_meetings(id,room,sender,url,provider,status,created_at,updated_at,expires_at)
    SELECT ?,?,?,?,?, 'pending',?,?,? WHERE NOT EXISTS(SELECT 1 FROM community_direct_meetings WHERE room=? AND status IN ('pending','accepted') AND expires_at>?)
    AND NOT EXISTS(SELECT 1 FROM community_direct_meetings WHERE sender=? AND created_at>?)
    AND (SELECT COUNT(*) FROM community_direct_meetings WHERE sender=? AND created_at>=?)<10
    AND (SELECT COUNT(*) FROM community_room_members WHERE room_id=? AND meeting_enabled=1)=2`).bind(id,detail.id,actor.owner,link,provider,now,now,now+900000,detail.id,now,actor.owner,now-30000,actor.owner,now-86400000,detail.id).run()
   if(!result.meta.changes)return response({error:'Avvalgi taklifni yakunlang yoki keyinroq urinib ko‘ring.'},409)
   if(onNotify){const peer=await db.prepare('SELECT owner FROM community_room_members WHERE room_id=? AND owner<>? LIMIT 1').bind(detail.id,actor.owner).first<{owner:string}>();if(peer)await notifyChat(db,peer.owner,actor.owner,'meeting',now,onNotify,detail.id)}
   return response({ok:true,id})
  }
  if(typeof body.id!=='string'||!(/^[a-f0-9-]{36}$/i.test(body.id)))return response({error:'Uchrashuv topilmadi.'},404)
  const offer=await db.prepare('SELECT sender,status FROM community_direct_meetings WHERE id=? AND room=? AND expires_at>?').bind(body.id,detail.id,now).first<{sender:string;status:string}>()
  if(!offer)return response({error:'Uchrashuv taklifi eskirgan.'},404)
  const decision=body.decision
  if(decision==='cancel'){
   if(offer.status==='pending'&&offer.sender!==actor.owner||!['pending','accepted'].includes(offer.status))return response({error:'Taklif yakunlangan yoki ruxsat yo‘q.'},403)
   const res=await db.prepare("UPDATE community_direct_meetings SET status='cancelled',updated_at=? WHERE id=? AND room=? AND expires_at>? AND status IN ('pending','accepted')").bind(now,body.id,detail.id,now).run()
   return res.meta.changes?response({ok:true}):response({error:'Taklif yakunlangan.'},409)
  }
  if(!['accept','decline'].includes(String(decision))||offer.sender===actor.owner||offer.status!=='pending')return response({error:'Faqat taklifni olgan foydalanuvchi qaror qiladi.'},403)
  const res=await db.prepare("UPDATE community_direct_meetings SET status=?,updated_at=? WHERE id=? AND room=? AND status='pending' AND expires_at>? AND (SELECT COUNT(*) FROM community_room_members WHERE room_id=? AND meeting_enabled=1)=2").bind(decision==='accept'?'accepted':'declined',now,body.id,detail.id,now,detail.id).run()
  return res.meta.changes?response({ok:true}):response({error:'Taklif yakunlangan.'},409)
 }
 if(body.action==='image-setting'){
  const detail=roomId(body.room)?await memberRoom(db,body.room,actor.owner):null
  if(!detail||typeof body.enabled!=='boolean'||await suspension(db,actor.owner,now)||detail.kind==='direct'&&body.enabled&&await directBlocked(db,detail.id,actor.owner))return response({error:'Rasm sozlamasiga ruxsat yo‘q.'},403)
  if(detail.kind==='class'){
   if(detail.owner!==actor.owner)return response({error:'Faqat sinf egasi boshqaradi.'},403)
   await db.prepare('UPDATE community_rooms SET images_allowed=? WHERE id=? AND owner=?').bind(body.enabled?1:0,detail.id,actor.owner).run()
  }else await db.prepare('UPDATE community_room_members SET image_enabled=? WHERE room_id=? AND owner=?').bind(body.enabled?1:0,detail.id,actor.owner).run()
  return response({ok:true})
 }
 if(body.action==='voice-setting'){
  const detail=roomId(body.room)?await memberRoom(db,body.room,actor.owner):null
  if(!detail||detail.kind!=='direct'||typeof body.enabled!=='boolean'||body.enabled&&await directBlocked(db,detail.id,actor.owner))return response({error:'Ovozli xabar sozlamasi shaxsiy suhbat uchun.'},403)
  await db.prepare('UPDATE community_room_members SET voice_enabled=? WHERE room_id=? AND owner=?').bind(body.enabled?1:0,detail.id,actor.owner).run()
  return response({ok:true})
 }
 if(body.action==='quiet-hours'){
  if(!actor.notificationId||!/^\d{1,16}$/.test(actor.notificationId))return response({error:'Bildirishnoma sozlamasi mavjud emas.'},400)
  const start=body.start,end=body.end,valid=(v:unknown):v is number=>typeof v==='number'&&Number.isInteger(v)&&v>=0&&v<1440
  if(!(start===null&&end===null)&&(!valid(start)||!valid(end)||start===end))return response({error:'Boshlanish va tugash vaqtini to‘g‘ri tanlang.'},400)
  await db.prepare(`INSERT INTO community_chat_notifications(owner,telegram_id,enabled,last_sent_at,quiet_start,quiet_end) VALUES(?,?,0,0,?,?) ON CONFLICT(owner) DO UPDATE SET telegram_id=excluded.telegram_id,quiet_start=excluded.quiet_start,quiet_end=excluded.quiet_end`).bind(actor.owner,actor.notificationId,start,end).run()
  return response({ok:true})
 }
 if(body.action==='notification-setting'){
  if(typeof body.enabled!=='boolean'||!actor.notificationId||!/^\d{1,16}$/.test(actor.notificationId))return response({error:'Bildirishnoma sozlamasi mavjud emas.'},400)
  await db.prepare('INSERT INTO community_chat_notifications(owner,telegram_id,enabled,last_sent_at) VALUES(?,?,?,0) ON CONFLICT(owner) DO UPDATE SET telegram_id=excluded.telegram_id,enabled=excluded.enabled').bind(actor.owner,actor.notificationId,body.enabled?1:0).run()
  return response({ok:true})
 }
 if(body.action==='room-notification'){
  const detail=roomId(body.room)?await memberRoom(db,body.room,actor.owner):null
  if(!detail||detail.kind!=='direct'||typeof body.muted!=='boolean')return response({error:'Shaxsiy suhbat sozlamasi noto‘g‘ri.'},400)
  await db.prepare('UPDATE community_room_members SET notification_muted=? WHERE room_id=? AND owner=?').bind(body.muted?1:0,detail.id,actor.owner).run()
  return response({ok:true})
 }
 if(body.action==='alias-setting'){
  if(typeof body.alias!=='string')return response({error:'Taxallus noto‘g‘ri.'},400)
  const alias=body.alias.trim()?validateChatText(body.alias,40):aliasFor(actor.owner)
  if(!alias)return response({error:'Taxallus 1–40 belgida bo‘lsin; aloqa ma’lumotlarini yozmang.'},400)
  await db.prepare('INSERT INTO community_discovery(owner,token,alias,enabled,updated_at) VALUES(?,?,?,0,?) ON CONFLICT(owner) DO UPDATE SET alias=excluded.alias,updated_at=excluded.updated_at').bind(actor.owner,crypto.randomUUID().replace(/-/g,''),alias,now).run()
  return response({ok:true,alias})
 }
 if(body.action==='discovery-setting'){
  if(typeof body.enabled!=='boolean')return response({error:'Sozlama noto‘g‘ri.'},400)
  const existing=await db.prepare('SELECT alias FROM community_discovery WHERE owner=?').bind(actor.owner).first<{alias:string}>()
  const alias=body.alias===undefined?existing?.alias??aliasFor(actor.owner):typeof body.alias==='string'&&body.alias.trim()?validateChatText(body.alias,40):aliasFor(actor.owner)
  if(!alias)return response({error:'Taxallus 1–40 belgida bo‘lsin; aloqa ma’lumotlarini yozmang.'},400)
  await db.prepare('INSERT INTO community_discovery(owner,token,alias,enabled,updated_at) VALUES(?,?,?,?,?) ON CONFLICT(owner) DO UPDATE SET alias=excluded.alias,enabled=excluded.enabled,updated_at=excluded.updated_at').bind(actor.owner,crypto.randomUUID().replace(/-/g,''),alias,body.enabled?1:0,now).run()
  return response({ok:true})
 }
 if(body.action==='intro-send'){
  if(await suspension(db,actor.owner,now))return response({error:'Chat vaqtincha cheklangan.'},403)
  if(typeof body.token!=='string'||!(/^[a-f0-9]{32}$/i.test(body.token)))return response({error:'Foydalanuvchi topilmadi.'},404)
  const target=await db.prepare('SELECT owner FROM community_discovery WHERE token=? AND enabled=1').bind(body.token).first<{owner:string}>()
  if(!target||target.owner===actor.owner||await db.prepare("SELECT 1 FROM community_contact_settings WHERE mode='block' AND ((owner=? AND target=?) OR (owner=? AND target=?))").bind(actor.owner,target.owner,target.owner,actor.owner).first())return response({error:'Suhbat taklifi mavjud emas.'},403)
  const pair=[actor.owner,target.owner].sort().join(':')
  const existing=await db.prepare('SELECT id,status,room,updated_at FROM community_intro_requests WHERE pair=?').bind(pair).first<{id:string;status:string;room:string|null;updated_at:number}>()
  if(existing?.status==='accepted'&&existing.room&&await memberRoom(db,existing.room,actor.owner))return response({ok:true,status:'accepted',room:existing.room})
  if(existing?.status==='pending'&&existing.updated_at>=now-week)return response({ok:true,status:'pending'})
  if(existing&&existing.updated_at>=now-week)return response({error:'Bu taklifni 7 kundan keyin qayta yuborish mumkin.'},429)
  const recent=await db.prepare('SELECT COUNT(*) n FROM community_intro_requests WHERE sender=? AND created_at>=?').bind(actor.owner,now-86400000).first<{n:number}>()
  if((recent?.n??0)>=5)return response({error:'Bir kunda 5 ta suhbat taklifi yuborish mumkin.'},429)
  const id=crypto.randomUUID()
  const sentRequest=await db.prepare("INSERT INTO community_intro_requests(id,pair,sender,recipient,status,created_at,updated_at) VALUES(?,?,?,?,'pending',?,?) ON CONFLICT(pair) DO UPDATE SET id=excluded.id,sender=excluded.sender,recipient=excluded.recipient,status='pending',room=NULL,created_at=excluded.created_at,updated_at=excluded.updated_at WHERE community_intro_requests.updated_at<?").bind(id,pair,actor.owner,target.owner,now,now,now-week).run()
  if(sentRequest.meta.changes)await notifyChat(db,target.owner,actor.owner,'invite',now,onNotify)
  return response({ok:true,status:'pending'})
 }
 if(body.action==='intro-answer'){
  if(typeof body.id!=='string'||!['accept','decline','cancel'].includes(String(body.decision)))return response({error:'Taklif noto‘g‘ri.'},400)
  const req=await db.prepare("SELECT id,sender,recipient,status,room FROM community_intro_requests WHERE id=? AND created_at>=? AND (sender=? OR recipient=?)").bind(body.id,now-week,actor.owner,actor.owner).first<{id:string;sender:string;recipient:string;status:string;room:string|null}>()
  if(!req||req.status!=='pending')return response({error:'Taklif topilmadi yoki yakunlangan.'},404)
  if(body.decision==='cancel'&&req.sender===actor.owner||body.decision==='decline'&&req.recipient===actor.owner){
   await db.prepare("UPDATE community_intro_requests SET status=?,updated_at=? WHERE id=? AND status='pending'").bind(body.decision==='cancel'?'cancelled':'declined',now,req.id).run();return response({ok:true})
  }
  if(body.decision!=='accept'||req.recipient!==actor.owner||await suspension(db,actor.owner,now)||await suspension(db,req.sender,now))return response({error:'Taklifni qabul qilishga ruxsat yo‘q.'},403)
  if(await db.prepare("SELECT 1 FROM community_contact_settings WHERE mode='block' AND ((owner=? AND target=?) OR (owner=? AND target=?))").bind(req.sender,req.recipient,req.recipient,req.sender).first())return response({error:'Suhbat cheklangan.'},403)
  const id='r-'+crypto.randomUUID().replace(/-/g,''),invite=crypto.randomUUID().replace(/-/g,'')
  const [created]=await db.batch([
   db.prepare(`INSERT INTO community_rooms(id,kind,title,owner,invite,created_at) SELECT ?,'direct','Alohida suhbat',?,?,? WHERE EXISTS(SELECT 1 FROM community_intro_requests WHERE id=? AND recipient=? AND status='pending') AND (SELECT COUNT(*) FROM community_room_members m JOIN community_rooms r ON r.id=m.room_id WHERE m.owner=? AND r.closed=0)<100 AND (SELECT COUNT(*) FROM community_room_members m JOIN community_rooms r ON r.id=m.room_id WHERE m.owner=? AND r.closed=0)<100`).bind(id,req.sender,invite,now,req.id,actor.owner,req.sender,req.recipient),
   db.prepare('INSERT INTO community_room_members(room_id,owner,joined_at,member_token) SELECT id,?,?,? FROM community_rooms WHERE id=?').bind(req.sender,now,crypto.randomUUID().replace(/-/g,''),id),
   db.prepare('INSERT INTO community_room_members(room_id,owner,joined_at,member_token) SELECT id,?,?,? FROM community_rooms WHERE id=?').bind(req.recipient,now,crypto.randomUUID().replace(/-/g,''),id),
   db.prepare("UPDATE community_intro_requests SET status='accepted',room=?,updated_at=? WHERE id=? AND status='pending' AND EXISTS(SELECT 1 FROM community_rooms WHERE id=?)").bind(id,now,req.id,id)
  ])
  if(created.meta.changes)await notifyChat(db,req.sender,actor.owner,'accepted',now,onNotify,id)
  return created.meta.changes?response({ok:true,status:'accepted',room:id}):response({error:'Taklif yakunlangan yoki xona chegarasi to‘lgan.'},409)
 }
 if(body.action==='room-reminder'){
  if(typeof body.enabled!=='boolean'||typeof body.room!=='string')return response({error:'Sozlama noto‘g‘ri.'},400)
  if(!await permittedRoom(db,body.room,actor.owner))return response({error:'Xona topilmadi.'},403)
  if(body.enabled)await db.prepare('INSERT OR IGNORE INTO community_room_reminders(owner,room) VALUES(?,?)').bind(actor.owner,body.room).run()
  else await db.prepare('DELETE FROM community_room_reminders WHERE owner=? AND room=?').bind(actor.owner,body.room).run()
  return response({ok:true})
 }
 if(body.action==='archive-room'){
  if(typeof body.enabled!=='boolean'||typeof body.room!=='string')return response({error:'Sozlama noto‘g‘ri.'},400)
  if(!await permittedRoom(db,body.room,actor.owner))return response({error:'Xona topilmadi.'},403)
  if(body.enabled)await db.prepare('INSERT OR IGNORE INTO community_room_archive(owner,room) VALUES(?,?)').bind(actor.owner,body.room).run()
  else await db.prepare('DELETE FROM community_room_archive WHERE owner=? AND room=?').bind(actor.owner,body.room).run()
  return response({ok:true})
 }
 if(body.action==='favorite-room'){
  if(typeof body.enabled!=='boolean'||typeof body.room!=='string')return response({error:'Sozlama noto‘g‘ri.'},400)
  if(!body.enabled){await db.prepare('DELETE FROM community_room_favorites WHERE owner=? AND room=?').bind(actor.owner,body.room).run();return response({ok:true})}
  if(!await permittedRoom(db,body.room,actor.owner))return response({error:'Xona topilmadi.'},403)
  await db.prepare('INSERT OR IGNORE INTO community_room_favorites(owner,room) VALUES(?,?)').bind(actor.owner,body.room).run()
  return response({ok:true})
 }
 if(body.action==='typing-setting'||body.action==='typing'){
  const detail=roomId(body.room)?await memberRoom(db,body.room,actor.owner):null
  if(!detail)return response({error:'Xona topilmadi.'},403)
  if(body.action==='typing-setting'){
   if(typeof body.enabled!=='boolean')return response({error:'Sozlama noto‘g‘ri.'},400)
   await db.batch([db.prepare('UPDATE community_room_members SET typing_enabled=? WHERE room_id=? AND owner=?').bind(body.enabled?1:0,detail.id,actor.owner),db.prepare('DELETE FROM community_typing WHERE room=? AND owner=?').bind(detail.id,actor.owner)])
   return response({ok:true})
  }
  if(await suspension(db,actor.owner,now)||await directBlocked(db,detail.id,actor.owner)||detail.announce_only&&detail.owner!==actor.owner)return response({ok:true})
  await db.prepare(`INSERT INTO community_typing(room,owner,expires_at) SELECT ?,?,? WHERE EXISTS(SELECT 1 FROM community_room_members WHERE room_id=? AND owner=? AND typing_enabled=1) ON CONFLICT(room,owner) DO UPDATE SET expires_at=excluded.expires_at WHERE community_typing.expires_at<?`).bind(detail.id,actor.owner,now+12000,detail.id,actor.owner,now+7000).run()
  return response({ok:true})
 }
 if(body.action==='receipt-setting'){
  const detail=roomId(body.room)?await memberRoom(db,body.room,actor.owner):null
  if(!detail||detail.kind!=='direct'||typeof body.enabled!=='boolean')return response({error:'Bu sozlama shaxsiy suhbat uchun.'},403)
  await db.prepare('UPDATE community_room_members SET receipt_since=CASE WHEN ?=0 THEN NULL ELSE COALESCE(receipt_since,?) END WHERE room_id=? AND owner=?').bind(body.enabled?1:0,now,detail.id,actor.owner).run()
  return response({ok:true})
 }
 if(['activity-create','activity-close','activity-vote','activity-submit','activity-grade'].includes(String(body.action))){
  const detail=roomId(body.room)?await memberRoom(db,body.room,actor.owner):null
  if(!detail||detail.kind!=='class'||await suspension(db,actor.owner,now))return response({error:'Sinf faoliyatiga ruxsat yo‘q.'},403)
  if(body.action==='activity-create'){
   if(detail.owner!==actor.owner)return response({error:'Faqat sinf egasi faoliyat yaratadi.'},403)
   const kind=body.kind==='poll'||body.kind==='assignment'?body.kind:null,title=validateChatText(body.title,500)
   const due=body.dueAt===null||body.dueAt===undefined?null:Number(body.dueAt)
   if(!kind||!title||due!==null&&(!Number.isSafeInteger(due)||due<=now||due>now+activityRetention))return response({error:'Savol, topshiriq yoki muddat noto‘g‘ri.'},400)
   let options:string[]=[]
   if(kind==='poll'){
    if(!Array.isArray(body.options)||body.options.length<2||body.options.length>5)return response({error:'2–5 ta variant kiriting.'},400)
    const checked=body.options.map(v=>validateChatText(v,80))
    if(checked.some(v=>!v)||new Set(checked.map(v=>v?.toLocaleLowerCase())).size!==checked.length)return response({error:'Variantlar takrorlanmasin va 80 belgidan oshmasin.'},400)
    options=checked as string[]
   }
   const id=crypto.randomUUID()
   const inserted=await db.prepare('INSERT INTO community_class_activities(id,room,kind,title,options,created_at,due_at) SELECT ?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM community_class_activities WHERE room=? AND created_at>=?)<30').bind(id,detail.id,kind,title,JSON.stringify(options),now,due,detail.id,now-activityRetention).run()
   return inserted.meta.changes?response({ok:true,id},201):response({error:'Sinfda 30 ta faoliyat chegarasi mavjud.'},409)
  }
  if(typeof body.id!=='string'||!(/^[a-f0-9-]{36}$/i.test(body.id)))return response({error:'Faoliyat topilmadi.'},404)
  const activity=await db.prepare('SELECT id,kind,options,closed,due_at FROM community_class_activities WHERE id=? AND room=? AND created_at>=?').bind(body.id,detail.id,now-activityRetention).first<{id:string;kind:string;options:string;closed:number;due_at:number|null}>()
  if(!activity)return response({error:'Faoliyat topilmadi.'},404)
  if(body.action==='activity-close'){
   if(detail.owner!==actor.owner)return response({error:'Faqat sinf egasi yakunlaydi.'},403)
   await db.prepare('UPDATE community_class_activities SET closed=1 WHERE id=? AND room=?').bind(activity.id,detail.id).run()
   return response({ok:true})
  }
  if(body.action==='activity-grade'){
   if(detail.owner!==actor.owner||activity.kind!=='assignment')return response({error:'Faqat sinf egasi baholaydi.'},403)
   if(typeof body.token!=='string'||!(/^[a-f0-9]{32}$/i.test(body.token))||typeof body.score!=='number'||!Number.isInteger(body.score)||body.score<0||body.score>100||!Number.isSafeInteger(body.version))return response({error:'Baho 0–100 va javob versiyasi to‘g‘ri bo‘lishi kerak.'},400)
   const feedback=body.feedback===''?null:validateChatText(body.feedback,500)
   if(body.feedback!==''&&!feedback)return response({error:'Izohni tekshiring (500 belgigacha).'},400)
   const changed=await db.prepare('UPDATE community_activity_responses SET score=?,feedback=? WHERE activity_id=? AND updated_at=? AND owner=(SELECT owner FROM community_room_members WHERE room_id=? AND member_token=?) AND answer IS NOT NULL').bind(body.score,feedback,activity.id,body.version,detail.id,body.token).run()
   return changed.meta.changes?response({ok:true}):response({error:'Javob yangilangan yoki topilmadi. Qayta yuklang.'},409)
  }
  if(activity.closed||activity.due_at!==null&&activity.due_at<=now)return response({error:'Javob qabul qilish yakunlangan.'},409)
  let choice:number|null=null,answer:string|null=null
  if(body.action==='activity-vote'&&activity.kind==='poll'){
   choice=typeof body.choice==='number'?body.choice:null
   if(choice===null||!Number.isInteger(choice)||choice<0||choice>=JSON.parse(activity.options).length)return response({error:'Variant noto‘g‘ri.'},400)
  }else if(body.action==='activity-submit'&&activity.kind==='assignment'){
   answer=validateChatText(body.answer,1000)
   if(!answer||detail.owner===actor.owner)return response({error:'Javob 1–1000 belgi bo‘lishi kerak.'},400)
  }else return response({error:'Amal noto‘g‘ri.'},400)
  const saved=await db.prepare(`INSERT INTO community_activity_responses(activity_id,owner,choice,answer,updated_at)
    SELECT ?,?,?,?,? WHERE EXISTS(SELECT 1 FROM community_class_activities a WHERE a.id=? AND a.closed=0 AND (a.due_at IS NULL OR a.due_at>?))
    ON CONFLICT(activity_id,owner) DO UPDATE SET choice=excluded.choice,answer=excluded.answer,updated_at=excluded.updated_at,score=NULL,feedback=NULL`).bind(activity.id,actor.owner,choice,answer,now,activity.id,now).run()
  return saved.meta.changes?response({ok:true}):response({error:'Faoliyat yakunlangan.'},409)
 }
 if(body.action==='room-mode'){
  const detail=roomId(body.room)?await memberRoom(db,body.room,actor.owner):null
  if(!detail||detail.kind!=='class'||detail.owner!==actor.owner||typeof body.enabled!=='boolean')return response({error:'Sinf rejimini faqat egasi boshqaradi.'},403)
  await db.prepare('UPDATE community_rooms SET announce_only=? WHERE id=? AND owner=?').bind(body.enabled?1:0,detail.id,actor.owner).run()
  return response({ok:true})
 }
 if(body.action==='rename-member'){
  const detail=roomId(body.room)?await memberRoom(db,body.room,actor.owner):null
  if(!detail||detail.kind!=='class'||detail.owner!==actor.owner)return response({error:'Faqat sinf egasi a’zo nomini o‘zgartiradi.'},403)
  if(typeof body.token!=='string'||!(/^[a-f0-9]{32}$/i.test(body.token)))return response({error:'A’zo topilmadi.'},400)
  const name=body.name===''?null:validateChatText(body.name,40)
  if(body.name!==''&&!name)return response({error:'Nom 1–40 belgidan iborat bo‘lsin; aloqa ma’lumotlarini yozmang.'},400)
  const updated=await db.prepare('UPDATE community_room_members SET display_name=? WHERE room_id=? AND member_token=?').bind(name,detail.id,body.token).run()
  return updated.meta.changes?response({ok:true}):response({error:'A’zo topilmadi.'},404)
 }
 if(body.action==='rename-room'||body.action==='remove-member'){
  const detail=roomId(body.room)?await memberRoom(db,body.room,actor.owner):null
  if(!detail||detail.owner!==actor.owner)return response({error:'Faqat xona egasi boshqaradi.'},403)
  if(body.action==='rename-room'){
   const name=validateChatText(body.title)
   if(!name||name.length>60)return response({error:'Xona nomini 1–60 belgida yozing.'},400)
   await db.prepare('UPDATE community_rooms SET title=? WHERE id=? AND owner=?').bind(name,detail.id,actor.owner).run()
   return response({ok:true})
  }
  if(detail.kind!=='class'||typeof body.token!=='string'||!(/^[a-f0-9]{32}$/i.test(body.token)))return response({error:'A’zo topilmadi.'},400)
  const member=await db.prepare('SELECT owner FROM community_room_members WHERE room_id=? AND member_token=? AND owner<>?').bind(detail.id,body.token,actor.owner).first<{owner:string}>()
  if(!member)return response({error:'A’zo topilmadi.'},404)
  await db.batch([
   db.prepare('DELETE FROM community_room_members WHERE room_id=? AND owner=?').bind(detail.id,member.owner),
   db.prepare('UPDATE community_rooms SET invite=? WHERE id=?').bind(crypto.randomUUID().replace(/-/g,''),detail.id),
   db.prepare("UPDATE community_class_join_requests SET status='cancelled',updated_at=? WHERE room=? AND status='pending'").bind(now,detail.id)
  ])
  return response({ok:true})
 }
 if(body.action==='create-room'){
  const kind=body.kind==='direct'?'direct':body.kind==='class'?'class':null
  const title=validateChatText(body.title)
  if(!kind||!title||title.length>60)return response({error:'Xona nomini 1–60 belgida yozing.'},400)
  const id='r-'+crypto.randomUUID().replace(/-/g,''),invite=crypto.randomUUID().replace(/-/g,'')
  const [created]=await db.batch([
    db.prepare(`INSERT INTO community_rooms(id,kind,title,owner,invite,created_at)
    SELECT ?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM community_rooms WHERE owner=? AND closed=0)<15`).bind(id,kind,title,actor.owner,invite,now,actor.owner),
    db.prepare('INSERT INTO community_room_members(room_id,owner,joined_at,member_token) SELECT id,?,?,? FROM community_rooms WHERE id=?').bind(actor.owner,now,crypto.randomUUID().replace(/-/g,''),id)
  ])
  if(!created.meta.changes)return response({error:'15 ta xona chegarasiga yetdingiz.'},429)
  return response({ok:true,id,invite},201)
 }
 if(body.action==='invite-lookup'){
  const invite=normalizeInvite(body.invite)
  if(!/^[a-f0-9]{32}$/.test(invite))return response({error:'Taklif kodini to‘g‘ri kiriting.'},400)
  const target=await db.prepare(`SELECT r.id,r.kind,r.title,r.owner,r.join_approval,
    EXISTS(SELECT 1 FROM community_room_members m WHERE m.room_id=r.id AND m.owner=?) member,
    (SELECT COUNT(*) FROM community_room_members m WHERE m.room_id=r.id) members
    FROM community_rooms r WHERE r.invite=? AND r.closed=0`).bind(actor.owner,invite).first<{id:string;kind:'class'|'direct';title:string;owner:string;member:number;members:number;join_approval:number}>()
  if(!target)return response({error:'Taklif kodi yaroqsiz yoki almashtirilgan.'},404)
  if(!target.member){
   if(target.kind==='direct'&&await db.prepare("SELECT 1 FROM community_contact_settings WHERE mode='block' AND ((owner=? AND target=?) OR (owner=? AND target=?))").bind(actor.owner,target.owner,target.owner,actor.owner).first())return response({error:'Taklif orqali qo‘shilish imkoni yo‘q.'},404)
   const rooms=await db.prepare('SELECT COUNT(*) n FROM community_room_members m JOIN community_rooms r ON r.id=m.room_id WHERE m.owner=? AND r.closed=0').bind(actor.owner).first<{n:number}>()
   if(await suspension(db,actor.owner,now)||(rooms?.n??0)>=100||target.members>=(target.kind==='direct'?2:100))return response({error:'Xonaga qo‘shilish imkoni yo‘q.'},409)
  }
  const pending=target.kind==='class'&&!target.member&&target.join_approval?await db.prepare("SELECT id FROM community_class_join_requests WHERE room=? AND requester=? AND status='pending' AND created_at>=?").bind(target.id,actor.owner,now-week).first<{id:string}>():null
  return response({room:{title:target.title,kind:target.kind,member:!!target.member,...(target.member?{id:target.id}:{}),...(target.join_approval&&!target.member?{approvalRequired:true,pending:!!pending}: {})}})
 }
 if(body.action==='class-join-setting'){
  const detail=roomId(body.room)?await memberRoom(db,body.room,actor.owner):null
  if(!detail||detail.kind!=='class'||detail.owner!==actor.owner||await suspension(db,actor.owner,now))return response({error:'Faqat sinf egasi boshqaradi.'},403)
  if(typeof body.enabled!=='boolean')return response({error:'Sozlama noto‘g‘ri.'},400)
  await db.prepare('UPDATE community_rooms SET join_approval=? WHERE id=? AND owner=?').bind(body.enabled?1:0,detail.id,actor.owner).run()
  return response({ok:true})
 }
 if(body.action==='class-join-review'||body.action==='class-join-cancel'){
  if(typeof body.id!=='string'||!(/^[a-f0-9-]{36}$/i.test(body.id)))return response({error:'So‘rov topilmadi.'},404)
  const req=await db.prepare("SELECT j.id,j.room,j.requester,j.status,j.created_at,r.owner FROM community_class_join_requests j JOIN community_rooms r ON r.id=j.room WHERE j.id=? AND r.kind='class' AND r.closed=0").bind(body.id).first<{id:string;room:string;requester:string;status:string;created_at:number;owner:string}>()
  if(!req||req.status!=='pending'||req.created_at<now-week)return response({error:'So‘rov amal qilmaydi.'},404)
  if(body.action==='class-join-cancel'){
   if(req.requester!==actor.owner)return response({error:'Ruxsat yo‘q.'},403)
   await db.prepare("UPDATE community_class_join_requests SET status='cancelled',updated_at=? WHERE id=? AND requester=? AND status='pending'").bind(now,req.id,actor.owner).run()
   return response({ok:true})
  }
  if(req.owner!==actor.owner||await suspension(db,actor.owner,now))return response({error:'Faqat sinf egasi ko‘rib chiqadi.'},403)
  if(body.decision==='decline'){
   await db.prepare("UPDATE community_class_join_requests SET status='declined',updated_at=? WHERE id=? AND status='pending'").bind(now,req.id).run()
   return response({ok:true,status:'declined'})
  }
  if(body.decision!=='accept')return response({error:'Qaror noto‘g‘ri.'},400)
  const [,review]=await db.batch([
   db.prepare(`INSERT OR IGNORE INTO community_room_members(room_id,owner,joined_at,member_token)
    SELECT j.room,j.requester,?,? FROM community_class_join_requests j JOIN community_rooms r ON r.id=j.room
    WHERE j.id=? AND j.status='pending' AND j.created_at>=? AND r.closed=0 AND r.owner=?
    AND (SELECT COUNT(*) FROM community_room_members m WHERE m.room_id=j.room)<100
    AND (SELECT COUNT(*) FROM community_room_members m JOIN community_rooms x ON x.id=m.room_id WHERE m.owner=j.requester AND x.closed=0)<100
    AND NOT EXISTS(SELECT 1 FROM community_chat_suspensions s WHERE s.owner=j.requester AND s.until_at>?)`).bind(now,crypto.randomUUID().replace(/-/g,''),req.id,now-week,actor.owner,now),
   db.prepare("UPDATE community_class_join_requests SET status='accepted',updated_at=? WHERE id=? AND status='pending' AND EXISTS(SELECT 1 FROM community_room_members m WHERE m.room_id=community_class_join_requests.room AND m.owner=community_class_join_requests.requester)").bind(now,req.id)
  ])
  if(!review.meta.changes)return response({error:'Xona to‘lgan, so‘rov yakunlangan yoki foydalanuvchi cheklangan.'},409)
  return response({ok:true,status:'accepted'})
 }
 if(body.action==='join-room'){
  const invite=normalizeInvite(body.invite)
  if(!/^[a-f0-9]{32}$/.test(invite))return response({error:'Taklif kodini to‘g‘ri kiriting.'},400)
  const target=await db.prepare('SELECT * FROM community_rooms WHERE invite=? AND closed=0').bind(invite).first<PrivateRoom>()
  if(!target)return response({error:'Taklif kodi yaroqsiz.'},404)
  if(await memberRoom(db,target.id,actor.owner))return response({ok:true,id:target.id})
  if(target.kind==='class'&&target.join_approval){
   const requestId=crypto.randomUUID()
   await db.prepare(`INSERT INTO community_class_join_requests(id,room,requester,status,created_at,updated_at)
    SELECT ?,r.id,?,'pending',?,? FROM community_rooms r WHERE r.id=? AND r.invite=? AND r.closed=0 AND r.join_approval=1
    AND (SELECT COUNT(*) FROM community_room_members m WHERE m.room_id=r.id)<100
    AND (SELECT COUNT(*) FROM community_room_members m JOIN community_rooms x ON x.id=m.room_id WHERE m.owner=? AND x.closed=0)<100
    AND (SELECT COUNT(*) FROM community_class_join_requests j WHERE j.requester=? AND j.status='pending' AND j.created_at>=?)<20
    ON CONFLICT(room,requester) DO UPDATE SET id=excluded.id,status='pending',created_at=excluded.created_at,updated_at=excluded.updated_at WHERE community_class_join_requests.status IN ('accepted','cancelled','expired') OR (community_class_join_requests.status='declined' AND community_class_join_requests.updated_at<?) OR community_class_join_requests.created_at<?`).bind(requestId,actor.owner,now,now,target.id,invite,actor.owner,actor.owner,now-week,now-86400000,now-week).run()
   const pending=await db.prepare("SELECT id FROM community_class_join_requests WHERE room=? AND requester=? AND status='pending' AND created_at>=?").bind(target.id,actor.owner,now-week).first<{id:string}>()
   if(!pending)return response({error:'So‘rov qabul qilinmadi. Kodni tekshiring yoki keyinroq urinib ko‘ring.'},409)
   return response({ok:true,status:'pending',requestId:pending.id})
  }
  const result=await db.prepare(`INSERT OR IGNORE INTO community_room_members(room_id,owner,joined_at,member_token)
   SELECT r.id,?,?,? FROM community_rooms r WHERE r.id=? AND r.invite=? AND r.closed=0 AND (r.kind<>'class' OR r.join_approval=0)
   AND (SELECT COUNT(*) FROM community_room_members m WHERE m.room_id=r.id)<CASE WHEN r.kind='direct' THEN 2 ELSE 100 END
   AND (r.kind<>'direct' OR NOT EXISTS(SELECT 1 FROM community_contact_settings b WHERE b.mode='block' AND ((b.owner=r.owner AND b.target=?) OR (b.owner=? AND b.target=r.owner))))
   AND (SELECT COUNT(*) FROM community_room_members m JOIN community_rooms x ON x.id=m.room_id WHERE m.owner=? AND x.closed=0)<100`).bind(actor.owner,now,crypto.randomUUID().replace(/-/g,''),target.id,invite,actor.owner,actor.owner,actor.owner).run()
  if(!result.meta.changes)return response({error:'Xona to‘lgan yoki qo‘shilish cheklangan.'},409)
  if(target.kind==='class')await db.prepare("UPDATE community_class_join_requests SET status='accepted',updated_at=? WHERE room=? AND requester=? AND status='pending'").bind(now,target.id,actor.owner).run()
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
   await db.batch([db.prepare('UPDATE community_rooms SET invite=? WHERE id=?').bind(invite,target.id),db.prepare("UPDATE community_class_join_requests SET status='cancelled',updated_at=? WHERE room=? AND status='pending'").bind(now,target.id)])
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
 if(body.action==='send'||body.action==='forward'){
  let forwardedSource:string|null=null
  if(body.action==='forward'){
   if(typeof body.sourceId!=='string'||!(/^[a-f0-9-]{36}$/i.test(body.sourceId)))return response({error:'Manba xabar topilmadi.'},404)
   const source=await db.prepare("SELECT room,body,kind FROM community_messages WHERE id=? AND owner=? AND hidden=0 AND created_at>=? AND kind IN ('text','sticker')").bind(body.sourceId,actor.owner,now-week).first<{room:string;body:string;kind:string}>()
   if(!source||!await permittedRoom(db,source.room,actor.owner))return response({error:'Faqat o‘zingizning mavjud matn yoki stikeringizni jo‘nata olasiz.'},404)
   if(source.room===body.room)return response({error:'Boshqa suhbatni tanlang.'},400)
   forwardedSource=body.sourceId
   body={action:'forward',room:body.room,clientId:body.clientId,kind:source.kind,text:source.body,replyTo:null}
  }
  if(!await permittedRoom(db,body.room,actor.owner))return response({error:'Xona topilmadi yoki siz a’zo emassiz.'},403)
  if(await directBlocked(db,body.room,actor.owner))return response({error:'Bu alohida suhbatda yozish cheklangan.'},403)
  if(roomId(body.room)){const detail=await memberRoom(db,body.room,actor.owner);if(detail?.announce_only&&detail.kind==='class'&&detail.owner!==actor.owner)return response({error:'Bu sinfda faqat egasi e’lon yuboradi.'},403)}
  let image:ReturnType<typeof imagePayload>=null
  if(body.kind==='image'){
   const detail=roomId(body.room)?await memberRoom(db,body.room,actor.owner):null
   if(!detail)return response({error:'Rasm faqat ruxsat berilgan yopiq xonalarda yuboriladi.'},403)
   if(detail.kind==='class'&&!detail.images_allowed)return response({error:'Sinf egasi rasm yuborishni yoqmagan.'},403)
   if(detail.kind==='direct'){const consent=await db.prepare('SELECT COUNT(*) n FROM community_room_members WHERE room_id=? AND image_enabled=1').bind(detail.id).first<{n:number}>();if(consent?.n!==2)return response({error:'Rasm yuborishga ikki tomon ruxsat berishi kerak.'},403)}
   image=imagePayload(body.image);if(!image)return response({error:'Rasm 192 KB gacha, 1280 pikselgacha va xavfsiz JPEG formatida bo‘lsin.'},400)
  }
  let voice:ReturnType<typeof voicePayload>=null
  if(body.kind==='voice'){
   const detail=roomId(body.room)?await memberRoom(db,body.room,actor.owner):null
   if(!detail||detail.kind!=='direct')return response({error:'Ovozli xabar faqat shaxsiy suhbat uchun.'},403)
   const consent=await db.prepare('SELECT COUNT(*) n FROM community_room_members WHERE room_id=? AND voice_enabled=1').bind(detail.id).first<{n:number}>()
   if(consent?.n!==2)return response({error:'Ovozli xabarlarga ikkala tomon ruxsat berishi kerak.'},403)
   voice=voicePayload(body.audio,body.mime,body.duration)
   if(!voice)return response({error:'Ovozli xabar 20 soniya, 128 KB gacha va qo‘llanadigan audio formatida bo‘lishi kerak.'},400)

  }
  const sticker=body.kind==='sticker'&&typeof body.text==='string'&&(CHAT_STICKERS as readonly string[]).includes(body.text)
  const document=body.kind==='document'
  const fileName=document&&typeof body.filename==='string'&&/^[\p{L}\p{N} _.-]{1,75}\.txt$/iu.test(body.filename)?body.filename:null
  const text=image?'Rasm':voice?'Ovozli xabar':sticker?String(body.text):document&&typeof body.text==='string'&&new TextEncoder().encode(body.text).length<=8192&&validateChatText(body.text,8192)?body.text.normalize('NFKC').replace(/[\p{Cf}\x00-\x08\x0B\x0C\x0E-\x1F]/gu,''):validateChatText(body.text)
  if(!text||body.kind==='sticker'&&!sticker||document&&!fileName)return response({error:'Xabarni tekshiring. TXT fayl 8 KB gacha; aloqa ma’lumotlari va havolalar taqiqlangan.'},400)
  let replyId:string|null=null
  if(body.replyTo!==undefined&&body.replyTo!==null){
   if(typeof body.replyTo!=='string'||!(/^[a-f0-9-]{36}$/i.test(body.replyTo)))return response({error:'Javob berilayotgan xabar topilmadi.'},400)
   const original=await db.prepare('SELECT id FROM community_messages m WHERE m.id=? AND m.room=? AND m.hidden=0 AND m.created_at>=? AND NOT EXISTS(SELECT 1 FROM community_contact_settings c WHERE c.owner=? AND c.target=m.owner)').bind(body.replyTo,body.room,now-week,actor.owner).first()
   if(!original)return response({error:'Javob berilayotgan xabar mavjud emas.'},404)
   replyId=body.replyTo
  }
  const clientId=body.clientId===undefined||body.clientId===null?null:typeof body.clientId==='string'&&/^[a-f0-9-]{36}$/i.test(body.clientId)?body.clientId.toLowerCase():null
  if(body.clientId!==undefined&&body.clientId!==null&&!clientId)return response({error:'Xabar identifikatori noto‘g‘ri.'},400)
  const kind=image?'image':voice?'voice':sticker?'sticker':document?'document':'text'
  const fingerprint=clientId?Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify([body.room,kind,text,fileName,replyId,voice?.mime??null,voice?.duration??null,voice?.data??null,...(image?[image.data]:[]),...(forwardedSource?[forwardedSource]:[])])))),b=>b.toString(16).padStart(2,'0')).join(''):null
  async function existingSend(){
   if(!clientId)return null
   const existing=await db.prepare('SELECT id,client_fingerprint FROM community_messages WHERE owner=? AND client_id=?').bind(actor.owner,clientId).first<{id:string;client_fingerprint:string|null}>()
   return existing?existing.client_fingerprint===fingerprint?response({ok:true,id:existing.id,duplicate:true}):response({error:'Bu yuborish identifikatori boshqa xabarga tegishli.'},409):null
  }
  const duplicate=await existingSend();if(duplicate)return duplicate
  if(voice){
   const daily=await db.prepare("SELECT COUNT(*) n FROM community_messages WHERE owner=? AND kind='voice' AND created_at>=?").bind(actor.owner,now-86400000).first<{n:number}>()
   if((daily?.n??0)>=20)return response({error:'Kunlik 20 ta ovozli xabar chegarasiga yetdingiz.'},429)
  }
  if(image){const daily=await db.prepare("SELECT COUNT(*) n FROM community_messages WHERE owner=? AND kind='image' AND created_at>=?").bind(actor.owner,now-86400000).first<{n:number}>();if((daily?.n??0)>=15)return response({error:'Kunlik 15 ta rasm chegarasiga yetdingiz.'},429)}
  const id=crypto.randomUUID(),alias=aliasFor(actor.owner)
  const messageInsert=db.prepare(`INSERT OR IGNORE INTO community_messages(id,room,owner,alias,body,created_at,kind,attachment_name,reply_to,client_id,client_fingerprint,forwarded)
    SELECT ?,?,?,?,?,?,?,?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM community_messages WHERE owner=? AND created_at>?)
    AND (SELECT COUNT(*) FROM community_messages WHERE owner=? AND created_at>?)<8
    AND NOT EXISTS(SELECT 1 FROM community_chat_suspensions s WHERE s.owner=? AND s.until_at>?)
    AND (?=1 OR EXISTS(SELECT 1 FROM community_rooms r JOIN community_room_members m ON m.room_id=r.id
      WHERE r.id=? AND m.owner=? AND r.closed=0 AND (r.kind<>'class' OR r.announce_only=0 OR r.owner=m.owner)
      AND (r.kind<>'direct' OR NOT EXISTS(SELECT 1 FROM community_room_members p JOIN community_contact_settings c ON c.mode='block' AND ((c.owner=m.owner AND c.target=p.owner) OR (c.owner=p.owner AND c.target=m.owner)) WHERE p.room_id=r.id AND p.owner<>m.owner))
      AND (?<>'image' OR (r.kind='class' AND r.images_allowed=1) OR (r.kind='direct' AND (SELECT COUNT(*) FROM community_room_members x WHERE x.room_id=r.id AND x.image_enabled=1)=2))
      AND (?<>'voice' OR (r.kind='direct' AND (SELECT COUNT(*) FROM community_room_members x WHERE x.room_id=r.id AND x.voice_enabled=1)=2))))
    AND (? IS NULL OR EXISTS(SELECT 1 FROM community_messages f WHERE f.id=? AND f.owner=? AND f.hidden=0 AND f.created_at>=? AND (f.room IN ('study','school','preschool','technical') OR EXISTS(SELECT 1 FROM community_room_members x JOIN community_rooms r ON r.id=x.room_id WHERE x.owner=? AND x.room_id=f.room AND r.closed=0))))
    AND (? IS NULL OR EXISTS(SELECT 1 FROM community_messages q WHERE q.id=? AND q.room=? AND q.hidden=0 AND q.created_at>=? AND NOT EXISTS(SELECT 1 FROM community_contact_settings c WHERE c.owner=? AND c.target=q.owner)))`).bind(id,body.room,actor.owner,alias,text,now,kind,fileName,replyId,clientId,fingerprint,forwardedSource?1:0,actor.owner,now-4000,actor.owner,now-60000,actor.owner,now,publicRoom(body.room)?1:0,body.room,actor.owner,kind,kind,forwardedSource,forwardedSource,actor.owner,now-week,actor.owner,replyId,replyId,body.room,now-week,actor.owner)
  const saved=image?(await db.batch([messageInsert,db.prepare('INSERT INTO community_image_clips(message_id,data,width,height) SELECT id,?,?,? FROM community_messages WHERE id=?').bind(image.data,image.width,image.height,id)]))[0]:voice?(await db.batch([messageInsert,db.prepare('INSERT INTO community_voice_clips(message_id,mime,data,duration) SELECT id,?,?,? FROM community_messages WHERE id=?').bind(voice.mime,voice.data,voice.duration,id)]))[0]:await messageInsert.run()
  if(!saved.meta.changes){const duplicate=await existingSend();if(duplicate)return duplicate;return response({error:'Biroz kutib, qayta yuboring.'},429)}
  if(onNotify&&roomId(body.room)){const peer=await db.prepare("SELECT m.owner FROM community_room_members m JOIN community_rooms r ON r.id=m.room_id WHERE r.id=? AND r.kind='direct' AND r.closed=0 AND m.owner<>? LIMIT 1").bind(body.room,actor.owner).first<{owner:string}>();if(peer)await notifyChat(db,peer.owner,actor.owner,'message',now,onNotify,body.room)}
  return response({ok:true,id},201)
 }
 const id=body.id
 if(typeof id!=='string'||!(/^[a-f0-9-]{36}$/i.test(id)))return response({error:'Xabar topilmadi.'},400)
 if(body.action==='save'&&body.enabled===false){await db.prepare('DELETE FROM community_saved_messages WHERE owner=? AND message_id=?').bind(actor.owner,id).run();return response({ok:true})}
 const target=await db.prepare('SELECT owner,room,hidden FROM community_messages WHERE id=? AND created_at>=?').bind(id,now-(actor.admin&&body.action==='review-report'?reviewRetention:week)).first<{owner:string;room:string;hidden:number}>()
 if(!target||(!await permittedRoom(db,target.room,actor.owner)&&!(actor.admin&&body.action==='review-report')))return response({error:'Xabar topilmadi.'},404)
 if(body.action==='saved-note'){
  if(target.hidden||!await permittedRoom(db,target.room,actor.owner)||await db.prepare('SELECT 1 FROM community_contact_settings WHERE owner=? AND target=?').bind(actor.owner,target.owner).first())return response({error:'Xabar mavjud emas.'},404)
  if(typeof body.note!=='string')return response({error:'Izoh noto‘g‘ri.'},400)
  const note=body.note.trim()?validateChatText(body.note,280):null
  if(body.note.trim()&&!note)return response({error:'Izoh 280 belgidan oshmasin, aloqa ma’lumotlarini yozmang.'},400)
  const updated=await db.prepare('UPDATE community_saved_messages SET note=? WHERE owner=? AND message_id=?').bind(note,actor.owner,id).run()
  return updated.meta.changes?response({ok:true}):response({error:'Avval xabarni saqlang.'},404)
 }
 if(body.action==='save'||body.action==='react'){
  if(target.hidden||!await permittedRoom(db,target.room,actor.owner)||await db.prepare('SELECT 1 FROM community_contact_settings WHERE owner=? AND target=?').bind(actor.owner,target.owner).first())return response({error:'Xabar mavjud emas.'},404)
  if(body.action==='save'){
   if(body.enabled!==true)return response({error:'Sozlama noto‘g‘ri.'},400)
   await db.batch([db.prepare('INSERT INTO community_saved_messages(owner,message_id,saved_at) VALUES(?,?,?) ON CONFLICT(owner,message_id) DO UPDATE SET saved_at=excluded.saved_at').bind(actor.owner,id,now),db.prepare('DELETE FROM community_saved_messages WHERE owner=? AND message_id NOT IN (SELECT message_id FROM community_saved_messages WHERE owner=? ORDER BY saved_at DESC,message_id DESC LIMIT 200)').bind(actor.owner,actor.owner)])
  }else{
   if(await directBlocked(db,target.room,actor.owner))return response({error:'Shaxsiy aloqa cheklangan.'},403)
   if(body.emoji===null)await db.prepare('DELETE FROM community_message_reactions WHERE message_id=? AND owner=?').bind(id,actor.owner).run()
   else {if(typeof body.emoji!=='string'||!(CHAT_REACTIONS as readonly string[]).includes(body.emoji))return response({error:'Reaksiya noto‘g‘ri.'},400)
    await db.prepare('INSERT INTO community_message_reactions(message_id,owner,emoji,created_at) VALUES(?,?,?,?) ON CONFLICT(message_id,owner) DO UPDATE SET emoji=excluded.emoji,created_at=excluded.created_at').bind(id,actor.owner,body.emoji,now).run()}
  }
  return response({ok:true})
 }
 if(body.action==='pin'){
  if(target.hidden||!await roomPinAllowed(db,target.room,actor)||await directBlocked(db,target.room,actor.owner))return response({error:'Xabarni mahkamlashga ruxsat yo‘q.'},403)
  const muted=await db.prepare('SELECT 1 FROM community_contact_settings WHERE owner=? AND target=?').bind(actor.owner,target.owner).first()
  if(muted)return response({error:'Shaxsiy yashirilgan xabarni mahkamlab bo‘lmaydi.'},403)
  await db.prepare('INSERT INTO community_room_pins(room,message_id,pinned_at,owner) VALUES(?,?,?,?) ON CONFLICT(room) DO UPDATE SET message_id=excluded.message_id,pinned_at=excluded.pinned_at,owner=excluded.owner').bind(target.room,id,now,actor.owner).run()
  return response({ok:true})
 }
 if(body.action==='edit'){
  if(target.owner!==actor.owner||target.hidden||await directBlocked(db,target.room,actor.owner)|| (roomId(target.room)&&!!(await memberRoom(db,target.room,actor.owner))?.announce_only&&(await memberRoom(db,target.room,actor.owner))?.owner!==actor.owner))return response({error:'Xabarni tahrirlashga ruxsat yo‘q.'},403)
  const text=validateChatText(body.text)
  if(!text)return response({error:'Xabar matnini tekshiring.'},400)
  const edited=await db.prepare("UPDATE community_messages SET body=?,edited_at=? WHERE id=? AND owner=? AND kind='text' AND hidden=0 AND created_at>=? AND NOT EXISTS(SELECT 1 FROM community_reports WHERE message_id=?)").bind(text,now,id,actor.owner,now-15*60000,id).run()
  return edited.meta.changes?response({ok:true}):response({error:'Xabarni 15 daqiqa ichida, shikoyat tushmagan bo‘lsa tahrirlash mumkin.'},409)
 }
 if(body.action==='review-report'){
  if(!actor.admin)return response({error:'Ruxsat yo‘q.'},403)
  const decision=String(body.decision)
  if(!['dismissed','removed','suspended24','suspended7'].includes(decision))return response({error:'Qaror noto‘g‘ri.'},400)
  const token=crypto.randomUUID()
  const commands=[
   db.prepare("UPDATE community_report_tickets SET status=?,reviewed_at=?,reviewed_by=?,decision_id=? WHERE message_id=? AND status='pending'").bind(decision,now,actor.owner,token,id),
   db.prepare('UPDATE community_report_receipts SET status=?,reviewed_at=?,updated_at=? WHERE message_id=? AND EXISTS(SELECT 1 FROM community_report_tickets WHERE message_id=? AND decision_id=?)').bind(decision,now,now,id,id,token)
  ]
  if(decision!=='dismissed')commands.push(db.prepare('UPDATE community_messages SET hidden=1 WHERE id=? AND EXISTS(SELECT 1 FROM community_report_tickets WHERE message_id=? AND decision_id=?)').bind(id,id,token))
  if(decision==='suspended24'||decision==='suspended7')commands.push(db.prepare(`INSERT INTO community_chat_suspensions(id,owner,alias,until_at,created_at)
    SELECT ?,?,?,?,? WHERE EXISTS(SELECT 1 FROM community_report_tickets WHERE message_id=? AND decision_id=?)
    ON CONFLICT(owner) DO UPDATE SET until_at=MAX(community_chat_suspensions.until_at,excluded.until_at),created_at=excluded.created_at`).bind(crypto.randomUUID(),target.owner,aliasFor(target.owner),now+(decision==='suspended24'?86400000:7*86400000),now,id,token))
  const [result]=await db.batch(commands)
  return result.meta.changes?response({ok:true}):response({error:'Shikoyat allaqachon ko‘rib chiqilgan yoki topilmadi.'},409)
 }
 if(body.action==='kick'){
  const current=roomId(target.room)?await memberRoom(db,target.room,actor.owner):null
  if(!current||current.kind!=='class'||current.owner!==actor.owner||target.owner===actor.owner)return response({error:'Faqat sinf egasi boshqa a’zoni chiqarishi mumkin.'},403)
  const invite=crypto.randomUUID().replace(/-/g,'')
  await db.batch([
   db.prepare('DELETE FROM community_room_members WHERE room_id=? AND owner=?').bind(current.id,target.owner),
   db.prepare('UPDATE community_rooms SET invite=? WHERE id=?').bind(invite,current.id),
   db.prepare("UPDATE community_class_join_requests SET status='cancelled',updated_at=? WHERE room=? AND status='pending'").bind(now,current.id)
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
 if(body.action==='block'||body.action==='mute'){
  await db.batch([db.prepare('INSERT INTO community_contact_settings(id,owner,target,mode,created_at) VALUES(?,?,?,?,?) ON CONFLICT(owner,target) DO UPDATE SET mode=excluded.mode,created_at=excluded.created_at').bind(crypto.randomUUID(),actor.owner,target.owner,body.action,now),...(body.action==='block'?blockCleanup(db,actor.owner,target.owner,now):[])])
  return response({ok:true})
 }
 if(body.action==='report'){
  if(target.hidden)return response({error:'Xabar allaqachon yashirilgan.'},409)
  const reason=(reportReasons as readonly string[]).includes(String(body.reason))?String(body.reason):'other'
  const [saved,ticket]=await db.batch([
   db.prepare("INSERT OR IGNORE INTO community_reports(message_id,reporter,created_at,reason) SELECT ?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM community_report_tickets WHERE message_id=? AND status<>'pending')").bind(id,actor.owner,now,reason,id),
   db.prepare("INSERT OR IGNORE INTO community_report_tickets(message_id,created_at) SELECT ?,? WHERE EXISTS(SELECT 1 FROM community_reports WHERE message_id=?)").bind(id,now,id),
   db.prepare('INSERT OR IGNORE INTO community_report_receipts(reporter,message_id,reason,status,created_at,updated_at,reviewed_at) SELECT r.reporter,r.message_id,r.reason,t.status,r.created_at,COALESCE(t.reviewed_at,r.created_at),t.reviewed_at FROM community_reports r JOIN community_report_tickets t ON t.message_id=r.message_id WHERE r.message_id=? AND r.reporter=?').bind(id,actor.owner)
  ])
  if(ticket.meta.changes&&onNewReport){try{onNewReport()}catch{}}
  return response({ok:true,duplicate:!saved.meta.changes,status:'submitted'})
 }
 return response({error:'Noto‘g‘ri amal.'},400)
}
