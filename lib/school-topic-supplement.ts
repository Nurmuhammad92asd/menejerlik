import type {Question} from './quiz-data'
import type {SchoolSubject} from './school-bank'
export type SupplementalTopic={id:string;section:string;title:string;guide:string;questions:Question[]}
type Exercise={question:string;answer:string|number;explanation:string;wrong?:Array<string|number>}
type Maker=(n:number,variant:number)=>Exercise
const ex=(question:string,answer:string|number,explanation:string,wrong?:Array<string|number>):Exercise=>({question,answer,explanation,wrong})
export function supplementalTopics(grade:number,subject:SchoolSubject):SupplementalTopic[]{
 const topics:SupplementalTopic[]=[]
 function add(key:string,section:string,title:string,guide:string,make:Maker){
  const questions:Question[]=[]
  for(let n=1;n<=40;n++){
   const v=n%4,task=make(n,v),answer=String(task.answer)
   const defaults=typeof task.answer==='number'?[task.answer+1,task.answer+2,task.answer>0?task.answer-1:task.answer+3,task.answer+4]:[]
   const wrong=[...new Set((task.wrong??defaults).map(String))].filter(x=>x!==answer).slice(0,3)
   if(wrong.length!==3)continue
   const list=[answer,...wrong],shift=(n+grade+key.length)%4,options=list.slice(shift).concat(list.slice(0,shift))
   questions.push({id:'supp-'+subject+'-'+grade+'-'+key+'-'+n,topicId:'supp-'+subject+'-'+grade+'-'+key,level:grade<=4?'easy':grade<=8?'medium':'hard',question:task.question,options,answer:options.indexOf(answer),explanation:task.explanation+' Javob: '+answer+'.'})
  }
  if(questions.length===40)topics.push({id:'supp-'+key,section,title,guide,questions})
 }
 if(subject==='math'){
  if(grade<=4){
   add('unknown','Arifmetika','Noma’lum son va teskari amallar','Qo‘shish va ayirishni teskari amal bilan tekshiring.',(n,v)=>{
    const a=grade===1?n%10+1:n+4,b=grade===1?Math.floor((n-1)/10)+1:n%9+2
    if(v===0)return ex('□ + '+b+' = '+(a+b)+'. Noma’lum qo‘shiluvchi?',a,'Yig‘indidan ma’lum qo‘shiluvchini ayiramiz.')
    if(v===1)return ex('□ − '+b+' = '+a+'. Noma’lum kamayuvchi?',a+b,'Ayirmaga ayiriluvchini qo‘shamiz.')
    if(v===2)return ex(a+b+' − □ = '+a+'. Noma’lum ayiriluvchi?',b,'Kamayuvchidan ayirmani ayiramiz.')
    return ex(a+' + □ = '+(a+b)+'. Katakka mos son?',b,'Yig‘indidan ma’lum sonni ayiramiz.')
   })
   add('place','Sonlar','O‘nlik va birliklar','Ikki xonali son o‘nlik va birliklardan iborat.',(n,v)=>{
    const x=n+10,t=Math.floor(x/10),u=x%10
    if(v===0)return ex(x+' sonining o‘nliklar xonasidagi raqam nechaga teng?',t,'O‘nliklar xonasidagi raqam.')
    if(v===1)return ex(x+' sonining birliklar xonasidagi raqam nechaga teng?',u,'Birliklar xonasidagi raqam.')
    if(v===2)return ex(t+' ta o‘nlik va '+u+' ta birlikdan tuzilgan son?',x,'O‘nliklarni 10 ga ko‘paytirib birliklarni qo‘shamiz.')
    return ex(x+' sonini keyingi katta o‘nlikka to‘ldirish uchun nechta birlik qo‘shish kerak?',10-u,'Keyingi katta o‘nlikka yetish uchun 10 dan birliklarni ayiramiz.')
   })
   if(grade>=3)add('remainders','Arifmetika','Qoldiqli bo‘lish','Bo‘linuvchi = bo‘luvchi × bo‘linma + qoldiq.',(n,v)=>{
    const b=n%7+3,a=n+2,r=n%(b-1)+1,x=a*b+r
    return v%2===0?ex(x+' ni '+b+' ga bo‘lganda qoldiq nechta?',r,'Bo‘luvchining butun karralisini ayiramiz.',[0,b,r+1===b?r-1:r+1,b+1,r+2]):ex(x+' ni '+b+' ga qoldiqli bo‘lganda butun bo‘linma nechaga teng?',a,'Qoldiqni hisobga olmay, butun bo‘linmani olamiz.')
   })
  }
  if(grade>=4&&grade<=7){
   add('fraction','Sonlar','Kasrlarni qo‘shish va ayirish','Maxraj teng bo‘lsa, suratlar bilan amal bajariladi.',(n,v)=>{
    const a=n+2,b=n%7+1,d=a+b+7
    return v%2===0?ex(a+'/'+d+' + '+b+'/'+d+' yig‘indisining suratini toping (qisqartirmang).',a+b,'Maxraj o‘zgarmaydi, suratlar qo‘shiladi.'):ex((a+b)+'/'+d+' − '+b+'/'+d+' ayirmasining suratini toping (qisqartirmang).',a,'Maxraj o‘zgarmaydi, suratlar ayiriladi.')
   })
   add('decimal','Sonlar','O‘nli kasrlar','O‘nli kasrlarda xonalarni bir xil ustunga joylaymiz.',(n,v)=>{
    const a=n*3+11,b=n+5,fmt=(x:number)=>Math.floor(x/10)+','+(x%10)
    const value=v%2===0?a+b:a-b
    return ex(fmt(a)+(v%2===0?' + ':' − ')+fmt(b)+' = ?',fmt(value),'O‘nlik ulushlar bilan amal bajaramiz.',[fmt(value+1),fmt(value+10),fmt(value-1)])
   })
  }
  if(grade>=5&&grade<=9)add('ratio','Sonlar','Nisbat va proporsiya','Bir xil nisbatda ikkala miqdor bir xil marta o‘zgaradi.',(n,v)=>{
   const a=n+2,b=n%8+2,k=n%4+2
   if(v%2===0)return ex(a+':'+b+' = x:'+(b*k)+'. x ni toping.',a*k,'Ikkinchi had '+k+' marta ortgan, birinchi had ham shuncha ortadi.')
   return ex(k+' ta bir xil buyum '+(k*a)+' ming so‘m. '+b+' ta buyum necha ming so‘m?',a*b,'Avval bitta buyum narxini, keyin jami narxni topamiz.')
  })
  if(grade>=5)add('discount','Amaliy matematika','Foiz va chegirmalar','Foiz = 100 dan ulush. Chegirma asl narxdan ayriladi.',(n,v)=>{
   const price=100*(n+3),p=[5,10,20,25][v],discount=price*p/100
   return v%2===0?ex(price+' ming so‘mlik shartli mahsulotga '+p+'% chegirma berildi. Chegirma miqdori (ming so‘m)?',discount,'Narxni foizga ko‘paytirib 100 ga bo‘lamiz.'):ex(price+' ming so‘mlik shartli mahsulot '+p+'% arzonlashdi. Yangi narx (ming so‘m)?',price-discount,'Asl narxdan chegirma miqdorini ayiramiz.')
  })
  if(grade>=7){
   add('coordinates','Geometriya','Koordinatalar va masofalar','Bir o‘qda masofa koordinatalar ayirmasining moduliga teng.',(n,v)=>{
    const a=n-20,b=a+n%7+2
    if(v%2===0)return ex('Son o‘qida A('+a+') va B('+b+') nuqtalar orasidagi masofa?',b-a,'Katta koordinatadan kichigini ayiramiz.')
    return ex('A('+a+'; '+n+') nuqta o‘ngga '+(b-a)+' birlik ko‘chdi. Yangi x koordinata?',b,'Gorizontal o‘ng siljishda x ga masofani qo‘shamiz.')
   })
   add('linear-system','Algebra','Ikki noma’lumli tenglamalar sistemasi','Ikki tenglamani qo‘shish yoki ayirish orqali noma’lumni ajratamiz.',(n,v)=>{
    const x=n+1,y=n%9+2,s=x+y,d=x-y
    return v%2===0?ex('x+y='+s+', x−y='+d+'. x ni toping.',x,'Ikki tenglamani qo‘shamiz: 2x='+2*x+'.'):ex('x+y='+s+', x−y='+d+'. y ni toping.',y,'Ikkinchi tenglamani birinchisidan ayiramiz: 2y='+2*y+'.')
   })
  }
  if(grade>=8)add('roots','Algebra','Kvadrat ildiz va darajalar','Arifmetik kvadrat ildiz manfiy bo‘lmaydi.',(n,v)=>{
   const a=n+2,b=n%6+2
   return v%2===0?ex('√'+a*a+' = ?',a,'Arifmetik kvadrat ildiz kvadrati berilgan songa teng bo‘lgan manfiy bo‘lmagan son.'):ex(a+'² + '+b+'² = ?',a*a+b*b,'Har ikki sonni kvadratga ko‘taramiz va qo‘shamiz.')
  })
  if(grade>=9){
   add('quadratic-roots','Algebra','Kvadrat tenglamaning ildizlari','Viyet teoremasi: ildizlar yig‘indisi −b/a, ko‘paytmasi c/a.',(n,v)=>{
    const x=n+1,y=x+n%5+2,sum=x+y,product=x*y
    return v%2===0?ex('x² − '+sum+'x + '+product+' = 0. Kichik ildiz?',x,'Ildizlar '+x+' va '+y+'.'):ex('x² − '+sum+'x + '+product+' = 0. Katta ildiz?',y,'Ildizlar '+x+' va '+y+'.')
   })
   add('probability','Mantiq va statistika','Ehtimollik va nisbat','Teng ehtimolli holatlarda P = qulay holatlar / jami holatlar.',(n,v)=>{
    const a=n+2,b=n%9+3,t=a+b
    return v%2===0?ex('Qutida '+a+' qizil va '+b+' ko‘k kub bor. Tasodifiy bitta kub tanlanganda qizil kub ehtimoli (qisqartirmasdan)?',a+'/'+t,'Qizil kublar sonini jami kublar soniga bo‘lamiz.',[b+'/'+t,t+'/'+a,a+'/'+(t+1)]):ex('Qutida '+a+' qizil va '+b+' ko‘k kub bor. Ko‘k kub ehtimoli (qisqartirmasdan)?',b+'/'+t,'Ko‘k kublar sonini jami kublar soniga bo‘lamiz.',[a+'/'+t,t+'/'+b,b+'/'+(t+1)])
   })
  }
  if(grade>=10)add('extrema','Algebra','Parabola va ekstremum','Musbat kvadratning eng kichik qiymati nol.',(n,v)=>{
   const a=n+2,b=n%8+3
   return v%2===0?ex('f(x)=(x−'+a+')²+'+b+'. Minimumga qaysi x da erishiladi?',a,'Kvadrat ifoda x='+a+' da nol bo‘ladi.'):ex('f(x)=(x−'+a+')²+'+b+'. Funksiyaning eng kichik qiymati?',b,'Kvadrat nol bo‘lganda funksiya qiymati '+b+'.')
  })
 }
 if(subject==='physics'){
  add('energy','Amaliy fizika','Mexanik energiya','Eₖ=mv²/2; Eₚ=mgh. Masalada g qiymati beriladi.',(n,v)=>{
   const m=2*(n+1),speed=n%7+2,h=n%9+2
   return v%2===0?ex(m+' kg jism '+speed+' m/s tezlikda harakatlanadi. Kinetik energiya (J)?',m*speed*speed/2,'Eₖ=mv²/2.'):ex(m+' kg jism '+h+' m balandlikda. g=10 m/s² bo‘lsa potensial energiya (J)?',m*10*h,'Eₚ=mgh.')
  })
  if(grade>=8)add('circuit','Amaliy fizika','Elektr zanjiri va quvvat','Ketma-ket qarshiliklar qo‘shiladi; P=UI.',(n,v)=>{
   const a=n+2,b=n%9+2
   return v%2===0?ex(a+' Om va '+b+' Om rezistor ketma-ket ulandi. Jami qarshilik (Om)?',a+b,'Ketma-ket ulanishda R=R₁+R₂.'):ex('Kuchlanish '+a+' V, tok '+b+' A. Elektr quvvati (W)?',a*b,'P=UI.')
  })
 }
 if(subject==='chemistry'){
  add('mass-balance','Amaliy kimyo','Massa saqlanishi','Yopiq tizimda reagentlarning jami massasi mahsulotlar jami massasiga teng.',(n,v)=>{
   const a=n+4,b=n%8+3,t=a+b
   return v%2===0?ex('Yopiq idishda '+a+' g va '+b+' g modda to‘liq reaksiyaga kirishdi. Mahsulotlarning jami massasi (g)?',t,'Massa saqlanish qonuni.'):ex('Yopiq tizimda jami '+t+' g mahsulot olindi. Reagentlardan biri '+a+' g bo‘lgan. Ikkinchi reagent massasi (g)?',b,'Umumiy massadan birinchi reagent massasini ayiramiz.')
  })
  if(grade>=8)add('mass-percent','Amaliy kimyo','Eritmaning massa ulushi','Massa ulushi (%) = erigan modda massasi / eritma massasi × 100.',(n,v)=>{
   const total=100*(n+1),p=[5,10,15,20][v],solute=total*p/100
   return v%2===0?ex(total+' g eritmada '+solute+' g erigan modda bor. Massa ulushi (%)?',p,'Erigan modda massasini eritma massasiga bo‘lib 100 ga ko‘paytiramiz.'):ex(total+' g eritmaning massa ulushi '+p+'%. Erigan modda massasi (g)?',solute,'Eritma massasini ulushga ko‘paytiramiz.')
  })
 }
 if(subject==='biology')add('observations','Amaliy biologiya','Biologik kuzatuv va nisbatlar','Namuna bo‘yicha foiz = belgi kuzatilgan obyektlar / barcha obyektlar × 100.',(n,v)=>{
  const total=100*(n+1),p=[10,20,25,40][v],count=total*p/100
  return v%2===0?ex('Tajriba namunasidagi '+total+' urug‘dan '+count+' tasi unib chiqdi. Kuzatilgan unish foizi?',p,'Ungan urug‘lar soni jami namunaga bo‘linadi.'):ex('Kuzatuvda '+total+' o‘simlikdan '+p+'% ida belgi qayd etildi. Belgili o‘simliklar soni?',count,'Jami miqdor foiz ulushiga ko‘paytiriladi.')
 })
 if(subject==='geography')add('scale-measure','Amaliy geografiya','Masshtab va haqiqiy masofa','1:100000 masshtabda 1 sm — 1 km; masshtabga mos ko‘paytiramiz.',(n,v)=>{
  const x=n+1,k=[1,2,3,5][v],scale=100000*k
  return v%2===0?ex('Xarita masshtabi 1:'+scale+'. Xaritadagi '+x+' sm yo‘l haqiqiy necha km?',x*k,'Xarita masofasini mos kilometrlarga ko‘paytiramiz.'):ex('Masshtab 1:'+scale+'. Haqiqiy masofa '+(x*k)+' km. Xaritada necha sm?',x,'Haqiqiy masofani bir santimetrga mos masofaga bo‘lamiz.')
 })
 if(subject==='informatics')add('binary','Amaliy informatika','Ikkilik sanoq tizimi','Ikkilik son xonalarida 2 ning darajalari ishlatiladi.',(n,v)=>{
  const x=n+1,b=x.toString(2)
  return v%2===0?ex('Ikkilik '+b+' soni o‘nlikda nechaga teng?',x,'Ikkilik xonalarning qiymatlarini qo‘shamiz.'):ex('O‘nlik '+x+' sonini ikkilik tizimga o‘tkazing.',b,'Sonni 2 ga ketma-ket bo‘lib qoldiqlarni teskari tartibda yozamiz.',[(x+1).toString(2),(x+2).toString(2),(x-1).toString(2)])
 })
 return topics
}
