import type {Question} from './quiz-data'
import {schoolSubjectPool,type SchoolSubject} from './school-bank'
import {ENGLISH_LEVELS} from './group-english-bank'
import {supplementalTopics} from './school-topic-supplement'
import {expandBank} from './bank-expansion'
// Practice-oriented topic catalogue. This does not claim textbook-edition alignment.
export type PracticeTopic={id:string;section:string;title:string;questions:Question[];guide:string}
type TopicRule=[string,string,number[]]
const FACT_RULES:Record<string,TopicRule[]>={
 uzbek1:[['Til asoslari','Tovush, harf va bo‘g‘in',[4,5,9,10,11]],['Grammatika','So‘z turkumlari va ko‘plik',[0,1,2,3,13]],['Nutq','Gap, tinish belgisi va ma’nodosh so‘zlar',[6,7,8,12,14]]],
 uzbek2:[['Grammatika','Gap bo‘laklari',[4,5,6,7,8]],['So‘z tuzilishi','O‘zak, qo‘shimcha va so‘z yasalishi',[9,10,11,12]],['Lug‘at va nutq','So‘z ma’nolari va nutq birliklari',[0,1,2,3,13,14]]],
 uzbek3:[['Leksikologiya','Ko‘chma ma’no va uslub',[0,1,2,6,10]],['Til qoidalari','Fonetika, imlo va tinish belgilari',[3,4,5,7,8,9]],['Grammatika','Yordamchi so‘zlar va undalma',[11,12,13,14]]],
 science1:[['Tabiat','O‘simliklar va tuproq',[2,3,4,14]],['Tabiat hodisalari','Suv, yog‘in va shamol',[5,6,7,8,9]],['Atrofimizdagi olam','Osmon, fasllar va kuzatish asboblari',[0,1,10,11,12,13]]],
 science2:[['Tirik tabiat','Organizmlar va ekotizim',[0,5,6,7,8,12]],['Modda va energiya','Modda holatlari va fizik hodisalar',[1,2,3,4,9,10]],['Yer va atrof-muhit','Atmosfera, mineral va eroziya',[11,13,14]]],
 history:[['O‘zbekiston tarixi','Davlatlar, hukmdorlar va tarixiy davrlar',[0,1,6,7,8,9,10]],['Madaniyat va ilm','Olimlar, adabiyot va savdo yo‘llari',[2,3,4,5,11]],['Tarix asoslari','Tarixiy manbalar va tadqiqot',[12,13,14]]],
 geography:[['Geografik bilimlar','Xarita, koordinatalar va masshtab',[0,1,2,13]],['Tabiiy geografiya','Qit’alar, okeanlar va Yer qobiqlari',[3,4,5,10,11,12,14]],['O‘zbekiston geografiyasi','Daryolar, poytaxt va cho‘llar',[6,7,8,9]]],
 informatics:[['Kompyuter','Qurilmalar va axborot birliklari',[1,2,3,4,5]],['Raqamli savodxonlik','Dasturlar, fayllar va xavfsizlik',[6,7,8,9,10,11,12]],['Dasturlash','Algoritmlar, sikllar va shartlar',[0,13,14]]],
 physics:[['Mexanika','Harakat, kuch va impuls',[0,1,5,13]],['Modda va energiya','Zichlik, bosim, ish va quvvat',[2,3,4,6,7,8]],['Elektr va optika','Elektr kattaliklari, tebranish va optika',[9,10,11,12,14]]],
 chemistry:[['Modda tuzilishi','Atom, molekula va zarrachalar',[0,1,2,3,4,5]],['Kimyoviy bog‘lanish','Ionlar, bog‘lar va birikmalar',[7,8,9,10]],['Kimyoviy jarayonlar','Reaksiya, mol va ajratish usullari',[6,11,12,13,14]]],
 biology:[['Sitologiya','Hujayra va organoidlar',[0,1,2,3,4]],['Genetika','Irsiyat va hujayra bo‘linishi',[5,6,7,8]],['Organizm va ekologiya','Hujayra faoliyati, organizm va biosfera',[9,10,11,12,13,14]]],
 reading:[['Matn bilan ishlash','Matn tuzilishi va asosiy fikr',[0,7,9,15,16,17]],['Badiiy matn','Janrlar va qahramonlar',[1,2,3,4,5,6,13]],['Tahlil','Voqea, sabab, oqibat va dialog',[8,10,11,12,14]]],
 literature:[['Asar tahlili','Syujet, kompozitsiya va obrazlar',[0,1,2,3,4,5,16,17]],['Badiiy vositalar','Tasviriy ifoda vositalari',[6,7,8,9,10]],['Adabiy janrlar','She’riyat, nasr va drama',[11,12,13,14,15]]],
 russian:[['Лексика','Maktab va oila',[0,1,2,3,4,5,6,7]],['Лексика','Tabiat va shahar',[8,9,10,11,12,13]],['Общение','Vaqt va kundalik muloqot',[14,15,16,17,18,19,20,21]]],
 russianAdvanced:[['Грамматика','Части речи',[0,1,2,3,4]],['Синтаксис','Члены предложения и диалог',[5,6,7,8,9,17]],['Лексика и морфемика','Значение и состав слова',[10,11,12,13,14,15,16]]],
 music:[['Musiqa nazariyasi','Ritm, temp, nota va dinamika',[0,1,2,3,4,12,13,14,15,17]],['Ijrochilik','Cholg‘ular va ansambllar',[5,6,7,8,9,10,11,16]]],
 art:[['Tasvir asoslari','Chiziq, shakl va kompozitsiya',[0,1,2,3,4,5,11,12,15]],['San’at janrlari','Portret, natyurmort va peyzaj',[6,7,8]],['Material va texnika','Bo‘yoqlar, rang va tasvir texnikalari',[9,10,13,14,16,17]]],
 technology:[['Amaliy ish','Asbob, material va ishlov berish',[0,1,3,4,5,6,7,15]],['Loyiha','Chizma, loyiha va sifat nazorati',[2,8,9,10,11,16]],['Xavfsizlik','Ergonomika, xavfsizlik va resurslar',[12,13,14,17]]],
 sport:[['Jismoniy tayyorgarlik','Harakat sifatlari va mashqlar',[0,1,2,3,4,5,12,16,17]],['Sport turlari','Yugurish, jamoaviy o‘yinlar va qoidalar',[6,7,8,9,10,11,13,14,15]]],
 ethics:[['Shaxsiy rivojlanish','Qadriyatlar va mas’uliyat',[0,1,6,7,8,9,16,17]],['Ijtimoiy munosabatlar','Hurmat, hamkorlik va muloqot',[2,3,4,5,10,11,12]],['Xavfsiz muhit','Shaxsiy chegara, maxfiylik va tanqidiy fikrlash',[13,14,15]]],
 law:[['Davlat va huquq','Konstitutsiya, fuqarolik va saylov',[0,1,2,3,4,5,11,12,13,15]],['Huquqiy munosabatlar','Mulk, shartnoma va shaxsiy ma’lumot',[6,10,14]],['Odil sudlov','Sud, dalil, nizo va javobgarlik',[7,8,9,16,17]]],
 economics:[['Bozor','Talab, taklif, narx va raqobat',[0,1,6,9,10]],['Moliya','Budjet, daromad, xarajat va jamg‘arma',[2,3,4,5,7,8,15]],['Iqtisodiy faoliyat','Savdo, ishlab chiqarish va tadbirkorlik',[11,12,13,14,16,17]]],
 astronomy:[['Osmon jismlari','Quyosh tizimi va sayyoralar',[0,1,2,7,8,9,10,11,12]],['Koinot','Galaktikalar va masofa birliklari',[3,4,5,6]],['Kuzatish','Tutilishlar, teleskop va kichik osmon jismlari',[13,14,15,16,17]]],
 drawing:[['Chizma asoslari','Masshtab, chiziqlar va o‘lcham',[1,4,5,6,7,8,9,10,11,12,17]],['Texnik tasvir','Proyeksiya, qirqim va ko‘rinishlar',[0,2,3,13,14,15,16]]]
}
const mathRules=(grade:number):TopicRule[]=>grade<=2?[
 ['Sonlar','Sonlarni taqqoslash va tartiblash',[4,5,6,7]],['Arifmetika','Qo‘shish va ayirish',[0,1,8,9]],['Masalalar','Matnli masalalar',[2,3]],['Mantiq','Sonli ketma-ketliklar',[10,11]]
]:grade<=4?[
 ['Arifmetika','Ko‘paytirish va bo‘lish',[0,1,2,8]],['Arifmetika','Ko‘p xonali sonlarni qo‘shish',[7]],['Geometriya','Perimetr va yuza',[3,4,9]],['O‘lchov','Uzunlik va vaqt birliklari',[5,6]],['Mantiq','Ketma-ketlik va masalalar',[10,11]]
]:grade<=6?[
 ['Sonlar','Kasrlar va foizlar',[0,1,2]],['Sonlar','EKUB va EKUK',[3,4]],['Algebra asoslari','Butun sonlar va tenglamalar',[7,8]],['Geometriya','Yuza, hajm va o‘lchov',[5,6,9]],['Mantiq','Ketma-ketlik va hayotiy masalalar',[10,11]]
]:[
 ['Algebra','Chiziqli tenglamalar',grade>=10?[0]:[0,7]],['Algebra','Funksiyalar va grafiklar',[1,8]],['Algebra','Kvadrat ifodalar va tenglamalar',[2,6]],['Geometriya','Uchburchaklar',[3,4]],['Algebra','Progressiyalar',[5,9]],...(grade>=10?[['Algebra','Hosila',[7]] as TopicRule]:[]),['Mantiq','Kombinatorika va mantiq',[10,11]]
]
function makeOriginalAlgebra(grade:number):PracticeTopic[]{
 if(grade<7)return []
 const out:PracticeTopic[]=[]
 const defs=[['monomial','Birhadlar va ko‘phadlar','O‘xshash hadlarning koeffitsiyentlarini qo‘shamiz, daraja o‘zgarmaydi.'],
 ['identities','Qisqa ko‘paytirish formulalari','(a+b)²=a²+2ab+b²; (a−b)(a+b)=a²−b².'],
 ['inequality','Tengsizliklar','Musbat songa bo‘lganda tengsizlik belgisi o‘zgarmaydi.']]
 for(const [key,title,guide] of defs){
  const questions:Question[]=[]
  for(let n=1;n<=40;n++){
   const a=n+1,b=grade+1;let question='',value=0,why=''
   if(key==='monomial'){question=n%2===0?'('+a+'x² + '+b+'x²) ifodasida x² oldidagi koeffitsiyent?':'('+a+'x + '+b+'x) ifodasida x oldidagi koeffitsiyent?';value=a+b;why='O‘xshash hadlar koeffitsiyentlari qo‘shiladi.'}
   else if(key==='identities'){question=n%2===0?'('+a+' + '+b+')² ni hisoblang.':'('+a+' − '+b+')('+a+' + '+b+') ni hisoblang.';value=n%2===0?(a+b)**2:a*a-b*b;why=n%2===0?'Yig‘indi kvadrati formulasi.':'Kvadratlar ayirmasi formulasi.'}
   else{question=''+b+'x > '+(a*b)+'. x qaysi sondan katta?';value=a;why='Ikkala tomonni '+b+' ga bo‘lamiz.'}
   questions.push({id:'topic-'+grade+'-'+key+'-'+n,topicId:'school-'+key,level:n%3===0?'medium':'easy',question,options:[value,value+1,value-1,value+2].map(String),answer:0,explanation:why+' Javob: '+value+'.'})
  }
  out.push({id:key,section:'Algebra',title,guide,questions})
 }
 return out
}
export function getPracticeTopics(grade:number,subject:SchoolSubject):PracticeTopic[]{
 const pool=schoolSubjectPool(subject,grade)
 const rules=subject==='math'?mathRules(grade):FACT_RULES[subject==='uzbek'?'uzbek'+(grade<=4?1:grade<=7?2:3):subject==='science'?'science'+(grade<=3?1:2):subject==='russian'&&grade>=7?'russianAdvanced':subject]??[]
 const result:PracticeTopic[]=[]
 const add=(id:string,section:string,title:string,base:Question[],guide='')=>{
  const terms=base.filter(q=>/^group-[a-z]+-\d+-\d+-1$/.test(q.id))
  const extra=terms.length>=3?terms.map((q,i)=>{
   const a=q.explanation.split(' — ')[0],b=terms[(i+1)%terms.length].explanation.split(' — ')[0],c=terms[(i+2)%terms.length].explanation.split(' — ')[0]
   const definition=q.options[q.answer],other=terms[(i+1)%terms.length].options[terms[(i+1)%terms.length].answer]
   return {...q,id:q.id+'-match',question:'«'+a+'» tushunchasiga tegishli to‘g‘ri juftlikni belgilang.',options:[a+' — '+definition,b+' — '+definition,c+' — '+definition,a+' — '+other],answer:0}
  }):[]
  const questions=expandBank([...base,...extra],'topic-'+grade+'-'+subject+'-'+id,30)
  if(questions.length>=30)result.push({id,section,title,questions,guide:guide||'Avval asosiy qoidalar va tushunchalarni takrorlang. Quyidagi izohli misollar mavzuni mustahkamlashga yordam beradi.'})
 }
 if(subject==='english'){
  const code=[0,12,13,13,14,14,15,15,16,16,17,17][grade]
  const level=ENGLISH_LEVELS.find(l=>l.code===code)
  level?.units.forEach((unit,i)=>{
   const base=pool.filter(q=>{
    const source=q.id.replace('school-english-'+grade+'-','')
    const original=source.match(/^english-\d+-(\d+)$/)
    return original?Math.floor((Number(original[1])-1)/10)===i:i===(code<=13?1:0)&&source.startsWith('english-new-')
   })
   add('english-'+i,'Ingliz tili',unit.title,base,unit.guide)
  })
 }else{
  rules.forEach(([section,title,indices],i)=>{
   const base=pool.filter(q=>{
    const m=subject==='math'?q.id.match(/^math-new-\d+-(\d+)-\d+$/):q.id.match(/^group-[a-z]+-\d+-(\d+)-[01]$/)
    return !!m&&indices.includes(Number(m[1]))
   })
   add('topic-'+i,section,title,base)
  })
  if(subject==='math')result.push(...makeOriginalAlgebra(grade))
  const applied=pool.filter(q=>q.id.startsWith('applied-'))
  const labels:Partial<Record<SchoolSubject,string[]>>={
  physics:['Tezlik va yo‘l','Kuch va tezlanish','Elektr toki va Om qonuni','Ish va quvvat'],
  chemistry:['Proton va elektron','Atomning massa soni','Molekulalardagi atomlar','Mol va molyar massa'],
  biology:grade>=9?['O‘simliklar','Mikroskop','DNK va komplementarlik']:['O‘simliklar','Mikroskop'],
  geography:['Xarita masshtabi','Xarita masofalari','Aholi zichligi'],
  informatics:['Bit va bayt','Sikllar va algoritmlar','Axborot hajmi'],
  science:['Tajriba va miqdorlar','Harorat']
 }
 labels[subject]?.forEach((label,i)=>add('applied-'+i,'Amaliy mashqlar',label,applied.filter(q=>q.id.endsWith('-'+i))))
 }
 result.push(...supplementalTopics(grade,subject))
 // Always retain a full subject-wide exam, including older questions.
 add('general','Umumlashtirish','Fan bo‘yicha umumiy nazorat',pool)
 return result
}
