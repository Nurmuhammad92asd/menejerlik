// Private Telegram dashboard: renders only server-recorded attempts.
export type PersonalPeriod = '7' | '30' | 'all'
type Attempt = {title:string;source:'app'|'group';correct:number;total:number;score:number;at:number}
export type PersonalSummary = {items:Attempt[];total:number;groupCount:number;appCount:number;accuracy:number|null}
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
   const weakest=[...summary.items].sort((a,b)=>a.score-b.score)[0]
   lines.push('','<b>Keyingi qadamlar</b>')
   if(weakest&&weakest.score<80)lines.push('1. So‘nggi sinovlardan qayta ishlash tavsiyasi: '+escapeBotText(weakest.title.slice(0,180))+' ('+weakest.score+'%).')
   else lines.push('1. O‘rganayotgan yo‘nalishingizda murakkabroq mashqni tanlang.')
   lines.push('2. Xato javoblarni tahlil qiling va mavzuni takrorlang.','3. Yangi sinov ishlang va haftalik natijangizni solishtiring.')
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
  [{text:'🚀 Dasturga kirish',web_app:{url:miniAppUrl}}],
  [{text:'🏠 Asosiy menyu',callback_data:'pm:home'}]
 ]}
}
