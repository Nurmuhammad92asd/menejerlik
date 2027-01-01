// OmniRoute server is fixed by the operator. Never accept an upstream URL from a client.
export interface OmniRouteEnv {
  DB: D1Database
  AI?: {run(model:string,input:Record<string,unknown>):Promise<unknown>}
  AI_WORKERS_FREE_CONFIRMED?: string
  OMNIROUTE_BASE_URL?: string
  OMNIROUTE_MODEL?: string
  OMNIROUTE_SYSTEM_KEY?: string
  AI_AUTOGENERATE?: string
  AI_DAILY_BATCHES?: string
  OMNIROUTE_USER_KEY?: string
  AI_FREE_ROUTE_READY?: string
  AI_USER_DAILY_LIMIT?: string
  AI_GLOBAL_DAILY_LIMIT?: string
  AI_ADMIN_TELEGRAM_ID?: string
}
export type AIQuestion = { question: string; options: string[]; answer: number; explanation: string }
export type DailyPractice = { subject: string; questions: AIQuestion[] }
type Report = { recommendations: string[] }
const schoolSubjects = ['Matematika','Ona tili va adabiyot','O‘qish savodxonligi','Ingliz tili','Rus tili','Tabiiy fanlar','Tarix','Geografiya','Fizika','Kimyo','Biologiya','Informatika','Musiqa','Tasviriy san’at','Texnologiya','Jismoniy tarbiya','Tarbiya']
const subjects = [...schoolSubjects,'Maktab direktorlari','Maktabgacha ta’lim','Texnikum','Mantiq va IQ','PISA','Prezident maktabi','Pedagoglar va attestatsiya']
export const aiSubjects: readonly string[] = subjects
const difficulties=['oson','o‘rta','murakkab'] as const
const gradeBounds=(subject:string):[number,number]=>[({Fizika:7,Kimyo:7,Biologiya:5,Geografiya:5,Tarix:5,'Rus tili':2,Informatika:5} as Record<string,number>)[subject]??1,subject==='O‘qish savodxonligi'?4:subject==='Tabiiy fanlar'?6:11]
export function dailyBatchCount(env:OmniRouteEnv){const n=Number(env.AI_DAILY_BATCHES??'1');return Number.isInteger(n)&&n>=1&&n<=24?n:1}
function boundedLimit(value:string|undefined,fallback:number,max:number){const n=Number(value??fallback);return Number.isInteger(n)&&n>=0&&n<=max?n:fallback}
export function userDailyLimit(env:OmniRouteEnv){return boundedLimit(env.AI_USER_DAILY_LIMIT,10,100)}
export function globalDailyLimit(env:OmniRouteEnv){return boundedLimit(env.AI_GLOBAL_DAILY_LIMIT,100,10000)}
function omniReady(env:OmniRouteEnv){return omniConfigured(env)&&env.AI_FREE_ROUTE_READY==='true'&&Boolean(env.OMNIROUTE_USER_KEY)&&env.OMNIROUTE_USER_KEY!==env.OMNIROUTE_SYSTEM_KEY}
export function workerReady(env:OmniRouteEnv){return env.AI_WORKERS_FREE_CONFIRMED==='true'&&typeof env.AI?.run==='function'}
export function sharedReady(env:OmniRouteEnv){return omniReady(env)||workerReady(env)}
export function configured(env:OmniRouteEnv){return omniConfigured(env)||workerReady(env)}
export function dailyConfigured(env:OmniRouteEnv){return omniConfigured(env)&&Boolean(env.OMNIROUTE_SYSTEM_KEY)&&env.AI_AUTOGENERATE==='true'}
const dayKey = (date = new Date()) => new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tashkent',year:'numeric',month:'2-digit',day:'2-digit'}).format(date)
const fail = (message:string,status=400) => Response.json({error:message},{status,headers:{'Cache-Control':'no-store'}})
const success = (data:unknown) => Response.json(data,{headers:{'Cache-Control':'no-store'}})
function omniConfigured(env:OmniRouteEnv) { try{const u=new URL(env.OMNIROUTE_BASE_URL??'');return Boolean(env.OMNIROUTE_MODEL&&u.protocol==='https:'&&!u.username&&!u.password&&!u.search&&!u.hash&&/\/v1\/?$/.test(u.pathname))}catch{return false} }
export async function requestOmniRoute(env:OmniRouteEnv,key:string,system:string,prompt:string,maxTokens=1000):Promise<string> {
  if(!omniConfigured(env)) throw new Error('OmniRoute hali sozlanmagan.')
  const url = new URL(env.OMNIROUTE_BASE_URL!)
  if(url.protocol!=='https:' || url.username || url.password || url.search || url.hash || !/\/v1\/?$/.test(url.pathname)) throw new Error('OmniRoute HTTPS /v1 manzilini sozlang.')
  url.pathname=url.pathname.replace(/\/$/,'')+'/chat/completions'
  const controller=new AbortController()
  const timer=setTimeout(()=>controller.abort(),45000)
  try {
    const response=await fetch(url,{method:'POST',redirect:'error',signal:controller.signal,headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},body:JSON.stringify({model:env.OMNIROUTE_MODEL,messages:[{role:'system',content:system+'\nÖzbekça matnda yangi alifbodan foydalan: Ö ö, Ğ ğ, Ş ş, Ç ç. Inglizcha savollar, kodlar va JSON kalitlari asl shaklida qolsin.'},{role:'user',content:prompt}],max_tokens:maxTokens,stream:false})})
    if(!response.ok) throw new Error(response.status===429?'AI limiti tugagan.':response.status===401||response.status===403?'AI kaliti yoki ruxsati noto‘g‘ri.':'AI serveri vaqtincha javob bermadi.')
    const data=await response.json() as {choices?:{message?:{content?:string}}[]}
    const answer=data.choices?.[0]?.message?.content
    if(typeof answer!=='string'||!answer.trim()||answer.length>60000) throw new Error('AI javobi yaroqsiz.')
    return answer.trim()
  } finally {clearTimeout(timer)}
}
const normalize=(v:string)=>v.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
function bounded(value:unknown,min:number,max:number):value is string{return typeof value==='string'&&value.trim().length>=min&&value.length<=max}
export function validatePractice(raw:unknown,count:number):AIQuestion[] {
  if(!Array.isArray(raw)||raw.length!==count) throw new Error('Savollar soni noto‘g‘ri.')
  const seen=new Set<string>()
  return raw.map((q:AIQuestion)=>{
    if(!q||!bounded(q.question,12,500)||!bounded(q.explanation,8,1000)||!Array.isArray(q.options)||q.options.length!==4||!q.options.every(o=>bounded(o,1,250))||new Set(q.options.map(normalize)).size!==4||q.options.some(o=>!normalize(o))||!Number.isInteger(q.answer)||q.answer<0||q.answer>3)throw new Error('Savol shakli yaroqsiz.')
    const fingerprint=normalize(q.question)
    if(seen.has(fingerprint))throw new Error('Takroriy savol.')
    seen.add(fingerprint)
    return {question:q.question.trim(),options:q.options.map(o=>o.trim()),answer:q.answer,explanation:q.explanation.trim()}
  })
}
function parseAI(text:string):unknown {return JSON.parse(text.replace(/^\s*```(?:json)?\s*/i,'').replace(/\s*```\s*$/,''))}
const instructions='O‘zbek lotin tilida original o‘quv mashqlarini tuz. Aniq bilmagan huquqiy moddalar, sanalar va faktlarni to‘qima. Har bir savolda faqat bitta to‘g‘ri javob va 4 xil variant bo‘lsin. Oddiy matn, HTML emas. Faqat so‘ralgan JSON qaytar.'
function subjectLabel(subject:string,grade:number){return schoolSubjects.includes(subject)?subject+' · '+grade+'-sinf':subject}
function promptFor(subject:string,count:number){return subject+' bo‘yicha '+count+' ta turli, saviyasi mos savol yarat. JSON shakli: {"questions":[{"question":"...","options":["...","...","...","..."],"answer":0,"explanation":"..."}]}. answer 0–3 indeks.'}
async function ensure(env:OmniRouteEnv){
  await env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS ai_daily_usage (day TEXT NOT NULL,user_id TEXT NOT NULL,count INTEGER NOT NULL,PRIMARY KEY(day,user_id))'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS ai_limit_settings (id INTEGER PRIMARY KEY CHECK(id=1), user_limit INTEGER NOT NULL, global_limit INTEGER NOT NULL)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS ai_daily_practice (day TEXT PRIMARY KEY,subject TEXT NOT NULL,state TEXT NOT NULL,payload TEXT,report TEXT)'),
  ])
}
async function limits(env:OmniRouteEnv){
  const row=await env.DB.prepare('SELECT user_limit,global_limit FROM ai_limit_settings WHERE id=1').first<{user_limit:number;global_limit:number}>()
  return {userLimit:Math.min(userDailyLimit(env),row?.user_limit??userDailyLimit(env)),globalLimit:Math.min(globalDailyLimit(env),row?.global_limit??globalDailyLimit(env))}
}
async function limit(env:OmniRouteEnv,userId:string,userLimit:number,globalLimit:number){
  if(userLimit<=0||globalLimit<=0)return false
  const day=dayKey()
  // One atomic D1 statement enforces both ceilings, including concurrent callers.
  const result=await env.DB.prepare('INSERT INTO ai_daily_usage(day,user_id,count) SELECT ?,?,1 WHERE (SELECT COALESCE(SUM(count),0) FROM ai_daily_usage WHERE day=?)<? ON CONFLICT(day,user_id) DO UPDATE SET count=count+1 WHERE count<?').bind(day,userId,day,globalLimit,userLimit).run()
  return (result.meta.changes??0)>0
}
export async function aiApi(request:Request,env:OmniRouteEnv,userId:string,bankPractice?:(subject:string,grade:number,count:number,difficulty:string,topic:string)=>AIQuestion[]):Promise<Response>{
  const admin=userId===env.AI_ADMIN_TELEGRAM_ID
  try {
    if(request.method==='GET'){
      await ensure(env)
      const rows=await env.DB.prepare("SELECT day,payload FROM ai_daily_practice WHERE state='published' ORDER BY day DESC LIMIT 30").all<{day:string,payload:string}>()
      let report:Report|null=null
      if(admin){
        const row=await env.DB.prepare("SELECT report FROM ai_daily_practice WHERE state='published' ORDER BY day DESC LIMIT 1").first<{report:string}>()
        if(row?.report)report=JSON.parse(row.report)
      }
      const rawCaps=await limits(env)
      const caps=!omniReady(env)&&workerReady(env)?{userLimit:Math.min(3,rawCaps.userLimit),globalLimit:Math.min(20,rawCaps.globalLimit)}:rawCaps
      const usage=await env.DB.prepare('SELECT count FROM ai_daily_usage WHERE day=? AND user_id=?').bind(dayKey(),userId).first<{count:number}>()
      return success({configured:sharedReady(env),aiTestAvailable:omniReady(env),bankAvailable:Boolean(bankPractice),...caps,remaining:Math.max(0,caps.userLimit-(usage?.count??0)),...(admin?{maxUserLimit:userDailyLimit(env),maxGlobalLimit:globalDailyLimit(env)}:{}),automated:dailyConfigured(env),dailyBatches:dailyBatchCount(env),admin,subjects,practice:(rows.results??[]).map(row=>({id:row.day,day:row.day.slice(0,10),...JSON.parse(row.payload)})),report})
    }
    if(request.method!=='POST')return fail('Usul ruxsat etilmagan.',405)
    const input=await request.text()
    if(input.length>9000)return fail('So‘rov juda uzun.',413)
    const body=JSON.parse(input) as {question?:unknown;mode?:unknown;subject?:unknown;grade?:unknown;difficulty?:unknown;count?:unknown;topic?:unknown;userLimit?:unknown;globalLimit?:unknown;source?:unknown}
    if(body.mode==='limits'){
      if(!admin)return fail('Faqat administrator uchun.',403)
      if(!Number.isInteger(body.userLimit)||Number(body.userLimit)<0||Number(body.userLimit)>userDailyLimit(env)||!Number.isInteger(body.globalLimit)||Number(body.globalLimit)<0||Number(body.globalLimit)>globalDailyLimit(env))return fail('Limit ruxsat etilgan chegaradan oshmasin.')
      await ensure(env)
      await env.DB.prepare('INSERT INTO ai_limit_settings(id,user_limit,global_limit) VALUES(1,?,?) ON CONFLICT(id) DO UPDATE SET user_limit=excluded.user_limit,global_limit=excluded.global_limit').bind(body.userLimit,body.globalLimit).run()
      return success({ok:true})
    }
    if(!sharedReady(env)&&!(body.mode==='test'&&bankPractice))return fail('AI suhbat xizmati hali administrator tomonidan ulanmagan.',503)
    const key=env.OMNIROUTE_USER_KEY!
    let label='',count=10,extra=''
    if(body.mode==='test'){
      if(typeof body.subject!=='string'||!subjects.includes(body.subject))return fail('Yo‘nalishni tanlang.')
      if(schoolSubjects.includes(body.subject)){
        const [min,max]=gradeBounds(body.subject)
        if(!Number.isInteger(body.grade)||Number(body.grade)<min||Number(body.grade)>max)return fail('Ushbu fan uchun '+min+'–'+max+'-sinfni tanlang.')
      }
      count=Number(body.count??10)
      if(![10,20,30].includes(count))return fail('10, 20 yoki 30 savolni tanlang.')
      const difficulty=body.difficulty??'o‘rta'
      if(typeof difficulty!=='string'||!difficulties.some(x=>x===difficulty))return fail('Qiyinlik darajasini tanlang.')
      if(body.topic!==undefined&&body.topic!==''&&!bounded(body.topic,1,150))return fail('Mavzu 150 belgidan oshmasin.')
      extra=' Qiyinlik: '+difficulty+'. Mavzu (faqat fan doirasida): '+String(body.topic??'umumiy').slice(0,150)+'.'
      label=subjectLabel(body.subject,Number(body.grade))
    }else if(body.mode!=='chat'||!bounded(body.question,1,2000))return fail('Savol 1–2000 belgidan iborat bo‘lishi kerak.')
    if(body.mode==='test'&&bankPractice&&(!omniReady(env)||body.source==='bank')){
      const questions=bankPractice(String(body.subject),Number(body.grade),count,String(body.difficulty??'o‘rta'),String(body.topic??''))
      if(!questions.length)return fail('Bu mavzu yoki darajaga mos tayyor savol topilmadi. Mavzuni qisqartiring yoki boshqa darajani tanlang.',404)
      return success({practice:{subject:label,questions,source:'bank'}})
    }
    if(body.mode==='test'&&!omniReady(env))return fail('AI test generatsiyasi vaqtinça mavjud emas.',503)
    if(!sharedReady(env))return fail('AI suhbat xizmati hali administrator tomonidan ulanmagan. Tayyor test bankidan foydalanishingiz mumkin.',503)
    await ensure(env)
    const caps=await limits(env)
    const workerOnly=!omniReady(env)&&workerReady(env)
    if(!await limit(env,userId,workerOnly?Math.min(3,caps.userLimit):caps.userLimit,workerOnly?Math.min(20,caps.globalLimit):caps.globalLimit))return fail('Bugungi shaxsiy yoki platforma AI limiti tugadi.',429)
    if(body.mode==='test'){
      const raw=parseAI(await requestOmniRoute(env,key,instructions,promptFor(label,count)+extra,Math.min(10000,350*count))) as {questions:unknown}
      return success({practice:{subject:label,questions:validatePractice(raw.questions,count)}})
    }
    const system='Sen BILIM AI ta’lim yordamchisisan. Özbek lotin tilida Ö ö, Ğ ğ, Ş ş, Ç ç harflari bilan qisqa, amaliy javob ber. Bilmagan ma’lumotni to‘qima, huquqiy masalalarda rasmiy manbani tekshirishni ayt. Shaxsiy yoki maxfiy ma’lumot so‘rama.'
    if(workerOnly){
      const data=await env.AI!.run('@cf/google/gemma-4-26b-a4b-it',{messages:[{role:'system',content:system},{role:'user',content:String(body.question)}],max_completion_tokens:800,stream:false,store:false}) as {response?:unknown;choices?:{message?:{content?:unknown}}[]}
      const answer=data.choices?.[0]?.message?.content??data.response
      if(typeof answer!=='string'||!answer.trim()||answer.length>6000)return fail('AI javobi vaqtincha mavjud emas.',502)
      return success({answer:answer.trim()})
    }
    const answer=await requestOmniRoute(env,key,system,String(body.question))
    return success({answer})
  }catch{return fail('AI bilan bog‘lanish yoki javobni tekshirish muvaffaqiyatsiz. Qayta urinib ko‘ring.',502)}
}
export async function generateDailyPractice(env:OmniRouteEnv,date:Date){
  if(!dailyConfigured(env)||!env.OMNIROUTE_SYSTEM_KEY)return
  // Hourly slots from 04:00 Tashkent; operator caps the daily system budget.
  const slot=(date.getUTCHours()+5+24-4)%24,batches=dailyBatchCount(env)
  if(slot>=batches)return
  const day=dayKey(new Date(date.getTime()-slot*3600000)),ordinal=Math.floor(Date.parse(day+'T00:00:00Z')/86400000)
  const batchKey=slot===0?day:day+'#'+String(slot).padStart(2,'0')
  const sequence=ordinal*batches+slot,subject=subjects[sequence%subjects.length]
  const cycle=Math.floor(sequence/subjects.length),[minGrade,maxGrade]=gradeBounds(subject)
  const grade=minGrade+cycle%(maxGrade-minGrade+1)
  const label=subjectLabel(subject,grade)
  await ensure(env)
  const claim=await env.DB.prepare("INSERT OR IGNORE INTO ai_daily_practice(day,subject,state) VALUES(?,?,'running')").bind(batchKey,label).run()
  if(!claim.meta.changes)return
  try{
    // Only anonymous aggregate statistics go to the gateway, no student identifiers.
    let stats:unknown=[]
    try{
      const rows=await env.DB.prepare('SELECT category_id,COUNT(*) AS attempts,ROUND(AVG(score),1) AS average FROM attempts WHERE created_at>=? GROUP BY category_id HAVING COUNT(*)>=5 ORDER BY COUNT(*) DESC LIMIT 20').bind(date.getTime()-7*86400000).all<{category_id:string,attempts:number,average:number}>()
      stats=(rows.results??[]).filter(r=>/^[a-z0-9_-]{1,60}$/i.test(r.category_id))
    }catch{}
    const prompt=promptFor(label,10)+' JSON obyektiga "recommendations" nomli 3 ta qisqa, amaliy taklif massivi ham qo‘sh. Takliflar sayt ta’lim jarayonini yaxshilashga oid bo‘lsin. Oxirgi haftaning anonim agregat statistikasi: '+JSON.stringify(stats)+'. Statistikada ma’lumot yo‘q bo‘lsa buni hisobga ol.'
    const parsed=parseAI(await requestOmniRoute(env,env.OMNIROUTE_SYSTEM_KEY,instructions,prompt,4200)) as {questions:unknown,recommendations:unknown}
    const questions=validatePractice(parsed.questions,10)
    if(!Array.isArray(parsed.recommendations)||parsed.recommendations.length!==3||!parsed.recommendations.every(x=>bounded(x,5,500)))throw new Error('Report invalid')
    const recent=await env.DB.prepare("SELECT payload FROM ai_daily_practice WHERE state='published' ORDER BY day DESC LIMIT 30").all<{payload:string}>()
    const seen=new Set((recent.results??[]).flatMap(row=>(JSON.parse(row.payload) as DailyPractice).questions.map(q=>normalize(q.question))))
    if(questions.some(q=>seen.has(normalize(q.question))))throw new Error('Duplicate daily question')
    await env.DB.prepare("UPDATE ai_daily_practice SET state='published',payload=?,report=? WHERE day=? AND state='running'").bind(JSON.stringify({subject:label,questions}),JSON.stringify({recommendations:parsed.recommendations}),batchKey).run()
  }catch{
    await env.DB.prepare("UPDATE ai_daily_practice SET state='failed' WHERE day=?").bind(batchKey).run()
  }
}

// Presentation generation uses the same authenticated daily budget as the AI tutor.
export async function presentationAIText(env:OmniRouteEnv,userId:string,prompt:string):Promise<{text:string}|{error:string;status:number}>{
 if(!sharedReady(env))return {error:'AI taqdimot xizmati hali ulanmagan. Tahrirlanuvchi qolipdan foydalaning.',status:503}
 await ensure(env)
 const caps=await limits(env),workerOnly=!omniReady(env)&&workerReady(env)
 if(!await limit(env,userId,workerOnly?Math.min(3,caps.userLimit):caps.userLimit,workerOnly?Math.min(20,caps.globalLimit):caps.globalLimit))return {error:'Bugungi AI limiti tugadi. Qolip orqali davom etishingiz mumkin.',status:429}
 const system='Sen Bilim AI taqdimot muharririsan. O‘zbek lotin tilida aniq va amaliy slayd matni yoz. Manba yoki dalilni o‘ylab topma. Faqat JSON obyekt qaytar.'
 try{
  if(workerOnly){
   const data=await env.AI!.run('@cf/google/gemma-4-26b-a4b-it',{messages:[{role:'system',content:system},{role:'user',content:prompt}],max_completion_tokens:4000,stream:false,store:false}) as {response?:unknown;choices?:{message?:{content?:unknown}}[]}
   const text=data.choices?.[0]?.message?.content??data.response
   if(typeof text!=='string'||!text.trim()||text.length>30000)throw Error('AI output invalid')
   return {text}
  }
  return {text:await requestOmniRoute(env,env.OMNIROUTE_USER_KEY!,system,prompt,4000)}
 }catch{return {error:'AI vaqtincha javob bermadi. Qolipdan foydalaning yoki keyinroq qayta urinib ko‘ring.',status:502}}
}
