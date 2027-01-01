// Private Telegram dashboard: renders only server-recorded attempts.
export type PersonalPeriod = '7' | '30' | 'all'
type Attempt = {title:string;source:'app'|'group';correct:number;total:number;score:number;at:number}
export type PersonalSummary = {items:Attempt[];total:number;groupCount:number;appCount:number;accuracy:number|null;directionStats?:DirectionInsight[]}
export type DirectionInsight = {direction:string;label:string;attempts:number;correct:number;questions:number;accuracy:number}
export function personalPeriod(raw:unknown):PersonalPeriod {
 return raw==='7'||raw==='30'?raw:'all'
}
export const escapeBotText=(value:string)=>value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
export function ownPrivateChat(chat:{id:number;type:string}|undefined,user:{id:number;is_bot?:boolean}|undefined){
 return !!chat&&!!user&&!user.is_bot&&chat.type==='private'&&chat.id===user.id
}
export function personalPanel(summary:PersonalSummary,period:PersonalPeriod,plan=false){
 const heading=plan?'🎯 Shaxsiy tayyorgarlik rejasi':'📊 Mening natijalarim'
 const when=period==='7'?'Oxirgi 7 kun':period==='30'?'Oxirgi 30 kun':'Barcha vaqt'
 const lines=['<b>'+heading+'</b>',when,'']
 if(!summary.total){
  lines.push('Hozircha yakunlangan va serverda saqlangan sinovlar yo‘q.','Ilovada yo‘nalishni tanlab birinchi sinovingizni yakunlang.')
 }else{
  lines.push('📝 Sinovlar: '+summary.total,'📱 Ilovada: '+summary.appCount+'  ·  👥 Guruhda: '+summary.groupCount)
  if(summary.accuracy!==null)lines.push('🎯 Umumiy aniqlik: '+summary.accuracy+'%')
  if(plan){
   const directions=[...(summary.directionStats??[])].sort((a,b)=>a.accuracy-b.accuracy||b.questions-a.questions||a.direction.localeCompare(b.direction))
   const reliable=directions.filter(d=>d.questions>=10)
   const weakest=reliable[0],strongest=reliable[reliable.length-1]
   const line=(d:DirectionInsight)=>escapeBotText(d.label)+' — '+d.accuracy+'% ('+d.correct+'/'+d.questions+', '+d.attempts+' sinov)'
   if(directions.length){
    lines.push('','<b>Yo‘nalishlar bo‘yicha tahlil</b>')
    for(const d of directions.slice(0,4))lines.push((d.questions<10?'⚪':d.accuracy<70?'🔴':d.accuracy<85?'🟡':'🟢')+' '+line(d)+(d.questions<10?' · ma’lumot kam':''))
    if(strongest&&strongest.accuracy>=85&&reliable.length>1)lines.push('🏅 Kuchli yo‘nalish: '+line(strongest))
   }
   lines.push('','<b>Keyingi mashg‘ulot rejasi</b>')
   if(weakest&&weakest.accuracy<85){
    lines.push('1. '+escapeBotText(weakest.label)+' yo‘nalishidan 10 ta mashq ishlang.','2. Xatolarni tahlil qiling va tegishli mavzuni takrorlang.','3. Qayta sinovda avvalgi '+weakest.accuracy+'% dan yuqori natijani maqsad qiling.')
   }else if(weakest){
    lines.push('1. Murakkabroq testlar orqali bilimni mustahkamlang.','2. Xato ishlangan savollarni qayta ko‘rib chiqing.','3. Keyingi sinov natijasini solishtiring.')
   }else if(directions.length){
    lines.push('1. Xulosa chiqarish uchun tanlagan yo‘nalishda kamida 10 ta savol natijasini to‘plang.','2. Keyin yana ushbu rejani oching.')
   }else{
    const recent=[...summary.items].sort((a,b)=>a.score-b.score)[0]
    lines.push(recent?'1. So‘nggi natija: '+escapeBotText(recent.title.slice(0,180))+' ('+recent.score+'%).':'1. Yangi mashq ishlang.','2. Xatolarni ko‘rib chiqing va mavzuni takrorlang.')
   }
   lines.push('💡 Tahlil tanlangan davrdagi yakunlangan sinovlar asosida.')
  }else{
   lines.push('','<b>So‘nggi sinovlar</b>')
   for(const item of summary.items.slice(0,5)){
    lines.push((item.source==='group'?'👥 ':'📱 ')+escapeBotText(item.title.slice(0,180))+' — '+item.correct+'/'+item.total+' ('+item.score+'%)')
   }
  }
 }
 lines.push('','Faqat yakunlangan, serverda qayd etilgan natijalar.')
 return lines.join('\n')
}
export function personalPanelKeyboard(period:PersonalPeriod,miniAppUrl:string,plan=false){
 return {inline_keyboard:[
  (['7','30','all'] as const).map(p=>({text:(period===p?'✓ ':'')+(p==='7'?'7 kun':p==='30'?'30 kun':'Hammasi'),callback_data:'pm:'+(plan?'plan:':'results:')+p})),
  [{text:plan?'📊 Natijalarim':'🎯 Tayyorlanish rejam',callback_data:'pm:'+(plan?'results:':'plan:')+period}],
  [{text:'📝 Test yo‘nalishlari',callback_data:'pm:tests'}],
  [{text:'🚀 Dasturga kirish',web_app:{url:miniAppUrl}}],
  [{text:'🏠 Asosiy menyu',callback_data:'pm:home'}]
 ]}
}
