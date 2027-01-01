export type CalendarAgendaItem={id:string;room:string;kind:'assignment'|'poll'|'meeting';title:string;roomTitle:string;dueAt:number|null;closed:boolean;completed:boolean}
const escapeValue=(s:string)=>s.replace(/\\/g,'\\\\').replace(/\r\n|\r|\n/g,'\\n').replace(/[;,]/g,m=>'\\'+m).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,'')
const utc=(ms:number)=>new Date(ms).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z')
function fold(line:string){
 const encoder=new TextEncoder();let result='',width=0
 for(const ch of line){const size=encoder.encode(ch).length;if(width+size>75){result+='\r\n ';width=1}result+=ch;width+=size}
 return result
}
export function communityCalendar(items:CalendarAgendaItem[],now=Date.now()){
 const stamp=utc(now),lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Bilim Chat//Class Agenda//UZ','CALSCALE:GREGORIAN','METHOD:PUBLISH']
 const seen=new Set<string>()
 for(const item of items){
  if(item.closed||item.completed||item.dueAt===null||!Number.isSafeInteger(item.dueAt)||item.dueAt<=now||item.dueAt>now+31*86400000||!/^[a-z0-9-]{1,100}$/i.test(item.id)||seen.has(item.id))continue
  seen.add(item.id)
  const kind=item.kind==='meeting'?'Video dars':item.kind==='poll'?'So‘rovnoma muddati':'Topshiriq muddati'
  lines.push('BEGIN:VEVENT','UID:'+item.id+'@bilim-chat','DTSTAMP:'+stamp,'DTSTART:'+utc(item.dueAt),'SUMMARY:'+escapeValue(kind+': '+item.title),'DESCRIPTION:'+escapeValue('Sinf: '+item.roomTitle+'\nBilim Chat orqali oching.'),'TRANSP:TRANSPARENT','END:VEVENT')
 }
 lines.push('END:VCALENDAR')
 return {text:lines.map(fold).join('\r\n')+'\r\n',count:seen.size}
}
