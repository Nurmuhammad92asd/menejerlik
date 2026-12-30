// Original practice scenarios. Not official attestation questions or legal advice.
type Scenario=[string,string,string,string,string]
type Area='school'|'preschool'
type Part='standard'|'skill'
export const ATTESTATION_SCENARIOS:Record<Area,Record<Part,Scenario[]>>={
 school:{
 standard:[
 ['O‘quvchi topshirig‘ida shaxsiy telefon raqami tasodifan ko‘rinib qoldi. Pedagog nima qiladi?','Ma’lumotni ochiq nusxadan olib tashlab, faqat zarur doirada saqlaydi','Faylni butun sinfga yuboradi','Raqamni sinf doskasiga yozadi','Topshiriqni o‘quvchining ruxsatisiz reklamada ishlatadi'],
 ['Ikki sinfga berilgan testning variantlari turli murakkablikda. Xolis baholash uchun nima kerak?','Bir xil o‘quv maqsadi va taqqoslanadigan mezonlarni ta’minlash','Qiyin variantga har doim past baho qo‘yish','Sinf nomiga qarab ball belgilash','Natijalarni tekshirmasdan birlashtirish'],
 ['Ota-ona boshqa bolaning shaxsiy baholarini so‘radi. Qanday javob to‘g‘ri?','Unga o‘z farzandi natijasini tushuntirib, boshqalarning ma’lumotini bermaslik','Barcha bolalar bahosini yuborish','Boshqa bolaning ismini guruhda yozish','Parolni ota-onaga berish'],
 ['Darsda foydalaniladigan manba muallifi nomi ko‘rsatilmagan. Pedagog qanday yo‘l tutadi?','Manba va foydalanish huquqini aniqlab, tegishli havolani ko‘rsatadi','Materialni o‘z nomi bilan tarqatadi','Har qanday manbani ruxsatsiz qayta chop etadi','Muallif nomini taxmin qiladi'],
 ['Kasbdosh baholashdagi xatolikni bildirsa pedagog nima qiladi?','Dalillarni tekshirib, zarur bo‘lsa natijani shaffof tuzatadi','Xatoni yashirishni so‘raydi','Kasbdoshni ayblaydi','Barcha baholarni sababsiz o‘zgartiradi'],
 ['Dars paytida xavfsizlik qoidalariga zid jihoz aniqlandi. Eng to‘g‘ri qadam?','Jihozdan foydalanishni to‘xtatib, mas’ul shaxsga xabar berish','Dars tugaguncha ishlatish','O‘quvchilardan jihozni tekshirishni talab qilish','Nosozlikni e’tiborsiz qoldirish'],
 ['O‘qituvchi o‘z kasbiy rivojlanish rejasini qanday asoslaydi?','Dars kuzatuvi, natijalar va aniqlangan ehtiyojlar asosida','Faqat qatnashilgan tadbirlar soniga','Boshqa ustozning rejasini aynan ko‘chirib','Faqat mukofot olish ehtiyojiga'],
 ['O‘quvchi nogironlik bilan bog‘liq o‘ziga mos sharoit so‘radi. Nima qilish kerak?','Maqsadni saqlagan holda oqilona moslashtirish va mutaxassis bilan kelishish','Uni topshiriqdan doimiy ozod qilish','Talabni boshqalarga oshkor qilish','Hech qanday moslashuvga yo‘l qo‘ymaslik'],
 ['Nazorat topshirig‘i maqsadga aloqasi bo‘lmagan murakkab matn bilan berilgan. Qaysi qaror to‘g‘ri?','Til yoki formatdagi keraksiz to‘siqni kamaytirib, o‘quv maqsadini tekshirish','Faqat tez o‘qiydiganlarga ball berish','Barcha natijani avtomatik nol qilish','Murakkablikni yana oshirish'],
 ['Pedagog ma’lumotlarni elektron xizmatga kiritmoqda. Qanday tamoyilga amal qiladi?','Faqat zarur ma’lumotni, tegishli kirish nazorati bilan kiritadi','Barcha shaxsiy hujjatlarni yig‘adi','Parolni umumiy ro‘yxatda saqlaydi','Fayllarni ommaga ochadi'],
 ['O‘qituvchi yangi metod samaradorligini bilmoqchi. Qaysi dalil foydaliroq?','Oldingi va keyingi o‘quv natijalari hamda kuzatuvlar','Faqat ishlatilgan slaydlar soni','Darsning chiroyli bezagi','Faqat shaxsiy taassurot'],
 ['Sinfda kamsituvchi murojaat eshitildi. Pedagog nima qiladi?','Murojaatni to‘xtatib, hurmatli va xavfsiz muloqot qoidalarini tiklaydi','Buni hazil deb qabul qiladi','Jabrlangan o‘quvchini ayblaydi','Shaxsiy mojaro tafsilotlarini ommaga tarqatadi']
 ],
 skill:[
 ['O‘quvchilar bir formulani to‘g‘ri qo‘llaydi, boshqa kontekstda adashadi. Keyingi topshiriq?','Bir xil asosiy g‘oyani turli kontekstlarda izohlash','Aynan o‘sha masalani nusxalash','Faqat tezlikni oshirish','Yangi mavzuga darhol o‘tish'],
 ['Darsda jim o‘quvchilarning tushunishini qanday aniqlash mumkin?','Barchaga qisqa yozma javob imkonini berib natijani tekshirish','Faqat qo‘l ko‘targanlarni baholash','Jim o‘quvchilar tushungan deb taxmin qilish','Savol berishni to‘xtatish'],
 ['O‘qituvchi ko‘rsatgan tajriba natijasi kutilganidan farq qildi. Sinfda nima qiladi?','Farq sabablarini muhokama qilib, tajriba shartlarini qayta tekshiradi','Natijani yashiradi','Faqat nazariy javobni diktant qiladi','Tajribani xato natija uchun jazolaydi'],
 ['Matn tahlilida o‘quvchilar da’vo bildiradi, ammo dalil keltirmaydi. Qanday yordam kerak?','Da’vo–dalil–izoh namunasi bilan dalil tanlashni mashq qilish','Da’voni avtomatik to‘g‘ri deb qabul qilish','Faqat matnni qayta ko‘chirish','Dalilsiz bahsni uzaytirish'],
 ['Bir o‘quvchi topshiriqni tez tugatdi. Mazmunli qo‘shimcha vazifa qaysi?','Yechimni boshqa usul bilan asoslash va umumlashtirish','Yana aynan shu misolni ko‘chirish','Boshqalarning javobini yozib berish','Hech qanday o‘quv maqsadisiz kutish'],
 ['O‘quvchilar yangi so‘zlarni ajratib yodlaydi, ammo gapda ishlatmaydi. Qaysi mashq foydali?','So‘zlarni turli gap va muloqot vaziyatlarida ishlatish','Faqat tarjima ro‘yxatini yodlash','Barcha yangi so‘zlarni olib tashlash','Faqat test kalitini ko‘rsatish'],
 ['Guruh taqdimotida fikrlar turlicha. Qanday baholash adolatli?','Oldindan ma’lum umumiy mezonlar va dalillar asosida','Taqdimot mavzusiga shaxsiy munosabatdan kelib chiqib','Faqat bezak rangiga qarab','Faqat yetakchi o‘quvchini baholab'],
 ['Darsning asosiy maqsadi tushuncha o‘zlashtirish bo‘lsa, qaysi yakuniy mashq mos?','Tushunchani yangi misolda izohlashni so‘rash','Faqat daftar tozaligini tekshirish','Faqat atamani tez takrorlatish','Faqat mavzu nomini so‘rash'],
 ['O‘quvchi fikr-mulohazani oldi, lekin xatosini hali tuzatmadi. Qanday davom etish kerak?','Tuzatish uchun vaqt berib, yangi javobni tekshirish','Faqat bahoni qayta e’lon qilish','Mashq qilishni taqiqlash','Xatoni o‘qituvchi o‘rniga to‘ldirish'],
 ['Murakkab misolda o‘quvchilar birinchi bosqichda to‘xtab qoldi. Qanday yondashuv ma’qul?','Oraliq tayanch savollar bilan yechim bosqichlarini ochish','Barcha yechimni tayyor ko‘rsatish','Faqat yakuniy javobni so‘rash','Qiyinligini tanqid qilish'],
 ['O‘quvchilarda noto‘g‘ri tushuncha aniqlangan. Qaysi usul uni o‘zgartirishga yordam beradi?','Qarama-qarshi misolni tahlil qilish va o‘z fikrini qayta asoslash','Noto‘g‘ri fikrni takrorlash','Faqat atamani yodlatish','Xato sababini muhokama qilmaslik'],
 ['Dars rejasida vaqt kam qoldi. Qaysi qaror o‘quv maqsadini himoya qiladi?','Asosiy mashq va tushunishni tekshirishni ustuvor qilish','Barcha bezakli faoliyatni tugatish','Baholashni har safar bekor qilish','Asosiy mazmunni tashlab ketish']
 ]},
 preschool:{
 standard:[
 ['Bola haqida kuzatuv yozuvi tayyorlanmoqda. Eng xolis qayd qaysi?','Bola beshta buyumdan to‘rttasini mustaqil sanadi','Bola dangasa','Bola boshqalardan yomon','Bola hech qachon o‘rganmaydi'],
 ['Rivojlantiruvchi o‘yinchoqda mayda ajraladigan qism aniqlandi. Nima qilish kerak?','Uni yoshga mos xavfsizlikni tekshirmaguncha ishlatmaslik','Bolalarga darhol tarqatish','Faqat tashqi rangini tekshirish','Mayda qismni yashirib o‘yinni davom ettirish'],
 ['Ota-ona bolasi bilan bog‘liq tashvishni aytdi. Pedagog qanday hamkorlik qiladi?','Xavotirni tinglab, aniq kuzatuvlar va keyingi kelishilgan qadamni muhokama qiladi','Boshqa oilalarga xabar tarqatadi','Tashvishni masxara qiladi','Darhol mustaqil tibbiy tashxis qo‘yadi'],
 ['MTTda foto material tarqatilishidan oldin nimaga e’tibor beriladi?','Rozilik, maxfiylik va maqsadga moslikka','Faqat foto sifatiga','Faqat e’lon tezligiga','Bolalar ismini hamma joyga yozishga'],
 ['Kunlik faoliyatdagi o‘zgarish qanday rejalashtiriladi?','Bola yoshi, ehtiyojlari va xavfsiz o‘tishlarni hisobga olib','Faqat kattalar qulayligidan kelib chiqib','Bolalarning dam olishini hisobga olmasdan','Har kuni tartibni tasodifiy almashtirib'],
 ['Bola o‘yinda ishtirok etishni istamadi. Kasbiy yondashuv?','Sababini tinch kuzatib, muqobil ishtirok yo‘lini taklif qilish','Majburan tortib kelish','Boshqalar oldida jazolash','Unga barcha faoliyatni taqiqlash'],
 ['Kasbdoshga bolalarning rivojlanish qaydlari kerak. Nima qilinadi?','Vakolati va vazifasini tekshirib, zarur ma’lumotni ulashish','Qaydlarni hamma ota-onaga jo‘natish','Barcha maxfiy hujjatni ochiq qoldirish','Ruxsatsiz umumiy chatga joylash'],
 ['Pedagog bola rivojiga mos mashg‘ulotni tanlashda qanday dalilga tayanadi?','Turli vaziyatlardagi muntazam kuzatuvlarga','Faqat bir martalik taassurotga','Faqat bolaning kiyimiga','Boshqa bolaning natijasiga'],
 ['O‘yin materiallari turli imkoniyatli bolalarga qanday taqdim etilishi kerak?','Qulay, xavfsiz va turli usulda foydalaniladigan shaklda','Faqat eng tez bolalarga','Hamma uchun aynan bitta murakkab shaklda','Faoliyatdan chiqarish sharti bilan'],
 ['Pedagog ishida qo‘shimcha malaka zarurligi ayon bo‘ldi. Maqbul qadam?','O‘rganish maqsadini belgilab, mas’ul mutaxassisdan yordam olish','Muammoni yashirish','Vakolatidan tashqari ishni davom ettirish','Har qanday maslahatni rad etish'],
 ['Bola bilan bog‘liq xavfsizlik hodisasi kuzatildi. Qayd qanday bo‘lishi lozim?','Faktlar, vaqt, vaziyat va ko‘rilgan choralar asosida xolis','Taxmin va ayblovlarga asoslangan','Faqat eslab qolingan hissiyotlardan iborat','Boshqa bolalar bilan taqqoslangan'],
 ['Rivojlantiruvchi muhitni baholashda qaysi mezon muhim?','Bolaning xavfsiz, mustaqil va mazmunli faoliyatiga imkon berishi','Faqat devor bezaklari soni','Faqat qimmat material ishlatilishi','Faqat kattalarning tartib talabiga mosligi']
 ],
 skill:[
 ['Bola qum va suv bilan turli idishlarni to‘ldirib o‘ynayapti. Qanday savol izlanishni rivojlantiradi?','Qaysi idishga ko‘proq suv sig‘adi, qanday tekshiramiz?','Faqat bitta idishni tanla','O‘yinchoqlarni tez yig‘','Javobni o‘zim aytaman'],
 ['Bola hikoyadagi rasmga ishora qiladi, lekin gapirmaydi. Qanday yordam mos?','Rasm haqida ochiq savol berib, javobga vaqt ajratish','Darhol uning o‘rniga gapirish','Gapirmasa kitobni olib qo‘yish','Faqat tayyor jumlani majburlab ayttirish'],
 ['Bolalar ranglarni adashtirmoqda. Qanday o‘yin foydali?','Turli rangli buyumlarni tanlash, guruhlash va nomlash','Faqat ranglar ro‘yxatini yodlatish','Xato qilgan bolani o‘yindan chiqarish','Barcha buyumlardan rangni olib tashlash'],
 ['Bir bola guruh o‘yinida yetakchi, boshqalar kam faol. Pedagog nima qiladi?','Navbat va kichik rollarni taklif qilib barchaga ishtirok imkonini beradi','Faqat yetakchiga barcha rollarni beradi','O‘yinni butunlay bekor qiladi','Kam faol bolalarni tanqid qiladi'],
 ['Bola mozaika naqshini mustaqil o‘zgartirdi. Qanday munosabat ma’qul?','Yangi naqshni tushuntirishga va boshqacha variant yaratishga undash','Faqat namuna bilan aynan bir xil qilishni talab etish','Ishni bekor qilish','Ijodiy javob uchun jazo berish'],
 ['Bola yangi harakatni bajarishda qiynalayapti. Qanday yordam beriladi?','Oddiy bosqichga bo‘lib ko‘rsatish va asta-sekin murakkablashtirish','Darhol eng qiyin bosqichga o‘tkazish','Boshqa bolalarga taqqoslash','Uning o‘rniga doim bajarish'],
 ['Kichik guruhdagi bolalar uzoq tushuntirishda chalg‘idi. Eng mos o‘zgarish?','Qisqa ko‘rsatma, faol harakat va ko‘rgazmali namunani uyg‘unlashtirish','Tushuntirishni yanada uzaytirish','Bolalarni uzoq vaqt jim o‘tqazish','Faoliyatni faqat yozma topshiriqqa aylantirish'],
 ['Bola geometrik shaklni yangi buyumda tanimadi. Qaysi mashq mos?','Atrofdagi buyumlar orasidan shaklni topish va taqqoslash','Faqat bitta kartochkani yodlash','Noto‘g‘ri javob uchun o‘yinni to‘xtatish','Shakl nomini takrorlashgina'],
 ['Bolalar guruh bo‘lib ertak to‘qimoqda. Pedagog qanday qo‘llab-quvvatlaydi?','Har bir bolaning fikriga joy berib, sabab va voqea bog‘lanishini so‘raydi','Hikoyani bolalar o‘rniga tugatadi','Faqat bitta bolaga gapirishga ruxsat beradi','Ijodiy variantlarni taqiqlaydi'],
 ['Bola bir xil jumboqni qayta-qayta sinab ko‘radi. Pedagog qanday yordam beradi?','Qiziqishini saqlab, kerak bo‘lsa kichik ishora va yangi usul taklif qiladi','Har gal tayyor javobni aytadi','O‘yinni majburan tugatadi','Boshqa ishga jazolab o‘tkazadi'],
 ['Guruhdagi bolalar tabiat sayrida topgan barglari bilan qaytdi. Rivojlantiruvchi davom qanday?','Belgilariga ko‘ra ajratish, kuzatish va bolaning tanlovini izohlash','Barcha barglarni darhol tashlash','Faqat bitta to‘g‘ri rangni tanlash','Faqat tarbiyachi tayyor xulosani aytish'],
 ['Bola o‘z ishini boshqasiga taqqoslab xafa bo‘ldi. Qanday fikr-mulohaza yordam beradi?','O‘z harakati, yutug‘i va keyingi kichik qadamiga e’tibor qaratish','Faqat eng yaxshi ishni maqtash','Boshqalar bilan solishtirib baholash','His-tuyg‘usini inkor qilish']
 ]}}
