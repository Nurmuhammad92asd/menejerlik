import {validateDraft,validDraftId,DRAFT_LIMIT,MAX_DRAFT_BODY,type DraftMeta} from './presentation-draft-shape'
const response=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store'}})
const error=(message:string,status=400)=>response({error:message},status)
type Row={payload:string;revision:number;updated_at:number}
export async function presentationDraftsApi(request:Request,db:D1Database,owner:string){
 const id=new URL(request.url).searchParams.get('id')
 if(request.method==='GET'){
  if(id!==null){
   if(!validDraftId(id))return error('Taqdimot raqami noto‘g‘ri.')
   const r=await db.prepare('SELECT payload,revision,updated_at FROM presentation_drafts WHERE owner=? AND id=?').bind(owner,id).first<Row>()
   return r?response({deck:JSON.parse(r.payload),revision:r.revision,updatedAt:r.updated_at}):error('Taqdimot topilmadi.',404)
  }
  const rows=(await db.prepare('SELECT id,topic,slide_count AS slideCount,revision,updated_at AS updatedAt FROM presentation_drafts WHERE owner=? ORDER BY updated_at DESC,id LIMIT ?').bind(owner,DRAFT_LIMIT).all<DraftMeta>()).results??[]
  return response({drafts:rows,limit:DRAFT_LIMIT})
 }
 if(request.method==='PUT'){
  const raw=await request.text();if(raw.length>MAX_DRAFT_BODY)return error('Taqdimot hajmi juda katta.',413)
  let deck,revision:number
  try{const body=JSON.parse(raw);deck=validateDraft(body.deck);revision=body.revision;if(!Number.isSafeInteger(revision)||revision<0)throw Error('Revision')}catch{return error('Taqdimot ma’lumotlarini tekshiring.')}
  const now=Date.now(),payload=JSON.stringify(deck)
  if(payload.length>MAX_DRAFT_BODY)return error('Taqdimot hajmi juda katta.',413)
  if(revision===0){
   const created=await db.prepare('INSERT OR IGNORE INTO presentation_drafts(owner,id,topic,slide_count,payload,revision,updated_at) SELECT ?,?,?,?,?,1,? WHERE (SELECT COUNT(*) FROM presentation_drafts WHERE owner=?)<?').bind(owner,deck.id,deck.topic,deck.slides.length,payload,now,owner,DRAFT_LIMIT).run()
   if(!created.meta.changes){
    const existing=await db.prepare('SELECT payload,revision,updated_at FROM presentation_drafts WHERE owner=? AND id=?').bind(owner,deck.id).first<Row>()
    // A response may be lost after the database committed. Accept the exact
    // previously committed version, but never overwrite a different draft.
    if(existing?.revision===1&&existing.payload===payload)return response({revision:existing.revision,updatedAt:existing.updated_at})
    return existing?error('Bu taqdimot avval saqlangan. Qayta oching yoki nusxa saqlang.',409):error('20 ta taqdimot chegarasi. Eski taqdimotni o‘chiring.',429)
   }
   return response({revision:1,updatedAt:now},201)
  }
  const saved=await db.prepare('UPDATE presentation_drafts SET topic=?,slide_count=?,payload=?,revision=revision+1,updated_at=? WHERE owner=? AND id=? AND revision=?').bind(deck.topic,deck.slides.length,payload,now,owner,deck.id,revision).run()
  if(saved.meta.changes)return response({revision:revision+1,updatedAt:now})
  const existing=await db.prepare('SELECT payload,revision,updated_at FROM presentation_drafts WHERE owner=? AND id=?').bind(owner,deck.id).first<Row>()
  if(existing?.revision===revision+1&&existing.payload===payload)return response({revision:existing.revision,updatedAt:existing.updated_at})
  return error('Taqdimot boshqa qurilmada o‘zgargan yoki o‘chirilgan. Nusxa sifatida saqlang.',409)
 }
 if(request.method==='DELETE'){
  const raw=new URL(request.url).searchParams.get('revision'),revision=Number(raw)
  if(!validDraftId(id)||!raw||!Number.isSafeInteger(revision)||revision<1)return error('Taqdimot raqami yoki versiyasi noto‘g‘ri.')
  const deleted=await db.prepare('DELETE FROM presentation_drafts WHERE owner=? AND id=? AND revision=?').bind(owner,id,revision).run()
  return deleted.meta.changes?response({ok:true}):error('Taqdimot o‘zgargan yoki topilmadi. Ro‘yxatni yangilang.',409)
 }
 return error('Usul ruxsat etilmagan.',405)
}
