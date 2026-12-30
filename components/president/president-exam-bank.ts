export type Paper='math'|'thinking'|'english'
export type Version=1|2
export type Question={id:string;topic:string;question:string;options:string[];correct:number;explanation:string}
export const PAPERS={math:{title:'1-bosqich · Matematika',count:30,minutes:60,choices:5},thinking:{title:'2-bosqich · Fikrlash ko‘nikmalari',count:40,minutes:90,choices:4},english:{title:'2-bosqich · Ingliz tili',count:40,minutes:40,choices:3}} as const
type Row=[string,string|number,(string|number)[],string]
function math(v:Version):Row[]{
const k=v-1,a=6+k,b=9+2*k,c=12+4*k,d=48+12*k,e=7+k
return [
[''+(7642+1113*k)+' − '+(2835+214*k)+' = ?',4807+899*k,[4707+899*k,4907+899*k,5907+899*k,5807+899*k],'Ustun usulida xonalar bo‘yicha ayiring.'],
[a+' × '+b+' = ?',a*b,[a*b+a,a*b-a,a+b,a*b+b],'Ko‘paytirishni bajaring.'],
[(96+24*k)+' ÷ 8 = ?',(96+24*k)/8,[11+3*k,13+3*k,20+3*k,14+3*k],'8 ga ko‘paytirganda berilgan son chiqadi.'],
[(35128+2000*k)+' sonida minglar xonasidagi raqam qiymati?',(5+2*k)*1000,[(5+2*k)*100,(5+2*k)*10,30000,100],'Minglar xonasini 1000 ga ko‘paytiring.'],
['Tomonlari '+a+' va '+b+' sm bo‘lgan to‘g‘ri to‘rtburchak perimetri?',2*(a+b),[a+b,a*b,a+2*b,2*a+b],'Perimetr = 2 × (uzunlik + en).'],
['Eng katta kasrni toping.',v===1?'5/8':'7/10',v===1?['1/8','3/8','2/8','4/8']:['3/10','5/10','1/10','6/10'],'Maxrajlar teng bo‘lsa, surati kattasi katta.'],
[(3+k)+' m '+(25+10*k)+' sm necha sm?',325+110*k,[35+20*k,302+100*k,275+90*k,3025+1010*k],'1 m = 100 sm.'],
['Soat '+(8+k)+':20 dan 35 daqiqa o‘tgach?',(8+k)+':55',[(8+k)+':45',(9+k)+':05',(8+k)+':25',(9+k)+':55'],'20+35=55 daqiqa.'],
['x + '+(17+k)+' = '+(43+4*k)+'. x?',26+3*k,[25+3*k,27+3*k,60+5*k,16+3*k],'Yig‘indidan ma’lum qo‘shiluvchini ayiring.'],
['Dushanba '+(12+k)+', seshanba '+(15+2*k)+', chorshanba '+(10+k)+' kitob o‘qildi. Eng ko‘pi qaysi kuni?','Seshanba',['Dushanba','Chorshanba','Hammasi teng','Aniqlab bo‘lmaydi'],'Seshanbadagi son eng katta.'],
[c+' olmaning 3/4 qismi nechta?',c*3/4,[c/4,c/2,c-1,c+3],'Avval 4 ga bo‘lib, 3 ga ko‘paytiring.'],
[(48+8*k)+' ÷ 8 + '+(6+k)+' × 5 = ?',36+6*k,[41+6*k,31+6*k,60+10*k,16+4*k],'Avval ko‘paytirish va bo‘lish.'],
[''+b+' m × '+e+' m gilamning yuzi necha m²?',b*e,[2*(b+e),b+e,b*e+b,b*e-e],'Yuza = uzunlik × en.'],
[''+(12500+1500*k)+' so‘m bor. Har biri '+(3200+300*k)+' so‘mlik 3 daftar olindi. Qoldiq?',2900+600*k,[9300+1200*k,6100+900*k,3900+600*k,1900+600*k],'Jami puldan uch daftar narxini ayiring.'],
['Soat '+(9+k)+':45 dan 1 soat 35 daqiqa o‘tgach?',(11+k)+':20',[(10+k)+':20',(11+k)+':10',(10+k)+':45',(11+k)+':35'],'45+35=80 daqiqa.'],
[(2+k)+' kg 350 g + 750 g necha gramm?',3100+1000*k,[3000+1000*k,2100+1000*k,2750+1000*k,3500+1000*k],'1 kg = 1000 g.'],
['3 × x + 5 = '+(3*e+5)+'. x?',e,[e+1,e-1,3*e,3*e+5],'5 ni ayirib, 3 ga bo‘ling.'],
[(5+k)+', '+(9+k)+', '+(15+k)+', '+(23+k)+', ...',33+k,[31+k,32+k,34+k,35+k],'Farqlar 4, 6, 8; navbatdagi farq 10.'],
['Savatlarda '+(18+3*k)+', '+(24+3*k)+', '+(15+3*k)+' meva. Teng taqsimlansa har savatda?',19+3*k,[18+3*k,24+3*k,15+3*k,21+3*k],'Jami mevalarni uchga bo‘ling.'],
['Xaltada '+(3+k)+' qizil, '+(5+k)+' ko‘k, 1 sariq shar. Qaysi rang chiqishi ehtimoli ko‘p?','Ko‘k',['Qizil','Sariq','Hammasi teng','Aniq emas'],'Ko‘k sharlar soni eng ko‘p.'],
['Bog‘ '+(14+2*k)+' × '+(10+2*k)+' m. Undan 4 × 3 m gulzor ajratildi. Qolgan yuza?',(14+2*k)*(10+2*k)-12,[(14+2*k)*(10+2*k),(14+2*k)*(10+2*k)+12,(14+2*k)*(10+2*k)-7,(14+2*k)*(10+2*k)-14],'Bog‘ yuzasidan 12 m² ni ayiring.'],
[d+' kg guruchning 1/4 qismi ertalab, qolganining 1/3 qismi tushda sotildi. Qancha qoldi?',d/2,[d/4,d*3/4,d/2+4,d/2-4],'Qolgan 3/4 ning 2/3 qismi = 1/2.'],
['Ikki sinfda '+(36+6*k)+' bola. Birinchisida 6 ta ko‘p. Birinchi sinfda nechta?',21+3*k,[15+3*k,18+3*k,24+3*k,20+3*k],'Jami va farqni qo‘shib ikkiga bo‘ling.'],
['Avtobus '+(168+84*k)+' km yo‘lning yarmini 42 km/soat, qolganini 28 km/soat tezlikda bosdi. Jami vaqt daqiqada?',300+150*k,[330+150*k,270+150*k,120+60*k,180+90*k],'Har qism vaqtini masofa ÷ tezlik orqali toping.'],
[(53+8*k)+' o‘quvchini '+e+' o‘rinli mashinalarda tashish uchun kamida nechta mashina?',8,[7,9,10,11],'Qoldiq bo‘lsa, qo‘shimcha mashina kerak.'],
['Kvadrat tomoni '+(9+k)+' sm. Shu perimetrli to‘rtburchak eni '+(7+k)+' sm. Uzunligi?',11+k,[9+k,7+k,13+k,18+2*k],'Yarim perimetrdan enni ayiring.'],
['Kitob '+(4500+500*k)+' so‘m. Har 3 ta sotib olingan kitobga 1 ta bepul. '+(38000+4000*k)+' so‘mga eng ko‘pi nechta?',10,[8,9,11,12],'8 ta sotib olish va 2 ta bepul olish mumkin.'],
['Sonni 2 ga ko‘paytirib, 3 ayiring. '+e+' soniga qoidani 3 marta qo‘llang.',8*e-21,[8*e-9,4*e-9,8*e-12,8*e-24],'Har safar yangi natijaga ×2−3 qoidasini qo‘llang.'],
['Ertalab '+a+' guruhda '+b+' tadan, tushda '+(a-2)+' guruhda '+(b+3)+' tadan kishi keldi. Jami?',a*b+(a-2)*(b+3),[a*b,(a-2)*(b+3),a*b+(a-2)*b,a*b+(a-2)*(b+3)+b],'Har ikki guruhlar miqdorini hisoblab qo‘shing.'],
[''+(60+12*k)+' litr suvdan uchta 4 litrli idish to‘ldirildi. Qolgani necha to‘liq 6 litrli idishga yetadi?',8+2*k,[10+2*k,9+2*k,7+2*k,11+2*k],'12 litrni ayirib, 6 ga bo‘ling.']
]}
function thinking(v:Version):Row[]{
const k=v-1,a=4+k,b=7+k
return [
['Katta chipta '+(a+2)+' ming, bola '+a+' ming. 2 katta, 3 bola uchun?',5*a+4,[5*a,5*a+6,5*a+3],'Har turdagi narxni kishilar soniga ko‘paytiring.'],
['Avtobus har '+(12+3*k)+' daqiqada ketadi. Birinchisi 08:00. 08:19 da kelgan yo‘lovchi keyingi avtobusga qachon chiqadi?',v===1?'08:24':'08:30',v===1?['08:12','08:36','08:31']:['08:15','08:34','08:45'],'08:00 dan boshlab teng oraliqlarni sanang.'],
['Uch rangdagi qalamlar bor. Kamida ikki bir xil rang chiqishi uchun ko‘rmasdan kamida nechta olish kerak?',4,[2,3,5],'Dastlab uchta turli rang chiqishi mumkin.'],
['3 → '+(3*a+2)+', 5 → '+(5*a+2)+', 8 → '+(8*a+2)+'. 10 → ?',10*a+2,[10*a,10*a+4,10*a-2],'Har sonni '+a+' ga ko‘paytirib 2 qo‘shing.'],
['A do‘kon 3 daftar '+3*a+' ming; B do‘kon 5 daftar '+(5*a-5)+' ming. Bir daftar qayerda arzon?','B',['A','Teng','Aniqlab bo‘lmaydi'],'Bir dona narxini hisoblang.'],
['A–B '+(3+k)+' km, B–D 7 km, A–C 5 km, C–D 3 km. A dan D gacha eng qisqa yo‘l?',8,[10+k,12,5],'A–C–D = 5+3.'],
[(17+4*k)+' kishiga 4 kishilik stol. Eng kam stol soni?',5+k,[4+k,6+k,7+k],'Qoldiq uchun yana bir stol kerak.'],
['Futbol '+(14+k)+', shaxmat '+(9+k)+', suzish '+(11+k)+' bola. Futbol va suzish jami?',25+2*k,[23+2*k,20+2*k,34+3*k],'Kerakli ikki toifani qo‘shing.'],
['Navbatda '+(10+k)+' kishi. Ali oldidan '+(3+k)+'-o‘rinda. Orqasida nechta?',7,[6,8,9],'Jami sonidan o‘rnini ayiring.'],
['Robot 4 daqiqada '+a+' detal yasaydi. 20 daqiqada?',5*a,[4*a,6*a,5*a+1],'20÷4=5 davr.'],
['3 paketda 6 tadan va yana '+a+' sharbat. '+(10+k)+' tasi ichildi. Qoldiq?',12,[18+a,8-k,13],'Jami sharbatdan ichilganini ayiring.'],
['△ = '+a+', □ = '+b+'. △ + □ + △ = ?',2*a+b,[a+2*b,a+b,2*a+b+1],'Ikki uchburchak va bir kvadrat.'],
[v===1?'Aziza Diyordan oldin. Malika Azizadan oldin. Ikkinchi kim?':'Jasur Nodirdan oldin. Madina Jasurdan oldin. Ikkinchi kim?',v===1?'Aziza':'Jasur',v===1?['Diyor','Malika','Noaniq']:['Madina','Nodir','Noaniq'],'Uch kishini shartlarga muvofiq tartiblang.'],
[v===1?'A1, B2, C3, D4, ...':'B1, C3, D5, E7, ...',v===1?'E5':'F9',v===1?['E4','D5','F6']:['F8','E9','G9'],'Harflar va sonlar alohida qonuniyatda ortadi.'],
['2 qadam shimol, '+a+' sharq, 2 janub. Qayerga yetildi?',a+' qadam sharqda',[a+' qadam g‘arbda','2 qadam shimolda','Boshlang‘ich joyda'],'Shimol va janub o‘zaro bekor bo‘ladi.'],
['2 ichimlik va '+(3+k)+' sendvich turidan bittadan tanlang. Nechta kombinatsiya?',2*(3+k),[3+k,5+k,2*(3+k)+1],'Har ichimlik har sendvich bilan mos keladi.'],
['2 bir xil quti va '+a+' kg yuk jami '+(2*b+a)+' kg. Bir quti necha kg?',b,[2*b,b+1,b-1],'Qo‘shimcha yukni ayirib ikkiga bo‘ling.'],
['Yuk 100 g dan oshmasin. A='+ (48+k)+' g, B='+ (42+k)+' g, C=15 g. Eng og‘ir mos juftlik?','A va B',['A va C','B va C','Uchalasi'],'A+B 100 dan oshmaydi va boshqa juftlardan og‘ir.'],
['Chiroq 3 daqiqa yonib, 2 daqiqa o‘chadi. '+(12+5*k)+'-daqiqaning o‘rtasida?','Yonadi',['O‘chadi','Yarim yonadi','Noaniq'],'5 daqiqalik siklning dastlabki uch daqiqasi yoniq.'],
[v===1?'Kub ustunlari: 2,0,1 / 1,3,0. Yuqoridan nechta katak band ko‘rinadi?':'Kub ustunlari: 0,2,2 / 1,1,3. Yuqoridan nechta katak band ko‘rinadi?',4+k,[3+k,6,8+k],'Har bir noldan katta ustun bir katak sifatida ko‘rinadi.'],
['A='+ (5+k)+' kg, B='+ (8+k)+' kg, C='+ (3+k)+' kg. Lift chegarasi '+(11+2*k)+' kg. Qaysi juftlik aynan chegaraga teng?','B va C',['A va B','A va C','Hech biri'],'B+C chegaraga teng.'],
[v===1?'○ △ △ ○ △ △ ○ ... Keyingi ikki belgi?':'□ ○ ○ □ ○ ○ □ ... Keyingi ikki belgi?',v===1?'△ △':'○ ○',v===1?['○ △','△ ○','○ ○']:['□ ○','○ □','□ □'],'Uch belgili guruh takrorlanadi.'],
[v===1?'A1,A2,B2 kataklari vertikal o‘qqa nisbatan akslantirildi. Ustunlar A–C, qatorlar 1–3. Natija?':'A1,B1,B2 kataklari gorizontal o‘qqa nisbatan akslantirildi. Ustunlar A–C, qatorlar 1–3. Natija?',v===1?'C1,C2,B2':'A3,B3,B2',v===1?['A3,A2,B2','C3,C2,B2','B1,B2,C2']:['C1,B1,B2','A1,B1,B2','C3,B3,B2'],'Akslantirishda o‘qdan masofa saqlanadi.'],
['A kutubxona 09–12, B 11–15, C 13–17 ochiq. A va B bir vaqtda ochiq bo‘lgan soat?','11:30',['10:30','12:30','13:30'],'Umumiy oraliq 11–12.'],
[v===1?'Barcha shaxmat a’zolari ro‘yxatda. Aziza a’zo. Xulosa?':'Har bir kutubxona a’zosi karta oladi. Jamshid karta olmagan. Xulosa?',v===1?'Aziza ro‘yxatda':'Jamshid a’zo emas',v===1?['Aziza rahbar','Hamma ro‘yxatdagilar a’zo','Hech kim a’zo emas']:['Jamshid a’zo','Jamshid kutubxonachi','Karta shart emas'],'Umumiy shartni tegishli kishiga qo‘llang.'],
['Agar '+(v===1?'yomg‘ir yog‘sa, tadbir zalda bo‘ladi. Tadbir zalda bo‘ldi.':'elektr uzilsa, chiroq o‘chadi. Chiroq o‘chdi.')+' Xulosa?',v===1?'Yomg‘ir yog‘gani aniq emas':'Elektr uzilgani aniq emas',v===1?['Albatta yomg‘ir yog‘di','Yomg‘ir yog‘madi','Tadbir bo‘lmadi']:['Albatta elektr uzildi','Elektr uzilmadi','Chiroq yoniq'],'Oqibatning boshqa sabablari ham bo‘lishi mumkin.'],
['Yangi '+(v===1?'kitob':'darslik')+' berilgach natija yaxshilandi. Faqat shu sabab bo‘lgan degan da’vo nega kuchsiz?','Boshqa omillar tekshirilmagan',['Natija o‘zgarmagan','Kitoblar yordam bermaydi','Hamma teng ball olgan'],'Bir vaqtda o‘zgarish yakka sababni isbotlamaydi.'],
['Faqat '+(v===1?'eng faol 5 o‘quvchi':'xarid qilgan mijozlar')+' so‘rovda ijobiy javob berdi. Umumiy xulosa nega ishonchsiz?','Namuna hammani ifodalamaydi',['Savol uzun','Javoblar bir xil','Faoliyat mavjud'],'Xolis namuna turli kishilarni qamrab oladi.'],
['Hamma '+(v===1?'qizil kartalar raqamlangan':'sportchilar mashq qiladi')+'. Ayrim boshqa guruhdagilar ham shunday. Qaysi xulosa majburiy?',v===1?'Qizil kartalar raqamlangan':'Barcha sportchilar mashq qiladi',v===1?['Raqamlanganlar qizil','Ko‘klarning hammasi raqamsiz','Qizil karta yo‘q']:['Barcha mashq qiluvchilar sportchi','Sportchilar musiqachi','Hech kim mashq qilmaydi'],'Berilgan shartning teskarisi shart emas.'],
[''+(v===1?'O‘qish mashqining samarasini':'Tuproqning urug‘ o‘sishiga ta’sirini')+' qanday xolis tekshirish mumkin?',v===1?'O‘xshash ikki guruh natijasini oldin va keyin solishtirish':'Bir xil shartlarda faqat tuproqni o‘zgartirish',['Bitta boladan so‘rash','Eng yaxshi misolni tanlash','Rangini tekshirish'],'Boshqa ta’sirlarni kamaytirish zarur.'],
[v===1?'Ikki do‘sti qog‘oz samolyot yasaydi, demak hamma yasaydi. Xato nima?':'Ikki yashil avtobusni ko‘rdi, demak hammasi yashil. Xato nima?','Kichik namunadan umumiy xulosa',['Rang aytilmagan','Hisob noto‘g‘ri','Savol yo‘q'],'Ikki misol hamma haqida dalil emas.'],
['Faqat '+(v===1?'chipta bilan kiriladi. Ali chiptasiz':'ro‘yxatdagilar qatnashadi. Anvar ro‘yxatda yo‘q')+'. Xulosa?',v===1?'Ali kira olmaydi':'Anvar qatnasha olmaydi',['U albatta g‘olib','U rahbar','Qoida yo‘q'],'Zarur shart bajarilmagan.'],
[''+(v===1?'G‘olib eng ko‘p mashq qilgan':'Yangi usul tezroq ishlaydi')+' degan fikrni qaysi dalil tekshiradi?',v===1?'Hamma ishtirokchilarning mashq vaqti':'Bir xil masalalarni ikki usulda yechish vaqti',['Kiyim rangi','Zal uzunligi','Nomlar ro‘yxati'],'Da’voga bevosita mos ma’lumot kerak.'],
[v===1?'“Avtobus har kuni kechikadi.” Qarshi dalil?':'“Barcha mevalar pishgan.” Qarshi dalil?',v===1?'Kecha avtobus vaqtida keldi':'Bitta meva pishmagan',['Bugun avtobus bor','Daraxt baland','Ko‘p odam keldi'],'Bitta qarshi misol umumiy da’voni rad etadi.'],
['A B dan '+(v===1?'baland':'ko‘p ball olgan')+'. B C dan '+(v===1?'baland':'ko‘p ball olgan')+'. Qaysi fikr noto‘g‘ri?','C A dan yuqori',['A C dan yuqori','A B dan yuqori','B C dan yuqori'],'Tartib A > B > C.'],
[''+(v===1?'Yangi chiroq elektrni tejaydi':'Yangi ko‘prik yo‘lni qisqartiradi')+' degan da’voga dalil?',v===1?'Bir xil vaqtdagi elektr sarfi':'Bir xil manzillar orasidagi yo‘l uzunligi',['Rangi','Do‘kon manzili','Qutining shakli'],'Da’voni bevosita o‘lchash kerak.'],
['P: “'+(v===1?'Quti bo‘sh':'Savatda olma yo‘q')+'”. Q: “'+(v===1?'Qutida narsa bor':'Savatda uch olma bor')+'”. Qaysi holat mumkin emas?','Ikkalasi ham to‘g‘ri',['Faqat P to‘g‘ri','Faqat Q to‘g‘ri','Kamida biri noto‘g‘ri'],'Da’volar o‘zaro zid.'],
[''+(v===1?'Ruchka qutisi chiroyli':'Kamera qimmat')+', demak eng yaxshi. Qaysi dalil kerak?',v===1?'Yozish sifati va ishlash muddati':'Bir xil sharoitdagi surat sifati',['Quti rangi','Sotuvchining ismi','Do‘kon nomi'],'Tashqi belgi sifatni isbotlamaydi.'],
['Agar '+(v===1?'barcha vazifa tugatilsa sertifikat beriladi. Sertifikat berilmadi.':'har kuni suv berilsa gul so‘limaydi. Gul so‘lidi.')+' Qoida istisnosiz. Xulosa?',v===1?'Barcha vazifa tugatilmagan':'Har kuni suv berilmagan',['Shart bajarilgan','Oqibat bo‘lgan','Qoidani o‘zgartirish kerak'],'Oqibat yo‘qligi zarur xulosani beradi.'],
[''+(v===1?'Ikki sayohat narxidan birida yo‘l bor, boshqasida yo‘q.':'Ikki kitob to‘plamida kitoblar soni har xil.')+' Xolis taqqoslash?',v===1?'Yo‘l bilan jami narxni hisoblash':'Narxni kitoblar soniga bo‘lish',['Faqat kichik sonni tanlash','Eng katta qutini olish','Ikkalasi bepul'],'Bir xil mezonda taqqoslang.']
]}
function english(v:Version):Row[]{
const rows:Row[]=[]
const put=(data:string,context='')=>data.trim().split('\n').forEach(line=>{const [q,a,b,c,e]=line.split('|');rows.push([context?context+'\n\n'+q:q,a,[b,c],e])})
if(v===1){
put(`LIBRARY: Return books before Friday. What must you do?|Bring books back before Friday.|Buy a book on Friday.|Visit only on Friday.|Return — qaytarish.
Swimming pool closed today. Lessons start again tomorrow. What does it mean?|You cannot swim here today.|Tomorrow the pool will close.|Lessons are today.|Closed today — bugun yopiq.
Meet us at the park at 4, not at my house. Where should Sam go?|The park|The house|The school|Uchrashuv bog‘da.
Please put empty bottles in this box. What is the box for?|Empty bottles|New books|Full bottles|Empty — bo‘sh.
Music club: bring a pencil and your own notebook. What should you bring?|A pencil and a notebook|A guitar only|A pen and a ruler|E’londa ikki narsa ko‘rsatilgan.`)
put(`A place where you can borrow books.|library|bakery|station|Library — kutubxona.
Something you use to tell the time.|clock|plate|brush|Clock — soat.
A person who helps sick animals.|vet|pilot|farmer|Vet — veterinar.
The meal you eat in the morning.|breakfast|dinner|lunch|Breakfast — nonushta.
Something that keeps you dry in the rain.|umbrella|scarf|gloves|Umbrella — soyabon.`)
put(`Could you help me with this bag?|Of course.|It is Tuesday.|I have two sisters.|Iltimosga rozilik.
How was your holiday?|It was great, thanks.|At nine o’clock.|No, I am not.|Ta’til taassuroti so‘ralgan.
Would you like some juice?|Yes, please.|It is on the table.|I go by bus.|Taklifga odobli javob.
I’m sorry I’m late.|That’s all right.|Here are my books.|It’s very big.|Kechirimga mos javob.
What time does the film start?|At half past six.|In the cinema.|With my brother.|What time — soat nechada.`)
put(`My sister ___ her homework every evening.|does|do|doing|Uchinchi shaxs birlik.
There ___ three apples on the table.|are|is|am|Three apples — ko‘plik.
We went to the zoo ___ Saturday.|on|in|at|Hafta kunlari bilan on.
This bag is ___ than that one.|heavier|heavy|heaviest|Than — qiyosiy daraja.
I haven’t got ___ milk.|any|some|a|Inkor gapda any.`)
put(`Gap (1)|went|go|goes|Last Sunday — past simple.
Gap (2)|and|but|because|Ikki narsani and bog‘laydi.
Gap (3)|had|has|have|Oldingi o‘tgan voqea — had seen.
Gap (4)|took|take|takes|Past simple.
Gap (5)|again|yesterday|never|Yana borish — again.`,'Last Sunday, my family (1) ___ to a farm. We saw some horses (2) ___ sheep. My brother was excited because he (3) ___ never seen a goat before. After lunch, we (4) ___ photos. We want to go there (5) ___.')
put(`When did Mina join?|In April|In June|In winter|Birinchi jumla.
Who taught her to plant seeds?|Her teacher|Her grandmother|Her friend|Her teacher showed her.
When did she water the plants?|Before class on Tuesdays|After school on Fridays|Every Sunday|Every Tuesday before class.
What did her grandmother make?|A salad|A cake|A soup|Made a salad.
What does Mina want to grow next year?|Carrots|Tomatoes|Potatoes|Oxirgi jumla.`,'Mina joined a school gardening club in April. Her teacher showed her how to plant seeds in small pots. Every Tuesday, Mina watered the plants before class. In June, the club picked its first tomatoes. Mina took some home for her grandmother, who made a salad. Mina wants to grow carrots next year.')
put(`Who visits a workshop?|B|A|C|Leyla works in a workshop.
Who takes photos?|C|A|B|Ben photographs birds.
Who goes to a club on Mondays?|A|B|C|Tom attends art club.
Who makes objects from wood?|B|A|C|Leyla works with wood.
Who does a hobby early on Sunday?|C|A|B|Ben photographs birds early.`,'A — Tom likes drawing animals and goes to art club on Mondays.\nB — Leyla makes things from wood in her grandfather’s workshop on Saturdays.\nC — Ben photographs birds early on Sunday mornings.')
put(`Where did Omar find the bag?|Near the school gate|On a bus|In the classroom|Near the school gate.
What was inside?|A wallet and a bus ticket|A phone and a key|Two books|Wallet and bus ticket.
Where did Omar take it?|To the school office|To his house|To the police station|School office.
How did Sara show it was hers?|She described the bag and contents.|She showed her passport.|She called Omar’s parents.|She described the colour and contents.
What did Sara invite Omar to do?|Join the school picnic|Go to the library|Buy a new bag|School picnic.`,'On Wednesday, Omar found a small blue bag near the school gate. There was a wallet and a bus ticket inside, but no name. He took the bag to the school office. Later, Sara came looking for it. She described its colour and the things inside. The secretary returned it to her. Sara thanked Omar and invited him to the school picnic.')
}else{
put(`BIKE PARKING: Leave bicycles here, not by the door. What should cyclists do?|Park in this area.|Leave bikes by the door.|Ride inside.|Leave bicycles here.
School trip: bus leaves at 7:30. Be there ten minutes early. When should you arrive?|7:20|7:30|7:40|10 daqiqa oldin.
NO FOOD IN THE COMPUTER ROOM. What is not allowed?|Eating in this room|Using computers|Entering the room|No food.
Mum: I put your lunch in the fridge. Where is it?|In the fridge|In the bag|In the car|Fridge — muzlatkich.
Tennis court: book before you play. What is needed first?|Reserve a time.|Buy a racket.|Clean the court.|Book — band qilish.`)
put(`A person who flies a plane.|pilot|dentist|cook|Pilot — uchuvchi.
A place where you can buy bread.|bakery|museum|hospital|Bakery — novvoyxona.
Something worn inside shoes.|socks|hats|belts|Socks — paypoq.
The season after winter.|spring|autumn|summer|Spring — bahor.
A tool used to cut paper.|scissors|spoon|pencil|Scissors — qaychi.`)
put(`Can I borrow your ruler?|Sure, here you are.|I am twelve.|It is sunny.|Ruxsatga mos javob.
How much is this T-shirt?|It’s ten dollars.|It is red.|It is mine.|Narx so‘ralgan.
Let’s play outside.|Good idea!|She is tall.|It’s Monday.|Taklifga javob.
Thank you for the present.|You’re welcome.|I am hungry.|On the desk.|Minnatdorlikka javob.
Where is the nearest bus stop?|Next to the shop.|At seven.|Three tickets.|Joy so‘ralgan.`)
put(`They ___ football now.|are playing|play|plays|Now — continuous.
My dad ___ a new bike yesterday.|bought|buys|buy|Yesterday — past simple.
There is ___ orange in my bag.|an|a|some|Unli tovushdan oldin an.
This is ___ book. I bought it.|my|me|I|Egalik shakli.
Can you ___ the window, please?|open|opens|opened|Can dan keyin asosiy fe’l.`)
put(`Gap (1)|visited|visits|visit|Last month — past simple.
Gap (2)|to|at|for|Things to see.
Gap (3)|to|on|with|Listen to.
Gap (4)|a|an|some|Question undosh tovush bilan boshlanadi.
Gap (5)|can|are|were|Can visit.`,'Last month, our class (1) ___ a science museum. There were many things (2) ___ see. We listened (3) ___ a guide who told us about space. I asked him (4) ___ question about stars. I hope we (5) ___ visit again soon.')
put(`When did Anna start swimming?|In May|In July|In January|In May.
Why was the first lesson difficult?|She was afraid of deep water.|The pool was closed.|She forgot her bag.|Afraid of deep water.
Where did she practise first?|In shallow water|In the sea|In a river|Shallow — sayoz.
How often did she have lessons?|Twice a week|Every day|Once a month|Twice a week.
Who watched her last lesson?|Her parents|Her classmates|Her neighbours|Her parents.`,'Anna wanted to learn to swim. She started lessons at a small pool in May. Her first lesson was difficult because she was afraid of deep water. The coach helped her practise in a shallow area. She went twice a week. By July, she could swim across the pool without help. Her parents came to watch her last lesson.')
put(`Who wants to join a team?|B|A|C|Nora wants to join a team.
Who buys small model parts?|A|B|C|Alex buys parts.
Who learns recipes?|C|A|B|David tries recipes.
Who visits a sports centre?|B|A|C|Nora plays there.
Who cooks with a relative?|C|A|B|David bakes with his aunt.`,'A — Alex makes model trains at home. He buys small parts each month.\nB — Nora plays basketball at the sports centre on Fridays. She wants to join a team.\nC — David bakes bread with his aunt every weekend and tries new recipes.')
put(`When did the students clean the park?|Last Saturday|Last Monday|Next Sunday|Last Saturday.
What did the teacher give them?|Gloves and bags|Books and pens|Food and water|Gloves and bags.
How many students came at first?|Eight|Three|Eleven|Eight students.
What did they plant?|Four young trees|Three flowers|Eight bushes|Four young trees.
Who will water the trees?|The park keeper|The teacher|The students’ parents|The park keeper.`,'Last Saturday, students cleaned a small park near school. Their teacher gave them gloves and bags. At first, only eight students came, but three parents joined later. They collected plastic bottles and paper for two hours. Then they planted four young trees. The park keeper thanked them and said he would water the trees every morning.')
}
return rows}
const englishTopics=['E’lon va xabarlar','So‘z ma’nolari','Dialoglar','Gap grammatikasi','Matn grammatikasi','Reading 1','Moslashtirish','Reading 2']
export function buildExam(p:Paper,v:Version):Question[]{
 const rows=p==='math'?math(v):p==='thinking'?thinking(v):english(v)
 return rows.map(([question,answer,wrong,explanation],i)=>{
 const options=[answer,...wrong].map(String);let seed=(i+1)*467+v*7919+p.length*103
 for(let j=options.length-1;j>0;j--){seed=seed*48271%2147483647;const n=seed%(j+1);[options[j],options[n]]=[options[n],options[j]]}
 return {id:p+'-'+v+'-'+i,topic:p==='math'?'Daraja '+['A','B','C'][Math.floor(i/10)]:p==='thinking'?(i<24?'Muammoni yechish':'Tanqidiy fikrlash'):englishTopics[Math.floor(i/5)],question,options,correct:options.indexOf(String(answer)),explanation}
 })
}
export function score(q:Question[],answers:Record<number,number>){return q.reduce((sum,x,i)=>sum+(answers[i]===x.correct?1:0),0)}
