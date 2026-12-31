import { expandBank } from './bank-expansion'
import type { Question, TopicLevels } from './quiz-data'

// Original, scenario-based practice for preschool managers. Not official exam items.
export const PRESCHOOL_PRACTICE: Question[] = [
  {
    "id": "mtt-p1-01",
    "topicId": "p1",
    "level": "easy",
    "question": "Rivojlanish kuzatuvida bir bola qurilish o‘yinida faol, hikoya qilishda sust. Tarbiyachi qanday reja tuzadi?",
    "options": [
      "Bola faqat hikoya mashqlarini bajaradi",
      "Qurilish o‘yinidan hikoya tuzishga ko‘prik sifatida foydalanadi",
      "Qurilish faoliyatini baholashdan chiqaradi",
      "Bola uchun umumiy natijani pasaytiradi"
    ],
    "answer": 1,
    "explanation": "Kuchli tomon yangi ko‘nikmani rivojlantirishga yordam beradi."
  },
  {
    "id": "mtt-p1-02",
    "topicId": "p1",
    "level": "easy",
    "question": "Bola ranglarni biladi, ammo nomlarini aytishda qiynaladi. Qaysi baholash aniqroq?",
    "options": [
      "Har ikki ko‘nikmani bir xil baholash",
      "Bola ranglarni bilmaydi deb yozish",
      "Rangni tanish va nomlashni alohida kuzatish",
      "Faqat yozma sinov o‘tkazish"
    ],
    "answer": 2,
    "explanation": "Tushunish va ifodalash turli ko‘nikmalardir."
  },
  {
    "id": "mtt-p1-03",
    "topicId": "p1",
    "level": "easy",
    "question": "Erkin o‘yin vaqtida bolalar mustaqil guruh tuzishdi. Tarbiyachi roli?",
    "options": [
      "Har bir harakatga tayyor ko‘rsatma berish",
      "O‘yinni faqat natijasi bo‘yicha baholash",
      "Guruhlarni doim o‘zi belgilash",
      "Kuzatish, zarur paytda imkoniyat va yordam berish"
    ],
    "answer": 3,
    "explanation": "Erkin o‘yin tashabbus va ijtimoiy ko‘nikmalarni rivojlantiradi."
  },
  {
    "id": "mtt-p1-04",
    "topicId": "p1",
    "level": "medium",
    "question": "Bir guruhda rivojlanish sur’atlari turlicha. Reja qanday bo‘ladi?",
    "options": [
      "Bir maqsadga turli murakkablikdagi faoliyatlar",
      "Barcha uchun bitta topshiriq va tezlik",
      "Faqat tez bajarganlarni faoliyatga jalb etish",
      "Hammani eng qiyin vazifadan boshlatish"
    ],
    "answer": 0,
    "explanation": "Moslashtirish ishtirok va rivojlanishni qo‘llaydi."
  },
  {
    "id": "mtt-p1-05",
    "topicId": "p1",
    "level": "medium",
    "question": "Kuzatuv jurnali uchun eng foydali yozuv?",
    "options": [
      "Bola yaxshi",
      "Bola uch bo‘lakli shaklni mustaqil yig‘di, 12-may",
      "Bola eng aqlli",
      "Bola doim sust"
    ],
    "answer": 1,
    "explanation": "Aniq, kuzatiladigan harakat keyingi reja uchun dalil beradi."
  },
  {
    "id": "mtt-p1-06",
    "topicId": "p1",
    "level": "medium",
    "question": "Bolalar savol berishdan tortinmoqda. Qaysi pedagogik usul samarali?",
    "options": [
      "Faqat tez javob beruvchilarni tanlash",
      "Javobni tarbiyachi darhol aytishi",
      "Ochiq savollar, kutish va javobni hurmat qilish",
      "Faqat ha yoki yo‘q savollar"
    ],
    "answer": 2,
    "explanation": "Xavfsiz muloqot qiziqishni va fikrlashni rag‘batlantiradi."
  },
  {
    "id": "mtt-p1-07",
    "topicId": "p1",
    "level": "hard",
    "question": "Bola topshiriqni ikki marta takrorlashdan keyin uddaladi. Nima qayd etiladi?",
    "options": [
      "Faqat birinchi urinish",
      "Faqat boshqa bolalar natijasi",
      "Yordam olgani uchun muvaffaqiyatsizligi",
      "Qanday yordam bilan bajargani"
    ],
    "answer": 3,
    "explanation": "Yordam darajasi rivojlanish dinamikasini ko‘rsatadi."
  },
  {
    "id": "mtt-p1-08",
    "topicId": "p1",
    "level": "hard",
    "question": "O‘yin markazlariga jihoz tanlashda asosiy mezon?",
    "options": [
      "Yoshga moslik va faol o‘rganish imkoniyati",
      "Eng qimmat narx",
      "Faqat bir xil rang",
      "Faqat katta hajm"
    ],
    "answer": 0,
    "explanation": "Jihoz bolalarning o‘rganishga faol qo‘shilishiga xizmat qiladi."
  },
  {
    "id": "mtt-p1-09",
    "topicId": "p1",
    "level": "hard",
    "question": "Bola hikoya davomida boshqa yakun taklif etdi. Tarbiyachi nima qiladi?",
    "options": [
      "Faqat asl yakunni qabul qiladi",
      "Fikrini tinglab sababini so‘raydi",
      "Hikoya qilishni to‘xtatadi",
      "Bolani qolganlardan ajratadi"
    ],
    "answer": 1,
    "explanation": "Ijodiy fikr va asoslash rag‘batlantiriladi."
  },
  {
    "id": "mtt-p1-10",
    "topicId": "p1",
    "level": "case",
    "question": "Guruhda o‘yin faoliyati kamaygan. Birinchi tahlil?",
    "options": [
      "Darhol yangi jihoz xarid qilish",
      "O‘yinni bekor qilish",
      "Vaqt, joy, jihoz va tarbiyachi usullarini kuzatish",
      "Faqat ota-onadan sabab so‘rash"
    ],
    "answer": 2,
    "explanation": "Dalilga asoslangan tahlil yechimni aniqlashtiradi."
  },
  {
    "id": "mtt-p1-11",
    "topicId": "p1",
    "level": "case",
    "question": "Mashg‘ulot so‘ngida bola yangi tushunchani amalda qo‘lladi. Bu nima?",
    "options": [
      "Faqat davomat ko‘rsatkichi",
      "Tarbiyachi ish staji",
      "Xarajat ko‘rsatkichi",
      "O‘rganish natijasiga oid dalil"
    ],
    "answer": 3,
    "explanation": "Ko‘nikmaning amaliy qo‘llanishi o‘rganishni ko‘rsatadi."
  },
  {
    "id": "mtt-p1-12",
    "topicId": "p1",
    "level": "case",
    "question": "Direktor rivojlanish ma’lumotlarini ko‘rib chiqmoqda. Eng maqbul yondashuv?",
    "options": [
      "Guruhdagi umumiy tendensiyalar va individual ehtiyojlar asosida resurs rejalash",
      "Bolalarni ommaviy reyting qilish",
      "Faqat eng yuqori natijani e’lon qilish",
      "Kuzatuvni bir martalik hisobotga aylantirish"
    ],
    "answer": 0,
    "explanation": "Ma’lumot bolaning va guruhning rivojlanishini qo‘llash uchun ishlatiladi."
  },
  {
    "id": "mtt-p2-01",
    "topicId": "p2",
    "level": "easy",
    "question": "O‘yin maydonida nosoz jihoz aniqlandi. Direktor birinchi nima qiladi?",
    "options": [
      "Keyingi yig‘ilishgacha kutadi",
      "Faqat belgilangan jurnalga yozadi",
      "Jihozdan foydalanishni cheklab, ta’mir va tekshiruvni tashkil etadi",
      "Bolalarga ehtiyot bo‘lishni aytib foydalanishni davom ettiradi"
    ],
    "answer": 2,
    "explanation": "Xavf bartaraf etilmaguncha jihozdan foydalanilmaydi."
  },
  {
    "id": "mtt-p2-02",
    "topicId": "p2",
    "level": "easy",
    "question": "Xavfsizlik tekshiruvi natijasi qanday yuritiladi?",
    "options": [
      "Faqat tekshiruv sanasi",
      "Faqat surat",
      "Faqat umumiy ball",
      "Xavf, mas’ul, muddat va bajarilganini tekshirish"
    ],
    "answer": 3,
    "explanation": "Aniq mas’uliyat va qayta tekshiruv ijroni ta’minlaydi."
  },
  {
    "id": "mtt-p2-03",
    "topicId": "p2",
    "level": "easy",
    "question": "Mehmon bolalar guruhiga kirishni so‘radi. Qanday tartib ma’qul?",
    "options": [
      "Shaxsini va tashrif maqsadini tasdiqlab, mas’ul xodim bilan yo‘naltirish",
      "Hech qanday qaydsiz kirgizish",
      "Bolalarning o‘zidan ruxsat olish",
      "Tashrifni faqat og‘zaki qayd qilish"
    ],
    "answer": 0,
    "explanation": "Kirishni nazorat qilish bolalar xavfsizligini qo‘llaydi."
  },
  {
    "id": "mtt-p2-04",
    "topicId": "p2",
    "level": "medium",
    "question": "Mashg‘ulot xonasida o‘tish yo‘li buyumlar bilan to‘silgan. Chora?",
    "options": [
      "Faqat yo‘nalish strelkasini chizish",
      "Yo‘lni bo‘shatish va buyumlarni xavfsiz saqlash joyiga ko‘chirish",
      "Buyumlarni qoldirib ogohlantirish",
      "Muammoni keyingi oyga qoldirish"
    ],
    "answer": 1,
    "explanation": "O‘tish yo‘llari doim ochiq bo‘lishi kerak."
  },
  {
    "id": "mtt-p2-05",
    "topicId": "p2",
    "level": "medium",
    "question": "Xavfsizlik bo‘yicha mashg‘ulot natijasi qanday tekshiriladi?",
    "options": [
      "Faqat qatnashganlar soni",
      "Faqat materiallar soni",
      "Xodimlar tartibni amaliy vaziyatda tushuntirib bera olishi",
      "Faqat yig‘ilish bayoni hajmi"
    ],
    "answer": 2,
    "explanation": "Amaliy ko‘nikma bilimning qo‘llanishini ko‘rsatadi."
  },
  {
    "id": "mtt-p2-06",
    "topicId": "p2",
    "level": "medium",
    "question": "Xavfsizlikka oid kichik hodisa zarar yetkazmadi. Direktor nima qiladi?",
    "options": [
      "Zarar bo‘lmagani uchun e’tiborsiz qoldiradi",
      "Faqat xodimni ayblaydi",
      "Hodisa haqida eslatmalarni o‘chiradi",
      "Sababini tahlil qilib takrorlanishining oldini oladi"
    ],
    "answer": 3,
    "explanation": "Yaqin xavf hodisasi profilaktika uchun imkoniyat."
  },
  {
    "id": "mtt-p2-07",
    "topicId": "p2",
    "level": "hard",
    "question": "Jihoz xaridi rejasida xavfsizlikni qachon hisobga olish kerak?",
    "options": [
      "Tanlash, qabul qilish va foydalanish jarayonida",
      "Faqat xarid yakunida",
      "Faqat ta’mir vaqtida",
      "Faqat shikoyat kelganda"
    ],
    "answer": 0,
    "explanation": "Xavfsizlik mahsulotning butun foydalanish davriga taalluqli."
  },
  {
    "id": "mtt-p2-08",
    "topicId": "p2",
    "level": "hard",
    "question": "Xodimlar favqulodda vaziyatdagi vazifalarini bilmaydi. Direktor chora ko‘radi?",
    "options": [
      "Faqat telefon raqamlarini devorga iladi",
      "Vazifalarni aniq taqsimlab, yo‘riqnoma va mashq tashkil etadi",
      "Barcha mas’uliyatni bitta xodimga beradi",
      "Faqat yozma test o‘tkazadi"
    ],
    "answer": 1,
    "explanation": "Oldindan kelishilgan vazifalar muvofiqlashtirishni yengillashtiradi."
  },
  {
    "id": "mtt-p2-09",
    "topicId": "p2",
    "level": "hard",
    "question": "Binoda ta’mirlash davom etmoqda. Bolalar faoliyati qanday tashkil etiladi?",
    "options": [
      "Ta’mirchilar bolalar bilan bir hududda ishlaydi",
      "Faqat shovqinni kamaytirish so‘raladi",
      "Ta’mir hududi ajratilib, bolalar xavfsiz joyda faoliyat yuritadi",
      "Bolalarga ta’mir asboblari namoyish qilinadi"
    ],
    "answer": 2,
    "explanation": "Xavfli ish joyini bolalar faoliyatidan ajratish muhim."
  },
  {
    "id": "mtt-p2-10",
    "topicId": "p2",
    "level": "case",
    "question": "Ota-ona xavfsizlikka doir taklif berdi. Direktor munosabati?",
    "options": [
      "Faqat taklif uchun rahmat aytadi",
      "Taklifni shikoyat sifatida rad etadi",
      "Javobni boshqa ota-onalardan kutadi",
      "Taklifni qayd etib xavfni tekshiradi va natijani bildiradi"
    ],
    "answer": 3,
    "explanation": "Murojaat nazorat va hamkorlikni kuchaytiradi."
  },
  {
    "id": "mtt-p2-11",
    "topicId": "p2",
    "level": "case",
    "question": "Xavfsizlik bo‘yicha ko‘rsatkich yaxshilanganini nima bildiradi?",
    "options": [
      "Aniqlangan xavflarning bartaraf etilishi va takroriy holatlar kamayishi",
      "Yig‘ilishlar sonining oshishi",
      "Faqat yangi plakatlar",
      "Jurnal sahifalari soni"
    ],
    "answer": 0,
    "explanation": "Natija xavfning amalda kamayishi bilan baholanadi."
  },
  {
    "id": "mtt-p2-12",
    "topicId": "p2",
    "level": "case",
    "question": "Xodim yangi jihozdan foydalanishni bilmasligini bildirdi. Qaror?",
    "options": [
      "Boshqa xodimga qarab o‘rganishni so‘rash",
      "Yo‘riqnoma va amaliy o‘rgatishdan so‘ng foydalanishga ruxsat berish",
      "Jihozni sinov tariqasida bolalar bilan ishlatish",
      "Xodimni boshqa guruhga o‘tkazish"
    ],
    "answer": 1,
    "explanation": "Malakani tekshirish xavflarni oldini oladi."
  },
  {
    "id": "mtt-p3-01",
    "topicId": "p3",
    "level": "easy",
    "question": "Ota-onalar yig‘ilishida bitta bola haqida shaxsiy ma’lumot so‘raldi. Javob?",
    "options": [
      "Barcha ota-onalarga batafsil aytish",
      "Ma’lumotni umumiy chatga yozish",
      "Boshqa bolalar natijasini ham aytish",
      "Bolaning oilasi bilan alohida maxfiy suhbat tashkil etish"
    ],
    "answer": 3,
    "explanation": "Shaxsiy ma’lumotlarni himoya qilish ishonchni saqlaydi."
  },
  {
    "id": "mtt-p3-02",
    "topicId": "p3",
    "level": "easy",
    "question": "Oilalar uchrashuvga turli vaqtda kela oladi. Reja?",
    "options": [
      "Moslashuvchan vaqt va muqobil aloqa shakllari",
      "Faqat bitta vaqtda uchrashuv",
      "Kelolmaganlarni befarq deb belgilash",
      "Barcha suhbatlarni bekor qilish"
    ],
    "answer": 0,
    "explanation": "Moslashuvchanlik hamkorlikka kirish imkonini oshiradi."
  },
  {
    "id": "mtt-p3-03",
    "topicId": "p3",
    "level": "easy",
    "question": "Ota-ona bolaning xulqi haqida tashvish bildirdi. Eng maqbul suhbat?",
    "options": [
      "Darhol aybdorni aniqlash",
      "Aniq kuzatuvni tinglab, birgalikda qo‘llash rejasini kelishish",
      "Faqat umumiy tavsiya berish",
      "Boshqa bolalar bilan qiyoslash"
    ],
    "answer": 1,
    "explanation": "Hamkorlik bolaning ehtiyojiga yo‘naltiriladi."
  },
  {
    "id": "mtt-p3-04",
    "topicId": "p3",
    "level": "medium",
    "question": "Ota-onalar takliflari ko‘p, resurslar cheklangan. Ustuvorlik?",
    "options": [
      "Eng ko‘p gapirgan ota-ona taklifini tanlash",
      "Barcha taklifni darhol bajarish",
      "Bolalar ehtiyoji, xavfsizlik va amalga oshirish imkoniga qarab",
      "Takliflarni faqat soniga qarab baholash"
    ],
    "answer": 2,
    "explanation": "Shaffof mezonlar adolatli qarorni qo‘llaydi."
  },
  {
    "id": "mtt-p3-05",
    "topicId": "p3",
    "level": "medium",
    "question": "Ota-onalarga rivojlanish natijalari qanday yetkaziladi?",
    "options": [
      "Faqat kamchiliklar ro‘yxati",
      "Boshqa bolalar bilan reyting",
      "Faqat umumiy baho",
      "Kuchli tomon, rivojlanish sohasi va amaliy tavsiya"
    ],
    "answer": 3,
    "explanation": "Konstruktiv fikr oilaga amalda yordam beradi."
  },
  {
    "id": "mtt-p3-06",
    "topicId": "p3",
    "level": "medium",
    "question": "Ota-onalar bilan hamkorlik rejasining natija mezoni?",
    "options": [
      "Kelishilgan faoliyatlar bajarilishi va bolaga ta’siri",
      "Faqat chat a’zolari soni",
      "Faqat uchrashuv fotosuratlari",
      "Fikr bildirishlar soni"
    ],
    "answer": 0,
    "explanation": "Hamkorlikning maqsadi bolaning rivojlanishiga hissa."
  },
  {
    "id": "mtt-p3-07",
    "topicId": "p3",
    "level": "hard",
    "question": "Bir ota-ona tarbiyachi bilan nizoga kirdi. Direktor?",
    "options": [
      "Bir tomonni oldindan aybdor qiladi",
      "Har ikki tomonni tinglab, faktlar va yechimni muhokama qiladi",
      "Masalani umumiy chatda muhokama qiladi",
      "Nizoni e’tiborsiz qoldiradi"
    ],
    "answer": 1,
    "explanation": "Xolis muloqot dalil va yechimga asoslanadi."
  },
  {
    "id": "mtt-p3-08",
    "topicId": "p3",
    "level": "hard",
    "question": "Oila bolani rivojlantirish mashqlariga yordam so‘radi. Tarbiyachi?",
    "options": [
      "Murakkab yozma reja yuboradi",
      "Faqat qo‘shimcha dars tavsiya qiladi",
      "Uy sharoitiga mos, oddiy va yoshga mos faoliyat taklif qiladi",
      "Uy vazifasini majburiy ko‘paytiradi"
    ],
    "answer": 2,
    "explanation": "Oilaga bajarish mumkin bo‘lgan amaliy tavsiya kerak."
  },
  {
    "id": "mtt-p3-09",
    "topicId": "p3",
    "level": "hard",
    "question": "Ota-onalardan fikr yig‘ishning ishonchli usuli?",
    "options": [
      "Faqat rahbarni maqtashni so‘rash",
      "Ism bilan ommaga e’lon qilish",
      "Faqat bitta oilani tanlash",
      "Ixtiyoriy, tushunarli savollar va natijalarni umumlashtirish"
    ],
    "answer": 3,
    "explanation": "Xolis so‘rov qaror uchun kengroq dalil beradi."
  },
  {
    "id": "mtt-p3-10",
    "topicId": "p3",
    "level": "case",
    "question": "Mahalla bilan hamkorlik taklif qilindi. Dastlabki qadam?",
    "options": [
      "Maqsad, imkoniyat, mas’uliyat va chegaralarni kelishish",
      "Darhol barcha faoliyatni topshirish",
      "Faqat tadbir suratlarini rejalash",
      "Vazifalarni belgilamasdan memorandum tuzish"
    ],
    "answer": 0,
    "explanation": "Aniq kelishuv natijadorlikni kuchaytiradi."
  },
  {
    "id": "mtt-p3-11",
    "topicId": "p3",
    "level": "case",
    "question": "Oilalar o‘quv materialiga turlicha kirish imkoniga ega. Qaror?",
    "options": [
      "Hamma oiladan bir xil material sotib olishni kutish",
      "Bepul va uyda mavjud vositalarga mos muqobillar berish",
      "Materiali yo‘qlarni faoliyatdan chiqarish",
      "Faqat raqamli fayllar berish"
    ],
    "answer": 1,
    "explanation": "Teng ishtirok uchun moslashuvchan resurslar zarur."
  },
  {
    "id": "mtt-p3-12",
    "topicId": "p3",
    "level": "case",
    "question": "Hamkorlik rejasi uch oyda bajarilmadi. Direktor nima qiladi?",
    "options": [
      "Rejani natijasiz yopadi",
      "Faqat hisobotni o‘zgartiradi",
      "Sabablarni hamkorlar bilan tahlil qilib, vazifa va muddatlarni qayta belgilaydi",
      "Hamkorlarni almashtiradi, sababni o‘rganmaydi"
    ],
    "answer": 2,
    "explanation": "Monitoring rejani real sharoitga moslashtiradi."
  },
  {
    "id": "mtt-p4-01",
    "topicId": "p4",
    "level": "easy",
    "question": "Tarbiyachi faoliyatida bolalar kam qatnashmoqda. Metodik yordam qanday boshlanadi?",
    "options": [
      "Faoliyatni kuzatish va aniq ehtiyojni birga aniqlash",
      "Darhol umumiy seminar belgilash",
      "Faqat xodimga tanbeh berish",
      "Bolalarni boshqa guruhga o‘tkazish"
    ],
    "answer": 0,
    "explanation": "Kuzatuv individual kasbiy yordam uchun asos."
  },
  {
    "id": "mtt-p4-02",
    "topicId": "p4",
    "level": "easy",
    "question": "Yangi tarbiyachi ish boshladi. Eng foydali ko‘mak?",
    "options": [
      "Faqat hujjatlarni o‘qitish",
      "Tajribali ustoz biriktirish, kuzatuv va muntazam fikr almashish",
      "Barcha mas’uliyatni birinchi kundan mustaqil topshirish",
      "Faqat yakuniy baholash"
    ],
    "answer": 1,
    "explanation": "Mentorlik amaliy o‘rganish va moslashishni qo‘llaydi."
  },
  {
    "id": "mtt-p4-03",
    "topicId": "p4",
    "level": "easy",
    "question": "Metodik yig‘ilish natijasi qanday o‘lchanadi?",
    "options": [
      "Faqat qatnashganlar soni",
      "Slaydlar soni",
      "O‘rganilgan usulning mashg‘ulotda qo‘llanishi",
      "Yig‘ilish davomiyligi"
    ],
    "answer": 2,
    "explanation": "Kasbiy rivojlanish amaliyotdagi o‘zgarish bilan aniqlanadi."
  },
  {
    "id": "mtt-p4-04",
    "topicId": "p4",
    "level": "medium",
    "question": "Tarbiyachining kuchli tajribasi bor. Direktor?",
    "options": [
      "Tajribani faqat shaxsiy natija sifatida qoldiradi",
      "Barchaga uning usulini aynan ko‘chirishni buyuradi",
      "Unga qo‘shimcha nazorat topshiradi",
      "Hamkasblarga namoyish va fikr almashish imkonini yaratadi"
    ],
    "answer": 3,
    "explanation": "Tajriba almashish kontekstga moslashtirib qo‘llanadi."
  },
  {
    "id": "mtt-p4-05",
    "topicId": "p4",
    "level": "medium",
    "question": "Kuzatuvdan keyin fikr bildirishda qaysi shakl samarali?",
    "options": [
      "Aniq misol, kuchli jihat, bitta rivojlanish maqsadi",
      "Umumiy tanbeh",
      "Faqat raqamli ball",
      "Boshqa tarbiyachi bilan solishtirish"
    ],
    "answer": 0,
    "explanation": "Aniq, amaliy fikr keyingi ishni yaxshilaydi."
  },
  {
    "id": "mtt-p4-06",
    "topicId": "p4",
    "level": "medium",
    "question": "Xodimlar trening mavzusini tanlayapti. Ustuvor mezon?",
    "options": [
      "Faqat eng ommabop mavzu",
      "Bolalar ehtiyoji va kuzatuvda aniqlangan kasbiy ehtiyoj",
      "Eng qisqa trening",
      "Faqat rahbar qiziqishi"
    ],
    "answer": 1,
    "explanation": "Trening real amaliy ehtiyojga mos bo‘lishi kerak."
  },
  {
    "id": "mtt-p4-07",
    "topicId": "p4",
    "level": "hard",
    "question": "Kasbiy jamoada yangi takliflar aytilmayapti. Rahbar?",
    "options": [
      "Faqat qat’iy buyruqlar beradi",
      "Takliflarni bahosiz rad etadi",
      "Xavfsiz muhokama, tinglash va sinov loyihalariga imkon yaratadi",
      "Yig‘ilishlarni bekor qiladi"
    ],
    "answer": 2,
    "explanation": "Psixologik xavfsizlik tashabbusni rag‘batlantiradi."
  },
  {
    "id": "mtt-p4-08",
    "topicId": "p4",
    "level": "hard",
    "question": "Xodimlar orasida ish yuklamasi notekis. Qanday tekshiriladi?",
    "options": [
      "Faqat ish staji",
      "Faqat shikoyatlar soni",
      "Faqat lavozim nomi",
      "Vazifalar, vaqt va mavjud resurslar tahlili"
    ],
    "answer": 3,
    "explanation": "Dalilga asoslangan taqsimot adolat va samaradorlikni oshiradi."
  },
  {
    "id": "mtt-p4-09",
    "topicId": "p4",
    "level": "hard",
    "question": "Tarbiyachi yangi usulni sinab, kutilgan natija olmadi. Direktor?",
    "options": [
      "Sababni birga tahlil qilib, usulni moslashtirishga ko‘maklashadi",
      "Barcha yangi usullarni taqiqlaydi",
      "Natijani yashirishni so‘raydi",
      "Darhol eski usulga qaytaradi"
    ],
    "answer": 0,
    "explanation": "Refleksiya va moslashuv tajribaning qadrini oshiradi."
  },
  {
    "id": "mtt-p4-10",
    "topicId": "p4",
    "level": "case",
    "question": "Kasbiy reja uchun eng aniq maqsad?",
    "options": [
      "Yaxshi ishlash",
      "Bir oy davomida ochiq savollardan foydalanishni sinab, kuzatuvda baholash",
      "Ko‘proq bilim olish",
      "Hamma metodikani o‘rganish"
    ],
    "answer": 1,
    "explanation": "O‘lchanadigan maqsad ijro va natijani kuzatishga yordam beradi."
  },
  {
    "id": "mtt-p4-11",
    "topicId": "p4",
    "level": "case",
    "question": "Direktor xodimlar malakasini baholashda nimaga tayanadi?",
    "options": [
      "Shaxsiy yaqinlikka",
      "Bitta tasodifiy taassurotga",
      "Oldindan ma’lum mezonlar va bir nechta amaliy dalilga",
      "Faqat ish yillariga"
    ],
    "answer": 2,
    "explanation": "Shaffof mezonlar xolislikni kuchaytiradi."
  },
  {
    "id": "mtt-p4-12",
    "topicId": "p4",
    "level": "case",
    "question": "Metodik reja ijrosini tekshirishda samarali sikl?",
    "options": [
      "Reja va yakuniy imzo",
      "Faqat topshiriq berish",
      "Faqat nazorat qilish",
      "Rejalash, amaliyot, kuzatuv, fikr va takomillashtirish"
    ],
    "answer": 3,
    "explanation": "Doimiy qayta aloqa rivojlanishni ta’minlaydi."
  },
  {
    "id": "mtt-p5-01",
    "topicId": "p5",
    "level": "easy",
    "question": "Faoliyatga qo‘shilishda bir bola o‘ziga mos vositaga muhtoj. Qaror?",
    "options": [
      "Bolani kuzatuvchi qilib qoldirish",
      "Vosita va faoliyatni bolaning ehtiyojiga moslash",
      "Barcha bolalar vazifasini o‘zgartirmaslik",
      "Bola uchun faoliyatni butunlay bekor qilish"
    ],
    "answer": 1,
    "explanation": "Moslashtirish ishtirokni ta’minlashga xizmat qiladi."
  },
  {
    "id": "mtt-p5-02",
    "topicId": "p5",
    "level": "easy",
    "question": "Inklyuziv reja tuzishda kimning fikri muhim?",
    "options": [
      "Faqat direktor",
      "Faqat boshqa ota-onalar",
      "Bola, oila, tarbiyachi va tegishli mutaxassislar",
      "Faqat tashqi hisobotchi"
    ],
    "answer": 2,
    "explanation": "Hamkorlik ehtiyojni turli tomondan tushunishga yordam beradi."
  },
  {
    "id": "mtt-p5-03",
    "topicId": "p5",
    "level": "easy",
    "question": "Bolaga og‘zaki ko‘rsatmani tushunish qiyin. Qaysi muqobil mos?",
    "options": [
      "Ko‘rsatmani uzunroq qilish",
      "Vazifadan ozod qilish",
      "Faqat ovozni balandlatish",
      "Qisqa ko‘rsatma bilan tasvir va namuna qo‘llash"
    ],
    "answer": 3,
    "explanation": "Ko‘p shaklli tushuntirish o‘rganishga kirishni yengillashtiradi."
  },
  {
    "id": "mtt-p5-04",
    "topicId": "p5",
    "level": "medium",
    "question": "Guruh faoliyatida bolalar bir-birini chetlata boshladi. Tarbiyachi?",
    "options": [
      "Hamkorlikka yo‘naltirilgan juftlik va kichik guruh o‘yinlarini tashkil etadi",
      "Chetlatilgan bolani boshqa xonaga o‘tkazadi",
      "Faqat eng faol bolalarni rag‘batlantiradi",
      "Vaziyatga aralashmaydi"
    ],
    "answer": 0,
    "explanation": "Hamkorlikka asoslangan muhit o‘zaro qabul qilishni qo‘llaydi."
  },
  {
    "id": "mtt-p5-05",
    "topicId": "p5",
    "level": "medium",
    "question": "Individual rivojlanish maqsadlari qachon qayta ko‘riladi?",
    "options": [
      "Faqat yil oxirida",
      "Kuzatuv dalillari va ehtiyoj o‘zgarganda",
      "Hech qachon",
      "Faqat boshqa bola natijasi oshganda"
    ],
    "answer": 1,
    "explanation": "Moslashuvchan reja bolaning dinamikasiga moslashadi."
  },
  {
    "id": "mtt-p5-06",
    "topicId": "p5",
    "level": "medium",
    "question": "Muassasa imkoniyati cheklanganida inklyuzivlik uchun birinchi qadam?",
    "options": [
      "Barcha faoliyatni to‘xtatish",
      "Bolani boshqa joyga yuborish",
      "To‘siqlarni aniqlab, mavjud resurs va kelishilgan yordamni moslashtirish",
      "Faqat yangi bino kutish"
    ],
    "answer": 2,
    "explanation": "Kichik amaliy o‘zgarishlar ham ishtirokni oshiradi."
  },
  {
    "id": "mtt-p5-07",
    "topicId": "p5",
    "level": "hard",
    "question": "Inklyuziv faoliyat muvaffaqiyati nimaga qarab baholanadi?",
    "options": [
      "Boshqa bolalar bilan bir xil natija",
      "Faqat guruhga qabul qilinganligi",
      "Faqat hujjatlar soni",
      "Bolaning mazmunli ishtiroki va individual rivojlanishi"
    ],
    "answer": 3,
    "explanation": "Inklyuziya qabul qilishdan tashqari faol ishtirokni talab qiladi."
  },
  {
    "id": "mtt-p5-08",
    "topicId": "p5",
    "level": "hard",
    "question": "Tarbiyachi bola uchun yordamni bosqichma-bosqich kamaytiradi. Maqsad?",
    "options": [
      "Mustaqillikni rivojlantirish",
      "Vazifani qiyinlashtirib jazolash",
      "Yordamni butunlay rad etish",
      "Guruh natijasini sun’iy oshirish"
    ],
    "answer": 0,
    "explanation": "Mos yordam asta-sekin mustaqillikka olib keladi."
  },
  {
    "id": "mtt-p5-09",
    "topicId": "p5",
    "level": "hard",
    "question": "Oila bolaning ehtiyoji haqida maxfiy ma’lumot berdi. Qaror?",
    "options": [
      "Guruh chatiga yuborish",
      "Faqat tegishli mas’ullar bilan zarur doirada foydalanish",
      "Yig‘ilishda misol qilish",
      "Boshqa ota-onalar bilan muhokama qilish"
    ],
    "answer": 1,
    "explanation": "Maxfiylik bolaning huquqlari va oilaning ishonchini himoya qiladi."
  },
  {
    "id": "mtt-p5-10",
    "topicId": "p5",
    "level": "case",
    "question": "Bolalar turli tezlikda vazifani bajardi. Qaysi fikr bildirish mos?",
    "options": [
      "Barcha bolani tezlik bo‘yicha reyting qilish",
      "Eng sust bolani alohida ko‘rsatish",
      "Har bir bolaning o‘z oldingi ko‘nikmasiga nisbatan yutuqlarini ko‘rsatish",
      "Faqat bitta natijani to‘g‘ri deb hisoblash"
    ],
    "answer": 2,
    "explanation": "Individual rivojlanishga qaratilgan fikr adolatliroq."
  },
  {
    "id": "mtt-p5-11",
    "topicId": "p5",
    "level": "case",
    "question": "Tarbiyachi moslashtirish usulini bilmaydi. Direktor?",
    "options": [
      "Bolani boshqa guruhga o‘tkazadi",
      "Tarbiyachini mustaqil yechimga majburlaydi",
      "Moslashtirishni bekor qiladi",
      "Tegishli mutaxassis bilan maslahat va amaliy metodik ko‘mak tashkil etadi"
    ],
    "answer": 3,
    "explanation": "Kasbiy ko‘mak barqaror amaliyotni qo‘llaydi."
  },
  {
    "id": "mtt-p5-12",
    "topicId": "p5",
    "level": "case",
    "question": "Muassasada ishtirok to‘sig‘i aniqlangan. Qanday monitoring yuritiladi?",
    "options": [
      "To‘siq, chora, mas’ul, qayta kuzatuv va natija",
      "Faqat bola ismi",
      "Faqat to‘siq surati",
      "Faqat yangi xaridlar ro‘yxati"
    ],
    "answer": 0,
    "explanation": "Monitoring to‘siq amalda bartaraf etilganini ko‘rsatadi."
  },
  {
    "id": "mtt-p6-01",
    "topicId": "p6",
    "level": "easy",
    "question": "Kun tartibida faol mashg‘ulotlar ketma-ket ko‘payib ketgan. Qaror?",
    "options": [
      "Dam olishni qisqartirish",
      "Barcha faoliyatni bir xil davomiylikda qilish",
      "Faol va tinch faoliyatni navbatlab, dam olish imkonini saqlash",
      "Faqat yozma mashg‘ulotlar qo‘shish"
    ],
    "answer": 2,
    "explanation": "Muvozanat bolalarning farovonligi va ishtirokini qo‘llaydi."
  },
  {
    "id": "mtt-p6-02",
    "topicId": "p6",
    "level": "easy",
    "question": "Guruhlar o‘rtasida umumiy xonadan foydalanish to‘qnashmoqda. Yechim?",
    "options": [
      "Barcha guruhga bir vaqtda xona berish",
      "Faqat katta guruhga ustuvorlik",
      "Xonadan foydalanishni bekor qilish",
      "Oldindan kelishilgan jadval va o‘tish vaqtini rejalash"
    ],
    "answer": 3,
    "explanation": "Jadval resursni samarali va adolatli taqsimlaydi."
  },
  {
    "id": "mtt-p6-03",
    "topicId": "p6",
    "level": "easy",
    "question": "Bola yangi kun tartibiga moslashishda qiynaldi. Tarbiyachi?",
    "options": [
      "Barqaror tartibni tushuntirib, bosqichli o‘tish va yordam beradi",
      "Bolani darhol boshqa guruhga ko‘chiradi",
      "Kun tartibini har safar o‘zgartiradi",
      "Faqat talabni kuchaytiradi"
    ],
    "answer": 0,
    "explanation": "Oldindan tushunarli tartib moslashuvni qo‘llaydi."
  },
  {
    "id": "mtt-p6-04",
    "topicId": "p6",
    "level": "medium",
    "question": "Kundalik rejaning bajarilishini qaysi dalil ko‘rsatadi?",
    "options": [
      "Faqat jadvalning devorga ilingani",
      "Haqiqiy faoliyat, ishtirok va zarur moslashtirishlar",
      "Faqat reja varaqlari soni",
      "Faqat boshlanish vaqti"
    ],
    "answer": 1,
    "explanation": "Reja amaldagi jarayon bilan solishtiriladi."
  },
  {
    "id": "mtt-p6-05",
    "topicId": "p6",
    "level": "medium",
    "question": "Bolalar faoliyatdan charchayapti. Tarbiyachi qanday pedagogik qaror qabul qiladi?",
    "options": [
      "Mashg‘ulotni uzaytiradi",
      "Faqat keyingi vazifani tezlatadi",
      "Kuzatib, faoliyat ritmini moslashtiradi va tinch o‘tish tashkil etadi",
      "Hammani bir xil natijaga majburlaydi"
    ],
    "answer": 2,
    "explanation": "Kuzatuvga asoslangan moslashuv faol ishtirokni saqlaydi."
  },
  {
    "id": "mtt-p6-06",
    "topicId": "p6",
    "level": "medium",
    "question": "Jadvalda erkin tanlov faoliyati yo‘q. Qanday yaxshilash mumkin?",
    "options": [
      "Faqat tarbiyachi tanlagan faoliyatlarni qo‘shish",
      "Erkin vaqtni faqat mukofot qilish",
      "Barcha mashg‘ulotni bir xil qilish",
      "Bola tanlovi uchun muntazam vaqt va mos material ajratish"
    ],
    "answer": 3,
    "explanation": "Tanlov mustaqillik va tashabbusni rivojlantiradi."
  },
  {
    "id": "mtt-p6-07",
    "topicId": "p6",
    "level": "hard",
    "question": "Bir guruh odatdagi tartibdan tashqari tadbir o‘tkazadi. Direktor?",
    "options": [
      "Xodimlar, xona va vaqtni muvofiqlashtirib, asosiy tartibga ta’sirini baholaydi",
      "Jadvalni tasodifan o‘zgartiradi",
      "Boshqa guruhlarni xabarsiz qoldiradi",
      "Faqat tadbir fotosuratini rejalaydi"
    ],
    "answer": 0,
    "explanation": "Muvofiqlashtirish barqaror faoliyatni saqlaydi."
  },
  {
    "id": "mtt-p6-08",
    "topicId": "p6",
    "level": "hard",
    "question": "Kun tartibida o'tish vaqtlari uzoq. Birinchi tahlil?",
    "options": [
      "Barcha o‘tishlarni bekor qilish",
      "Kuzatuv orqali kechikishning aniq sabablarini aniqlash",
      "Faqat bolalarni tezlatish",
      "Ko‘proq topshiriq belgilash"
    ],
    "answer": 1,
    "explanation": "Sababni aniqlash samarali tuzatish uchun zarur."
  },
  {
    "id": "mtt-p6-09",
    "topicId": "p6",
    "level": "hard",
    "question": "Haftalik reja bo‘yicha bolalar qiziqishi oshdi. Qanday qaror?",
    "options": [
      "Barcha rejani aynan takrorlash",
      "Rejani o‘zgarmas qoida qilish",
      "Muvaffaqiyatli yondashuvni tahlil qilib, boshqa mavzularda mos qo‘llash",
      "Natijani faqat suratda qayd qilish"
    ],
    "answer": 2,
    "explanation": "Dalilga asoslangan takomillashtirish moslashuvchanlikni saqlaydi."
  },
  {
    "id": "mtt-p6-10",
    "topicId": "p6",
    "level": "case",
    "question": "Oila kun tartibi haqida savol berdi. Qanday aloqa?",
    "options": [
      "Faqat ichki hujjat raqamini aytish",
      "Savolni javobsiz qoldirish",
      "Boshqa oilaning tartibini misol qilish",
      "Tartibni tushunarli va amaliy misollar bilan izohlash"
    ],
    "answer": 3,
    "explanation": "Tushunarli aloqa bog‘cha va oila hamkorligini kuchaytiradi."
  },
  {
    "id": "mtt-p6-11",
    "topicId": "p6",
    "level": "case",
    "question": "Mashg‘ulot uchun zarur materiallar vaqtida tayyor bo‘lmadi. Yechim?",
    "options": [
      "Mas’uliyat va oldindan tayyorgarlik ro‘yxatini qayta ko‘rib chiqish",
      "Har safar mashg‘ulotni bekor qilish",
      "Faqat bir xodimni ayblash",
      "Materiallarni tekshirmasdan ishlatish"
    ],
    "answer": 0,
    "explanation": "Tizimli tayyorgarlik uzilishlarni kamaytiradi."
  },
  {
    "id": "mtt-p6-12",
    "topicId": "p6",
    "level": "case",
    "question": "Direktor haftalik ish rejasi ijrosini baholaydi. Eng foydali yondashuv?",
    "options": [
      "Faqat rejalashtirilgan bandlar soni",
      "Reja bilan amaliy natijani va bolalar ishtirokini solishtirish",
      "Faqat xodim imzolari",
      "Faqat o‘tkazilgan vaqt"
    ],
    "answer": 1,
    "explanation": "Natijadorlik reja emas, amaldagi yutuq bilan o‘lchanadi."
  },
  {
    "id": "mtt-p7-01",
    "topicId": "p7",
    "level": "easy",
    "question": "Direktor rivojlanish rejasini tuzmoqda. Eng to‘g‘ri boshlanish?",
    "options": [
      "Avval tadbirlar ro‘yxatini tuzish",
      "Boshqa muassasa rejasini aynan ko‘chirish",
      "Faqat yil oxiri hisobotidan foydalanish",
      "Ehtiyojlarni dalillar asosida aniqlash va ustuvor maqsad belgilash"
    ],
    "answer": 3,
    "explanation": "Tahlil rejalashning boshlang‘ich nuqtasi."
  },
  {
    "id": "mtt-p7-02",
    "topicId": "p7",
    "level": "easy",
    "question": "Rejada “ta’lim sifatini oshirish” yozilgan. Qanday aniqlashtiriladi?",
    "options": [
      "O‘lchanadigan natija, mas’ul va muddatni belgilash",
      "Matnni uzunroq qilish",
      "Faqat sana qo‘yish",
      "Maqsadni barcha xodimga bir xil topshirish"
    ],
    "answer": 0,
    "explanation": "Aniq maqsad monitoringga imkon beradi."
  },
  {
    "id": "mtt-p7-03",
    "topicId": "p7",
    "level": "easy",
    "question": "Direktor bir vaqtning o‘zida ko‘p taklif oldi. Tanlash mezoni?",
    "options": [
      "Faqat eng tez bajariladigan taklif",
      "Bolalar ehtiyoji, ta’sir, resurs va xavflarni solishtirish",
      "Faqat eng qimmat loyiha",
      "Faqat rahbar taklifi"
    ],
    "answer": 1,
    "explanation": "Ustuvorlik dalil va imkoniyatlarga asoslanadi."
  },
  {
    "id": "mtt-p7-04",
    "topicId": "p7",
    "level": "medium",
    "question": "Xodim topshiriq oldi, lekin vakolati aniq emas. Direktor?",
    "options": [
      "Faqat topshiriqni takrorlaydi",
      "Natijani kutib turadi",
      "Kutilgan natija, vakolat, resurs va tekshiruv muddatini aniqlashtiradi",
      "Topshiriqni barcha xodimga beradi"
    ],
    "answer": 2,
    "explanation": "Delegatsiya mas’uliyat va vakolat uyg‘unligini talab qiladi."
  },
  {
    "id": "mtt-p7-05",
    "topicId": "p7",
    "level": "medium",
    "question": "Hujjat bo‘yicha topshiriq bajarilmadi. Qanday choradan boshlash kerak?",
    "options": [
      "Hujjatni o‘chirib tashlash",
      "Faqat umumiy tanbeh berish",
      "Muddatlarni izohsiz uzaytirish",
      "Ijroni tekshirib, sabab va tuzatish rejasini aniqlash"
    ],
    "answer": 3,
    "explanation": "Ijro nazorati sababni aniqlab, yechimni belgilashga tayanadi."
  },
  {
    "id": "mtt-p7-06",
    "topicId": "p7",
    "level": "medium",
    "question": "Reja ijrosida ma’lumotlar bir-biriga zid. Rahbar?",
    "options": [
      "Manba va hisoblash mezonlarini qayta tekshiradi",
      "Eng yuqori ko‘rsatkichni tanlaydi",
      "O‘rtacha qiymatni dalilsiz yozadi",
      "Barcha ma’lumotni bekor qiladi"
    ],
    "answer": 0,
    "explanation": "Sifatli ma’lumot ishonchli qaror uchun zarur."
  },
  {
    "id": "mtt-p7-07",
    "topicId": "p7",
    "level": "hard",
    "question": "Ichki monitoringda pedagogik muammo aniqlandi. Qaror?",
    "options": [
      "Faqat tekshiruvni ko‘paytirish",
      "Aniq sabab, yordam chorasi va takroriy monitoring",
      "Muammoni hisobotdan olib tashlash",
      "Xodimlarni umumiy tanqid qilish"
    ],
    "answer": 1,
    "explanation": "Monitoring rivojlanish va tuzatishga xizmat qiladi."
  },
  {
    "id": "mtt-p7-08",
    "topicId": "p7",
    "level": "hard",
    "question": "Jamoada turli fikrlar mavjud. Sifatli qaror jarayoni?",
    "options": [
      "Faqat ko‘pchilik ovozini dalilsiz olish",
      "Rahbar fikrini muhokamasiz talab qilish",
      "Dalillarni muhokama qilib, mezonlar asosida qaror va mas’uliyatni belgilash",
      "Qarorni cheksiz kechiktirish"
    ],
    "answer": 2,
    "explanation": "Ishtirok va mezonlar qarorni mustahkamlaydi."
  },
  {
    "id": "mtt-p7-09",
    "topicId": "p7",
    "level": "hard",
    "question": "Yangi jarayon joriy qilinmoqda. Natijani tekshirish uchun nima kerak?",
    "options": [
      "Faqat yakuniy surat",
      "Faqat yangi jarayon tavsifi",
      "Faqat qatnashgan xodimlar ro‘yxati",
      "Boshlang‘ich ko‘rsatkich, maqsadli natija va davriy o‘lchov"
    ],
    "answer": 3,
    "explanation": "Boshlang‘ich holat bilan solishtirish ta’sirni ko‘rsatadi."
  },
  {
    "id": "mtt-p7-10",
    "topicId": "p7",
    "level": "case",
    "question": "Direktor murojaat oldi. Murojaatni boshqarish usuli?",
    "options": [
      "Masalani qayd etish, tegishli tekshiruv va asosli javob",
      "Faqat og‘zaki javob berib unutish",
      "Murojaat qiluvchini jamoada muhokama qilish",
      "Hammasini boshqa xodimga yuklash"
    ],
    "answer": 0,
    "explanation": "Tartibli qayd hisobdorlikni va kuzatuvni ta’minlaydi."
  },
  {
    "id": "mtt-p7-11",
    "topicId": "p7",
    "level": "case",
    "question": "Muassasa rivojlanish loyihasi xavfga uchradi. Eng maqbul boshqaruv?",
    "options": [
      "Xavfni yashirish",
      "Xavfni baholab, muqobil reja va mas’ullarni yangilash",
      "Loyihani tekshirmasdan davom ettirish",
      "Hisobotni oldindan muvaffaqiyatli deb yopish"
    ],
    "answer": 1,
    "explanation": "Xavfni boshqarish moslashuvchan qaror talab qiladi."
  },
  {
    "id": "mtt-p7-12",
    "topicId": "p7",
    "level": "case",
    "question": "Yillik yakuniy tahlilda asosiy savol?",
    "options": [
      "Nechta hujjat chop etildi?",
      "Qancha surat olindi?",
      "Maqsadlar qanchalik bajarildi va keyingi ustuvorlik nima?",
      "Yig‘ilish qancha davom etdi?"
    ],
    "answer": 2,
    "explanation": "Tahlil natija va keyingi qaror bilan bog‘lanadi."
  },
  {
    "id": "mtt-p8-01",
    "topicId": "p8",
    "level": "easy",
    "question": "Ikki guruh bir xil jihozga muhtoj. Resurs taqsimoti qanday qilinadi?",
    "options": [
      "Ehtiyoj, mavjud imkoniyat va foydalanish jadvali asosida",
      "Faqat birinchi murojaat qilgan guruhga",
      "Rahbar yoqtirgan guruhga",
      "Ishlatmasdan omborda saqlash"
    ],
    "answer": 0,
    "explanation": "Shaffof mezonlar resursdan samarali foydalanishga xizmat qiladi."
  },
  {
    "id": "mtt-p8-02",
    "topicId": "p8",
    "level": "easy",
    "question": "Xarid rejasini tuzishda asosiy savol?",
    "options": [
      "Mahsulot qaysi rangda?",
      "Qaysi ehtiyojni hal qiladi, xarajat va foydalanish sharoiti qanday?",
      "Faqat sotuvchining reklama matni qanday?",
      "Qancha ko‘p buyum olish mumkin?"
    ],
    "answer": 1,
    "explanation": "Maqsad va umumiy foydalanish xarajati tanlovni asoslaydi."
  },
  {
    "id": "mtt-p8-03",
    "topicId": "p8",
    "level": "easy",
    "question": "Jihozlar inventarizatsiyasida tafovut aniqlandi. Qanday choralar maqbul?",
    "options": [
      "Hisobni dalilsiz moslashtirish",
      "Tafovutni yashirish",
      "Hujjatlar va haqiqiy mavjudlikni tekshirib, sababni hujjatlashtirish",
      "Faqat yangi xarid rejasini tuzish"
    ],
    "answer": 2,
    "explanation": "Dalillar hisobning ishonchliligini ta’minlaydi."
  },
  {
    "id": "mtt-p8-04",
    "topicId": "p8",
    "level": "medium",
    "question": "Xarajatlar kutilganidan oshdi. Direktor?",
    "options": [
      "Barcha zarur faoliyatlarni darhol to‘xtatadi",
      "Hisobotni o‘zgartiradi",
      "Farqni izohsiz qoldiradi",
      "Sabablarni tahlil qilib, xarajatlarni ustuvorlik va reja bo‘yicha qayta ko‘rib chiqadi"
    ],
    "answer": 3,
    "explanation": "Xarajat tahlili ehtiyoj va resursni muvofiqlashtiradi."
  },
  {
    "id": "mtt-p8-05",
    "topicId": "p8",
    "level": "medium",
    "question": "Xayriya taklifi tushdi. Qaysi boshqaruv usuli maqbul?",
    "options": [
      "Maqsad, shartlar, rasmiy hisob va manfaatlar to‘qnashuvini tekshirish",
      "Mablag‘ni shaxsiy hisobga qabul qilish",
      "Shartlarni og‘zaki qoldirish",
      "Hisobot talab qilmaslik"
    ],
    "answer": 0,
    "explanation": "Shaffof va hujjatlashtirilgan resurs boshqaruvi hisobdorlikni saqlaydi."
  },
  {
    "id": "mtt-p8-06",
    "topicId": "p8",
    "level": "medium",
    "question": "Jihozlar ko‘p, foydalanish past. Birinchi tahlil?",
    "options": [
      "Darhol yana jihoz sotib olish",
      "Jihozlarning holati va haqiqiy foydalanish sabablarini o‘rganish",
      "Foydalanish bo‘yicha haqiqiy ma’lumotni yashirish",
      "Barcha jihozni bitta guruhga berish"
    ],
    "answer": 1,
    "explanation": "Foydalanish tahlili resurs samaradorligini oshiradi."
  },
  {
    "id": "mtt-p8-07",
    "topicId": "p8",
    "level": "hard",
    "question": "Xarajat bo‘yicha hisobotda qaysi ma’lumot foydali?",
    "options": [
      "Faqat sarflangan umumiy summa",
      "Faqat xarid cheklari soni",
      "Reja, haqiqiy xarajat, tafovut sababi va natija",
      "Faqat rejalashtirilgan summa"
    ],
    "answer": 2,
    "explanation": "Tafovut va natijani bilish keyingi rejalashga yordam beradi."
  },
  {
    "id": "mtt-p8-08",
    "topicId": "p8",
    "level": "hard",
    "question": "Ta’mirlash va pedagogik resurs uchun bir vaqtda mablag‘ so‘raldi. Ustuvorlik?",
    "options": [
      "Faqat eng arzon band",
      "Faqat ko‘zga ko‘rinadigan xarajat",
      "Faqat avvalgi yil buyurtmasi",
      "Xavfsizlik, zaruriyat va kutilgan ta’sirni dalillar asosida solishtirish"
    ],
    "answer": 3,
    "explanation": "Ustuvorlik bolalar manfaatlari va xavflar asosida belgilanadi."
  },
  {
    "id": "mtt-p8-09",
    "topicId": "p8",
    "level": "hard",
    "question": "Resurs yetkazib berildi. Qabul qilishda nima muhim?",
    "options": [
      "Miqdor, holat va kelishilgan talablar bilan mosligini tekshirish",
      "Faqat yetkazilgan sanani yozish",
      "Faqat surat olish",
      "Tekshirmasdan qabul qilish"
    ],
    "answer": 0,
    "explanation": "Qabul tekshiruvi sifat va hisobdorlikni qo‘llaydi."
  },
  {
    "id": "mtt-p8-10",
    "topicId": "p8",
    "level": "case",
    "question": "Moliyaviy reja muhokamasida manfaatlar to‘qnashuvi ehtimoli bor. Yondashuv?",
    "options": [
      "Manfaatni yashirish",
      "Manfaatni oshkor qilib, xolis qaror tartibini saqlash",
      "Shaxsiy manfaat asosida tanlash",
      "Tekshiruvsiz tasdiqlash"
    ],
    "answer": 1,
    "explanation": "Oshkoralik xolislik va ishonchni saqlaydi."
  },
  {
    "id": "mtt-p8-11",
    "topicId": "p8",
    "level": "case",
    "question": "Resurs ishlatilgandan keyingi samarani qanday baholash mumkin?",
    "options": [
      "Faqat xarajat sarflanganini tekshirish",
      "Faqat narxning yuqoriligini baholash",
      "Ehtiyoj hal bo‘ldimi va real foydalanish qandayligini tekshirish",
      "Faqat xaridlar sonini hisoblash"
    ],
    "answer": 2,
    "explanation": "Mablag‘ning maqsadga erishishga hissasi muhim."
  },
  {
    "id": "mtt-p8-12",
    "topicId": "p8",
    "level": "case",
    "question": "Kelgusi yil resurs rejasini nima asosida yangilash kerak?",
    "options": [
      "Avvalgi rejani tekshirmasdan ko‘chirish",
      "Eng ko‘p so‘ralgan buyumlar",
      "Faqat taxminiy raqamlar",
      "Haqiqiy xarajat, foydalanish, ehtiyoj va natijalar tahlili"
    ],
    "answer": 3,
    "explanation": "Dalilga asoslangan reja samaradorlikni oshiradi."
  },
  {
    "id": "mtt-time-practice-01",
    "topicId": "p7",
    "level": "case",
    "question": "Uch yillik rivojlanish maqsadini amalga oshirish uchun rahbar vaqtni qanday boshqaradi?",
    "options": [
      "Faqat ertangi vazifalarni yozadi",
      "Barcha ishni birinchi oyga jamlaydi",
      "Maqsadni yillik hisobot bilan almashtiradi",
      "Maqsadni bosqichlarga bo‘lib, har biriga muddat va natija belgilaydi"
    ],
    "answer": 3,
    "explanation": "Maqsadni bosqichlarga bo‘lib, har biriga muddat va natija belgilaydi."
  },
  {
    "id": "mtt-time-practice-02",
    "topicId": "p7",
    "level": "easy",
    "question": "Eyzenhauer matritsasida vazifalar qaysi ikki mezon bo‘yicha taqsimlanadi?",
    "options": [
      "Muhimlik va shoshilinchlik",
      "Narx va mas’ul yoshi",
      "Hujjat hajmi va rangi",
      "Ish joyi va ish staji"
    ],
    "answer": 0,
    "explanation": "Muhimlik va shoshilinchlik."
  },
  {
    "id": "mtt-time-practice-03",
    "topicId": "p7",
    "level": "easy",
    "question": "Taym-menejmentning asosiy maqsadi nima?",
    "options": [
      "Faqat dam olishni kamaytirish",
      "Vaqtni oqilona taqsimlab muhim natijalarga erishish",
      "Ish kunini doim uzaytirish",
      "Barcha ishni bir vaqtda boshlash"
    ],
    "answer": 1,
    "explanation": "Vaqtni oqilona taqsimlab muhim natijalarga erishish."
  },
  {
    "id": "mtt-time-practice-04",
    "topicId": "p7",
    "level": "case",
    "question": "Rahbar mayda topshiriqlar sabab strategik ishlarga ulgurmayapti. Delegatsiya qanday amalga oshiriladi?",
    "options": [
      "Vakolatsiz mas’ul tayinlanadi",
      "Xodim ishini har safar qayta bajaradi",
      "Vakolat va natijani aniq belgilab, mas’ul xodimga topshiriladi",
      "Har bir ish kechiktiriladi"
    ],
    "answer": 2,
    "explanation": "Vakolat va natijani aniq belgilab, mas’ul xodimga topshiriladi."
  },
  {
    "id": "mtt-time-practice-05",
    "topicId": "p7",
    "level": "medium",
    "question": "Hujjatlarni izlashga kuniga 40 daqiqa ketmoqda. Qaysi chora vaqtni tejaydi?",
    "options": [
      "Barcha faylni har kuni ko‘chirish",
      "Faqat hujjatlarni chop etish",
      "Hujjatlarni tasodifiy joylashtirish",
      "Yagona nomlash, papkalash va saqlash tartibini joriy etish"
    ],
    "answer": 3,
    "explanation": "Yagona nomlash, papkalash va saqlash tartibini joriy etish."
  },
  {
    "id": "mtt-time-practice-06",
    "topicId": "p7",
    "level": "medium",
    "question": "Vaqtni boshqarish tizimini yaxshilashdan avval qanday ma’lumot to‘plash kerak?",
    "options": [
      "Haqiqiy vaqt sarfini kuzatib, samarasiz sarflarni aniqlash",
      "Faqat boshqa tashkilot jadvalini olish",
      "Yig‘ilishlarni darhol bekor qilish",
      "Faqat ish kuni boshlanishini qayd etish"
    ],
    "answer": 0,
    "explanation": "Haqiqiy vaqt sarfini kuzatib, samarasiz sarflarni aniqlash."
  },
  {
    "id": "mtt-time-practice-07",
    "topicId": "p7",
    "level": "hard",
    "question": "Pareto yondashuvi bo‘yicha bir nechta topshiriq ichida qaysilariga ko‘proq resurs ajratish lozim?",
    "options": [
      "Har biriga bir xil miqdorda",
      "Natijaga eng katta ta’sir qiladigan asosiy vazifalarga",
      "Eng arzon vazifalarga",
      "Faqat eng tez tugaydiganlariga"
    ],
    "answer": 1,
    "explanation": "Natijaga eng katta ta’sir qiladigan asosiy vazifalarga."
  },
  {
    "id": "mtt-time-practice-08",
    "topicId": "p7",
    "level": "medium",
    "question": "Uzoq tahliliy ish vaqtida rejalangan qisqa tanaffuslar nima uchun foydali?",
    "options": [
      "Vazifani cheksiz kechiktirish uchun",
      "Har besh daqiqada yangi ish boshlash uchun",
      "Diqqat va kuchni tiklash, ish unumdorligini saqlash uchun",
      "Barcha rejani bekor qilish uchun"
    ],
    "answer": 2,
    "explanation": "Diqqat va kuchni tiklash, ish unumdorligini saqlash uchun."
  },
  {
    "id": "mtt-time-practice-09",
    "topicId": "p4",
    "level": "medium",
    "question": "Inson kapitaliga sarmoya va vaqt boshqaruvini qanday uyg‘unlashtirish mumkin?",
    "options": [
      "Malaka oshirishni bekor qilish",
      "Faqat sertifikat yig‘ish",
      "O‘rganishni faqat majburiy imtihonga bog‘lash",
      "Kasbiy rivojlanishga vaqt ajratib, yangi ko‘nikmalarning natijasini kuzatish"
    ],
    "answer": 3,
    "explanation": "Kasbiy rivojlanishga vaqt ajratib, yangi ko‘nikmalarning natijasini kuzatish."
  },
  {
    "id": "mtt-time-practice-10",
    "topicId": "p7",
    "level": "case",
    "question": "Rahbar bezakni qayta-qayta tahrirlab, muhim hisobotni kechiktirdi. Qaysi muammo va yechim mos?",
    "options": [
      "Perfeksionizm; yetarli sifat mezoni va muddatni oldindan belgilash",
      "Delegatsiya; hujjatni o‘chirib tashlash",
      "Motivatsiya; bezakni ko‘paytirish",
      "Nazorat; tahrirni cheksiz davom ettirish"
    ],
    "answer": 0,
    "explanation": "Perfeksionizm; yetarli sifat mezoni va muddatni oldindan belgilash."
  },
  {
    "id": "mtt-time-practice-11",
    "topicId": "p7",
    "level": "hard",
    "question": "Har kuni shoshilinch ishlar strategik rejani buzmoqda. Tizimli vaqt tanqisligining qaysi sababini tekshirish kerak?",
    "options": [
      "Faqat taqvim rangini",
      "Ustuvorliklar, rejalash va vakolat taqsimotidagi kamchiliklarni",
      "Faqat bino joylashuvini",
      "Faqat ish stajini"
    ],
    "answer": 1,
    "explanation": "Ustuvorliklar, rejalash va vakolat taqsimotidagi kamchiliklarni."
  },
  {
    "id": "mtt-time-practice-12",
    "topicId": "p7",
    "level": "easy",
    "question": "Vaqtni samarali boshqarish san’ati nimaga tayanadi?",
    "options": [
      "Har kuni ish vaqtini uzaytirishga",
      "Vazifalar sonini ko‘paytirishga",
      "Maqsadga mos ustuvorlik va vaqt taqsimoti",
      "Har bir ishni shoshirib bajarishga"
    ],
    "answer": 2,
    "explanation": "Maqsadga mos ustuvorlik va vaqt taqsimoti."
  },
  {
    "id": "mtt-time-practice-13",
    "topicId": "p7",
    "level": "medium",
    "question": "Haftalik reja kunlik rejaga nisbatan qaysi afzallikka ega?",
    "options": [
      "Kunlik rejani butunlay keraksiz qiladi",
      "Barcha ishni hafta oxiriga suradi",
      "O‘zgarishlarni hisobga olmaydi",
      "Bir necha kunlik bog‘liq vazifalar va ish yukini muvofiqlashtiradi"
    ],
    "answer": 3,
    "explanation": "Bir necha kunlik bog‘liq vazifalar va ish yukini muvofiqlashtiradi."
  },
  {
    "id": "mtt-time-practice-14",
    "topicId": "p4",
    "level": "easy",
    "question": "Lifelong learning tamoyili rahbar va tarbiyachiga qanday talab qo‘yadi?",
    "options": [
      "Faoliyati davomida bilim va ko‘nikmalarni yangilab borish",
      "Faqat diplom olguncha o‘qish",
      "Faqat attestatsiya arafasida o‘qish",
      "Bir martalik malaka oshirish bilan cheklanish"
    ],
    "answer": 0,
    "explanation": "Faoliyati davomida bilim va ko‘nikmalarni yangilab borish."
  },
  {
    "id": "mtt-time-practice-15",
    "topicId": "p7",
    "level": "easy",
    "question": "Vaqtni boshqa ko‘plab resurslardan ajratib turadigan xususiyat qaysi?",
    "options": [
      "Uni cheksiz ko‘paytirish mumkin",
      "Sarflangan vaqtni qaytarib bo‘lmaydi",
      "Uni omborda saqlash mumkin",
      "Uni bankda to‘plash mumkin"
    ],
    "answer": 1,
    "explanation": "Sarflangan vaqtni qaytarib bo‘lmaydi."
  },
  {
    "id": "mtt-time-practice-16",
    "topicId": "p7",
    "level": "case",
    "question": "Qaysi maqsad SMART talabiga eng yaqin?",
    "options": [
      "Imkon qadar rivojlanish",
      "Barcha yo‘nalishda yetakchi bo‘lish",
      "May oxirigacha 12 tarbiyachining har biri ikki amaliy metodik mashg‘ulotda qatnashishi",
      "Kelajakda barcha ishni yaxshilash"
    ],
    "answer": 2,
    "explanation": "May oxirigacha 12 tarbiyachining har biri ikki amaliy metodik mashg‘ulotda qatnashishi."
  },
  {
    "id": "mtt-time-practice-17",
    "topicId": "p7",
    "level": "medium",
    "question": "Maqsadga aloqasiz takroriy yig‘ilish va tartibsiz xabarlar qanday omillar hisoblanadi?",
    "options": [
      "Strategik zaxiralar",
      "Ish taqsimoti",
      "Natijani baholash",
      "Vaqtni isrof qiluvchi omillar"
    ],
    "answer": 3,
    "explanation": "Vaqtni isrof qiluvchi omillar."
  },
  {
    "id": "mtt-time-practice-18",
    "topicId": "p7",
    "level": "hard",
    "question": "Haftalik ishlarning yillik strategik maqsadga xizmat qilishini qaysi yondashuv ta’minlaydi?",
    "options": [
      "Maqsadlar iyerarxiyasi",
      "Tasodifiy ish jadvali",
      "Faqat muddatni uzaytirish",
      "Vazifalarni ta’siridan qat’i nazar tenglashtirish"
    ],
    "answer": 0,
    "explanation": "Maqsadlar iyerarxiyasi."
  },
  {
    "id": "mtt-time-practice-19",
    "topicId": "p7",
    "level": "medium",
    "question": "Tartibli shaxsiy ish uslubi vaqt samaradorligini nega oshiradi?",
    "options": [
      "Barcha vazifalarni bekor qiladi",
      "Keraksiz o‘tishlar va qayta ishlashni kamaytiradi",
      "Vaqtni cheksiz ko‘paytiradi",
      "Hech qanday xato bo‘lmasligini kafolatlaydi"
    ],
    "answer": 1,
    "explanation": "Keraksiz o‘tishlar va qayta ishlashni kamaytiradi."
  },
  {
    "id": "mtt-time-practice-20",
    "topicId": "p7",
    "level": "case",
    "question": "8 soatlik kunning 60 foizi rejalangan ishga ajratilsa, qancha zaxira vaqt qoladi?",
    "options": [
      "4 soat 48 daqiqa",
      "1 soat 36 daqiqa",
      "3 soat 12 daqiqa",
      "2 soat"
    ],
    "answer": 2,
    "explanation": "8 × 40% = 3,2 soat, ya’ni 3 soat 12 daqiqa."
  },
  {
    "id": "mtt-time-practice-21",
    "topicId": "p7",
    "level": "case",
    "question": "Muhim ishning muddati yaqin, lekin rahbar maqsadga aloqasiz ixtiyoriy tadbirga taklif etildi. Nima qiladi?",
    "options": [
      "Har qanday taklifni qabul qiladi",
      "Muhim ishni izohsiz kechiktiradi",
      "Barcha aloqani uzadi",
      "Taklifni odob bilan rad etadi yoki boshqa vaqtga ko‘chiradi"
    ],
    "answer": 3,
    "explanation": "Taklifni odob bilan rad etadi yoki boshqa vaqtga ko‘chiradi."
  },
  {
    "id": "mtt-time-practice-22",
    "topicId": "p7",
    "level": "easy",
    "question": "Kunlik reja ijroga qulay bo‘lishi uchun nimalarni o‘z ichiga oladi?",
    "options": [
      "Vazifalar, ustuvorlik va taxminiy vaqt bloklari",
      "Faqat umumiy shior",
      "Faqat bajarilgan ishlar tarixi",
      "Faqat yillik strategiya nomi"
    ],
    "answer": 0,
    "explanation": "Vazifalar, ustuvorlik va taxminiy vaqt bloklari."
  },
  {
    "id": "mtt-time-practice-23",
    "topicId": "p7",
    "level": "medium",
    "question": "Taym-menejmentning muvaffaqiyatini qaysi ko‘rsatkich yaxshiroq ifodalaydi?",
    "options": [
      "Hamma ishni rahbar o‘zi bajarishi",
      "Muhim natijalar o‘z vaqtida, ortiqcha zo‘riqishsiz bajarilishi",
      "Ish soatlari ko‘payishi",
      "Yig‘ilish soni ko‘payishi"
    ],
    "answer": 1,
    "explanation": "Muhim natijalar o‘z vaqtida, ortiqcha zo‘riqishsiz bajarilishi."
  },
  {
    "id": "mtt-time-practice-24",
    "topicId": "p7",
    "level": "medium",
    "question": "Rahbar reja tuzadi, biroq vaqt bloklariga rioya qilmaydi. Qaysi ko‘nikmani kuchaytirishi kerak?",
    "options": [
      "Faqat xodimlarni nazorat qilish",
      "Yangi daftar xarid qilish",
      "Shaxsiy intizom va majburiyatlariga amal qilish",
      "Vazifalar sonini ko‘paytirish"
    ],
    "answer": 2,
    "explanation": "Shaxsiy intizom va majburiyatlariga amal qilish."
  },
  {
    "id": "mtt-time-practice-25",
    "topicId": "p7",
    "level": "case",
    "question": "Murakkab hisobot bir necha kundan beri ortga surilmoqda. Boshlashning samarali usuli?",
    "options": [
      "Hisobotni bekor qilish",
      "Ilhom kelishini kutish",
      "Faqat yakuniy natijani tasavvur qilish",
      "Hisobotni kichik aniq bosqichlarga bo‘lib birinchisini boshlash"
    ],
    "answer": 3,
    "explanation": "Hisobotni kichik aniq bosqichlarga bo‘lib birinchisini boshlash."
  },
  {
    "id": "mtt-time-practice-26",
    "topicId": "p7",
    "level": "easy",
    "question": "ABC usulida A toifasiga qanday vazifalar kiritiladi?",
    "options": [
      "Maqsadga eng katta ta’sir qiluvchi muhim vazifalar",
      "Alifbo bo‘yicha birinchi ishlar",
      "Faqat yengil vazifalar",
      "Faqat xodimlar vazifalari"
    ],
    "answer": 0,
    "explanation": "Maqsadga eng katta ta’sir qiluvchi muhim vazifalar."
  },
  {
    "id": "mtt-time-practice-27",
    "topicId": "p7",
    "level": "hard",
    "question": "Rahbar besh kun davomida har bir vazifaga ketgan vaqtni yozib bordi. Bu ma’lumot nima uchun xizmat qiladi?",
    "options": [
      "Ma’lumotni tahlilsiz saqlash",
      "Keraksiz yo‘qotishlarni va rejalash muammolarini aniqlash",
      "Ish soatini dalilsiz uzaytirish",
      "Satrlardan reyting tuzish"
    ],
    "answer": 1,
    "explanation": "Keraksiz yo‘qotishlarni va rejalash muammolarini aniqlash."
  },
  {
    "id": "mtt-time-practice-28",
    "topicId": "p7",
    "level": "medium",
    "question": "Haftalik navbatchilik, yig‘ilish va kundalik nazoratni muvofiqlashtirish qaysi rejalashga misol?",
    "options": [
      "Moliyaviy audit",
      "Yillik konsepsiya",
      "Operativ rejalashtirish",
      "Uzoq muddatli strategik prognoz"
    ],
    "answer": 2,
    "explanation": "Operativ rejalashtirish."
  },
  {
    "id": "mtt-time-practice-29",
    "topicId": "p7",
    "level": "case",
    "question": "Sanitariya muammosi bolalar xavfsizligiga zudlik bilan tahdid qilmoqda. Eyzenhauer bo‘yicha qanday toifa?",
    "options": [
      "Muhim, shoshilinch emas, keyingi oyga qoldiriladi",
      "Shoshilinch, lekin muhim emas",
      "Muhim ham, shoshilinch ham emas",
      "Muhim va shoshilinch, darhol hal etiladi"
    ],
    "answer": 3,
    "explanation": "Muhim va shoshilinch, darhol hal etiladi."
  },
  {
    "id": "mtt-time-practice-30",
    "topicId": "p7",
    "level": "easy",
    "question": "Self-menejmentda ichki motivatsiya qanday ifodalanadi?",
    "options": [
      "Shaxsiy maqsad va qadriyatlar asosida harakatni davom ettirish",
      "Faqat tashqi maqtov kutish",
      "Faqat jazodan qo‘rqish",
      "Faqat mukofot olish"
    ],
    "answer": 0,
    "explanation": "Shaxsiy maqsad va qadriyatlar asosida harakatni davom ettirish."
  },
  {
    "id": "mtt-time-practice-31",
    "topicId": "p7",
    "level": "easy",
    "question": "Self-menejment qaysi qobiliyatlarni birlashtiradi?",
    "options": [
      "Faqat tashqi buyruqni bajarish",
      "O‘z maqsadlari, vaqt, odat va resurslarini boshqarish",
      "Faqat xodimlar nazorati",
      "Faqat tashkilot budjetini hisoblash"
    ],
    "answer": 1,
    "explanation": "O‘z maqsadlari, vaqt, odat va resurslarini boshqarish."
  },
  {
    "id": "mtt-time-practice-32",
    "topicId": "p7",
    "level": "medium",
    "question": "Planer yuritish rahbarning fikrlashiga qanday yordam beradi?",
    "options": [
      "Xotirani butunlay almashtiradi",
      "Tekshirishni keraksiz qiladi",
      "Esda saqlash yukini kamaytirib diqqatni ustuvor ishlarga qaratadi",
      "Mas’uliyatni daftarga yuklaydi"
    ],
    "answer": 2,
    "explanation": "Esda saqlash yukini kamaytirib diqqatni ustuvor ishlarga qaratadi."
  },
  {
    "id": "mtt-time-practice-33",
    "topicId": "p7",
    "level": "hard",
    "question": "Hafta yakunida o‘z faoliyatini nazorat qilish uchun rahbar nima qiladi?",
    "options": [
      "Faqat ish soatini sanaydi",
      "Faqat oson vazifalarni sanaydi",
      "Boshqa rahbarlarning ishini baholaydi",
      "Rejalangan va erishilgan natijani solishtirib tafovut sababini tahlil qiladi"
    ],
    "answer": 3,
    "explanation": "Rejalangan va erishilgan natijani solishtirib tafovut sababini tahlil qiladi."
  },
  {
    "id": "mtt-time-practice-34",
    "topicId": "p7",
    "level": "case",
    "question": "Telefon qo‘ng‘iroqlari strategik ish vaqtini buzmoqda. Maqbul muloqot tartibi?",
    "options": [
      "Favqulodda aloqa kanalini saqlab, oddiy qo‘ng‘iroqlarga maxsus vaqt belgilash",
      "Barcha qo‘ng‘iroqni rad etish",
      "Strategik ishni bekor qilish",
      "Har bir xabarga darhol uzoq javob yozish"
    ],
    "answer": 0,
    "explanation": "Favqulodda aloqa kanalini saqlab, oddiy qo‘ng‘iroqlarga maxsus vaqt belgilash."
  }
]
export function preschoolPracticeLevels(id:string): TopicLevels {
  const levels: TopicLevels={easy:[],medium:[],hard:[],case:[]}
  for(const q of PRESCHOOL_PRACTICE)if(q.topicId===id)levels[q.level].push(q)
  return levels
}
function shuffled<T>(items:T[]):T[]{const out=[...items];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
// Take near-equal numbers from all eight domains, then shuffle the result.
export function takePreschoolQuestions(count=30):Question[]{
  const ids=shuffled([...new Set(PRESCHOOL_PRACTICE.map(q=>q.topicId))]);
  const pools=ids.map(id=>shuffled(expandBank(PRESCHOOL_PRACTICE.filter(q=>q.topicId===id),'mtt-manager-'+id,Math.max(40,Math.ceil(count/ids.length)))));
  const result:Question[]=[];
  while(result.length<count){let added=false;for(const pool of pools){if(result.length>=count)break;const q=pool.shift();if(q){result.push(q);added=true}}if(!added)break}
  return shuffled(result)
}
