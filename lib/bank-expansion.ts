import type { Question } from './quiz-data'

// Original exercises built from existing verified answer keys and deterministic calculations.
// A paired task tests two different skills; only the new wording/options are generated.
export const BANK_TARGET=300
export function uniqueQuestions(items:readonly Question[]):Question[]{
 const seen=new Set<string>(),ids=new Set<string>()
 return items.filter(q=>{
  const text=q.question?.trim().replace(/\s+/g,' ').toLowerCase()
  if(!text||!q.id||seen.has(text)||ids.has(q.id)||q.options?.length!==4||new Set(q.options.map(x=>x.trim().toLowerCase())).size!==4||!q.options.every(x=>x.trim())||!Number.isInteger(q.answer)||q.answer<0||q.answer>3||!q.explanation)return false
  seen.add(text);ids.add(q.id);return true
 })
}
export function randomSample<T>(items:readonly T[],count=30):T[]{
 const out=[...items];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out.slice(0,count)
}
function wrongIndex(q:Question,n:number){return [0,1,2,3].filter(x=>x!==q.answer)[n%3]}
export function expandBank(input:readonly Question[],scope:string,target=BANK_TARGET):Question[]{
 const base=uniqueQuestions(input),out=[...base];if(out.length>=target)return out
 // Pair independent source items, using two choices per stem and the four possible combinations.
 // A different pair is a different exercise, not a reordering of the same options.
 const seen=new Set(out.map(q=>q.question.trim().replace(/\s+/g,' ').toLowerCase()))
 for(let gap=1;gap<base.length&&out.length<target;gap++){
  for(let i=0;i<base.length-gap&&out.length<target;i++){
   const a=base[i],b=base[i+gap]
   const aw=wrongIndex(a,i+gap),bw=wrongIndex(b,i+2*gap)
   const ac=(i+gap)%2,bc=(i+2*gap)%2
   const aa=ac?[a.options[aw],a.options[a.answer]]:[a.options[a.answer],a.options[aw]]
   const bb=bc?[b.options[bw],b.options[b.answer]]:[b.options[b.answer],b.options[bw]]
   const question='Ikki savolga mos javoblar juftligini tanlang.\n1. '+a.question+'\nA) '+aa[0]+'\nB) '+aa[1]+'\n2. '+b.question+'\nA) '+bb[0]+'\nB) '+bb[1]
   const key=question.trim().replace(/\s+/g,' ').toLowerCase()
   if(seen.has(key)||question.length>1800)continue
   seen.add(key);out.push({id:'expand-'+scope+'-'+i+'-'+gap,topicId:a.topicId===b.topicId?a.topicId:scope+'-mixed',level:'medium',question,options:['1–A; 2–A','1–A; 2–B','1–B; 2–A','1–B; 2–B'],answer:ac*2+bc,explanation:'1. '+a.options[a.answer]+'. 2. '+b.options[b.answer]+'.'})
  }
 }
 return out
}
function numberQ(grade:number,family:number,n:number,question:string,value:number,why:string,logic=false):Question{
 const wrong=[value+1,value+2,value-1];const vals=[value,...wrong]
 const shift=(family+n)%4,options=vals.slice(shift).concat(vals.slice(0,shift)).map(String)
 return {id:'math-new-'+grade+'-'+family+'-'+n,topicId:'math-grade-'+grade+(logic?'-logic':''),level:grade<=4?'easy':'medium',question,options,answer:options.indexOf(String(value)),explanation:why+' Javob: '+value+'.'}
}
export function mathExpansion(grade:number):Question[]{
 const out:Question[]=[]
 for(let f=0;f<12;f++)for(let n=0;n<30;n++){
  const a=n%10+1,b=Math.floor(n/10)+2+f,x=n+2,y=f+2
  let q='',v=0,why='',logic=f>=10
  if(grade<=2){
   const m=grade===1?Math.floor(n/10)+1:Math.floor(n/10)*10+1, k=grade===1?n%10+1:n%10+10
   switch(f){
    case 0:q=k+' + '+m+' = ?';v=k+m;why='Qo‘shamiz.';break
    case 1:q=(k+m)+' − '+m+' = ?';v=k;why='Ayiramiz.';break
    case 2:q='Savatda '+k+' olma, yana '+m+' olma solindi. Jami nechta?';v=k+m;why='Olmalarni qo‘shamiz.';break
    case 3:q='Qutida '+(k+m)+' qalam bor. '+m+' tasi olindi. Nechta qoldi?';v=k;why='Olinganini ayiramiz.';break
    case 4:q=(k+m)+' sonidan keyin qaysi son keladi?';v=k+m+1;why='Bir qo‘shamiz.';break
    case 5:q=(k+m)+' sonidan oldin qaysi son keladi?';v=k+m-1;why='Bir ayiramiz.';break
    case 6:q=k+' va '+(k+m)+' sonlaridan kattasini toping.';v=k+m;why='Katta son o‘ng tomonda.';break
    case 7:q=k+' va '+(k+m)+' sonlaridan kichigini toping.';v=k;why='Kichik son chap tomonda.';break
    case 8:q=k+' + □ = '+(k+m)+'. Katakka qaysi son yoziladi?';v=m;why='Yig‘indidan ma’lum qo‘shiluvchini ayiramiz.';break
    case 9:q='□ − '+m+' = '+k+'. Katakdagi son?';v=k+m;why='Ayirma va ayiriluvchini qo‘shamiz.';break
    case 10:q='Ketma-ketlikni davom ettiring: '+k+', '+(k+1)+', '+(k+2)+', …';v=k+3;why='Har safar 1 qo‘shiladi.';break
    default:q='Ketma-ketlikni davom ettiring: '+(k+m+3)+', '+(k+m+2)+', '+(k+m+1)+', …';v=k+m;why='Har safar 1 ayiriladi.'
   }
  }else if(grade<=4){
   switch(f){
    case 0:q=a+' × '+b+' = ?';v=a*b;why='Ko‘paytiramiz.';break
    case 1:q=(a*b)+' ÷ '+b+' = ?';v=a;why='Ko‘paytmaning bo‘luvchiga nisbati.';break
    case 2:q='Har birida '+a+' kitobdan '+b+' tokchada nechta kitob bor?';v=a*b;why='Guruhlar sonini miqdorga ko‘paytiramiz.';break
    case 3:q='Tomonlari '+a+' va '+b+' sm bo‘lgan to‘g‘ri to‘rtburchak perimetri (sm)?';v=2*(a+b);why='P=2(a+b).';break
    case 4:q='Tomonlari '+a+' va '+b+' sm bo‘lgan to‘g‘ri to‘rtburchak yuzi (sm²)?';v=a*b;why='S=ab.';break
    case 5:q=x+' m necha sm?';v=x*100;why='1 m=100 sm.';break
    case 6:q=x+' soat necha daqiqa?';v=x*60;why='1 soat=60 daqiqa.';break
    case 7:q=(a*100+b)+' + '+(b*10+a)+' = ?';v=a*101+b*11;why='Xonalar bo‘yicha qo‘shamiz.';break
    case 8:q='□ × '+b+' = '+(a*b)+'. Katakdagi son?';v=a;why='Ko‘paytmani bo‘lamiz.';break
    case 9:q='Tomoni '+x+' sm kvadratning perimetri?';v=4*x;why='P=4a.';break
    case 10:q='Qatorning keyingi soni: '+a+', '+(a+b)+', '+(a+2*b)+', …';v=a+3*b;why='Har safar '+b+' qo‘shiladi.';break
    default:q='Har bir qutiga '+b+' ta shar sig‘adi. '+(a*b+1)+' ta shar uchun kamida nechta quti kerak?';v=a+1;why='To‘liq qutilar va yana bitta quti.'
   }
  }else if(grade<=6){
   switch(f){
    case 0:q=(x*y)+' ning 1/'+y+' ulushini toping.';v=x;why='Butunni maxrajga bo‘lamiz.';break
    case 1:q=(x*10)+' ning 20 foizini toping.';v=x*2;why='20%=1/5.';break
    case 2:q=x+'/5 + '+y+'/5 yig‘indisining suratini toping (maxraj 5, qisqartirmang).';v=x+y;why='Maxrajlar teng, suratlar qo‘shiladi.';break
    case 3:q='EKUB('+x*6+', '+x*9+') = ?';v=x*3;why='EKUB(6,9)=3.';break
    case 4:q='EKUK('+x*2+', '+x*3+') = ?';v=x*6;why='EKUK(2,3)=6.';break
    case 5:q='Tomonlari '+x+' va '+y+' sm to‘g‘ri to‘rtburchak yuzi?';v=x*y;why='S=ab.';break
    case 6:q='Kubning qirrasi '+x+' sm. Hajmi (sm³)?';v=x**3;why='V=a³.';break
    case 7:q='−'+x+' + '+(x+y)+' = ?';v=y;why='Qarama-qarshi sonlar yig‘indisi nol.';break
    case 8:q='3x + '+y+' = '+(3*x+y)+'. x ni toping.';v=x;why='Avval '+y+' ni ayirib 3 ga bo‘lamiz.';break
    case 9:q=x+' km necha metr?';v=x*1000;why='1 km=1000 m.';break
    case 10:q='Qator: '+x+', '+(2*x)+', '+(4*x)+', …';v=8*x;why='Har bir had 2 marta ortadi.';break
    default:q='1 ta daftar '+y+' ming so‘m. '+x+' ta daftar narxi (ming so‘m)?';v=x*y;why='Narxni soniga ko‘paytiramiz.'
   }
  }else{
   switch(f){
    case 0:q=(y)+'x − '+x+' = '+(y*x-x)+'. x ni toping.';v=x;why='Tenglamani x ga nisbatan yechamiz.';break
    case 1:q='f(t)='+y+'t+'+a+' bo‘lsa, f('+x+')=?';v=y*x+a;why='t o‘rniga sonni qo‘yamiz.';break
    case 2:q='('+x+'² − '+(x-1)+'²) = ?';v=2*x-1;why='Kvadratlar ayirmasi.';break
    case 3:q='Uchburchak burchaklari '+(x+20)+'° va '+(y+30)+'°. Uchinchi burchak?';v=180-(x+20)-(y+30);why='Ichki burchaklar yig‘indisi 180°.';break
    case 4:q='Katetlari '+(3*x)+' va '+(4*x)+' bo‘lgan to‘g‘ri burchakli uchburchak gipotenuzasi?';v=5*x;why='Pifagor: 3²+4²=5².';break
    case 5:q='Arifmetik progressiya: a₁='+x+', d='+y+'. a₅=?';v=x+4*y;why='aₙ=a₁+(n−1)d.';break
    case 6:q=grade>=9?'x²−'+(2*x)+'x+'+(x*x)+'=0 tenglamaning yagona ildizi?':'x²='+x*x+'. Musbat ildiz?';v=x;why='Kvadrat tenglikdan musbat ildizni topamiz.';break
    case 7:q=grade>=10?'f(t)=t²+'+y+'t bo‘lsa, f′('+x+')=?':'5x − '+y+' = '+(5*x-y)+'. x=?';v=grade>=10?2*x+y:x;why=grade>=10?'Hosila 2t+'+y+'.':'Tenglamani yechamiz.';break
    case 8:q='To‘g‘ri chiziq y='+y+'x+'+x+'. x=2 bo‘lsa y=?';v=2*y+x;why='Qiymatni formulaga qo‘yamiz.';break
    case 9:q='Geometrik progressiya: b₁='+x+', q=2. b₄=?';v=8*x;why='b₄=b₁·2³.';break
    case 10:q=x+' kishi har biri bilan bir martadan qo‘l berib ko‘rishsa, nechta juftlik?';v=x*(x-1)/2;why='C(n,2)=n(n−1)/2.';break
    default:q=x+' xil ko‘ylak va '+y+' xil shimdan nechta juft tanlov mumkin?';v=x*y;why='Ko‘paytirish qoidasi.'
   }
  }
  out.push(numberQ(grade,f,n,q,v,why,logic))
 }
 return uniqueQuestions(out)
}

const verbs=[
 ['read','reads','reading','read','read','a book'],['write','writes','writing','wrote','written','a letter'],['visit','visits','visiting','visited','visited','a museum'],['make','makes','making','made','made','a model'],['draw','draws','drawing','drew','drawn','a picture'],['buy','buys','buying','bought','bought','a ticket'],['open','opens','opening','opened','opened','a box'],['close','closes','closing','closed','closed','the window'],['wash','washes','washing','washed','washed','the dishes'],['clean','cleans','cleaning','cleaned','cleaned','the room'],['help','helps','helping','helped','helped','a friend'],['learn','learns','learning','learned','learned','a new word'],['play','plays','playing','played','played','a game'],['finish','finishes','finishing','finished','finished','a task'],['watch','watches','watching','watched','watched','a film'],['carry','carries','carrying','carried','carried','a bag'],['repair','repairs','repairing','repaired','repaired','a bike'],['prepare','prepares','preparing','prepared','prepared','a meal'],['choose','chooses','choosing','chose','chosen','a gift'],['take','takes','taking','took','taken','a photo'],['find','finds','finding','found','found','an answer'],['send','sends','sending','sent','sent','a message'],['plant','plants','planting','planted','planted','a tree'],['paint','paints','painting','painted','painted','a wall'],['check','checks','checking','checked','checked','the list'],['study','studies','studying','studied','studied','the lesson'],['bring','brings','bringing','brought','brought','a notebook'],['build','builds','building','built','built','a shelter'],['collect','collects','collecting','collected','collected','some leaves'],['answer','answers','answering','answered','answered','a question']
] as const
export function englishExpansion(code:number):Question[]{
 const out:Question[]=[]
 for(let i=0;i<verbs.length;i++){
  const [base,third,ing,past,pp,obj]=verbs[i]
  const rows:[string,string[],string][]=[]
  if(code<=14){
   rows.push(['Every day she ___ '+obj+'.',[third,base,ing,'to '+base],'Present simple: she + third-person form.'],['They can ___ '+obj+'.',[base,third,ing,'to '+base],'After can, use the base verb.'],['Look! He is ___ '+obj+'.',[ing,base,third,'to '+base],'Present continuous: is + -ing.'],['I want ___ '+obj+'.',['to '+base,third,ing,base],'Want + to-infinitive.'],['We ___ '+obj+' every week.',[base,third,ing,'to '+base],'Plural subject in present simple uses the base form.'])
  }else if(code<=16){
   rows.push(['Yesterday she ___ '+obj+'.',[past,third,ing,'to '+base],'Finished past time: past simple.'],['While he was ___ '+obj+', I arrived.',[ing,base,third,'to '+base],'Past continuous: was + -ing.'],['She has already ___ '+obj+'.',[pp,third,ing,'to '+base],'Present perfect: has + past participle.'],['If they have time, they will ___ '+obj+'.',[base,third,ing,'to '+base],'Will + base verb.'],['He decided ___ '+obj+'.',['to '+base,third,ing,base],'Decide + to-infinitive.'])
  }else{
   rows.push(['Had she ___ '+obj+' before the meeting, we would have known.',[pp,third,ing,'to '+base],'Inverted third conditional: had + past participle.'],['Not until yesterday did he ___ '+obj+'.',[base,third,ing,'to '+base],'After did, use the base verb.'],['The report mentions her ___ '+obj+' during the session.',[ing,third,base,'to '+base],'A possessive before a gerund introduces the activity.'],['They insisted that she ___ '+obj+' immediately.',[base,third,ing,'to '+base],'Mandative subjunctive: base verb.'],['He appears to have ___ '+obj+' before noon.',[pp,third,ing,'to '+base],'Perfect infinitive: to have + past participle.'])
  }
  rows.forEach(([question,options,explanation],j)=>{
   if(new Set(options).size!==4)return
   const shift=(i+j)%4,rot=options.slice(shift).concat(options.slice(0,shift))
   out.push({id:'english-new-'+code+'-'+i+'-'+j,topicId:'english-'+code+'-2',level:code<=14?'easy':code<=16?'medium':'hard',question,options:rot,answer:rot.indexOf(options[0]),explanation})
  })
 }
 return uniqueQuestions(out)
}
