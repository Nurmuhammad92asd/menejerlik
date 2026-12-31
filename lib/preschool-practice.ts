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
  },
  {
    "id": "mtt-manager-decision-01",
    "topicId": "p7",
    "level": "medium",
    "question": "Ta’minotchi kechikyapti, lekin muqobil taklifning narxi yuqori. Rahbar qaroridan oldin nimani qiyoslaydi?",
    "options": [
      "Kechikish oqibati, muqobil narx va sifat xavfini",
      "Faqat eski shartnoma narxini",
      "Faqat xodimlarning fikrini",
      "Faqat eng tez yetkazishni"
    ],
    "answer": 0,
    "explanation": "Qaror mezonlari xarajat va natija xavfini birgalikda aks ettiradi."
  },
  {
    "id": "mtt-manager-decision-02",
    "topicId": "p7",
    "level": "easy",
    "question": "Bir tanlovda uchta yechim mavjud, ularning foydasi turlicha. Qaysi usul tanlovni shaffof qiladi?",
    "options": [
      "Har safar navbatdagi taklifni tanlash",
      "Mezonlarga vazn berib yechimlarni baholash",
      "Avval ovoz berib keyin mezon tanlash",
      "Oxirgi taklifni qabul qilish"
    ],
    "answer": 1,
    "explanation": "Vaznli baholash ustuvorliklarni ochiq ko‘rsatadi."
  },
  {
    "id": "mtt-manager-decision-03",
    "topicId": "p7",
    "level": "hard",
    "question": "Navbatchilikdagi odatiy o‘zgarish uchun har safar direktor yig‘ilish chaqirmoqda. Samarali yechim?",
    "options": [
      "Navbatchilikni butunlay bekor qilish",
      "Faqat og‘zaki kelishuvga tayanish",
      "Standart tartib va vakolat chegarasini belgilash",
      "Yig‘ilish muddatini uzaytirish"
    ],
    "answer": 2,
    "explanation": "Takroriy qarorlar oldindan belgilangan tartib bilan tezlashadi."
  },
  {
    "id": "mtt-manager-decision-04",
    "topicId": "p7",
    "level": "case",
    "question": "Yangi loyihaning natijasi noaniq. Katta mablag‘ ajratishdan oldin nima qilish ma’qul?",
    "options": [
      "To‘liq hajmda darhol boshlash",
      "Faqat muvaffaqiyatli misolni hisobga olish",
      "Natijani loyiha tugagach belgilash",
      "Kichik sinov va baholash mezonini belgilash"
    ],
    "answer": 3,
    "explanation": "Pilot sinov katta xatarning oldini oladi."
  },
  {
    "id": "mtt-manager-decision-05",
    "topicId": "p7",
    "level": "medium",
    "question": "Rahbar qarori bajarilmadi, mas’ul esa vazifani boshqa xodimga yuklagan. Nima yetishmagan?",
    "options": [
      "Aniq javobgarlik va nazorat nuqtalari",
      "Yangi tashkilot nomi",
      "Yig‘ilish bayonnomasining hajmi",
      "Ko‘proq umumiy maqsad"
    ],
    "answer": 0,
    "explanation": "Ijro uchun egasi, muddat va kuzatuv kerak."
  },
  {
    "id": "mtt-manager-decision-06",
    "topicId": "p7",
    "level": "easy",
    "question": "Davomat kamayishining bir nechta sababi taxmin qilinmoqda. Qaysi yechim asosliroq?",
    "options": [
      "Barcha guruhlarda bir xil chora joriy etish",
      "Avval guruhlar va davrlar kesimida sabablarni aniqlash",
      "Eng ko‘p aytilgan sababni tanlash",
      "Darhol reklama xarajatini oshirish"
    ],
    "answer": 1,
    "explanation": "Muammoni tekshirish noto‘g‘ri sababga resurs sarflashni kamaytiradi."
  },
  {
    "id": "mtt-manager-decision-07",
    "topicId": "p7",
    "level": "hard",
    "question": "Qaror kutilgan natijani bermadi. Direktor keyingi qadamni qanday tanlaydi?",
    "options": [
      "Har qanday o‘zgarishni rad etadi",
      "Faqat mas’ulni almashtiradi",
      "Natijani mezon bilan solishtirib taxminlarni qayta tekshiradi",
      "Maqsadni natijaga moslab o‘zgartiradi"
    ],
    "answer": 2,
    "explanation": "Teskari aloqa qarorni takomillashtirishga xizmat qiladi."
  },
  {
    "id": "mtt-manager-decision-08",
    "topicId": "p7",
    "level": "case",
    "question": "Vaqt tig‘iz, lekin xavfsiz tanlov uchun ma’lumot kam. Qaysi yondashuv maqbul?",
    "options": [
      "Eng qimmat yechimni tanlash",
      "Xavfni hisoblamay doimiy qaror chiqarish",
      "Muammoni xodimlardan yashirish",
      "Qaytarilishi oson, xavfi past vaqtinchalik yechim va tezkor tekshiruv"
    ],
    "answer": 3,
    "explanation": "Noaniqlikda qaytariladigan chora xatarni kamaytiradi."
  },
  {
    "id": "mtt-manager-decision-09",
    "topicId": "p7",
    "level": "medium",
    "question": "Yangi xizmat bo‘yicha qarorga oila vakillari ham ta’sir ko‘rsatadi. Ularning ishtiroki qanday tashkil qilinadi?",
    "options": [
      "Talab va ta’sirni aniqlab fikrlarni qaror mezonlariga kiritish",
      "Faqat yakuniy qarorni e’lon qilish",
      "Barcha takliflarni so‘zsiz qabul qilish",
      "Bir vakil fikrini hamma nomidan olish"
    ],
    "answer": 0,
    "explanation": "Maslahatlashuv turli ehtiyojlarni hisobga olishga yordam beradi."
  },
  {
    "id": "mtt-manager-decision-10",
    "topicId": "p7",
    "level": "easy",
    "question": "Ijrochi usulni mustaqil tanlamoqchi. Direktor nimani aniqlashtiradi?",
    "options": [
      "Faqat yakuniy yig‘ilish sanasini",
      "Kutiladigan natija, vakolat chegarasi va hisobot tartibini",
      "Har bir kichik harakatni",
      "Faqat lavozim nomini"
    ],
    "answer": 1,
    "explanation": "Delegatsiya mustaqillikni javobgarlik bilan birlashtiradi."
  },
  {
    "id": "mtt-manager-decision-11",
    "topicId": "p7",
    "level": "hard",
    "question": "Ikki yechim bir xil foyda beradi, biri ko‘proq xarajat talab qiladi. Qaysi shart tanlovni o‘zgartirishi mumkin?",
    "options": [
      "Taklif keyinroq berilgan bo‘lsa",
      "Yechim nomi uzunroq bo‘lsa",
      "Arzonroq yechimning xavf va barqarorligi yomonroq bo‘lsa",
      "Qimmatroq hujjat chiroyli bo‘lsa"
    ],
    "answer": 2,
    "explanation": "Umumiy qiymat xarajatdan tashqari xavf va uzoq muddatli foydani ham qamrab oladi."
  },
  {
    "id": "mtt-manager-decision-12",
    "topicId": "p7",
    "level": "case",
    "question": "Jamoa yangi qaror to‘g‘risida e’tiroz bildirdi. Rahbar nima qiladi?",
    "options": [
      "Har qanday e’tirozni bekor qiladi",
      "Qarorni faqat ovoz balandligiga ko‘ra o‘zgartiradi",
      "Yig‘ilishlarni noma’lum muddatga to‘xtatadi",
      "Dalillarni so‘rab, asosli e’tiroz bo‘lsa qarorni qayta ko‘rib chiqadi"
    ],
    "answer": 3,
    "explanation": "Asosli muhokama sifatli qaror uchun yordam beradi."
  },
  {
    "id": "mtt-manager-psych-01",
    "topicId": "p4",
    "level": "case",
    "question": "Ikki tarbiyachi bir jihozdan foydalanish vaqtida kelisha olmayapti. Direktor qanday vositachilik qiladi?",
    "options": [
      "Jihozni olib qo‘yishni yagona yechim deb biladi",
      "Ikkalasining ehtiyojini eshitib umumiy mezon bo‘yicha kelishuv tuzadi",
      "Birinchi shikoyat qilgan tarafni tanlaydi",
      "Nizoni faqat keyingi yig‘ilishga qoldiradi"
    ],
    "answer": 1,
    "explanation": "Manfaatlarni aniqlash barqaror kelishuvga yordam beradi."
  },
  {
    "id": "mtt-manager-psych-02",
    "topicId": "p4",
    "level": "medium",
    "question": "Pedagog yangi usulni sinashdan qo‘rqmoqda. Qaysi rahbarlik xatti-harakati ishonchni oshiradi?",
    "options": [
      "Tajriba boshlanmasdan baho qo‘yish",
      "Boshqalarga solishtirib bosim qilish",
      "Xavfsiz tajriba uchun vaqt va ochiq fikr almashish imkonini berish",
      "Natijani oldindan mukammal talab qilish"
    ],
    "answer": 2,
    "explanation": "Psixologik xavfsizlik o‘rganishni rag‘batlantiradi."
  },
  {
    "id": "mtt-manager-psych-03",
    "topicId": "p4",
    "level": "easy",
    "question": "Hamkasblar xatosini gapirishdan tortinadigan jamoada qaysi belgi yaxshilanishni ko‘rsatadi?",
    "options": [
      "Hamma yig‘ilishlarda sukut saqlashi",
      "Shikoyatlarning qayd qilinmasligi",
      "Faqat rahbar gapirishi",
      "Muammo haqida erta xabarlar va yechim takliflari ortishi"
    ],
    "answer": 3,
    "explanation": "Ochiq muloqot muammolarni vaqtida bartaraf etishga imkon beradi."
  },
  {
    "id": "mtt-manager-psych-04",
    "topicId": "p4",
    "level": "hard",
    "question": "Xodimning fikr-mulohazasi keskin ohangda bo‘ldi. Direktor qanday javob beradi?",
    "options": [
      "Ohang va mazmunni ajratib, dalilni xotirjam muhokama qiladi",
      "Javoban ovozini ko‘taradi",
      "Fikrni shaxsga bog‘lab baholaydi",
      "Jamoada xodimni masxaralaydi"
    ],
    "answer": 0,
    "explanation": "Hissiyotlarni boshqarish konstruktiv muloqotni saqlaydi."
  },
  {
    "id": "mtt-manager-psych-05",
    "topicId": "p4",
    "level": "case",
    "question": "Rahbar yangi vazifa yuzasidan xodimning tushunganini tekshirmoqchi. Samarali usul?",
    "options": [
      "Tushungan deb taxmin qilish",
      "Xodimdan o‘z so‘zlari bilan vazifa va natijani izohlashni so‘rash",
      "Faqat buyruqni ikki marta o‘qish",
      "Faqat imzo yig‘ish"
    ],
    "answer": 1,
    "explanation": "Qayta ifodalash aloqa uzilishini aniqlaydi."
  },
  {
    "id": "mtt-manager-psych-06",
    "topicId": "p4",
    "level": "medium",
    "question": "Pedagogning ishi yaxshi, ammo uni tanqid qilish odatga aylangan. Qanday fikr bildirish foydali?",
    "options": [
      "Faqat umumiy maqtov bilan cheklanish",
      "Xatolarni boshqa xodimlarga yuborish",
      "Kuzatilgan holat, ta’siri va keyingi amaliy qadamni aytish",
      "Har safar shaxsiyatga baho berish"
    ],
    "answer": 2,
    "explanation": "Aniq teskari aloqa rivojlanishni qo‘llab-quvvatlaydi."
  },
  {
    "id": "mtt-manager-psych-07",
    "topicId": "p4",
    "level": "easy",
    "question": "Xodim uzoq vaqt ortiqcha ish tufayli charchaganini aytdi. Direktorning birinchi amaliy qadami?",
    "options": [
      "Ko‘proq vazifa bilan rag‘batlantirish",
      "Murojaatni baholashda salbiy belgi qilish",
      "Faqat hamkasblari bilan solishtirish",
      "Ish yukini muhokama qilib yordam va real ustuvorliklarni belgilash"
    ],
    "answer": 3,
    "explanation": "Ish yukini boshqarish kasbiy farovonlikni qo‘llaydi."
  },
  {
    "id": "mtt-manager-psych-08",
    "topicId": "p4",
    "level": "hard",
    "question": "Jamoada bir xodim doimiy ravishda chetlatilmoqda. Rahbar nima qilishi kerak?",
    "options": [
      "Vaziyatni maxfiy va xolis tekshirib hurmatli muhitni tiklash",
      "Buni odatiy hazil deb qabul qilish",
      "Jamoada ovoz berib kim aybdorligini aniqlash",
      "Xodimni majburiy sukutga undash"
    ],
    "answer": 0,
    "explanation": "Tizimli kamsitish xavfsiz va adolatli muhitga zid."
  },
  {
    "id": "mtt-manager-psych-09",
    "topicId": "p4",
    "level": "case",
    "question": "Favqulodda holatda tez ko‘rsatma, keyinchalik esa jamoaviy rejalash kerak. Bu nimani ko‘rsatadi?",
    "options": [
      "Xodimlar mas’uliyatsizligini",
      "Rahbarlik uslubini vaziyatga moslash zaruratini",
      "Bir uslubdan doim foydalanish zaruratini",
      "Rejalashning keraksizligini"
    ],
    "answer": 1,
    "explanation": "Turli vaziyatlarda rahbarlik darajasi turlicha bo‘lishi mumkin."
  },
  {
    "id": "mtt-manager-psych-10",
    "topicId": "p4",
    "level": "medium",
    "question": "Yangi xodim o‘z taklifini aytishga uyalmoqda. Qanday sharoit foydali?",
    "options": [
      "Faqat tajribali xodimlarni tinglash",
      "Takliflarni anonim tarzda tanqid qilish",
      "Oldindan savol yuborib kichik guruhda fikr bildirish imkonini yaratish",
      "Darhol katta auditoriyada majburiy chiqish"
    ],
    "answer": 2,
    "explanation": "Turli ifoda shakllari ishtirokni kengaytiradi."
  },
  {
    "id": "mtt-manager-psych-11",
    "topicId": "p4",
    "level": "easy",
    "question": "Rahbarning qarori jamoaga yoqmadi, ammo qaror asosli. Ishonchni qanday saqlaydi?",
    "options": [
      "Tushuntirishni butunlay rad etadi",
      "Soxta rozilik talab qiladi",
      "Har safar qarorni yashirin o‘zgartiradi",
      "Mezon, sabab va qayta ko‘rib chiqish shartlarini tushuntiradi"
    ],
    "answer": 3,
    "explanation": "Ochiqlik qarorga rozilik bo‘lmasa ham adolat hissini kuchaytiradi."
  },
  {
    "id": "mtt-manager-psych-12",
    "topicId": "p4",
    "level": "hard",
    "question": "Jamoa yutuqni faqat bitta kishiga bog‘lamoqda. Rahbar qanday yondashadi?",
    "options": [
      "Har bir ishtirokchining aniq hissasini tan oladi",
      "Faqat eng baland ovozli xodimni maqtaydi",
      "Barcha yutuqlarni rahbarga yozadi",
      "Hech kimning hissasini tan olmaydi"
    ],
    "answer": 0,
    "explanation": "Adolatli e’tirof hamkorlikni mustahkamlaydi."
  },
  {
    "id": "mtt-manager-strategy-01",
    "topicId": "p7",
    "level": "hard",
    "question": "MTT rahbari kelgusi ikki yilga ustuvor yo‘nalish belgilaydi. Qaysi dalil yaxshi boshlanish nuqtasi?",
    "options": [
      "Faqat o‘tgan yil tadbirlari ro‘yxati",
      "Faqat bino o‘lchami",
      "Bolalar ehtiyoji, sifat ko‘rsatkichlari va mavjud resurslar",
      "Faqat boshqa MTTning rejasi"
    ],
    "answer": 2,
    "explanation": "Strategik reja vaziyat tahlilidan boshlanadi."
  },
  {
    "id": "mtt-manager-strategy-02",
    "topicId": "p7",
    "level": "case",
    "question": "Tashkilot kuchli metodik jamoaga ega, hududda yangi hamkorlik imkoniyati paydo bo‘ldi. Qanday strategiya mos?",
    "options": [
      "Hamkorlikni kuchli tomon bilan adashtirish",
      "Faqat zaif tomonlarni yashirish",
      "Har ikki tomonni hisobga olmaslik",
      "Ichki tajribani tashqi imkoniyat bilan birlashtirish"
    ],
    "answer": 3,
    "explanation": "SWOT ichki va tashqi omillarni bog‘lab strategiya tuzishga yordam beradi."
  },
  {
    "id": "mtt-manager-strategy-03",
    "topicId": "p7",
    "level": "medium",
    "question": "Rivojlanish maqsadi «sifatni yaxshilash» deb yozildi. Uni qanday o‘lchanadigan qilish mumkin?",
    "options": [
      "Aniq ko‘rsatkich, boshlang‘ich holat, muddat va kutiladigan o‘zgarish belgilash",
      "Maqsad so‘zlarini ko‘paytirish",
      "Faqat mas’ulning familiyasini yozish",
      "Har oy maqsadni almashtirish"
    ],
    "answer": 0,
    "explanation": "O‘lchanadigan natija monitoring uchun zarur."
  },
  {
    "id": "mtt-manager-strategy-04",
    "topicId": "p7",
    "level": "easy",
    "question": "Uzoq muddatli strategiya va kundalik reja orasidagi bog‘lanish nima?",
    "options": [
      "Strategiya faqat yil yakunida kerak",
      "Kundalik ishlar strategik natijaga olib boradigan bosqichlarga xizmat qiladi",
      "Kundalik reja strategiyani almashtiradi",
      "Ikkalasi mutlaqo alohida bo‘ladi"
    ],
    "answer": 1,
    "explanation": "Uyg‘un rejalash resurslarni asosiy yo‘nalishga yo‘naltiradi."
  },
  {
    "id": "mtt-manager-strategy-05",
    "topicId": "p7",
    "level": "hard",
    "question": "Yangi rivojlanish rejasi jamoaga e’lon qilindi, lekin amaliy faoliyat o‘zgarmadi. Nima tekshiriladi?",
    "options": [
      "Faqat e’lon qilingan kun",
      "Faqat hujjat imzolari soni",
      "Vazifalar, resurslar, ko‘nikmalar va mas’uliyatlar mosligi",
      "Faqat reja dizayni"
    ],
    "answer": 2,
    "explanation": "Strategiya ijro sharoitlari bilan mustahkamlanishi lozim."
  },
  {
    "id": "mtt-manager-strategy-06",
    "topicId": "p7",
    "level": "case",
    "question": "Reja ko‘rsatkichi yaxshilandi, biroq bolalarning faol ishtiroki pasaydi. Direktor qanday xulosa qiladi?",
    "options": [
      "Faqat raqamni muvaffaqiyat deb e’lon qiladi",
      "Barcha sifat dalillarini bekor qiladi",
      "Ko‘rsatkichni yanada oshirishni talab qiladi",
      "Ko‘rsatkich yetarli emas, ta’sirni boshqa sifat dalillari bilan tekshiradi"
    ],
    "answer": 3,
    "explanation": "Bitta ko‘rsatkich murakkab natijani to‘liq ifodalamaydi."
  },
  {
    "id": "mtt-manager-strategy-07",
    "topicId": "p7",
    "level": "medium",
    "question": "Hamkorlik loyihasi tashqi moliyalashtirish tugashi bilan to‘xtashi mumkin. Rejada nima ko‘zda tutiladi?",
    "options": [
      "Barqaror resurs va mahalliy jamoa salohiyatini rivojlantirish",
      "Faqat tashqi yordamga umid qilish",
      "Natijalarni faqat boshlanishda o‘lchash",
      "Qo‘shimcha tadbirlarni rejasiz ochish"
    ],
    "answer": 0,
    "explanation": "Barqarorlik loyiha davomiyligini ta’minlaydi."
  },
  {
    "id": "mtt-manager-strategy-08",
    "topicId": "p7",
    "level": "easy",
    "question": "Tashqi vaziyat o‘zgardi, eski maqsad dolzarb, ammo usul samarasiz. Nima qilish kerak?",
    "options": [
      "Natijani yashirish",
      "Maqsadni saqlab amalga oshirish usulini dalil asosida yangilash",
      "Har qanday strategiyani bekor qilish",
      "Usulni maqsaddan ustun qo‘yish"
    ],
    "answer": 1,
    "explanation": "Moslashuv strategik yo‘nalishni saqlagan holda ijroni yaxshilaydi."
  },
  {
    "id": "mtt-manager-strategy-09",
    "topicId": "p7",
    "level": "hard",
    "question": "MTT missiyasini ifodalovchi bayonot qaysi?",
    "options": [
      "Xodimlarning ish jadvali",
      "Bir martalik xarid ro‘yxati",
      "Bolalar farovonligi va rivojlanishi uchun tashkilot nima sababdan mavjudligini tushuntiradigan bayonot",
      "Kelasi haftadagi tadbir sanasi"
    ],
    "answer": 2,
    "explanation": "Missiya tashkilotning asosiy vazifasi va mavjudlik maqsadini bildiradi."
  },
  {
    "id": "mtt-manager-strategy-10",
    "topicId": "p7",
    "level": "case",
    "question": "Bir nechta loyihaning hammasi bir vaqtda boshlanishi taklif qilindi. Qaysi mezon ustuvorlikni aniqlaydi?",
    "options": [
      "Taklif matnining uzunligi",
      "Taklif muallifining ish staji",
      "Faqat yakunlanish sanasi",
      "Strategik ta’sir, imkoniyat, xavf va resursga bo‘lgan talab"
    ],
    "answer": 3,
    "explanation": "Portfel boshqaruvi loyihalar ta’siri va imkoniyatini qiyoslaydi."
  },
  {
    "id": "mtt-manager-strategy-11",
    "topicId": "p7",
    "level": "medium",
    "question": "O‘zgarishni dastlab qaysi guruhlarda sinash ma’qul?",
    "options": [
      "Turli ehtiyojlarni aks ettiruvchi, tayyor va kuzatiladigan guruhlarda",
      "Faqat natijani oldindan kafolatlagan guruhda",
      "Hech qanday kuzatuvsiz barcha guruhda",
      "Faqat bo‘sh xonada"
    ],
    "answer": 0,
    "explanation": "Vakillik va kuzatuv sinov xulosalarining foydasini oshiradi."
  },
  {
    "id": "mtt-manager-strategy-12",
    "topicId": "p7",
    "level": "easy",
    "question": "Monitoring jadvalida faqat bajarilgan tadbirlar sanasi turibdi. Nima qo‘shish kerak?",
    "options": [
      "Faqat mas’ul lavozimi",
      "Natija dalili va reja bilan tafovutga javob chorasi",
      "Faqat yangi tadbirlar soni",
      "Faqat sana formatini o‘zgartirish"
    ],
    "answer": 1,
    "explanation": "Monitoring jarayon va natija o‘rtasidagi bog‘liqlikni tekshiradi."
  },
  {
    "id": "mtt-manager-council-01",
    "topicId": "p3",
    "level": "easy",
    "question": "Kengash yig‘ilishida ota-onalar bilan hamkorlik masalasi ko‘rib chiqiladi. Qaror bayonnomasida nima bo‘lishi kerak?",
    "options": [
      "Faqat qatnashchilar soni",
      "Faqat yig‘ilish davomiyligi",
      "Faqat mavzu nomi",
      "Aniq vazifa, mas’ul, bajarish muddati va natija"
    ],
    "answer": 3,
    "explanation": "Bayonnoma qarorning ijrosini kuzatish imkonini beradi."
  },
  {
    "id": "mtt-manager-council-02",
    "topicId": "p3",
    "level": "hard",
    "question": "Kengash a’zolaridan biri xarid taklif qilgan tashkilotga aloqador. To‘g‘ri tamoyil?",
    "options": [
      "Manfaatlar to‘qnashuvini ochiq bildirishi va tegishli tartibga amal qilishi",
      "Aloqani yashirishi",
      "O‘z taklifini yakka tasdiqlashi",
      "Mezonlarni keyin tuzishi"
    ],
    "answer": 0,
    "explanation": "Manfaatlar to‘qnashuvini boshqarish xolislikni ta’minlaydi."
  },
  {
    "id": "mtt-manager-council-03",
    "topicId": "p3",
    "level": "case",
    "question": "Muhokama vaqtida ota-ona vakili bolaga oid maxfiy dalilni umumiy bayonnomaga kiritishni taklif qildi. Qanday yo‘l tutish kerak?",
    "options": [
      "Maxfiylikni faqat yig‘ilishdan keyin muhokama qilish",
      "Zarur umumlashtirilgan ma’lumotdan foydalanib maxfiylikni saqlash",
      "Bolaning barcha ma’lumotini e’lon qilish",
      "Shaxsiy tafsilotlarni chatga yuborish"
    ],
    "answer": 1,
    "explanation": "Bola ma’lumotlari ehtiyotkorlik bilan boshqarilishi kerak."
  },
  {
    "id": "mtt-manager-council-04",
    "topicId": "p3",
    "level": "medium",
    "question": "Kengash tavsiyasi muammoga oid, lekin dalillar yetarli emas. Rahbar nima qiladi?",
    "options": [
      "Masalani doimiy ravishda yopadi",
      "Faqat ko‘pchilik fikrini dalil deb qabul qiladi",
      "Tahlil uchun zarur ma’lumotni yig‘ib muhokamaga qaytaradi",
      "Tavsiyani tekshirmay bajaradi"
    ],
    "answer": 2,
    "explanation": "Mas’uliyatli qaror yetarli dalilni talab qiladi."
  },
  {
    "id": "mtt-manager-council-05",
    "topicId": "p3",
    "level": "easy",
    "question": "Yig‘ilishdan so‘ng mas’ullar qaror mazmunini turlicha tushundi. Qanday profilaktika kerak?",
    "options": [
      "Bayonnomani bir hafta yozmaslik",
      "Har kimga boshqa mazmundagi topshiriq berish",
      "Faqat og‘zaki eslatmaga tayanish",
      "Qaror bandlarini yakunda aniqlashtirib mas’ullar bilan tasdiqlash"
    ],
    "answer": 3,
    "explanation": "Bir xil tushuncha ijrodagi tafovutni kamaytiradi."
  },
  {
    "id": "mtt-manager-council-06",
    "topicId": "p3",
    "level": "hard",
    "question": "Oila vakillari muhim masala bo‘yicha fikr bildirishga vaqt topolmayapti. Qanday usul ishtirokni kengaytiradi?",
    "options": [
      "Oldindan ma’lumot va qulay yozma fikr berish imkonini yaratish",
      "Faqat bir vaqtda majburiy qatnashishni talab qilish",
      "Fikr bildirishni butunlay bekor qilish",
      "Faqat eng faol vakil fikrini olish"
    ],
    "answer": 0,
    "explanation": "Qulay ishtirok usullari ko‘proq manfaatdorlarni qamrab oladi."
  },
  {
    "id": "mtt-manager-council-07",
    "topicId": "p3",
    "level": "case",
    "question": "Pedagogik muhokamada ta’lim sifati bo‘yicha ikki qarash bor. Qaysi jarayon foydali?",
    "options": [
      "Faqat eski qarorni takrorlash",
      "Bolalar faoliyatidan dalil olib variantlarni ochiq muhokama qilish",
      "Muallifning lavozimiga qarab tanlash",
      "Har ikki qarashni dalilsiz rad etish"
    ],
    "answer": 1,
    "explanation": "Pedagogik qaror o‘quv va rivojlanish dalillariga asoslanadi."
  },
  {
    "id": "mtt-manager-council-08",
    "topicId": "p3",
    "level": "medium",
    "question": "Oldingi yig‘ilishdagi vazifa bajarilmadi. Navbatdagi yig‘ilishda nima qilish lozim?",
    "options": [
      "Bandni sababsiz o‘chirish",
      "Masalani bayonnomadan yashirish",
      "Bajarilmaslik sababi, chora va yangi nazorat nuqtasini belgilash",
      "Bajarildi deb qayd etish"
    ],
    "answer": 2,
    "explanation": "Ijro nazorati qaror natijasini ta’minlaydi."
  },
  {
    "id": "mtt-manager-council-09",
    "topicId": "p3",
    "level": "easy",
    "question": "Kengash ishining samarasi qaysi ko‘rsatkich bilan yaxshiroq baholanadi?",
    "options": [
      "Yig‘ilishlar davomiyligi",
      "Bayonnoma sahifalari soni",
      "Ishtirokchilarning lavozimlari soni",
      "Qarorlar natijasida muammolarning yechilishi"
    ],
    "answer": 3,
    "explanation": "Samaradorlik amaliy natijalarga bog‘liq."
  },
  {
    "id": "mtt-manager-council-10",
    "topicId": "p3",
    "level": "hard",
    "question": "Direktor kengashning ma’lum bir vakolati haqida ishonch hosil qilmagan. Nima qilish kerak?",
    "options": [
      "Amaldagi normativ hujjat va tashkilot nizomini tekshirish",
      "Oldingi tajribaga asoslanib taxmin qilish",
      "Ijtimoiy tarmoq fikriga tayanish",
      "Qoidani mustaqil o‘ylab topish"
    ],
    "answer": 0,
    "explanation": "Vakolatlar amaldagi huquqiy asosga muvofiq aniqlanadi."
  },
  {
    "id": "mtt-manager-council-11",
    "topicId": "p3",
    "level": "case",
    "question": "Kun tartibidagi masalalar ko‘p, birinchi masala bolalar farovonligiga zudlik bilan ta’sir qiladi. Rahbar nima qiladi?",
    "options": [
      "Muhim masalani keyingi yilga qoldiradi",
      "Ustuvor xavfli masalani oldin muhokama qilishni taklif etadi",
      "Masalalarni faqat alfavit bo‘yicha joylashtiradi",
      "Eng oson bandlardan boshlaydi"
    ],
    "answer": 1,
    "explanation": "Kun tartibi muhimlik va vaqt talabi bilan muvofiqlashtiriladi."
  },
  {
    "id": "mtt-manager-council-12",
    "topicId": "p3",
    "level": "medium",
    "question": "Kengashga hisobot taqdim etilganda qaysi shakl tushunarliroq?",
    "options": [
      "Faqat maqtov va yutuqlar",
      "Faqat raqamlar izohsiz",
      "Maqsad, dalil, muammo va tavsiya qisqa ko‘rinishda",
      "Faqat uzun tadbirlar ro‘yxati"
    ],
    "answer": 2,
    "explanation": "Qaror uchun kontekst va dalil birgalikda kerak."
  },
  {
    "id": "mtt-manager-method-01",
    "topicId": "p4",
    "level": "medium",
    "question": "Tarbiyachilar mashg‘ulotda savol berish usulini yaxshilamoqchi. Metodik ish qaysi ketma-ketlikda samarali?",
    "options": [
      "Kuzatuv, namuna, amaliy sinov, teskari aloqa",
      "Seminar, imzo, yakuniy hisobot, tamom",
      "Sinov, ma’muriy jazo, kuzatuv, takror",
      "Mavzu tanlash, hisobot yozish, mashg‘ulotni bekor qilish"
    ],
    "answer": 0,
    "explanation": "Ko‘nikma namuna va amaliy mashq orqali rivojlanadi."
  },
  {
    "id": "mtt-manager-method-02",
    "topicId": "p4",
    "level": "easy",
    "question": "Ustoz-shogird juftligida shogird aniq maqsadni bilmaydi. Qanday chora kerak?",
    "options": [
      "Shogirdning savollarini cheklash",
      "Birgalikda o‘lchanadigan rivojlanish maqsadi va uchrashuv tartibini belgilash",
      "Ustozni har oy almashtirish",
      "Barcha topshiriqni ustoz bajarishi"
    ],
    "answer": 1,
    "explanation": "Mentorlik mustaqil rivojlanishga yo‘naltiriladi."
  },
  {
    "id": "mtt-manager-method-03",
    "topicId": "p4",
    "level": "hard",
    "question": "Seminardan keyin ishtirokchilar yangi usulni ishda qo‘llamayapti. Nima yetishmayapti?",
    "options": [
      "Seminar mavzusining uzun nomi",
      "Ko‘proq ma’ruzalar matni",
      "Amaliy qo‘llash, kuzatuv va keyingi yordam",
      "Sertifikatning yangi rangi"
    ],
    "answer": 2,
    "explanation": "O‘rganilgan usul amaliyotga ko‘chirilgandagina natija beradi."
  },
  {
    "id": "mtt-manager-method-04",
    "topicId": "p4",
    "level": "case",
    "question": "Pedagog portfoliosida faqat fotosuratlar mavjud. Nima qo‘shilsa rivojlanish ko‘rinadi?",
    "options": [
      "Faqat hujjat muqovasi",
      "Faqat hamkasblar familiyalari",
      "Faqat tadbirlar sanasi",
      "Maqsad, faoliyat dalili, refleksiya va keyingi qadam"
    ],
    "answer": 3,
    "explanation": "Portfolio kasbiy o‘sish dalillarini aks ettiradi."
  },
  {
    "id": "mtt-manager-method-05",
    "topicId": "p4",
    "level": "medium",
    "question": "Metodik kuzatuvdan so‘ng rahbarning fikri tarbiyachi fikridan farq qildi. Qanday davom etish kerak?",
    "options": [
      "Kuzatilgan dalillarni birgalikda tahlil qilish",
      "Tarbiyachi izohini tinglamaslik",
      "Faqat umumiy bahoni yozish",
      "Kuzatuvni hech qanday izohsiz bekor qilish"
    ],
    "answer": 0,
    "explanation": "Refleksiya turli qarashlarni dalillar bilan bog‘laydi."
  },
  {
    "id": "mtt-manager-method-06",
    "topicId": "p4",
    "level": "easy",
    "question": "Yangi pedagoglar va tajribali pedagoglarga bir xil metodik reja berilgan. Kamchilik nimada?",
    "options": [
      "Jamoaviy muhokama mavjudligi",
      "Kasbiy ehtiyojlar darajasi farqlanishi hisobga olinmagan",
      "Bitta umumiy maqsad mavjudligi",
      "Uchrashuvlar taqvimi borligi"
    ],
    "answer": 1,
    "explanation": "Differensial metodik yordam individual ehtiyojga mos bo‘ladi."
  },
  {
    "id": "mtt-manager-method-07",
    "topicId": "p4",
    "level": "hard",
    "question": "Tarbiyachilar bir-birining darsini kuzatmoqda. Eng foydali shart?",
    "options": [
      "Faqat tashqi ko‘rinishni kuzatish",
      "Kuzatuvdan keyin muhokamani taqiqlash",
      "Oldindan kelishilgan kuzatuv yo‘nalishi va hurmatli qayta aloqa",
      "Bahoni oldindan e’lon qilish"
    ],
    "answer": 2,
    "explanation": "Hamkasbiy o‘rganish aniq maqsad va ishonchga tayanadi."
  },
  {
    "id": "mtt-manager-method-08",
    "topicId": "p4",
    "level": "case",
    "question": "Pedagog o‘z usulining ta’sirini bilmoqchi. Qaysi dalil yordam beradi?",
    "options": [
      "Faqat ishlatilgan vositalar soni",
      "Faoliyat vaqti uzunligi",
      "Faqat pedagogning ish staji",
      "Bolalar ishtirokidagi o‘zgarishning oldingi va keyingi kuzatuvi"
    ],
    "answer": 3,
    "explanation": "Amaliy ta’sir faoliyat natijasidagi o‘zgarish orqali bilinadi."
  },
  {
    "id": "mtt-manager-method-09",
    "topicId": "p4",
    "level": "medium",
    "question": "Metodik resurslar kam, bir nechta pedagogga yordam zarur. Ustuvorlik qanday tanlanadi?",
    "options": [
      "Bolalarga ta’siri va pedagog ehtiyojining dolzarbligi bo‘yicha",
      "Faqat familiya tartibi bo‘yicha",
      "Faqat ish staji bo‘yicha",
      "Har doim tasodifiy ravishda"
    ],
    "answer": 0,
    "explanation": "Resurslar eng muhim rivojlanish ehtiyojlariga ajratiladi."
  },
  {
    "id": "mtt-manager-method-10",
    "topicId": "p4",
    "level": "easy",
    "question": "Pedagog kichik tadqiqot o‘tkazmoqchi. Dastlabki savol qaysi shaklda bo‘lishi foydali?",
    "options": [
      "Qaysi guruh nomi chiroyli ekanligi haqida",
      "Muayyan usul bolalar ishtirokiga qanday ta’sir qilishi haqida",
      "Qaysi pedagog eng yaxshi ekanligi haqida",
      "Necha sahifa hisobot bo‘lishi haqida"
    ],
    "answer": 1,
    "explanation": "Amaliy tadqiqot muammo va kuzatiladigan natijani bog‘laydi."
  },
  {
    "id": "mtt-manager-method-11",
    "topicId": "p4",
    "level": "hard",
    "question": "Metodik jamoadagi yangilik bir guruhda yaxshi ishladi. Uni kengaytirishdan oldin nima qilinadi?",
    "options": [
      "Natija dalillari olib tashlanadi",
      "Sinov guruhidan foydalanish to‘xtatiladi",
      "Qaysi shartlar muvaffaqiyatga yordam bergani tahlil qilinadi",
      "Barcha guruhga aynan bir xil shaklda majburan tatbiq qilinadi"
    ],
    "answer": 2,
    "explanation": "Kontekstni tushunish tajribani moslashtirishga yordam beradi."
  },
  {
    "id": "mtt-manager-method-12",
    "topicId": "p4",
    "level": "case",
    "question": "Pedagogik faoliyat uchun fikr-mulohaza qanday yakunlansa foydali?",
    "options": [
      "Faqat umumiy baho bilan",
      "Faqat kelgusi yil rejasi bilan",
      "Faqat minnatdorchilik bilan",
      "Kelishilgan kichik rivojlanish qadami va qayta kuzatish vaqti bilan"
    ],
    "answer": 3,
    "explanation": "Qayta aloqa aniq harakat va kuzatuv bilan kuchayadi."
  },
  {
    "id": "mtt-manager-hr-01",
    "topicId": "p4",
    "level": "case",
    "question": "Yangi tarbiyachi tanlashda barcha nomzodlarga turli savollar berildi. Jarayon qanday yaxshilanadi?",
    "options": [
      "Mezon nomzod tanlangandan keyin tuziladi",
      "Lavozim ko‘nikmalariga mos bir xil baholash mezoni qo‘llanadi",
      "Faqat suhbat davomiyligi tenglashtiriladi",
      "Faqat tanishlar fikri olinadi"
    ],
    "answer": 1,
    "explanation": "Strukturali suhbat qiyoslashni xolis qiladi."
  },
  {
    "id": "mtt-manager-hr-02",
    "topicId": "p4",
    "level": "medium",
    "question": "Yangi xodimning birinchi oyida nima samarali onboarding hisoblanadi?",
    "options": [
      "Faqat mehnat jadvalini berish",
      "Bir oy savol berishni cheklash",
      "Vazifa, hamkorlar, ish tartibi va mentor bilan tanishtirish",
      "Darhol barcha vazifani mustaqil topshirish"
    ],
    "answer": 2,
    "explanation": "Moslashuv ishga tez va xavfsiz kirishishga yordam beradi."
  },
  {
    "id": "mtt-manager-hr-03",
    "topicId": "p4",
    "level": "easy",
    "question": "Xodim faoliyatini baholashda birgina tadbirlar soni ishlatilmoqda. Qaysi kamchilik bor?",
    "options": [
      "Ko‘rsatkich o‘lchanishi",
      "Hisobot yuritilishi",
      "Tadbirlar sanasi mavjudligi",
      "Sifat va ta’sir hisobga olinmayapti"
    ],
    "answer": 3,
    "explanation": "Samaradorlik miqdor bilan birga sifatni ham o‘lchaydi."
  },
  {
    "id": "mtt-manager-hr-04",
    "topicId": "p4",
    "level": "hard",
    "question": "Pedagog yaxshi metodik bilimga ega, ammo jamoaviy ishda qiynaladi. Qaysi rivojlanish ustuvor?",
    "options": [
      "Muloqot va hamkorlik ko‘nikmalarini amalda mashq qilish",
      "Faqat nazariy bilimni qayta o‘rganish",
      "Ish vaqtini ko‘paytirish",
      "Har qanday jamoaviy ishni bekor qilish"
    ],
    "answer": 0,
    "explanation": "Texnik va shaxslararo ko‘nikmalar turli yordamni talab qiladi."
  },
  {
    "id": "mtt-manager-hr-05",
    "topicId": "p4",
    "level": "case",
    "question": "Bir xodim ketishi bilan asosiy ishlar to‘xtab qoldi. Rahbar qanday xavfni boshqarishi kerak?",
    "options": [
      "Jarayonni hujjatlashtirmaslik",
      "Bilim almashish, jarayon hujjati va zaxira mas’ulni tayyorlash",
      "Barcha bilimni bitta xodimda saqlash",
      "Faqat yangi e’lon berish"
    ],
    "answer": 1,
    "explanation": "Vorislik va bilim almashish uzluksizlikni ta’minlaydi."
  },
  {
    "id": "mtt-manager-hr-06",
    "topicId": "p4",
    "level": "medium",
    "question": "Ish yuklamasi xodimlar o‘rtasida notekis taqsimlangan. Dastlab nima o‘rganiladi?",
    "options": [
      "Faqat ish staji",
      "Faqat rahbarning shaxsiy taxmini",
      "Vazifalar hajmi, murakkabligi va ish vaqti dalillari",
      "Faqat har bir xodimning yoshi"
    ],
    "answer": 2,
    "explanation": "Ish yuklamasi dalil asosida muvozanatlashtiriladi."
  },
  {
    "id": "mtt-manager-hr-07",
    "topicId": "p4",
    "level": "easy",
    "question": "Ikki xodimga bir-biriga zid ko‘rsatkichlar belgilandi. Direktor nima qiladi?",
    "options": [
      "Ko‘rsatkichlarni yashiradi",
      "Faqat raqobatni kuchaytiradi",
      "Har ikki xodimga bir xil baho beradi",
      "Umumiy maqsadga mos, hamkorlikni rag‘batlantiradigan mezonlarni kelishtiradi"
    ],
    "answer": 3,
    "explanation": "Mos ko‘rsatkichlar ichki ziddiyatlarni kamaytiradi."
  },
  {
    "id": "mtt-manager-hr-08",
    "topicId": "p4",
    "level": "hard",
    "question": "Xodimlar malaka oshirishdan nimani kutayotganini bilish usuli?",
    "options": [
      "Ehtiyoj so‘rovi, ish faoliyati dalillari va rivojlanish suhbati",
      "Faqat kurs reklamalarini ko‘rish",
      "Faqat mavjud kurslar sonini sanash",
      "Faqat eng arzon kursni tanlash"
    ],
    "answer": 0,
    "explanation": "Kasbiy ta’lim haqiqiy ehtiyojdan kelib chiqadi."
  },
  {
    "id": "mtt-manager-hr-09",
    "topicId": "p4",
    "level": "case",
    "question": "Nomzod yaxshi taassurot qoldirdi, lekin asosiy malakasi haqida dalil kam. Qanday baholash ma’qul?",
    "options": [
      "Faqat suhbatdagi nutq tezligi",
      "Lavozimga mos amaliy topshiriq va tekshiriladigan tajriba",
      "Faqat birinchi taassurot",
      "Faqat tavsiyanoma uzunligi"
    ],
    "answer": 1,
    "explanation": "Amaliy topshiriq ishga mos qobiliyatni namoyon qiladi."
  },
  {
    "id": "mtt-manager-hr-10",
    "topicId": "p4",
    "level": "medium",
    "question": "Xodimlar rivojlanish rejasini imzoladi, ammo kuzatuv yo‘q. Qanday o‘zgarish kerak?",
    "options": [
      "Faqat yillik tadbirlar ro‘yxati",
      "Rejani arxivga yuborish",
      "Muntazam qisqa uchrashuv va reja natijalari bo‘yicha dalil",
      "Har oy yangi shakldagi imzo"
    ],
    "answer": 2,
    "explanation": "Muntazam kuzatuv rivojlanishni real jarayonga aylantiradi."
  },
  {
    "id": "mtt-manager-hr-11",
    "topicId": "p4",
    "level": "easy",
    "question": "Xodim samaradorligi pasayganda rahbar dastlab qanday suhbat o‘tkazadi?",
    "options": [
      "Shaxsini omma oldida tanqid qilish",
      "Hech qanday misolsiz ayblash",
      "Faqat ish haqini taqqoslash",
      "Aniq dalil, sababni tinglash va yordam bo‘yicha kelishuv"
    ],
    "answer": 3,
    "explanation": "Adolatli suhbat sababni aniqlab takomillashtirishga yordam beradi."
  },
  {
    "id": "mtt-manager-hr-12",
    "topicId": "p4",
    "level": "hard",
    "question": "MTT kelgusi yilda yangi guruhlar ochmoqchi. Kadrlar rejasida nima muhim?",
    "options": [
      "Kutilgan ehtiyoj, kompetensiya va mavjud xodimlar imkoniyatini qiyoslash",
      "Faqat hozirgi shtat sonini takrorlash",
      "Faqat yangi xodimlar sonini taxmin qilish",
      "Faqat trening sanasini belgilash"
    ],
    "answer": 0,
    "explanation": "Kadrlar rejalashi tashkilot ehtiyojini inson resurslari bilan muvofiqlashtiradi."
  },
  {
    "id": "mtt-manager-global-01",
    "topicId": "p1",
    "level": "hard",
    "question": "Finlandiyadagi bir MTT tajribasida bolalar tashqi muhitda ko‘proq izlanib o‘ynashi kuzatildi. Mahalliy tashkilot bu tajribani qanday sinaydi?",
    "options": [
      "Bolalar sonini hisoblamasdan safar uyushtirish orqali",
      "Faqat xorijiy tashkilot nomini qo‘llash orqali",
      "Iqlim, xavfsizlik va rivojlanish maqsadlariga mos kichik dastur orqali",
      "Har bir mashg‘ulotni ochiq havoga ko‘chirish orqali"
    ],
    "answer": 2,
    "explanation": "Xorijiy tajriba mahalliy sharoitga moslashtirilishi kerak."
  },
  {
    "id": "mtt-manager-global-02",
    "topicId": "p1",
    "level": "case",
    "question": "Yaponiya MTTlaridan o‘rganilgan guruhiy yordam faoliyatini tarbiyachi sinamoqchi. Qaysi mezon foydali?",
    "options": [
      "Faqat mashg‘ulotdagi jihozlar soni",
      "Faqat foydalanilgan chet tilidagi so‘zlar",
      "Faqat tadbir fotosuratlari soni",
      "Bolalarning hamkorlik va mustaqillik ko‘nikmalaridagi kuzatiladigan o‘zgarish"
    ],
    "answer": 3,
    "explanation": "Tajriba bolalarning rivojlanish natijasi bilan baholanadi."
  },
  {
    "id": "mtt-manager-global-03",
    "topicId": "p1",
    "level": "medium",
    "question": "Reggio Emilia yondashuvi asosidagi loyiha uchun tarbiyachi bolalar savollaridan foydalanmoqda. Qaysi faoliyat buni aks ettiradi?",
    "options": [
      "Bolalarning «soyalar nega o‘zgaradi?» savoli asosida tajriba va tasvirlar yaratish",
      "Hamma bolaga bir xil tayyor rasmni ko‘chirtirish",
      "Bolalarning savollarini keyingi oyga qoldirish",
      "Faqat tarbiyachining tayyor javoblarini yodlatish"
    ],
    "answer": 0,
    "explanation": "Bolalar tashabbusiga tayangan izlanish faol o‘rganishga yordam beradi."
  },
  {
    "id": "mtt-manager-global-04",
    "topicId": "p1",
    "level": "easy",
    "question": "Xorijiy tajribada ota-onalarning faol ishtiroki yuqori. Mahalliy MTTda dastlab nima o‘rganiladi?",
    "options": [
      "Faqat hamkorlik tadbirining nomi",
      "Oilalarning vaqti, ehtiyojlari va ishtirok imkoniyatlari",
      "Faqat xorijiy yig‘ilish jadvali",
      "Faqat ota-onalar soni"
    ],
    "answer": 1,
    "explanation": "Oila hamkorligi mahalliy ehtiyojga mos bo‘lishi kerak."
  },
  {
    "id": "mtt-manager-global-05",
    "topicId": "p1",
    "level": "hard",
    "question": "Singapurdagi bir dasturdan olingan raqamli faoliyat g‘oyasi tanlandi. Qaysi shart muhim?",
    "options": [
      "Faqat ilovalar sonini oshirish",
      "Bolalar o‘yinini ekran bilan almashtirish",
      "Yoshga mos maqsad va jonli faoliyat bilan muvozanat",
      "Raqamli vositadan butun kun foydalanish"
    ],
    "answer": 2,
    "explanation": "Texnologiya maqsadga xizmat qilishi va yoshga mos bo‘lishi lozim."
  },
  {
    "id": "mtt-manager-global-06",
    "topicId": "p1",
    "level": "case",
    "question": "Koreyadagi bir metodik tajriba haqida faqat reklama videosi bor. Qanday xulosa qilish mumkin?",
    "options": [
      "U eng samarali tizim ekani isbotlangan",
      "Uni barcha MTTga darhol tatbiq etish shart",
      "Video natijani to‘liq kafolatlaydi",
      "Tajriba haqida dastlabki g‘oya olish mumkin, samaradorlik uchun qo‘shimcha dalil kerak"
    ],
    "answer": 3,
    "explanation": "Reklama natija dalilining o‘rnini bosa olmaydi."
  },
  {
    "id": "mtt-manager-global-07",
    "topicId": "p1",
    "level": "medium",
    "question": "Xorijiy MTTda yaxshi natija berayotgan metod qimmatroq uskunani talab qiladi. Mahalliy direktor nima qiladi?",
    "options": [
      "Metodning asosiy pedagogik tamoyilini arzon mos vositalar bilan sinaydi",
      "Faqat uskunani olishni natija deb hisoblaydi",
      "Bolalarni yangi uskunaga moslab tanlaydi",
      "Tajriba mazmunini o‘rganmasdan xarid qiladi"
    ],
    "answer": 0,
    "explanation": "Moslashtirish pedagogik tamoyilni saqlab resursni tejaydi."
  },
  {
    "id": "mtt-manager-global-08",
    "topicId": "p1",
    "level": "easy",
    "question": "Montessori usulidan ilhomlangan muhitda bolalar tanlov asosida ishlaydi. Qaysi holat mazmunli tanlovni ko‘rsatadi?",
    "options": [
      "Bola tanlamaguncha barcha faoliyat taqiqlanadi",
      "Bolaga yoshiga mos xavfsiz faoliyat variantlari taklif etiladi",
      "Bola istalgan xavfli jihozni olishi mumkin",
      "Barcha tanlovni tarbiyachi oldindan belgilaydi"
    ],
    "answer": 1,
    "explanation": "Mustaqillik tayyorlangan va xavfsiz muhit bilan qo‘llab-quvvatlanadi."
  },
  {
    "id": "mtt-manager-global-09",
    "topicId": "p1",
    "level": "hard",
    "question": "Xorijiy usul natijasini mahalliy jamoaga tushuntirishda nima asosiy?",
    "options": [
      "Faqat boshqa mamlakatdagi suratlar",
      "Faqat tashrif tashkilotchilari",
      "Qaysi ko‘nikma rivojlanishi va uni qanday kuzatish",
      "Faqat usulning chet tilidagi nomi"
    ],
    "answer": 2,
    "explanation": "Usulning maqsadi va natija dalili tushunarli bo‘lishi kerak."
  },
  {
    "id": "mtt-manager-global-10",
    "topicId": "p1",
    "level": "case",
    "question": "Bola markazidagi o‘yin yondashuvi yangi guruhda sinovdan o‘tkazilmoqda. Qaysi ko‘rsatkich xavfli xulosadan saqlaydi?",
    "options": [
      "Bir tadbirdagi eng faol bolaning natijasini olish",
      "Faqat nazoratchi taassurotini qayd qilish",
      "Bir kunlik natijani yakuniy deb hisoblash",
      "Turli bolalarning ishtiroki va rivojlanishini bir necha kuzatuv asosida baholash"
    ],
    "answer": 3,
    "explanation": "Bir necha kuzatuv va turli ishtirokchilarning dalili xulosani mustahkamlaydi."
  },
  {
    "id": "mtt-manager-global-11",
    "topicId": "p1",
    "level": "medium",
    "question": "Ikki mamlakat tajribasida guruh hajmi va resurslar turlicha. Qiyoslash uchun nima zarur?",
    "options": [
      "Natijalarni sharoit, yosh va qo‘llash usuli bilan birga tahlil qilish",
      "Faqat davlat nomlarini qiyoslash",
      "Faqat bir xil raqamli natijani talab qilish",
      "Tashkiliy sharoitlarni e’tiborsiz qoldirish"
    ],
    "answer": 0,
    "explanation": "Kontekstsiz qiyoslash noto‘g‘ri xulosaga olib kelishi mumkin."
  },
  {
    "id": "mtt-manager-global-12",
    "topicId": "p1",
    "level": "easy",
    "question": "Yangi xalqaro usulda barcha bolalar bir xil vosita ishlatishi taklif qilingan. Inklyuziv moslashtirish qanday?",
    "options": [
      "Har bir bola uchun maqsadni butunlay yo‘qotish",
      "Faoliyat maqsadini saqlab turli kirish va ifoda vositalarini taklif etish",
      "Moslashuvga muhtoj bolani chiqarish",
      "Usulni faqat eng tezkor bolalarga berish"
    ],
    "answer": 1,
    "explanation": "Inklyuziv yondashuv umumiy maqsadga turli yo‘llar bilan yetishni qo‘llaydi."
  },
  {
    "id": "mtt-manager-motivation-01",
    "topicId": "p4",
    "level": "easy",
    "question": "Tarbiyachi o‘z faoliyatini mazmunli deb his qilsa-da, haddan tashqari ish yukidan charchagan. Qaysi chora foydali?",
    "options": [
      "Faqat maqtov yorlig‘i berish",
      "Har hafta qo‘shimcha ish tayinlash",
      "Tashabbus ko‘rsatishni cheklash",
      "Ish yukini muvozanatlash va kasbiy tashabbusini qo‘llab-quvvatlash"
    ],
    "answer": 3,
    "explanation": "Motivatsiya resurslar va mazmunli ish bilan birga barqaror bo‘ladi."
  },
  {
    "id": "mtt-manager-motivation-02",
    "topicId": "p4",
    "level": "hard",
    "question": "Mukofot faqat tadbirlar soniga bog‘langanidan keyin sifat pasaydi. Nima qilish kerak?",
    "options": [
      "Sifat, natija va jamoaviy hissani ham baholash",
      "Tadbirlar sonini yanada oshirish",
      "Barcha mezonlarni yashirish",
      "Faqat mukofot miqdorini oshirish"
    ],
    "answer": 0,
    "explanation": "Rag‘batlantirish o‘lchovlari kerakli xatti-harakatni kuchaytirishi lozim."
  },
  {
    "id": "mtt-manager-motivation-03",
    "topicId": "p4",
    "level": "case",
    "question": "Xodim yangi vazifani o‘zlashtirishga ishonmayapti. Rahbar qanday rag‘bat beradi?",
    "options": [
      "Noma’lum vazifalarni ko‘paytiradi",
      "Erishish mumkin bo‘lgan bosqich va zarur yordamni belgilaydi",
      "Darhol yuqori natija talab qiladi",
      "Uni faqat ilg‘or hamkasbiga solishtiradi"
    ],
    "answer": 1,
    "explanation": "Bosqichma-bosqich muvaffaqiyat o‘ziga ishonchni kuchaytiradi."
  },
  {
    "id": "mtt-manager-motivation-04",
    "topicId": "p4",
    "level": "medium",
    "question": "Jamoa mukofot mezonlarini adolatsiz deb hisoblaydi. Rahbarning harakati?",
    "options": [
      "Mezonlarni tez-tez yashirin o‘zgartirish",
      "Mukofot haqida ma’lumot bermaslik",
      "Mezonlarni tahlil qilish, ularni shaffof va bir xil qo‘llash",
      "Faqat eng norozi kishini mukofotlash"
    ],
    "answer": 2,
    "explanation": "Adolat hissi rag‘batlantirish tizimining ishonchliligiga ta’sir qiladi."
  },
  {
    "id": "mtt-manager-motivation-05",
    "topicId": "p4",
    "level": "easy",
    "question": "Pedagog yangi g‘oyani o‘zi ishlab chiqdi. Ichki motivatsiyani qanday qo‘llash mumkin?",
    "options": [
      "G‘oyani rahbar nomidan e’lon qilish",
      "Faqat tashqi mukofot va’da qilish",
      "Har bir qadamni nazorat qilib tanlovni bekor qilish",
      "G‘oyani sinashda mustaqillik va rivojlanish uchun yordam berish"
    ],
    "answer": 3,
    "explanation": "Mustaqillik va kompetensiya hissi ichki motivatsiyani kuchaytiradi."
  },
  {
    "id": "mtt-manager-motivation-06",
    "topicId": "p4",
    "level": "hard",
    "question": "Rahbar xodimning yutug‘ini umumiy yig‘ilishda e’tirof etmoqchi, xodim ommaviy e’tiborni yoqtirmaydi. Qaysi usul mos?",
    "options": [
      "Uning istagini hisobga olib shaxsiy minnatdorchilik bildirish",
      "Majburan sahnaga chiqarish",
      "Yutuqni boshqa xodimga yozish",
      "E’tirofni jazo bilan birlashtirish"
    ],
    "answer": 0,
    "explanation": "Rag‘bat shakli insonning ehtiyojiga mos bo‘lsa foydaliroq."
  },
  {
    "id": "mtt-manager-motivation-07",
    "topicId": "p4",
    "level": "case",
    "question": "Jamoa yangi loyiha nima uchun kerakligini tushunmayapti. Motivatsiya qanday kuchaytiriladi?",
    "options": [
      "Maqsad haqida savol berishni taqiqlash",
      "Loyihaning bolalar va jamoa uchun maqsadini tushuntirib ishtirok imkonini yaratish",
      "Faqat topshiriqlar sonini ko‘paytirish",
      "Yig‘ilishni uzoqroq davom ettirish"
    ],
    "answer": 1,
    "explanation": "Maqsadni tushunish va ishtirok mas’uliyatni kuchaytiradi."
  },
  {
    "id": "mtt-manager-motivation-08",
    "topicId": "p4",
    "level": "medium",
    "question": "Yangi pedagog bir necha marta xato qildi, lekin o‘rganishga tayyor. Qanday yondashuv foydali?",
    "options": [
      "Unga boshqa vazifa bermaslik",
      "Faqat mukammal natijani tan olish",
      "Xavfsiz sharoitda mashq, aniq fikr va rivojlanish imkonini berish",
      "Xatoni shaxsiy xususiyat deb e’lon qilish"
    ],
    "answer": 2,
    "explanation": "O‘sishga yo‘naltirilgan madaniyat amaliy ko‘nikmani rivojlantiradi."
  },
  {
    "id": "mtt-manager-motivation-09",
    "topicId": "p4",
    "level": "easy",
    "question": "Bir nechta xodim rag‘batga turlicha munosabat bildirmoqda. Rahbar nima qiladi?",
    "options": [
      "Barcha uchun faqat bitta rag‘batni majburiy qiladi",
      "Faqat eng faol kishini tinglaydi",
      "Rag‘bat ehtiyojlarini taxmin bilan belgilaydi",
      "Ularning kasbiy maqsadi va ehtiyojlarini individual suhbatda aniqlaydi"
    ],
    "answer": 3,
    "explanation": "Individual motivlar turli qo‘llab-quvvatlashni talab qilishi mumkin."
  },
  {
    "id": "mtt-manager-motivation-10",
    "topicId": "p4",
    "level": "hard",
    "question": "Xodim yaxshi natija uchun e’tirof oldi. Qanday izoh e’tirofni kuchaytiradi?",
    "options": [
      "Natijaga olib kelgan aniq hissa va xatti-harakatni aytish",
      "Faqat «yaxshi» deb qo‘yish",
      "Natijani boshqa xodim bilan solishtirish",
      "Faqat mukofot sanasini e’lon qilish"
    ],
    "answer": 0,
    "explanation": "Aniq e’tirof qaysi xatti-harakatni davom ettirishni ko‘rsatadi."
  },
  {
    "id": "mtt-manager-motivation-11",
    "topicId": "p4",
    "level": "case",
    "question": "Rahbarning kayfiyati yomon, yig‘ilishda murakkab masala ko‘riladi. Qaysi o‘zini boshqarish usuli samarali?",
    "options": [
      "Hissiyotga qarab qarorni o‘zgartirish",
      "Hissiy holatini anglab, dalillarga asoslangan xotirjam muloqotga tayyorlanish",
      "Kayfiyatini barcha xodimga yuklash",
      "Masalani shaxsiy tanqidga aylantirish"
    ],
    "answer": 1,
    "explanation": "O‘z hissiyotini boshqarish muloqot sifatini saqlaydi."
  },
  {
    "id": "mtt-manager-motivation-12",
    "topicId": "p4",
    "level": "medium",
    "question": "Jamoaning muvaffaqiyati shaxsiy raqobat bilan emas, hamkorlik bilan bog‘liq. Qaysi rag‘bat mos?",
    "options": [
      "Hamkorlikni individual raqobatga almashtirish",
      "Boshqa xodimlarning hissasini yashirish",
      "Umumiy natija va har bir kishining hissasini birgalikda tan olish",
      "Faqat bitta g‘olibni e’lon qilish"
    ],
    "answer": 2,
    "explanation": "Jamoaviy natija uchun ikki darajadagi e’tirof hamkorlikni kuchaytiradi."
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
