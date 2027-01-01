import type {PresentationData,SlideData,SlideType} from '../components/slides/slide-types'
const clean=(v:unknown)=>typeof v==='string'?v.trim():''
const guidance:Record<SlideType,string>={
 title:'Mavzuni e’lon qiling, tinglovchilarni salomlang va taqdimot nima haqida ekanini qisqacha ayting.',
 relevance:'Muammoning nima sababdan muhimligini aniq tushuntiring. Slayddagi fikrni amaliy holat bilan bog‘lang.',
 legal:'Har bir huquqiy manbaning mavzuga aloqasini tushuntiring. Hujjatning amaldagi tahriri va bandlarini oldindan tekshiring.',
 literature:'Manbalardan olingan asosiy g‘oyalarni tushuntiring. Muallif va nashr tafsilotlarini tekshiring.',
 goal:'Taqdimotning asosiy maqsadini bir jumlada ifodalang va kutiladigan o‘zgarishni izohlang.',
 tasks:'Vazifalarni bir-biriga bog‘lab, ular maqsadga qanday olib borishini tushuntiring.',
 foreign:'Har bir tajribaning asosiy xususiyatini izohlang. O‘zbekistonga moslashtirish imkoniyati va cheklovlarini ayting.',
 comparison:'Jadvaldagi har bir qatorni solishtiring: amaldagi holat, boshqa tajriba va taklif o‘rtasidagi farqni ko‘rsating.',
 conclusion:'Asosiy xulosani va uning mavzu uchun ahamiyatini aniq bayon qiling.',
 proposal:'Har bir taklifning amaliy foydasi va bajarish shartlarini tushuntiring.',
 action_plan:'Muammo, amalga oshirish mexanizmi, mas’ul, muddat va natijani birga izohlang. Natijani qanday o‘lchashni ayting.',
 final:'Asosiy fikrni yakunlang, tinglovchilarga minnatdorchilik bildiring va savollarga tayyor ekaningizni ayting.'
}
const questions:Record<SlideType,string>={
 title:'Nima uchun aynan shu mavzuni tanladingiz?',
 relevance:'Muammoning dolzarbligini qanday dalil bilan asoslaysiz?',
 legal:'Qaysi hujjat mavzuingizga bevosita tegishli va nima uchun?',
 literature:'Qaysi manba sizning yondashuvingizga asos bo‘ldi?',
 goal:'Maqsadga erishilganini qanday mezon orqali aniqlaysiz?',
 tasks:'Qaysi vazifa ustuvor va nima sababdan?',
 foreign:'Qaysi tajribani mahalliy sharoitga moslashtirish mumkin?',
 comparison:'Eng muhim farq nima va qanday taklifni asoslaydi?',
 conclusion:'Tahlilingizdan chiqarilgan eng muhim xulosa nima?',
 proposal:'Takliflaringizdan qaysi biri birinchi amalga oshirilishi kerak?',
 action_plan:'Rejaning ijrosini kim, qachon va qanday ko‘rsatkich bilan baholaydi?',
 final:'Mavzu bo‘yicha eng asosiy tavsiyangizni bir jumlada ayting.'
}
export function slideSpeech(slide:SlideData,topic:string):string{
 const custom=clean(slide.speakerNotes);if(custom)return custom
 const points:string[]=[]
 if(slide.type==='title')points.push('Mavzu: '+topic)
 if(clean(slide.content))points.push(clean(slide.content))
 points.push(...(slide.bullets??[]).map(clean).filter(Boolean))
 for(const f of slide.foreignData??[]){const country=clean(f.country),value=clean(f.text);if(country||value)points.push([country,value].filter(Boolean).join(': '))}
 if(slide.tableData)for(const row of slide.tableData.rows){
  const list=row.map((cell,j)=>({header:slide.tableData!.headers[j],value:clean(cell)})).filter(c=>c.value&&c.header!=='№')
  if(list.length)points.push(list.map(c=>c.header+': '+c.value).join('; '))
 }
 const material=points.length?'Slaydda yoritilgan fikrlar:\n'+points.map(p=>'• '+p).join('\n'):''
 // This is a speaking guide based on the slide, not invented evidence or a scored answer.
 return [guidance[slide.type]??'Slayddagi fikrlarni tushuntiring.',material].filter(Boolean).join('\n\n')
}
export const REHEARSAL_MINUTES=[3,5,7,10,15,20] as const
export function rehearsalPlan(data:PresentationData,minutes:number){
 const n=data.slides.length
 const total=(REHEARSAL_MINUTES.some(m=>m===minutes)?minutes:10)*60
 if(!n)return []
 const min=5,remaining=Math.max(0,total-min*n)
 const weights=data.slides.map(s=>s.type==='title'||s.type==='final'?1:s.tableData||s.foreignData?3:2)
 const sum=weights.reduce((a,b)=>a+b,0)
 const parts=weights.map(w=>remaining*w/sum)
 const seconds=parts.map(p=>Math.floor(p)+min)
 let left=total-seconds.reduce((a,b)=>a+b,0)
 const remainder=parts.map((p,i)=>({i,r:p-Math.floor(p)})).sort((a,b)=>b.r-a.r||a.i-b.i)
 for(const a of remainder){if(left<=0)break;seconds[a.i]++;left--}
 let cumulative=0
 return data.slides.map((slide,index)=>{cumulative+=seconds[index];return {id:slide.id,index,title:slide.type==='title'?data.topic:slide.title||'Slayd '+(index+1),seconds:seconds[index],cumulative,notes:slideSpeech(slide,data.topic),question:questions[slide.type]??'Ushbu fikrni qanday asoslaysiz?'}})
}
export function clockText(seconds:number):string{
 const n=Math.max(0,Math.floor(seconds));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
}
export function rehearsalText(data:PresentationData,minutes:number):string{
 const plan=rehearsalPlan(data,minutes)
 return [data.topic,'Himoya uchun nutq va mashq rejasi · '+clockText(plan.at(-1)?.cumulative??0),'Izoh: dalillar va huquqiy manbalarni alohida tekshiring.',...plan.map(p=>[(p.index+1)+'. '+p.title+' ('+clockText(p.seconds)+')',p.notes,'Mashq savoli: '+p.question].join('\n'))].join('\n\n')
}
