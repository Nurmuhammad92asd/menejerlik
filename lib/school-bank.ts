import type { Question } from './quiz-data'
import { GROUP_MATH_BANK } from './group-math-bank'
import { GROUP_ENGLISH_BANK } from './group-english-bank'
import { expandBank, randomSample, uniqueQuestions } from './bank-expansion'
import { supplementalTopics } from './school-topic-supplement'
import { SCHOOL_EXTRA_FACTS } from './school-extra-facts'
export const SCHOOL_SUBJECTS = {
  math:'Matematika', english:'Ingliz tili', uzbek:'Ona tili', science:'Tabiiy fanlar',
  history:'Tarix', geography:'Geografiya', informatics:'Informatika',
  physics:'Fizika', chemistry:'Kimyo', biology:'Biologiya',
  reading:'O‘qish savodxonligi', literature:'Adabiyot', russian:'Rus tili',
  music:'Musiqa', art:'Tasviriy san’at', technology:'Texnologiya', sport:'Jismoniy tarbiya',
  ethics:'Tarbiya', law:'Huquq', economics:'Iqtisodiyot', astronomy:'Astronomiya',drawing:'Chizmachilik'
} as const
export type SchoolSubject=keyof typeof SCHOOL_SUBJECTS
export type SchoolSelection={grade:number;subjects:SchoolSubject[]}
export function schoolSubjects(grade:number):SchoolSubject[]{
 if(!Number.isInteger(grade)||grade<1||grade>11)return []
 const main:SchoolSubject[]=['math','english','uzbek','sport','ethics']
 if(grade>=2)main.push('russian')
 if(grade<=4)main.push('reading')
 if(grade<=6)main.push('science')
 if(grade<=7)main.push('music','art')
 if(grade<=9)main.push('technology')
 if(grade>=5)main.push('literature','history','geography','informatics','biology')
 if(grade>=7)main.push('physics','chemistry')
 if(grade>=8)main.push('law','economics')
 if(grade>=8&&grade<=9)main.push('drawing')
 if(grade===11)main.push('astronomy')
 return main
}
export function readSchoolSelection(raw:string|null|undefined):SchoolSelection|null{
  try{
    const values=JSON.parse(raw??'[]')
    if(!Array.isArray(values))return null
    const marker=values.find(x=>typeof x==='string'&&/^student-grade-(?:[1-9]|10|11)$/.test(x))
    if(!marker)return null
    const grade=Number(marker.slice(14))
    return {grade,subjects:schoolSubjects(grade).filter(s=>values.includes('student-subject-'+s))}
  }catch{return null}
}
export function schoolSelectionJson(config:SchoolSelection){return JSON.stringify(['student-grade-'+config.grade,...config.subjects.map(s=>'student-subject-'+s)])}
export function schoolSelectionLabel(config:SchoolSelection){return config.grade+'-sinf · '+config.subjects.map(s=>SCHOOL_SUBJECTS[s]).join(', ')}
// Each line is a unique term and an unambiguous definition; reverse prompts provide additional recall practice.

const SCHOOL_FACTS:Record<string,string>={
uzbek1:`Ot|Shaxs, narsa yoki joy nomini bildiradi
Sifat|Narsaning belgisini bildiradi
Son|Narsaning miqdori yoki tartibini bildiradi
Fe’l|Harakat yoki holatni bildiradi
Harf|Tovushning yozuvdagi belgisi
Bo‘g‘in|So‘zning bir nafasda aytiladigan qismi
Nuqta|Darak gap oxiridagi tinish belgisi
So‘roq belgisi|Savol ifodalovchi gap oxiridagi belgi
Undov belgisi|Kuchli his-hayajon bilan aytilgan gap oxiridagi belgi
Unli|Og‘izda to‘siqsiz hosil bo‘ladigan tovush
Undosh|Talaffuzda to‘siqqa uchraydigan tovush
Alifbo|Harflarning muayyan tartibdagi jamlanmasi
Gap|Tugallangan fikrni ifodalovchi birlik
Ko‘plik|Birdan ortiq narsa yoki shaxsni bildiruvchi shakl
Sinonim|Ma’nodosh so‘z`,
uzbek2:`Antonim|Zid ma’noli so‘z
Omonim|Shakli bir xil, ma’nosi boshqa so‘z
Olmosh|Ot, sifat yoki son o‘rnida qo‘llanadigan so‘z turkumi
Ravish|Harakatning belgisi, payti yoki tarzini bildiruvchi so‘z turkumi
Ega|Gapda kim yoki nima haqida fikr yuritilganini bildiruvchi bosh bo‘lak
Kesim|Ega haqida xabar bildiruvchi bosh bo‘lak
Aniqlovchi|Predmetning belgisi yoki qarashliligini bildiruvchi gap bo‘lagi
To‘ldiruvchi|Harakat ta’sir qilgan obyektni ifodalovchi gap bo‘lagi
Hol|Harakatning o‘rni, payti yoki tarzini bildiruvchi gap bo‘lagi
O‘zak|So‘zning asosiy lug‘aviy ma’nosini bildiruvchi qismi
Qo‘shimcha|O‘zakka qo‘shiladigan so‘z qismi
Tub so‘z|So‘z yasovchi qo‘shimchasiz so‘z
Yasama so‘z|So‘z yasovchi qo‘shimcha orqali hosil qilingan so‘z
Ibora|Ko‘chma ma’noli turg‘un birikma
Murojaat|Nutq qaratilgan shaxs yoki narsani ifodalash`,
uzbek3:`Metafora|O‘xshashlik asosida ma’no ko‘chishi
Metonimiya|Aloqadorlik asosida ma’no ko‘chishi
Sinekdoxa|Qism va butun munosabati asosidagi ma’no ko‘chishi
Sintaksis|So‘z birikmasi va gap tuzilishini o‘rganuvchi bo‘lim
Morfologiya|So‘z turkumlari va grammatik shakllarni o‘rganuvchi bo‘lim
Fonetika|Nutq tovushlarini o‘rganuvchi bo‘lim
Leksikologiya|Tilning lug‘at tarkibini o‘rganuvchi bo‘lim
Punktuatsiya|Tinish belgilarini qo‘llash qoidalari
Orfografiya|To‘g‘ri yozish qoidalari
Orfoepiya|To‘g‘ri talaffuz qilish qoidalari
Uslubiyat|Til vositalarining nutqdagi qo‘llanish xususiyatlarini o‘rganish
Bog‘lovchi|So‘zlar va gaplarni bog‘laydigan yordamchi so‘z
Yuklama|Nutqqa qo‘shimcha ma’no yoki ta’kid beruvchi yordamchi so‘z
Ko‘makchi|So‘zlar orasidagi grammatik munosabatni ifodalovchi yordamchi so‘z
Undalma|Nutq qaratilgan shaxsni bildiruvchi gap bo‘lagi bo‘lmagan birlik`,
science1:`Quyosh|Yerga yorug‘lik va issiqlik beruvchi yulduz
Oy|Yerning tabiiy yo‘ldoshi
Ildiz|O‘simlikni tuproqqa biriktiradigan va suv shimadigan qism
Barg|O‘simlikda yorug‘lik yordamida oziq hosil bo‘ladigan qism
Gul|Ko‘p o‘simliklarda ko‘payish vazifasini bajaradigan qism
Muz|Suvning qattiq holati
Bug‘|Suvning gaz holati
Yomg‘ir|Bulutdan tomchi shaklida tushadigan yog‘in
Qor|Muz kristallari ko‘rinishidagi yog‘in
Shamol|Havoning harakati
Kompas|Tomonlarni aniqlash uchun asbob
Termometr|Haroratni o‘lchovchi asbob
Bahor|Qishdan keyin keladigan fasl
Kuz|Yozdan keyin keladigan fasl
Tuproq|O‘simlik o‘sadigan Yerning ustki unumdor qatlami`,
science2:`Fotosintez|Yorug‘lik energiyasi yordamida organik modda hosil bo‘lishi
Bug‘lanish|Suyuqlikning gaz holatiga o‘tishi
Kondensatsiya|Gazning suyuq holatga o‘tishi
Erish|Qattiq moddaning suyuq holatga o‘tishi
Muzlash|Suyuqlikning qattiq holatga o‘tishi
Sutemizuvchi|Bolasini sut bilan boqadigan hayvon
Umurtqali|Umurtqa pog‘onasi mavjud hayvon
Changlanish|Chang donalarining gul tumshuqchasiga tushishi
Ekotizim|Tirik organizmlar va ularning muhiti birligi
Magnit|Temir kabi ayrim materiallarni tortuvchi jism
Gravitatsiya|Massali jismlar orasidagi tortishish
Atmosfera|Yer atrofidagi gaz qobig‘i
Oziq zanjiri|Organizmlar orasida oziq orqali energiya uzatilishi
Mineral|Tabiiy hosil bo‘ladigan muayyan tarkibli modda
Eroziya|Yer yuzasidagi jins va tuproqning yemirilishi`,
history:`Amir Temur|1370-yilda Movarounnahrda hokimiyatni qo‘lga olgan sarkarda
Mirzo Ulug‘bek|Samarqandda rasadxona barpo ettirgan temuriy hukmdor
Al-Xorazmiy|Algebra rivojiga ulkan hissa qo‘shgan olim
Beruniy|Hindiston haqida mashhur ilmiy asar yozgan olim
Ibn Sino|Tib qonunlari asari muallifi
Alisher Navoiy|Xamsani turkiy tilda yaratgan buyuk shoir
Zahiriddin Muhammad Bobur|Boburnoma muallifi va Hindistonda sulola asoschisi
Jaloliddin Manguberdi|Mo‘g‘ul istilosiga qarshi kurashgan Xorazmshoh
Spitamen|Aleksandr Makedonskiyga qarshi So‘g‘diyona qo‘zg‘oloni rahbari
1991-yil 31-avgust|O‘zbekiston davlat mustaqilligi e’lon qilingan sana
1992-yil 8-dekabr|O‘zbekiston Konstitutsiyasi ilk bor qabul qilingan sana
Buyuk ipak yo‘li|Sharq va G‘arbni bog‘lagan tarixiy savdo yo‘llari tarmog‘i
Arxeologiya|Moddiy yodgorliklar orqali o‘tmishni o‘rganadigan fan
Xronologiya|Tarixiy voqealar vaqtini o‘rganuvchi soha
Numizmatika|Qadimiy tangalar va pul tarixini o‘rganuvchi soha`,
geography:`Ekvator|Yerni shimoliy va janubiy yarimsharlarga ajratuvchi xayoliy chiziq
Meridian|Qutblarni tutashtiruvchi xayoliy chiziq
Parallellar|Ekvatorga parallel xayoliy chiziqlar
Tinch okeani|Maydoni eng katta okean
Afrika|Sahroi Kabir joylashgan qit’a
Antarktida|Janubiy qutb joylashgan qit’a
Amudaryo|Panj va Vaxsh daryolari qo‘shilishidan hosil bo‘ladigan daryo
Sirdaryo|Norin va Qoradaryo qo‘shilishidan hosil bo‘ladigan daryo
Toshkent|O‘zbekiston poytaxti
Qizilqum|Amudaryo va Sirdaryo oralig‘idagi yirik cho‘l
Delta|Daryo quyilishidagi tarmoqlangan yotqiziq shakli
Litosfera|Yerning qattiq tashqi qobig‘i
Gidrosfera|Yerning suv qobig‘i
Masshtab|Xaritadagi masofa bilan haqiqiy masofa nisbati
Iqlim|Hududning ko‘p yillik ob-havo xususiyati`,
informatics:`Algoritm|Masalani yechish uchun aniq ketma-ket amallar
Bit|Axborotning ikkilik eng kichik birligi
Bayt|Sakkiz bitdan iborat birlik
Protsessor|Kompyuterda buyruqlarni bajaruvchi qurilma
Tezkor xotira|Ishlayotgan dasturlar ma’lumotini vaqtincha saqlovchi xotira
SSD|Ma’lumotlarni elektr energiyasisiz ham saqlovchi yarimo‘tkazgichli qurilma
Brauzer|Veb-sahifalarni ko‘rishga mo‘ljallangan dastur
Operatsion tizim|Kompyuter resurslarini boshqaradigan asosiy dasturiy tizim
Fayl|Nomlangan ma’lumotlar birligi
Papka|Fayllarni tartiblash uchun katalog
Elektron jadval|Kataklar yordamida ma’lumot va hisob-kitoblarni boshqarish vositasi
Zaxira nusxa|Ma’lumot yo‘qolganda tiklash uchun alohida saqlangan nusxa
Shifrlash|Ma’lumotni maxsus kalitsiz tushunarsiz shaklga o‘tkazish
Sikl|Dasturda amallarni takrorlash tuzilmasi
Shart operatori|Holatga qarab turli amallarni tanlash tuzilmasi`,
physics:`Tezlik|Yo‘lning vaqtga nisbati
Tezlanish|Tezlik o‘zgarishining vaqtga nisbati
Zichlik|Massaning hajmga nisbati
Bosim|Sirtga tik ta’sir qiluvchi kuchning yuzaga nisbati
Quvvat|Bajarilgan ishning vaqtga nisbati
Nyuton|Kuchning SI birligi
Joul|Ish va energiyaning SI birligi
Vatt|Quvvatning SI birligi
Paskal|Bosimning SI birligi
Amper|Elektr toki kuchining SI birligi
Volt|Elektr kuchlanishining SI birligi
Om|Elektr qarshiligining SI birligi
Chastota|Bir sekunddagi tebranishlar soni
Impuls|Massaning tezlikka ko‘paytmasi
Linza|Yorug‘lik nurlarini sindiruvchi optik jism`,
chemistry:`Atom|Kimyoviy elementning xossalarini saqlaydigan eng kichik zarracha
Molekula|Kimyoviy bog‘langan atomlardan tashkil topgan zarracha
Proton|Atom yadrosidagi musbat zaryadli zarracha
Neytron|Atom yadrosidagi elektr zaryadsiz zarracha
Elektron|Manfiy zaryadli elementar zarracha
Izotop|Protonlar soni bir xil, neytronlar soni har xil bo‘lgan atom turi
Katalizator|Reaksiyani tezlashtiradigan va yakunda qayta tiklanadigan modda
Oksid|Kislorod va boshqa bir elementdan tuzilgan birikma
Ion|Elektr zaryadiga ega atom yoki atomlar guruhi
Kovalent bog‘|Umumiy elektron jufti orqali hosil bo‘ladigan bog‘
Ion bog‘|Qarama-qarshi zaryadli ionlar tortishuvidan hosil bo‘ladigan bog‘
Mol|Modda miqdorining SI birligi
Sublimatsiya|Qattiq moddaning bevosita gaz holatiga o‘tishi
Elektroliz|Elektr toki yordamida kimyoviy o‘zgarish hosil qilish
Distillash|Qaynash haroratlari farqi yordamida suyuqliklarni ajratish`,
biology:`Hujayra|Tirik organizmning asosiy tuzilish va faoliyat birligi
Yadro|Eukariot hujayrada genetik axborotning asosiy qismi joylashgan organoid
Mitoxondriya|Hujayrada ATPning katta qismi hosil bo‘ladigan organoid
Ribosoma|Oqsil sintezi amalga oshadigan tuzilma
Xloroplast|O‘simlik hujayrasida fotosintez amalga oshadigan organoid
DNK|Irsiy axborotni saqlovchi nuklein kislota
Gen|Irsiy axborotning funksional qismi
Mitoz|Odatda genetik jihatdan bir xil ikkita hujayra hosil qiladigan bo‘linish
Meyoz|Xromosomalar sonini ikki barobar kamaytiradigan bo‘linish
Eritrotsit|Kislorodni tashishda asosiy rol o‘ynovchi qon hujayrasi
Leykotsit|Immun himoyada ishtirok etuvchi qon hujayrasi
Neyron|Nerv signallarini uzatuvchi hujayra
Ferment|Biokimyoviy reaksiyalarni tezlashtiruvchi biologik katalizator
Populyatsiya|Bir hududda yashovchi bir turga mansub organizmlar guruhi
Biosfera|Yerning tirik organizmlar tarqalgan qobig‘i`
}

function factQuestions(subject:SchoolSubject,grade:number):Question[]{
 const key=subject==='uzbek'?'uzbek'+(grade<=4?1:grade<=7?2:3):subject==='science'?'science'+(grade<=3?1:2):subject==='russian'&&grade>=7?'russianAdvanced':subject
 const data=SCHOOL_FACTS[key]??SCHOOL_EXTRA_FACTS[key]??''
 const terms=data.split('\n').filter(Boolean).map(x=>x.split('|'))
 const questions:Question[]=[]
 for(let i=0;i<terms.length;i++){
  const [term,definition]=terms[i],distractors=[1,5,9].map(offset=>terms[(i+offset)%terms.length])
  for(const reverse of [false,true]){
   const options=[reverse?definition:term,...distractors.map(d=>d[reverse?1:0])]
   const question=reverse?'«'+term+'» uchun to‘g‘ri izohni tanlang.':definition+' — nima?'
   questions.push({id:'group-'+subject+'-'+grade+'-'+i+'-'+Number(reverse),topicId:'student-'+subject,level:grade<=4?'easy':'medium',question,options,answer:0,explanation:term+' — '+definition+'.'})
  }
 }
 return questions
}
function appliedQuestions(subject:SchoolSubject,grade:number):Question[]{
 const items:Question[]=[]
 for(let n=1;n<=40;n++){
  const a=n+2,b=grade+2
  const rows:[string,number,string][]=[]
  if(subject==='physics'){
   rows.push(['Jism '+a*b+' m yo‘lni '+b+' s da bosdi. O‘rtacha tezlik (m/s)?',a,'v=s/t.'],['Massasi '+a+' kg, tezlanishi '+b+' m/s² bo‘lgan jismga ta’sir qiluvchi natijaviy kuch (N)?',a*b,'F=ma.'])
   if(grade>=8)rows.push(['Qarshilik '+b+' Om, tok '+a+' A bo‘lsa, kuchlanish (V)?',a*b,'U=IR.'])
   if(grade>=9)rows.push(['Ish '+a*b+' J, vaqt '+b+' s. Quvvat (W)?',a,'P=A/t.'])
  }else if(subject==='chemistry'){
   rows.push(['Neytral atom yadrosida '+a+' proton bor. Elektronlar soni?',a,'Neytral atomda protonlar va elektronlar soni teng.'],['Atomda '+a+' proton va '+b+' neytron mavjud. Massa soni?',a+b,'A=Z+N.'])
   if(grade>=8)rows.push(['Suv molekulasida 2 ta vodorod atomi bor. '+a+' ta suv molekulasida vodorod atomlari soni?',a*2,'H₂O da ikki vodorod atomi mavjud.'])
   if(grade>=9)rows.push(['Suvning molyar massasi 18 g/mol. '+a+' mol suvning massasi (g)?',a*18,'m=nM.'])
  }else if(subject==='biology'){
   rows.push(['Har bir o‘simlikda '+b+' barg hisoblandi. '+a+' ta shunday o‘simlikda nechta barg?',a*b,'Guruhlar sonini barg soniga ko‘paytiramiz.'])
   if(grade>=8)rows.push(['Mikroskop okulyari '+b+' marta, obyektivi '+a+' marta kattalashtiradi. Umumiy kattalashtirish?',a*b,'Ikki optik kattalashtirish ko‘paytiriladi.'])
   if(grade>=9)rows.push(['DNKning bir zanjirida '+a+' adenin bor. Komplementar zanjirda ularga mos timinlar nechta?',a,'A-T komplementar juftlik.'])
  }else if(subject==='geography'){
   rows.push(['Xarita masshtabi 1:100000. Xaritadagi '+a+' sm masofa haqiqatda necha km?',a,'1 sm=1 km.'],['Xarita masshtabi 1:200000. Xaritada '+a+' sm, haqiqiy masofa (km)?',a*2,'1 sm=2 km.'])
   if(grade>=7)rows.push(['Hudud maydoni '+b+' km², aholisi '+a*b+' kishi. Aholi zichligi (kishi/km²)?',a,'Aholi soni maydonga bo‘linadi.'])
  }else if(subject==='informatics'){
   rows.push([a+' bayt necha bit?',a*8,'1 bayt=8 bit.'],['Algoritmda '+a+' marta takrorlanadigan sikl ichida '+b+' ta amal bor. Jami nechta amal bajariladi?',a*b,'Takrorlar soni va amallar soni ko‘paytiriladi.'])
   if(grade>=7)rows.push([a+' KiB necha bayt? (1 KiB=1024 bayt)',a*1024,'Ikkilik birlik 1024 bayt.'])
  }else if(subject==='science'){
   rows.push(['Tajriba uchun '+a+' stakan suv va yana '+b+' stakan suv tayyorlandi. Jami nechta?',a+b,'Miqdorlar qo‘shiladi.'])
   if(grade>=4)rows.push(['Harorat ertalab '+a+' °C edi, kunduzi '+b+' °C ko‘tarildi. Yangi harorat (°C)?',a+b,'Boshlang‘ich haroratga o‘zgarish qo‘shiladi.'])
  }
  rows.forEach(([question,value,explanation],i)=>{
   const choices=[value,value+1,value+2,value-1];const shift=(grade+n+i)%4,options=choices.slice(shift).concat(choices.slice(0,shift)).map(String)
   items.push({id:'applied-'+subject+'-'+grade+'-'+n+'-'+i,topicId:'student-'+subject,level:grade<=4?'easy':'medium',question,options,answer:options.indexOf(String(value)),explanation:explanation+' Javob: '+value+'.'})
  })
 }
 return items
}
const cache=new Map<string,Question[]>()
export function schoolSubjectPool(subject:SchoolSubject,grade:number):Question[]{
 if(!schoolSubjects(grade).includes(subject))return []
 const key=subject+'-'+grade,cached=cache.get(key);if(cached)return cached
 let base:Question[]
 if(subject==='math')base=GROUP_MATH_BANK[grade]??[]
 else if(subject==='english'){
  const code=[0,12,13,13,14,14,15,15,16,16,17,17][grade]
  base=(GROUP_ENGLISH_BANK[code]??[]).map(q=>({...q,id:'school-english-'+grade+'-'+q.id,topicId:'student-english'}))
 }else base=[...factQuestions(subject,grade),...appliedQuestions(subject,grade)]
 const result=uniqueQuestions([...expandBank(base,key),...supplementalTopics(grade,subject).flatMap(t=>t.questions)])
 if(cache.size>=24){const oldest=cache.keys().next().value;if(oldest!==undefined)cache.delete(oldest)}
 cache.set(key,result)
 return result
}
export function selectSchoolQuestions(config:SchoolSelection):Question[]{
 if(!config.subjects.length)return []
 const pools=randomSample(config.subjects,config.subjects.length).map(subject=>({subject,items:randomSample(schoolSubjectPool(subject,config.grade),300)}))
 if(pools.some(p=>p.items.length<30))return []
 const output:Question[]=[],seen=new Set<string>()
 while(output.length<30){
  let added=false
  for(const p of pools){
   if(output.length>=30)break
   let q=p.items.shift()
   while(q&&seen.has(q.question.trim().toLowerCase()))q=p.items.shift()
   if(!q)continue
   seen.add(q.question.trim().toLowerCase());output.push({...q,question:SCHOOL_SUBJECTS[p.subject]+' · '+q.question});added=true
  }
  if(!added)break
 }
 return randomSample(uniqueQuestions(output),30)
}
