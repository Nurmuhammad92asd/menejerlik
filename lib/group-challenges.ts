import {buildExam} from '../components/president/president-exam-bank'
export const CHALLENGE_TYPES={logic:'Mantiq va IQ',olympiad:'Matematika olimpiadasi (mashq)','pres-math':'Prezident maktabi · Matematika','pres-thinking':'Prezident maktabi · Fikrlash'} as const
export const CHALLENGE_LEVELS={easy:'Yengil',medium:'O‘rtacha',hard:'Murakkab',mixed:'Aralash'} as const
export type ChallengeKind=keyof typeof CHALLENGE_TYPES
export type ChallengeLevel=keyof typeof CHALLENGE_LEVELS
type Level=Exclude<ChallengeLevel,'mixed'>
export type ChallengeSelection={kind:ChallengeKind;level:ChallengeLevel}
export const challengeKinds=Object.keys(CHALLENGE_TYPES) as ChallengeKind[]
export const challengeLevels=Object.keys(CHALLENGE_LEVELS) as ChallengeLevel[]
export function readChallenge(raw:string|null|undefined):ChallengeSelection|null{
 try{const a=JSON.parse(raw??'[]');if(!Array.isArray(a)||a.length!==2)return null;const kind=challengeKinds.find(k=>a.includes('challenge-'+k));const level=challengeLevels.find(l=>a.includes('difficulty-'+l));return kind&&level?{kind,level}:null}catch{return null}
}
export function challengeJson(kind:ChallengeKind,level:ChallengeLevel){return JSON.stringify(['challenge-'+kind,'difficulty-'+level])}
export function challengeCode(s:ChallengeSelection){return 100+challengeKinds.indexOf(s.kind)*4+challengeLevels.indexOf(s.level)}
export function challengeFromCode(code:number):ChallengeSelection|null{if(!Number.isInteger(code)||code<100||code>=116)return null;return {kind:challengeKinds[Math.floor((code-100)/4)],level:challengeLevels[(code-100)%4]}}
export function challengeLabel(s:ChallengeSelection){return CHALLENGE_TYPES[s.kind]+' · '+CHALLENGE_LEVELS[s.level]}
type Q={id:string;question:string;options:string[];answer:number;explanation:string}
function shuffle<T>(a:T[]){const list=a.slice();for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}return list}
function unique(a:Q[]){const seen=new Set<string>();return a.filter(q=>{const key=q.question.trim().toLowerCase();if(seen.has(key))return false;seen.add(key);return true})}
// Original age-appropriate competition exercises. The difficulty design is internal,
// not an official admission/olympiad difficulty classification.
function original(kind:ChallengeKind,level:Level):Q[]{
 const numerical=kind==='olympiad'||kind==='pres-math',count=kind==='pres-math'?5:4,rows:Q[]=[]
 const add=(question:string,value:number|string,wrong:(number|string)[],explanation:string)=>{
  const correct=String(value),options=[...new Set([correct,...wrong.map(String)])]
  if(typeof value==='number')for(let i=1;options.length<count;i++){if(!options.includes(String(value+i)))options.push(String(value+i))}
  if(options.length<count)return
  rows.push({id:'challenge-'+kind+'-'+level+'-'+rows.length,question,options:options.slice(0,count),answer:0,explanation})
 }
 const n=(q:string,val:number,e:string,w:number[]=[])=>add(q,val,[...w,val+1,val-1,val+2,val+3],e)
 for(let i=0;i<5;i++){
  const a=3+i,b=7+i,c=12+2*i,d=24+12*i
  if(level==='easy'){
   if(numerical){
    n(a+' ta qutida '+b+' tadan qalam bor. Jami nechta?',a*b,'Qutilar sonini qalam soniga ko‘paytiring.',[a+b,a*b+b,a*b-a])
    n((100+17*i)+' − '+(36+i)+' = ?',64+16*i,'Ayirishni bajaring.')
    n('Kesma '+c+' sm. Uning yarmi necha sm?',c/2,'Uzunlikni ikkiga bo‘ling.')
    n('To‘g‘ri to‘rtburchak tomonlari '+a+' va '+b+' sm. Perimetri?',2*(a+b),'P=2×(a+b).',[a*b,a+b])
    n(d+' ning 1/4 qismi?',d/4,'Sonni 4 ga bo‘ling.')
    n('x + '+a+' = '+(a+b)+'. x?',b,'Yig‘indidan qo‘shiluvchini ayiring.')
    n(''+a+' soat '+(10+i)+' daqiqa necha daqiqa?',60*a+10+i,'Soatni 60 ga ko‘paytirib daqiqani qo‘shing.')
    n(''+(a*b)+' dona meva '+a+' bolaga teng bo‘lindi. Har biriga?',b,'Jami mevalarni bola soniga bo‘ling.')
   }else{
    n(a+', '+(a+b)+', '+(a+2*b)+', '+(a+3*b)+', ...?',a+4*b,'Har safar '+b+' qo‘shiladi.')
    n('Bir navbatda '+(c+3)+' bola bor. Ali oldindan '+a+'-o‘rinda. Uning orqasida nechta?',c+3-a,'Jami sondan o‘rnini ayiring.')
    n('Har bir to‘plamda '+a+' ta belgi. '+b+' to‘plamda nechta?',a*b,'Bir guruh sonini guruhlar soniga ko‘paytiring.')
    n(''+(c+2)+' kartochkadan '+a+' tasi qizil. Qolganlari ko‘k. Ko‘k nechta?',c+2-a,'Jami kartochkadan qizilini ayiring.')
    n('Soat '+(8+i)+':10 dan 20 daqiqa o‘tgach necha daqiqa bo‘ladi?',30,'10+20=30.',[20,40,50])
    n('Yo‘lda '+a+' qadam oldinga, '+(a-1)+' qadam orqaga yurildi. Boshlanishdan necha qadam oldinda?',1,'Qarama-qarshi yo‘nalishlarni ayiring.',[0,2,3])
    n('△='+a+', □='+b+'. △+□+□ = ?',a+2*b,'Ikki kvadrat va bitta uchburchakni qo‘shing.')
    n((a+7)+' kun bir haftadan necha kun ortiq?',a,'Bir hafta 7 kun.')
   }
  }else if(level==='medium'){
   if(numerical){
    n(''+d+' kg mahsulotning 1/3 qismi sotildi. Qolganining yarmi nechta kg?',d/3,'Qoldiq 2/3; uning yarmi 1/3.')
    n('Ikki sinfda jami '+(4*b+2*a)+' bola. Birinchi sinfda '+(2*a)+' ta ko‘p. Birinchisida nechta?',2*b+2*a,'Jami va farqni qo‘shib 2 ga bo‘ling.')
    n(''+(3*a+2)+' metr matodan 3 m lik bo‘laklar kesiladi. To‘liq bo‘lak nechta?',a,'Qoldiq to‘liq bo‘lak hisoblanmaydi.')
    n('Bog‘ '+(b+3)+' × '+(a+4)+' m. Ichida '+a+' × 2 m yo‘lak. Qolgan yuza?',(b+3)*(a+4)-2*a,'Katta yuzadan yo‘lak yuzasini ayiring.')
    n('Kitob '+b+' ming so‘m. '+(a*b+2)+' ming so‘mga necha dona olish mumkin?',a,'Jami pulni narxga bo‘ling; qoldiq yetmaydi.')
    n('3 × x + '+a+' = '+(3*b+a)+'. x?',b,'Avval '+a+' ayirib, 3 ga bo‘ling.')
    n(''+a+', '+(a+3)+', '+(a+8)+', '+(a+15)+', ...?',a+24,'Farqlar 3,5,7,9.')
    n('Savatlarda '+(c-3)+', '+c+', '+(c+6)+' meva. Teng taqsimlansa har savatda?',c+1,'Jami 3c+3; 3 ga bo‘ling.')
   }else{
    n(a+', '+(a+2)+', '+(a+6)+', '+(a+12)+', ...?',a+20,'Farqlar 2,4,6,8.')
    n(''+(a*b+2)+' kishiga '+a+' o‘rinli mashina kerak. Eng kamida nechta?',b+1,'Qoldiq uchun bitta mashina kerak.')
    n('Har '+a+' daqiqada signal beriladi. '+(a*b+1)+' daqiqada nechta to‘liq signal oraliqlari o‘tdi?',b,'Qoldiqli bo‘lish.')
    n('A='+a+', B='+b+'. Qoida: A ni ikki marta, B ni bir marta qo‘shib, 2 ayiring.',2*a+b-2,'2A+B−2.')
    n('Jadval: kitob '+c+', rasm '+(c+3)+', sport '+(c-2)+'. Rasm va sport jami?',2*c+1,'Faqat ikki toifani qo‘shing.')
    n(''+a+' ichimlik va '+b+' ta yegulik turidan bittadan tanlash usullari nechta?',a*b,'Har bir ichimlik har yegulik bilan juftlanadi.')
    n('A yo‘l '+(b+3)+' km, B yo‘l '+(a+2)+' va '+b+' km ikki qismdan iborat. Eng qisqa yo‘l necha km?',b+3,'A yo‘l uzunligi B yo‘ldan kichik.')
    n('Qutida '+a+' qizil, '+b+' ko‘k, '+c+' sariq shar. Kamida ikki bir xil rang olish uchun eng kamida nechta shar?',4,'Eng yomon holat: avval uch rang, to‘rtinchisi takror.')
   }
  }else{
   if(numerical){
    n(''+d+' kg donning 1/4 qismi, keyin qolganining 1/3 qismi sotildi. Qancha qoldi?',d/2,'Dastlab 3/4, keyin uning 2/3 qismi qoladi.')
    n('Kvadrat tomoni '+(b+2)+' sm. Shu perimetrdagi to‘rtburchak eni '+a+' sm. Uzunligi?',2*(b+2)-a,'Yarim perimetrdan enni ayiring.')
    n('Kichik son '+a+'. Katta son undan 3 marta katta. Ikkalasining yig‘indisidan '+b+' ayiring.',4*a-b,'Katta son 3a, jami 4a.')
    n('Har birida '+a+' tadan bo‘lgan 3 quti va har birida '+b+' tadan bo‘lgan 4 qutidan jami '+c+' dona olib tashlandi. Qoldiq?',3*a+4*b-c,'Jami 3a+4b, minus c.')
    n('Sonni 2 ga ko‘paytirib 1 ayirish qoidasini '+a+' dan boshlab 3 marta bajaring.',8*a-7,'Har safar natijaga 2x−1 qoidasini qo‘llang.')
    n(''+(12*b)+' km yo‘lning yarmi 12 km/soat, qolgani 6 km/soat. Jami necha daqiqa?',90*b,'Yarim yo‘l uchun b/2 va b soat, jami 90b daqiqa.')
    n('3 ta bir xil daftar va 2 ta '+a+' ming so‘mlik ruchka jami '+(3*b+2*a)+' ming. Bitta daftar narxi?',b,'Ruchkalar narxini olib, 3 ga bo‘ling.')
    n('Kitob '+a+' ming. Har 3 ta to‘langan kitobga bir bepul. '+(a*b+1)+' mingga eng ko‘pi nechta kitob?',b+Math.floor(b/3),'Avval to‘lanadigan kitoblar, keyin bepul kitoblar.')
   }else{
    n(''+a+', '+(2*a+1)+', '+(4*a+3)+', '+(8*a+7)+', ...?',16*a+15,'Har safar ×2+1.')
    n(''+a+' kishining har biri qolganlar bilan bir martadan qo‘l berib ko‘rishdi. Jami qo‘l berishlar?',a*(a-1)/2,'Har juftlikni bir marta hisoblang.')
    n('1 dan '+(2*b+1)+' gacha bo‘lgan sonlardan nechtasi toq?',b+1,'1,3,...,2b+1; b+1 ta.')
    n(''+a+' ta turli kitobdan 2 tasini tanlashning nechta usuli bor? Tartib muhim emas.',a*(a-1)/2,'Juftliklar soni a(a−1)/2.')
    n('Robot 5 daqiqada '+a+' detal, boshqa robot 5 daqiqada '+b+' detal yasaydi. Ikkalasi 20 daqiqada?',4*(a+b),'To‘rtta 5 daqiqalik davr.')
    n('1 dan '+(6*b)+' gacha 2 ga ham, 3 ga ham bo‘linadigan nechta butun son bor?',b,'2 va 3 ning EKUKi 6.')
    n('Qopda '+a+' qizil va '+b+' ko‘k shar bor. Kamida bitta qizil olish kafolatlanishi uchun nechtasini olish kerak?',b+1,'Avval barcha ko‘klar chiqishi mumkin; keyingi qizil.')
    n(''+a+' qatorli, '+b+' ustunli katakda har qatorning birinchi va oxirgi katagi bo‘yalgan. Qolgan ichki kataklar nechta?',a*(b-2),'Har qatorda b−2 ta ichki katak.')
   }
  }
 }
 return rows
}
export function challengePool(kind:ChallengeKind,level:Level):Q[]{
 const source:Q[]=[]
 if(kind==='pres-math'||kind==='pres-thinking'||kind==='logic'){
  for(const version of [1,2] as const){
   const all=buildExam(kind==='pres-math'?'math':'thinking',version)
   for(const [i,q] of all.entries()){
    const band=kind==='pres-math'?(['easy','medium','hard'] as const)[Math.floor(i/10)]:i<12?'easy':i<24?'medium':'hard'
    if(level===band)source.push({id:'official-style-'+q.id,question:q.question,options:q.options,answer:q.correct,explanation:q.explanation})
   }
  }
 }
 return unique([...source,...original(kind,level)])
}
export function selectChallenge(s:ChallengeSelection):Q[]{
 const levels:Level[]=s.level==='mixed'?['easy','medium','hard']:[s.level]
 const used=new Set<string>(),selected:Q[]=[]
 for(const l of levels){
  const pool=challengePool(s.kind,l).filter(q=>!used.has(q.question.trim().toLowerCase()))
  const chosen=shuffle(pool).slice(0,s.level==='mixed'?10:30)
  for(const q of chosen){used.add(q.question.trim().toLowerCase());selected.push(q)}
 }
 return shuffle(selected)
}
