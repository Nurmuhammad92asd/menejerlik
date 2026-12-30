import {MARKET_CATEGORIES,MARKET_STEP,modeValid,moneyValid,sectorValid,type MarketSector} from './market-shared'
type Member={role:string;region:string;district:string;school:string;active:number}
type Actor={owner:string;admin:boolean;member:Member|null}
type Row={id:string;owner:string;highest_buyer:string|null;image:string|null;status:string;sector:string;mode:string;price:number;current_price:number;bid_count:number;ends_at:number|null}
const DAY=86400000
const response=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}})
const fail=(error:string,status=400)=>response({error},status)
let schema:Promise<unknown>|null=null
function ensure(db:D1Database){
 if(!schema)schema=db.batch([
 db.prepare("CREATE TABLE IF NOT EXISTS market_items(id TEXT PRIMARY KEY,owner TEXT NOT NULL,sector TEXT NOT NULL,category TEXT NOT NULL,title TEXT NOT NULL,description TEXT NOT NULL,mode TEXT NOT NULL,status TEXT NOT NULL,price INTEGER NOT NULL,current_price INTEGER NOT NULL,bid_count INTEGER NOT NULL DEFAULT 0,highest_buyer TEXT,last_offer_id TEXT,region TEXT NOT NULL,district TEXT NOT NULL,institution TEXT NOT NULL,delivery TEXT NOT NULL,image TEXT,created_at INTEGER NOT NULL,approved_at INTEGER,ends_at INTEGER,duration_hours INTEGER NOT NULL,reserved_at INTEGER)"),
 db.prepare("CREATE INDEX IF NOT EXISTS market_items_active ON market_items(status,sector,created_at)"),
 db.prepare("CREATE INDEX IF NOT EXISTS market_items_owner ON market_items(owner,created_at)"),
 db.prepare("CREATE TABLE IF NOT EXISTS market_offers(id TEXT PRIMARY KEY,item_id TEXT NOT NULL,buyer TEXT NOT NULL,amount INTEGER NOT NULL,created_at INTEGER NOT NULL)"),
 db.prepare("CREATE INDEX IF NOT EXISTS market_offers_buyer ON market_offers(buyer,item_id)"),
 db.prepare("CREATE TABLE IF NOT EXISTS market_favorites(owner TEXT NOT NULL,item_id TEXT NOT NULL,PRIMARY KEY(owner,item_id))"),
 ]).catch(e=>{schema=null;throw e})
 return schema
}
const safeText=(v:unknown,min:number,max:number)=>typeof v==='string'&&v.trim().length>=min&&v.trim().length<=max?v.trim():null
const personal=(v:string)=>/(?:https?:\/\/|www\.|@[\w_]+|\b\d[\d\s()+-]{7,}\d\b|[\w.+-]+@[\w.-]+\.[a-z]{2,})/i.test(v)
const imageValid=(v:unknown):v is string=>typeof v==='string'&&v.length<=160000&&v.startsWith('data:image/jpeg;base64,/9j/')&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(v)
const isId=(v:unknown):v is string=>typeof v==='string'&&/^[a-f0-9-]{36}$/.test(v)
const scope=(role:string):MarketSector=>role.startsWith('mtt-')?'preschool':role==='technical'?'technical':'school'
export async function closeMarket(db:D1Database,now=Date.now()){
 await db.prepare("UPDATE market_items SET status=CASE WHEN highest_buyer IS NULL THEN 'closed' ELSE 'reserved' END,reserved_at=CASE WHEN highest_buyer IS NULL THEN NULL ELSE ends_at END WHERE status='active' AND mode='auction' AND ends_at<=?").bind(now).run()
 await db.prepare("UPDATE market_items SET status='cancelled' WHERE status='reserved' AND reserved_at<=?").bind(now-DAY).run()
}
export async function marketApi(req:Request,db:D1Database,actor:Actor|null){
 const url=new URL(req.url),now=Date.now()
 if(!actor){return fail('Auksion uchun @topmenejerbot orqali telefon raqamingizni tasdiqlang.',401)}
 await ensure(db);await closeMarket(db,now)
 const owner=actor.owner
 if(req.method==='GET'){
  const view=url.searchParams.get('view')??'market',sector=url.searchParams.get('sector'),page=Math.max(1,Math.min(100,Number.parseInt(url.searchParams.get('page')??'1',10)||1)),limit=12
  if(!['market','mine','favorites','admin'].includes(view))return fail('Noto‘g‘ri bo‘lim.',400)
  if(view==='admin'&&!actor.admin)return fail('Ruxsat yo‘q.',403)
  const cond=view==='admin'?"status='pending'":view==='mine'?"(owner=? OR highest_buyer=? OR EXISTS(SELECT 1 FROM market_offers o WHERE o.item_id=market_items.id AND o.buyer=?))":view==='favorites'?"status='active' AND EXISTS(SELECT 1 FROM market_favorites f WHERE f.item_id=market_items.id AND f.owner=?)":"status='active'"
  const params:unknown[]=view==='mine'?[owner,owner,owner]:view==='favorites'?[owner]:[]
  let filter=sectorValid(sector)?' AND sector=?':''
  if(filter)params.push(sector)
  const mode=url.searchParams.get('mode'),category=url.searchParams.get('category'),sort=url.searchParams.get('sort')??'newest'
  if(modeValid(mode)){filter+=' AND mode=?';params.push(mode)}
  if(category&&Object.values(MARKET_CATEGORIES).some(c=>c.includes(category))){filter+=' AND category=?';params.push(category)}
  // Normalize common Uzbek apostrophes; instr() treats user input literally.
  const query=(url.searchParams.get('q')??'').slice(0,100).toLocaleLowerCase('uz').replace(/[‘’ʻʼ'`´]/g,'').replace(/ö/g,'o').replace(/ğ/g,'g').replace(/ş/g,'sh').replace(/ç/g,'ch').trim()
  const terms=query.split(/\s+/).filter(Boolean).slice(0,6)
  const normalized="replace(replace(replace(replace(replace(lower(title||' '||category||' '||description||' '||institution||' '||region||' '||district),char(39),''),'‘',''),'’',''),'ʻ',''),'ʼ','')"
  for(const term of terms){filter+=' AND instr('+normalized+',?)>0';params.push(term)}
  const order=sort==='price-asc'?'current_price ASC,created_at DESC,id':sort==='price-desc'?'current_price DESC,created_at DESC,id':sort==='ending'?'CASE WHEN ends_at IS NULL THEN 1 ELSE 0 END,ends_at ASC,created_at DESC,id':'created_at DESC,id'
  const cols="id,sector,category,title,description,mode,status,price,current_price,bid_count,ends_at,created_at,region,district,institution,delivery,owner,highest_buyer,CASE WHEN image IS NULL THEN 0 ELSE 1 END has_image, image,COUNT(*) OVER() matched_count"
  const rows=await db.prepare("SELECT "+cols+", EXISTS(SELECT 1 FROM market_favorites f WHERE f.item_id=market_items.id AND f.owner=?) is_favorite, EXISTS(SELECT 1 FROM market_offers o WHERE o.item_id=market_items.id AND o.buyer=?) interested FROM market_items WHERE "+cond+filter+" ORDER BY "+order+" LIMIT ? OFFSET ?").bind(owner,owner,...params,limit+1,(page-1)*limit).all<Row&Record<string,unknown>>()
  const items=(rows.results??[]).slice(0,limit).map(({owner:seller,highest_buyer,image,matched_count,...row})=>({...row,mine:seller===owner,leading:highest_buyer===owner,interested:Boolean(row.interested),is_favorite:Boolean(row.is_favorite),preview:image}))
  const ranks=view==='market'?await db.prepare("SELECT sector,region,district,institution,COUNT(*) projects,SUM(CASE WHEN status='reserved' THEN 1 ELSE 0 END) reservations FROM market_items WHERE approved_at IS NOT NULL AND status IN ('active','reserved','closed') "+(sectorValid(sector)?"AND sector=? ":"")+"GROUP BY sector,region,district,institution ORDER BY projects DESC,institution ASC LIMIT 15").bind(...(sectorValid(sector)?[sector]:[])).all():{results:[]}
  const member=actor.member?.active?{sector:scope(actor.member.role),region:actor.member.region,district:actor.member.district,institution:actor.member.school}:null
  return response({items,total:Number(rows.results?.[0]?.matched_count??0),hasMore:(rows.results??[]).length>limit,admin:actor.admin,member,ranks:ranks.results??[],paymentEnabled:false})
 }
 if(req.method!=='POST')return fail('Usul mavjud emas.',405)
 const length=Number(req.headers.get('content-length')??0);if(length>180000)return fail('Fayl juda katta.',413)
 const raw=await req.text();if(raw.length>180000)return fail('Fayl juda katta.',413)
 let body:Record<string,unknown>;try{body=JSON.parse(raw)}catch{return fail('Noto‘g‘ri so‘rov.')}
 if(!body||typeof body!=='object')return fail('Noto‘g‘ri so‘rov.')
 if(body.action==='create'){
  const member=actor.member,sector=body.sector,title=safeText(body.title,3,80),desc=safeText(body.description,10,600),delivery=safeText(body.delivery,3,70)
  if(!member?.active)return fail('Avval muassasa profilini ro‘yxatdan o‘tkazing.',403)
  if(!sectorValid(sector)||scope(member.role)!==sector||!modeValid(body.mode)||!title||!desc||!delivery||personal(title+' '+desc+' '+delivery)||!moneyValid(body.price)||!MARKET_CATEGORIES[sector].includes(String(body.category))||![24,48,72].includes(Number(body.hours))||body.consent!==true||(body.image!==null&&!imageValid(body.image)))return fail('E’lon ma’lumotlari yoki rozilik noto‘g‘ri. Shaxsiy aloqa ma’lumotlarini kiritmang.')
  const count=await db.prepare("SELECT COUNT(*) n FROM market_items WHERE owner=? AND (status IN ('pending','active','reserved') OR created_at>?)").bind(owner,now-DAY).first<{n:number}>()
  if((count?.n??0)>=5)return fail('Hozircha 5 tagacha e’lon joylashtirish mumkin.',429)
  const id=crypto.randomUUID()
  await db.prepare("INSERT INTO market_items(id,owner,sector,category,title,description,mode,status,price,current_price,region,district,institution,delivery,image,created_at,duration_hours) VALUES(?,?,?,?,?,?,?,'pending',?,?,?,?,?,?,?,?,?)").bind(id,owner,sector,body.category,title,desc,body.mode,body.price,body.price,member.region,member.district,member.school,delivery,body.image??null,now,Number(body.hours)).run()
  return response({success:true,id,message:'E’lon tekshiruvga yuborildi.'},201)
 }
 if(!isId(body.id))return fail('E’lon topilmadi.',404)
 const id=body.id
 if(body.action==='favorite'){
  if(body.enabled===true)await db.prepare("INSERT OR IGNORE INTO market_favorites(owner,item_id) SELECT ?,id FROM market_items WHERE id=? AND status='active'").bind(owner,id).run()
  else await db.prepare("DELETE FROM market_favorites WHERE owner=? AND item_id=?").bind(owner,id).run()
  return response({success:true})
 }
 if(body.action==='approve'||body.action==='reject'){
  if(!actor.admin)return fail('Administrator ruxsati kerak.',403)
  const result=body.action==='approve'?await db.prepare("UPDATE market_items SET status='active',approved_at=?,ends_at=CASE WHEN mode='auction' THEN ?+duration_hours*3600000 ELSE NULL END WHERE id=? AND status='pending'").bind(now,now,id).run():await db.prepare("UPDATE market_items SET status='rejected' WHERE id=? AND status='pending'").bind(id).run()
  return result.meta.changes===1?response({success:true}):fail('E’lon holati o‘zgargan.',409)
 }
 if(body.action==='cancel'){
  const result=await db.prepare("UPDATE market_items SET status='cancelled' WHERE id=? AND (owner=? OR highest_buyer=? OR ?) AND (status IN ('pending','reserved') OR (status='active' AND bid_count=0))").bind(id,owner,owner,actor.admin?1:0).run()
  return result.meta.changes===1?response({success:true}):fail('Hozir bekor qilib bo‘lmaydi.',409)
 }
 if(body.action==='bid'||body.action==='reserve'){
  if(body.ack!==true)return fail('Taklif to‘lov majburiyati emasligini tasdiqlang.')
  const offerId=crypto.randomUUID()
  const amount=body.amount
  if(!moneyValid(amount))return fail('Narx 1 000 so‘mlik qadam bilan bo‘lishi kerak.')
  // Atomic conditional update + offer history in a single D1 batch; stale/concurrent offers cannot win twice.
  const update=body.action==='bid'?db.prepare("UPDATE market_items SET current_price=?,highest_buyer=?,bid_count=bid_count+1,last_offer_id=?,ends_at=CASE WHEN ends_at-? <120000 THEN MIN(?+120000,approved_at+duration_hours*3600000+600000) ELSE ends_at END WHERE id=? AND status='active' AND mode='auction' AND ends_at>? AND owner<>? AND (highest_buyer IS NULL OR highest_buyer<>?) AND ?>=CASE WHEN bid_count=0 THEN price ELSE current_price+? END").bind(amount,owner,offerId,now,now,id,now,owner,owner,amount,MARKET_STEP):
    db.prepare("UPDATE market_items SET status='reserved',reserved_at=?,current_price=price,highest_buyer=?,bid_count=bid_count+1,last_offer_id=? WHERE id=? AND status='active' AND mode IN ('fixed','custom') AND owner<>? AND price=?").bind(now,owner,offerId,id,owner,amount)
  const results=await db.batch([update,db.prepare("INSERT INTO market_offers(id,item_id,buyer,amount,created_at) SELECT ?,id,?,?,? FROM market_items WHERE id=? AND last_offer_id=?").bind(offerId,owner,amount,now,id,offerId)])
  if(results[0].meta.changes!==1)return fail('Narx yoki holat o‘zgardi, yangilang. O‘z mahsulotingizga yoki yetakchi taklifingizga qayta taklif berib bo‘lmaydi.',409)
  return response({success:true,message:body.action==='bid'?'Taklif qabul qilindi.':'Buyurtma so‘rovi band qilindi. To‘lov hali mavjud emas.'})
 }
 return fail('Amal mavjud emas.',400)
}
