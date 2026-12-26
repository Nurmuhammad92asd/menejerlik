import type { Question } from './quiz-data'

// Photo transcriptions and high-confidence matches to supplied text. Unresolved records are in data/imtihon-ocr-review.json.
export const IMTIHON_TESTLARI: Question[] = [
  {
    "question": "Direktor yangi qonun qabul qilinganidan keyin tashkilot faoliyatida xatoliklarga yo‘l qo‘ymaslikni xohlaydi. U qonun va qarorlarni muntazam o‘rganish hamda amaldagi tahrirlarni kuzatishni rejalashtirmoqda. Bunda qaysi yo‘l uning huquqiy savodxonligini oshirishga eng mos keladi?",
    "options": [
      "Joriy davrning huquqiy bilimlarini yangilab borish",
      "Ichki hujjatlar sonini muntazam ravishda ko‘paytirib borish",
      "Barcha qarorlarni faqat yuqori organlarga yuborib tasdiqlatish",
      "Tashkilotda nazorat tadbirlarini keskin kuchaytirib borish"
    ],
    "answer": 0,
    "topicId": "m5t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Joriy davrning huquqiy bilimlarini yangilab borish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-001"
  },
  {
    "question": "Bugungi kunda 102-umumiy o‘rta ta’lim maktabida direktor Nargiza Anvarova ta’lim jarayonini raqamlashtirish va boshqaruv samaradorligini oshirish maqsadida o‘quvchilar va sinf rahbarlari bilan yig‘ilish o‘tkazdi. Yig‘ilishda e-Maktab tizimidan foydalanish sifati pastligi, statistik hisobotlar noto‘g‘ri yuritilayotgani, ota-onalar tizimga kam kirayotgani aniqlandi. Davomat va baholash ma’lumotlari elektron jurnalga kech kiritilmoqda. Ota-onalarning tizimga kam kirishi ularning farzandlari o‘zlashtirish darajasi va uy vazifalaridan bexabar ekanini ko‘rsatmoqda. O‘quvchilarning fanlar bo‘yicha o‘zlashtirish darajasi ham muntazam tahlil qilinmayapti.\n\nSavol: Maktab rahbari o‘quvchilar o‘zlashtirishi va ta’lim sifati bo‘yicha qarorlar qabul qilishda e-Maktab tizimidagi qaysi hisobotlar bo‘limidan foydalanishi va qanday metodik ishlarni amalga oshirishi eng muhim hisoblanadi?",
    "options": [
      "Davomat bo‘yicha alohida ma’lumotlarni jamlash, fan o‘qituvchilari bilan og‘zaki suhbat o‘tkazish, ota-onalar faolligini umumiy yig‘ilishlarda muhokama qilish va jurnal yuritishni nazorat qilish",
      "O‘quvchilarning o‘zlashtirish darajasi va baholar statistikasi bo‘yicha hisobotlarni tahlil qilish, o‘rtacha baho va fanlar kesimida o‘zlashtirish samaradorligini muntazam shakllantirish, elektron kundalik va jurnal yuritish faoliyatini kuzatib borish",
      "Elektron platformadagi texnik kamchiliklarni aniqlash, sinf rahbarlari zimmasiga eslatma berish, kunlik ma’lumot kiritilishini talab qilish va hisobotlarni faqat ma’muriyat darajasida ko‘rib chiqish",
      "O‘quvchilar ro‘yxatini yangilab borish, sinf rahbarlari ma’lumotlarini qayta kiritish, ota-onalarga tizimga kirish bo‘yicha umumiy eslatmalar yuborish va hisobotlarni chorak yakunida ko‘rib chiqish"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan javob.",
    "id": "photo-002"
  },
  {
    "question": "Ijtimoiy tarmoqlarda maktabga oid bahsli holat yuzasidan tasdiqlanmagan salbiy axborot tarqaldi. Rahbariyat vaziyatni ichki tartibda o‘rganishga vaqt ajratib, bir necha kun rasmiy munosabat bildirmadi. Shu vaqt ichida mish-mishlar kuchaydi, ota-onalar orasida ishonchsizlik paydo bo‘ldi. Kelgusida bunday holatlar maktab imijiga salbiy ta’sir ko‘rsatmasligi uchun eng asosli va samarali yondashuvni aniqlang.",
    "options": [
      "Vaziyatni pedagogik kengash va ota-onalar yig‘ilishida ko‘rib chiqib, ijtimoiy tarmoqlarda rasmiy munosabatni kechiktirib berish",
      "Salbiy munosabatlarga javob bermasdan, ijtimoiy tarmoqlardagi faollikni vaqtincha kamaytirib, keyinchalik umumiy ma’lumot bilan chiqish",
      "Inqirozli vaziyatlarda tezkor, aniq va ochiq shaklda rasmiy pozitsiya bildirish, axborot tashabbusini o‘z qo‘liga olish",
      "Bahsli axborotlarni dastlab ichki muhokamada saqlab, vaziyat to‘liq oydinlashgach cheklangan doirada rasmiy izoh berish"
    ],
    "answer": 2,
    "topicId": "m1t6",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Inqirozli vaziyatlarda tezkor, aniq va ochiq shaklda rasmiy pozitsiya bildirish, axborot tashabbusini o‘z qo‘liga olish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-003"
  },
  {
    "question": "Moslashtiring:\n1) Mehnat bozorida raqobatbardosh kadrlar yetishmasligi\n2) Innovatsion rivojlanishning sekinlashuvi\n3) Davlat iqtisodiy barqarorligiga tahdid.\nA) Ishlab chiqarish samaradorligi kamayadi, kambag‘allik oshadi, budjet tushumi qisqaradi\nB) Ilm-fan va texnologiyada yangilik yaratishga qodir kadrlar yetishmaydi\nC) Yoshlarning kasbiy yo‘nalishga bo‘lgan qiziqishi pasayib, o‘qishga munosabati susayadi\nD) Zamonaviy bilim va ko‘nikmalarga ega bo‘lmagan bitiruvchilar mehnat bozorida talabga javob bera olmaydi",
    "options": [
      "1-C, 2-B, 3-D",
      "1-B, 2-D, 3-C",
      "1-D, 2-A, 3-B",
      "1-D, 2-B, 3-A"
    ],
    "answer": 3,
    "topicId": "m8t3",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-D, 2-B, 3-A. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-004"
  },
  {
    "question": "Maktabda o‘quv dasturlariga yangi metodik yondashuv joriy etilishi rejalashtirildi. Direktor buyruq chiqardi, lekin jamoa bilan muhokama o‘tkazilmadi. Ba’zi tajribali pedagoglar o‘zini qadrsiz his qila boshladi. Trening va metodik yordam yetarli tashkil etilmadi, jamoada “yana bir o‘zgartirishga tashabbus” degan kayfiyat shakllandi. Natijada yangilik qog‘ozda qoldi. Rahbar qaysi tamoyilni yetarli darajada amalga oshirmagan?",
    "options": [
      "Vazifalarni tezkor taqsimlash va ijro intizomini ta’minlash tamoyilini",
      "Nazorat va hisobotlilikni kuchaytirish tamoyilini",
      "Resurslarni markazlashgan tartibda boshqarish tamoyilini",
      "Ochiq muloqot va jamoani jarayonga jalb etish tamoyilini"
    ],
    "answer": 3,
    "topicId": "m8t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Ochiq muloqot va jamoani jarayonga jalb etish tamoyilini. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-006"
  },
  {
    "question": "Moslashtiring:\n1) Emotsional-irodaviy sohasida qiyinchiliklari bo‘lgan bolalar\n2) Ijtimoiy kelib chiqishi sabab ta’limda qiyinchilikka duch kelayotgan bolalar\n3) Deviant xulqli bolalar.\nA) Individual qo‘llab-quvvatlash, tashqi omillarga moslashgan yondashuv\nB) Xavfsiz psixologik muhit va barqaror pedagogik yondashuv\nC) Profilaktika, ijtimoiy-pedagogik va psixologik qo‘llab-quvvatlash\nD) Nazorat, tartib va umumiy intizom choralarini kuchaytirish",
    "options": [
      "1-B, 2-C, 3-D",
      "1-C, 2-B, 3-A",
      "1-A, 2-B, 3-C",
      "1-B, 2-A, 3-C"
    ],
    "answer": 3,
    "topicId": "m9t2",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-B, 2-A, 3-C. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-008"
  },
  {
    "question": "Moslashtiring:\n1) Ijtimoiy tafakkur barqarorligi\n2) Insonparvar tafakkurning shakllanishi\n3) Inklyuziv madaniyatni qaror toptirish.\nA) Ta’limdagi xilma-xillikni tabiiy va ijobiy hodisa sifatida qabul qilish\nB) Farqlilikni inkor etuvchi radikal va totalitar qarashlarga nisbatan ijtimoiy immunitetni shakllantirish\nC) Ishonch, xavfsizlik va o‘zaro hurmatga asoslangan muhitni rivojlantirish\nD) O‘quvchilarda jamiyatga moslashuv va ijtimoiy hamkorlik ko‘nikmalarini rivojlantirish",
    "options": [
      "1-C, 2-B, 3-D",
      "1-B, 2-A, 3-C",
      "1-B, 2-D, 3-A",
      "1-A, 2-C, 3-B"
    ],
    "answer": 1,
    "topicId": "m9t1",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-B, 2-A, 3-C. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-009"
  },
  {
    "question": "Google akkauntda elektron so‘rovnoma anketa tayyorlash ketma-ketligini aniqlang.",
    "options": [
      "So‘rovnoma mavzusini tanlash, savollarni yozish, Google Formni ochish, nom berish, havolani nusxalash, yuborish",
      "Google akkauntga kirish, savollarni kiritish, forma nomini yozish, ulashish sozlamalarini tanlash, dizaynni o‘zgartirish",
      "Yangi forma yaratish, dizaynni tanlash, Google Formga kirish, savollarni qo‘shish, tavsif yozish, so‘rovnomani yuborish",
      "Google Formga kirish, yangi forma yaratish, so‘rovnoma nomi va tavsifini kiritish, savollarni qo‘shish va sozlash, dizayn va sozlamalarni moslash, so‘rovnomani ulashish"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan javob.",
    "id": "photo-010"
  },
  {
    "question": "Moslashtiring:\n1) Jarayon yondashuvi\n2) Dalilga asoslangan boshqaruv\n3) Doimiy takomillashtirish.\nA) “Menimcha” emas, monitoring, diagnostika va ko‘rsatkichlar asosida qaror qabul qilish\nB) Natija jarayonlardan kelib chiqadi\nC) Har chorak va yil yakunida kamchiliklarni tahlil qilib, aniq chora-tadbirlarni belgilash\nD) Ta’lim jarayonida vazifalarni umumiy tarzda taqsimlab, ijro intizomini kuzatib borish",
    "options": [
      "1-B, 2-A, 3-C",
      "1-A, 2-B, 3-D",
      "1-B, 2-C, 3-D",
      "1-C, 2-A, 3-B"
    ],
    "answer": 0,
    "topicId": "m2t1",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-B, 2-A, 3-C. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-013"
  },
  {
    "question": "Ingliz tili o‘qituvchisi xalqaro ta’limiy tadqiqotda ishtirok etdi. Tadqiqot davomida o‘rgangan zamonaviy yondashuv va metodik tavsiyalarni keyinchalik o‘z dars faoliyatida qo‘llay boshladi. Ushbu holat o‘qituvchining qaysi faoliyat yo‘nalishiga mos keladi?",
    "options": [
      "O‘quv natijalari indikatori",
      "Reflektiv tahlil bloki",
      "Ilmiy-metodik faoliyat",
      "Boshqaruv faoliyati"
    ],
    "answer": 2,
    "topicId": "m3t3",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Ilmiy-metodik faoliyat. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-017"
  },
  {
    "question": "Direktor o‘zini mukammal rahbar deb hisoblar edi. Biroq so‘nggi vaqtlarda xodimlarning rahbar faoliyati haqidagi salbiy fikrlari sezila boshladi. Direktor o‘z kamchiliklarini aniqlab, ularni tuzatmoqchi bo‘ldi.\n\nSavol: Direktor o‘z faoliyatini xolis baholash uchun qaysi yo‘lni tanlagani maqsadga muvofiq?",
    "options": [
      "Refleksiya",
      "360 daraja baholash",
      "O‘zini o‘zi tahlil qilish",
      "Ichki nazoratni kuchaytirish"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan javob.",
    "id": "photo-018"
  },
  {
    "question": "Moslashtiring:\n1) Emotsional beqaror bolalar\n2) Deviant xulqli bolalar\n3) Iqtidorli bolalar.\nA) Barqaror psixologik muhit yaratish\nB) Mustaqil va tanqidiy fikrlashni rivojlantirish\nC) Individual ta’lim yo‘nalishlarini bosqichma-bosqich kuchaytirish\nD) Psixologik va ijtimoiy profilaktika",
    "options": [
      "1-B, 2-D, 3-A",
      "1-D, 2-A, 3-B",
      "1-A, 2-B, 3-C",
      "1-A, 2-D, 3-B"
    ],
    "answer": 3,
    "topicId": "m9t2",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-A, 2-D, 3-B. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-019"
  },
  {
    "question": "Moslashtiring: Sun’iy intellekt dasturlari:\n1) Grok\n2) Gemini\n3) DeepSeek.\nA) Google tomonidan yaratilgan kuchli SI modeli\nB) Musk kompaniyasi tomonidan ishlab chiqarilgan SI chat-boti\nC) DeepSeek kompaniyasining SI modeli\nD) Anthropic kompaniyasining SI modeli",
    "options": [
      "1-C, 2-A, 3-B",
      "1-B, 2-D, 3-A",
      "1-B, 2-A, 3-C",
      "1-A, 2-C, 3-D"
    ],
    "answer": 2,
    "topicId": "m7t2",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-B, 2-A, 3-C. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-020"
  },
  {
    "question": "Maktabda tabiiy fanlardan o‘zlashtirish ko‘rsatkichlari pasaygani kuzatildi. Rahbar tezkor yig‘ilish o‘tkazib, mavjud vaziyatni muhokama qildi va fan o‘qituvchilarining dars jarayonini kuchaytirish hamda ichki nazoratni qat’iylashtirish bo‘yicha qaror qabul qildi. Qarorga muvofiq qo‘shimcha hisobotlar joriy etildi va o‘quvchilarga qo‘shimcha vazifalar yuklatildi. Biroq o‘quvchilarning laboratoriya jihozlari yetishmasligi, o‘quv materiallarining eskirgani va dars yuklamasining ortgani masalalari chuqur o‘rganilmadi. Kuzatuv kengashi vaziyatni qayta ko‘rib chiqishni tavsiya etdi. Qaysi bo‘g‘inda jiddiy kamchilikka yo‘l qo‘yilgan?",
    "options": [
      "O‘quvchilarga qo‘shimcha topshiriqlar berish va o‘qituvchilardan natijadorlik talab qilish jarayoni izchil tashkil etilmagan",
      "Qaror ijrosini muddatlar asosida muvofiqlashtirish va mas’ullar faoliyatini baholash bosqichi sust olib borilgan",
      "Nazorat mexanizmlarini kuchaytirish va hisobotlarni yuritish bosqichi yetarli darajada tashkil etilmagan",
      "Boshqaruv qarorini qabul qilish va bajarilishini tashkil etishda muammo"
    ],
    "answer": 3,
    "topicId": "m1t5",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Boshqaruv qarorini qabul qilish va bajarilishini tashkil etishda muammo. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-021"
  },
  {
    "question": "Umumta’lim maktabida tashqi baholash jarayoni yaqinlashmoqda. Maktab rahbariyati DTS va DTM talablari asosida risk nuqtalarini oldindan aniqlamadi. Ta’lim sifati bo‘yicha dalillar tizimli jamlanmadi. Ushbu vaziyatda jarayonni tizimlashtirish va tashqi baholashni ichki sifat tizimini mustahkamlovchi mexanizm sifatida tashkil etish uchun harakatlarning to‘g‘ri ketma-ketligini aniqlang:\n1) Aniqlangan kamchiliklar asosida ko‘rilgan choralar natijasini indikatorlar orqali qayta o‘rganish\n2) DTS va DTM talablari asosida risk nuqtalarini aniqlash\n3) Aniqlangan muammolar bo‘yicha kamchiliklar reyestrini shakllantirish\n4) Ta’lim sifati bo‘yicha dalillarni tizimli jamlash",
    "options": [
      "2-3-4-1",
      "2-4-3-1",
      "4-3-2-1",
      "4-2-3-1"
    ],
    "answer": 1,
    "topicId": "m2t4",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 2-4-3-1. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-022"
  },
  {
    "question": "Moslashtiring:\n1) Qoida buzarlikni aniqlash\n2) Tushuntirish xatini olish\n3) Holatni tahlil qilish\n4) Intizomiy jazo qo‘llash.\nA) Xodimdan yozma tushuntirish talab qilish, rad etilgan taqdirda dalolatnoma tuziladi\nB) Qoida buzarlik og‘irligini, oldingi holatlarni va xizmat faoliyatini tahlil qilish\nC) Dalolatnoma tuzish va guvohlar ko‘rsatmasini olish\nD) Intizomiy chorani tanlash va me’yoriy asoslarga tayangan holda rasmiylashtirish\nE) Xodim buyruq bilan tanishtiriladi",
    "options": [
      "1-B, 2-A, 3-C, 4-D",
      "1-C, 2-B, 3-A, 4-E",
      "1-C, 2-A, 3-B, 4-E",
      "1-A, 2-C, 3-B, 4-D"
    ],
    "answer": 2,
    "topicId": "m4t2",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-C, 2-A, 3-B, 4-E. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-023"
  },
  {
    "question": "Maktabning yuqori sinf o‘quvchilari o‘rtasida dars qoldirish, baholarning pasayishi va ijtimoiy tadbirlarda ishtirokning kamaygani kuzatilmoqda. Ota-onalarning ko‘pchiligi maktabdagi tadbirlarga befarq qaraydi, ba’zilari esa maktab faoliyatini tanqid qiladi. Direktor ushbu holatga tizimli va strategik yondashmoqchi. Ota-onalar bilan samarali hamkorlikni tiklashi va o‘quvchilarning ijtimoiy faolligini oshirish bo‘yicha eng maqbul yechimni aniqlang.",
    "options": [
      "Ota-onalar uchun ochiq eshiklar va ochiq muloqot kunlari, seminar va treninglar tashkil qilish, ularning qiziqishini oshirish, media sohasini faollashtirish va ijtimoiy hamkorlikni kuchaytirish",
      "O‘quvchilar faolligini oshirish maqsadida sinf rahbarlariga qo‘shimcha topshiriqlar berish, ota-onalar bilan yozma aloqa olib borish va maktab saytida e’lonlar sonini ko‘paytirish",
      "Ota-onalarni faqat rasmiy yig‘ilishlarga chaqirib, intizom buzilgan holatlar bo‘yicha ogohlantirishlar sonini oshirish, chatlardagi norozilikni cheklash",
      "Maktabdagi tartibni kuchaytirish, ota-onalardan yozma majburiyatnomalar olish, o‘quvchilarning bo‘sh vaqtini to‘liq nazorat qilish"
    ],
    "answer": 0,
    "topicId": "m6t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Ota-onalar uchun ochiq eshiklar va ochiq muloqot kunlari, seminar va treninglar tashkil qilish, ularning qiziqishini oshirish, media sohasini faollashtirish va ijtimoiy hamkorlikni kuchaytirish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-024"
  },
  {
    "question": "Ta’lim-tarbiya jarayonlaridagi kamchiliklar yoshlar va jamiyatda qanday siyosiy xavf-xatarlarga olib keladi? Moslashtiring.\n\n1. Fuqarolik ongining sust rivojlanishi\n2. Radikal va zararli g‘oyalarga moyillik\n3. Davlat boshqaruvi uchun kadrlar salohiyatining pasayishi\n\nA) Yoshlar ekstremistik, radikal va buzg‘unchi g‘oyalarga moyil bo‘ladi\nB) Yoshlarda jamiyat hayotiga nisbatan mas’uliyat hissi pasayib boradi\nC) Kelajakda malakali kadrlar yetishmasligi yuzaga keladi\nD) Yoshlar huquq va majburiyatlarini anglamaydi, siyosiy jarayonlarga befarq bo‘ladi",
    "options": [
      "1-D, 2-A, 3-C",
      "1-D, 2-C, 3-A",
      "1-B, 2-D, 3-C",
      "1-A, 2-B, 3-D"
    ],
    "answer": 0,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan javob.",
    "id": "photo-025"
  },
  {
    "question": "Logistika markazida yangi sun’iy intellekt tizimi ishga tushirildi. Ushbu tizimning vazifasi tovarlarga QR kod qo‘yish, ularni saralash va belgilangan manzilga yo‘naltirishdan iborat.\n\nSavol: Mazkur sun’iy intellekt turi qanday ataladi?",
    "options": [
      "Tor SI",
      "Logistik SI",
      "Transformatsion SI",
      "Umumiy SI"
    ],
    "answer": 0,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan javob.",
    "id": "photo-026"
  },
  {
    "question": "Maktab direktorining ishga qabul jarayonida ochiq darslar va mentorlar ishtiroki mavjud. Bu yondashuv qaysi HR strategiyasini belgilaydi?",
    "options": [
      "Strategik HR boshqaruvi",
      "Operativ nazorat boshqaruvi",
      "Moliyaviy rag‘batlantirish strategiyasi",
      "Ma’muriy hujjatlashtirish yondashuvi"
    ],
    "answer": 0,
    "topicId": "m4t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Strategik HR boshqaruvi. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-027"
  },
  {
    "question": "Maktab direktori ish rejasini strategik, taktik va operatsion darajaga bo‘ladi. Ushbu yondashuv qaysi boshqaruv prinsipiga mos keladi?",
    "options": [
      "Vaqt va resurslarni boshqarish hamda rejalashtirish",
      "Ichki hujjatlar aylanishini tezlashtirish",
      "Tashkiliy nazoratni kuchaytirish",
      "Vazifalarni tasodifiy taqsimlash"
    ],
    "answer": 0,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan javob.",
    "id": "photo-028"
  },
  {
    "question": "Zamonaviy ta’lim tizimida CPD kasbiy rivojlanishning o‘rni to‘g‘ri ifodalangan javob variantini aniqlang.",
    "options": [
      "O‘qituvchiga o‘quvchilarning individual ehtiyojlariga mos metodlarni tanlash, muammolarni hal qilish va yangi yondashuvlarni amaliyotga joriy etish imkonini beradi",
      "O‘qituvchiga ko‘proq tashkiliy topshiriqlarni bajarish va pedagogik faoliyatni ma’muriy boshqarishga yo‘naltiradi",
      "O‘qituvchiga asosan hisobotlarni to‘ldirish va ichki nazorat talablariga moslashish bo‘yicha tajribani kuchaytiradi",
      "O‘qituvchiga dars jarayonida belgilangan mavzularni qayta tushuntirish va baholash natijalarini umumlashtirishga yordam beradi"
    ],
    "answer": 0,
    "topicId": "m3t3",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: O‘qituvchiga o‘quvchilarning individual ehtiyojlariga mos metodlarni tanlash, muammolarni hal qilish va yangi yondashuvlarni amaliyotga joriy etish imkonini beradi. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-031"
  },
  {
    "question": "Direktor choraklik metodik ishlar reja-tadbirlarini tuzdi, lekin u maktabning strategiyasi, ta’lim sifati, intizom va natijadorlik bilan uyg‘un emas. Bunda qaysi tamoyil buzilgan?",
    "options": [
      "Nazoratillik",
      "Tejamkorlik",
      "Izchillik",
      "Maqsadlilik"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan javob.",
    "id": "photo-032"
  },
  {
    "question": "Maktab direktoriga bitiruvchi sinf o‘quvchilarining yakuniy davlat attestatsiyasidan o‘tgan natijalari Excel dasturida taqdim etildi. Rahbar Excel dasturidan foydalanib, natijalarning o‘rtacha ko‘rsatkichini qanday aniqlaydi?",
    "options": [
      "Har bir natijani alohida qo‘shib, umumiy soniga bo‘lish uchun formulani qo‘lda yozadi va saqlaydi",
      "Sichqonchaning o‘ng tugmasini bosib, natijalar ustunini belgilaydi, “Glavnaya” menyusidagi “Avto summa” tugmasiga kiradi va u yerdan “Srednyaya”ni tanlaydi",
      "Natijalar ustunini belgilab, “Vstavka” menyusiga kiradi va diagramma orqali o‘rtacha qiymatni topadi",
      "Jadvalni saralab, eng yuqori va eng past qiymatlar orasidan o‘rta natijani tanlaydi"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan javob.",
    "id": "photo-033"
  },
  {
    "question": "Tashkilot direktori huquqiy jarayonlarda xatoliklarga yo‘l qo‘ymaslik, huquqiy qarorlar samaradorligini oshirish maqsadida rahbarlar uchun maxsus huquqiy kurslarda qatnashish, seminar va treninglarda muntazam ishtirok etishni rejalashtirdi. Bunda qaysi yo‘l uning huquqiy savodxonligi oshishiga bevosita xizmat qiladi?",
    "options": [
      "Boshqaruv topshiriqlarining ijro muddatini qisqartirish",
      "Hujjat aylanishi tartibini murakkablashtirish usuli",
      "Ichki nazorat hujjatlarini ko‘paytirish chorasi",
      "Malaka oshirish va qayta tayyorlash kurslari"
    ],
    "answer": 3,
    "topicId": "m5t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Malaka oshirish va qayta tayyorlash kurslari. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-037"
  },
  {
    "question": "Yangi baholash tizimida formativ baholash qanday maqsadda qo‘llaniladi?",
    "options": [
      "O‘quvchi xatosini aniqlab, uni tuzatishga yo‘naltirish uchun",
      "Choraklik natijalarni rasmiylashtirishni tezlashtirish uchun",
      "O‘quvchini yakuniy baholash natijasiga tayyorlash uchun",
      "O‘quvchilarni o‘zaro solishtirish va saralash uchun"
    ],
    "answer": 0,
    "topicId": "m2t2",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: O‘quvchi xatosini aniqlab, uni tuzatishga yo‘naltirish uchun. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-040"
  },
  {
    "question": "Maktabning loyiha asosida boshqaruv jarayoni bosqichlari to‘g‘ri ketma-ketligini aniqlang:\n1) Loyihaning vizyon va strategik maqsadlarga mosligini aniqlash\n2) Reja asosida bosqichma-bosqich amalga oshirish\n3) KPIlar orqali natijalarni baholash\n4) Resurslar, muddat va mas’ullarni belgilash\n5) Muvaffaqiyatli loyihani barqaror strategiyaga aylantirish",
    "options": [
      "1-4-2-3-5",
      "4-1-2-3-5",
      "1-2-4-3-5",
      "1-4-3-2-5"
    ],
    "answer": 0,
    "topicId": "m1t2",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-4-2-3-5. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-043"
  },
  {
    "question": "Missiya asosan qaysi savolga javob beradi?",
    "options": [
      "Biz qayerga erishmoqchimiz?",
      "Biz qachon natijaga chiqamiz?",
      "Biz qanday nazorat qilamiz?",
      "Biz nimaga mavjudmiz?"
    ],
    "answer": 3,
    "topicId": "m1t2",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Biz nimaga mavjudmiz?. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-046"
  },
  {
    "question": "Maktab barcha o‘quvchilarga bir xil topshiriq va bir xil baholash mezonini qo‘llash o‘rniga, individual ehtiyojlari va rivojlanish sur’atlarini hisobga olgan holda moslashtirilgan baholash tizimini joriy etdi. Bu inklyuziv ta’limning qaysi tamoyiliga mos keladi?",
    "options": [
      "Nazorat va saralashning kuchaytirilishi",
      "Ta’limdagi adolat va moslashuvchanlik",
      "Yagona standart va qat’iy tenglik",
      "Ta’lim jarayonini markazlashtirish"
    ],
    "answer": 1,
    "topicId": "m9t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Ta’limdagi adolat va moslashuvchanlik. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-047"
  },
  {
    "question": "Direktor ona tili darsini tahlil qilayotganda o‘qituvchining o‘quvchilardan rasmiy ariza yozishni talab qilib, uni real hayotiy vaziyatlar bilan bog‘lab tushuntirayotganini kuzatdi. Mazkur dars qaysi ta’lim yo‘nalishiga asoslangan?",
    "options": [
      "Kompetensiyaga yo‘naltirilganlikka",
      "Nazariy bilimni takrorlashga",
      "Ma’ruza asosidagi ta’limga",
      "Reproduktiv yondashuvga"
    ],
    "answer": 0,
    "topicId": "m2t2",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Kompetensiyaga yo‘naltirilganlikka. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-048"
  },
  {
    "question": "Ota-onalarning ta’lim jarayonida faol ishtirok etishi kerak bo‘lgan asosiy yondashuv qaysi?",
    "options": [
      "O‘quvchilarning ta’lim-tarbiyasini nazorat qilish",
      "Ta’lim mazmunini mustaqil ravishda belgilash",
      "Pedagoglarning ish yuklamasini taqsimlashga ta’sir ko‘rsatish",
      "Maktabning moliyaviy hujjatlarini yuritishda ishtirok etish"
    ],
    "answer": 0,
    "topicId": "m6t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: O‘quvchilarning ta’lim-tarbiyasini nazorat qilish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-052"
  },
  {
    "question": "Boshqaruv qarorini qabul qilish jarayonining to‘g‘ri ketma-ketligini aniqlang:\n1) Monitoring\n2) Qaror qabul qilish\n3) Teskari aloqa\n4) Tahlil",
    "options": [
      "4-1-2-3",
      "1-2-4-3",
      "1-4-2-3",
      "1-4-3-2"
    ],
    "answer": 2,
    "topicId": "m1t5",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-4-2-3. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-056"
  },
  {
    "question": "Akkreditatsiyaning asosiy mazmuni nimadan iborat?",
    "options": [
      "Moliyaviy hisobotlarning to‘g‘riligini tasdiqlashdan",
      "Ta’lim tashkilotining ichki hujjatlarini yangilashdan",
      "Davlat ta’lim talablariga mos kelishining e’tirof etilishidan",
      "Pedagoglarning malaka toifasini belgilashdan"
    ],
    "answer": 2,
    "topicId": "m2t4",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Davlat ta’lim talablariga mos kelishining e’tirof etilishidan. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-057"
  },
  {
    "question": "Maktab direktori yangi o‘quv yiliga tayyorgarlik ko‘rish uchun vaqtni boshqarish jarayonini tashkil qilishda qaysi ketma-ketlik to‘g‘ri hisoblanadi?",
    "options": [
      "Rejalashtirish, tahlil, nazorat, maqsad qo‘yish, amaliy o‘zlashtirish",
      "Nazorat, tahlil, rejalashtirish, maqsad qo‘yish, amaliy o‘zlashtirish",
      "Maqsad qo‘yish, tahlil, amaliy o‘zlashtirish, rejalashtirish, nazorat",
      "Tahlil, maqsad qo‘yish, rejalashtirish, amaliy o‘zlashtirish, nazorat"
    ],
    "answer": 3,
    "topicId": "m3t2",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Tahlil, maqsad qo‘yish, rejalashtirish, amaliy o‘zlashtirish, nazorat. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-059"
  },
  {
    "question": "Direktor o‘z ish kunining birinchi 90 daqiqasini strategik rejalashtirish va o‘qituvchilarni murabbiylik qilishga ajratdi, kutilmagan telefon qo‘ng‘iroqlari va majlislardan uzoq turdi. Ushbu faoliyat qaysi samaradorlik tamoyiliga mos keladi?",
    "options": [
      "Operativ boshqaruv tamoyili",
      "Chuqur ishlash tamoyili",
      "Teskari aloqa tamoyili",
      "Delegatsiya tamoyili"
    ],
    "answer": 1,
    "topicId": "m3t2",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Chuqur ishlash tamoyili. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-061"
  },
  {
    "question": "Moliyaviy qarorlar va xarajatlar bo‘yicha ma’lumotlar tizimli ravishda yuritilib, tekshiruv uchun ochiq holda saqlanadi. Bu qaysi tamoyilni ifodalaydi?",
    "options": [
      "Shaffoflik va hisobdorlik",
      "Operativ nazorat tizimi",
      "Tejamkorlik va samaradorlik",
      "Markazlashgan boshqaruv"
    ],
    "answer": 0,
    "topicId": "m10t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Shaffoflik va hisobdorlik. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-062"
  },
  {
    "question": "Moslashtiring:\n1) Ma’muriy maqsad\n2) Motivatsion maqsad\n3) Rivojlantirish maqsadi.\nA) Xodimning kasbiy ehtiyojlarini aniqlash va individual rivojlanish yo‘nalishini belgilash\nB) Lavozimga tayinlash, boshqa ishga o‘tkazish, shartnomani bekor qilish uchun asos yaratish\nC) Yuqori natijaga erishgan xodimlarni rag‘batlantirish orqali raqobat muhitini shakllantirish\nD) Xodim faoliyati natijalari bo‘yicha obyektiv ma’lumot berish va kamchiliklarni tushuntirish",
    "options": [
      "1-C, 2-A, 3-D",
      "1-A, 2-D, 3-B",
      "1-B, 2-A, 3-D",
      "1-B, 2-C, 3-A"
    ],
    "answer": 3,
    "topicId": "m4t4",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-B, 2-C, 3-A. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-064"
  },
  {
    "question": "Rahbar mas’uliyatining quyidagi jihatlari qanday ketma-ketlikda amalga oshiriladi?\n1) Xavf-xatarlarni tahlil qilish\n2) Xodimlarni o‘qitish\n3) Shaffoflik va monitoringni yo‘lga qo‘yish\n4) Tizimli chora-tadbirlar ishlab chiqish\n5) Qoidabuzarliklarga nisbatan chora belgilash",
    "options": [
      "1-4-2-3-5",
      "1-3-2-4-5",
      "4-1-2-3-5",
      "1-2-4-3-5"
    ],
    "answer": 0,
    "topicId": "m1t4",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-4-2-3-5. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-065"
  },
  {
    "question": "Kuzatuv kengashining asosiy vazifasi nimadan iborat?",
    "options": [
      "Maktabdagi barcha buyruqlarni mustaqil tasdiqlash",
      "Maktab faoliyatining shaffofligini ta’minlash",
      "O‘qituvchilarning kundalik dars jarayonini nazorat qilish",
      "O‘quvchilarning davomatini yuritish"
    ],
    "answer": 1,
    "topicId": "m6t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Maktab faoliyatining shaffofligini ta’minlash. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-067"
  },
  {
    "question": "Maktabda yangi baholash tizimi joriy etildi. O‘qituvchilar “nima o‘zgaradi?” degan savollarga javob ololmayapti. Mish-mishlar ko‘paydi va norozilik kuchaydi. Direktor qaysi muammoni birinchi navbatda bartaraf etishi kerak?",
    "options": [
      "Tashkiliy intizomning pasayishini",
      "Kommunikatsiya bo‘shlig‘ini",
      "Nazorat mexanizmlarining sustligini",
      "Me’yoriy hujjatlar yetishmasligini"
    ],
    "answer": 1,
    "topicId": "m8t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Kommunikatsiya bo‘shlig‘ini. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-068"
  },
  {
    "question": "Ma’muriy IIR boshqaruvi ustun bo‘lgan maktabda qanday xavf yuzaga kelishi mumkin?",
    "options": [
      "Vazifalarning tezroq bajarilishi",
      "Nazorat mexanizmlarining kuchayishi",
      "Rivojlanishning sekinlashuvi",
      "Hujjat aylanishining ortib borishi"
    ],
    "answer": 2,
    "topicId": "m4t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Rivojlanishning sekinlashuvi. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-069"
  },
  {
    "question": "Ma’muriy HR boshqaruvi ustun bo‘lgan maktabda qanday xavf yuzaga kelishi mumkin?",
    "options": [
      "Vazifalarning tezroq bajarilishi",
      "Rivojlanishning sekinlashuvi",
      "Nazorat mexanizmlarining kuchayishi",
      "Hujjat aylanishining ortib borishi"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan javob.",
    "id": "photo-070"
  },
  {
    "question": "Moslashtiring:\n1) Xususiy sektor va tadbirkorlar\n2) Xalqaro tashkilotlar\n3) Nodavlat tashkilotlar va ijtimoiy fondlar.\nA) Kasbiy ta’lim, amaliyot va ishga joylashuv imkoniyatlarini yaratish\nB) Zamonaviy ta’lim tajribasini joriy qilish\nC) Resurslar jalb qilish, grantlar va bolalarning ijodiy rivojlanishini qo‘llab-quvvatlash\nD) O‘quvchilar tarbiyasiga e’tiborni oshirish",
    "options": [
      "1-C, 2-A, 3-D",
      "1-A, 2-D, 3-B",
      "1-A, 2-B, 3-C",
      "1-B, 2-C, 3-D"
    ],
    "answer": 2,
    "topicId": "m6t2",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-A, 2-B, 3-C. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-073"
  },
  {
    "question": "Tarifikatsiya ro‘yxatlarini shakllantirish tartibi bosqichlarini to‘g‘ri ketma-ketlikda joylashtiring:\n1) Pedagogik kengash tomonidan dars soatlari setkasini ko‘rib chiqish\n2) Umumta’lim muassasalari uchun tayanch o‘quv rejasini ishlab chiqish\n3) Muassasada dars soatlari setkasini shakllantirish\n4) Ma’lumotlarni elektron dasturga kiritish\n5) Dars soatlarini qayta taqsimlashni belgilash",
    "options": [
      "2-3-1-5-4",
      "3-2-1-4-5",
      "2-1-3-5-4",
      "2-3-5-1-4"
    ],
    "answer": 0,
    "topicId": "m10t2",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 2-3-1-5-4. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-074"
  },
  {
    "question": "Sinfda muammoli o‘quvchi darsni buzmoqda, o‘qituvchi g‘azabini nazorat qilib, uni tinchlantirishga harakat qiladi va uning kichik ijobiy harakatlarini maqtaydi. Direktorga bunday o‘qituvchini tanlashda qaysi sifat eng muhim hisoblanadi?",
    "options": [
      "Ijtimoiy intellekt",
      "Kreativ intellekt",
      "Analitik intellekt",
      "Hissiy intellekt"
    ],
    "answer": 3,
    "topicId": "m8t2",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Hissiy intellekt. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-075"
  },
  {
    "question": "Qaysi holatda “5 nega?” usuli eng samarador hisoblanadi?",
    "options": [
      "Qarorlar tezkor ravishda qabul qilinayotganida",
      "Muammo takrorlanib kelayotganida",
      "Vazifa ijrosi muddatidan oldin bajarilganda",
      "Muammo bir martalik holatda yuz berganida"
    ],
    "answer": 1,
    "topicId": "m3t2",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Muammo takrorlanib kelayotganida. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-078"
  },
  {
    "question": "Til to‘sig‘i mavjud va ijtimoiy sharoiti murakkab bo‘lgan o‘quvchilar uchun maktab qo‘shimcha pedagogik yordam, moslashtirilgan topshiriqlar va tengdoshlar yordamini yo‘lga qo‘ydi. Ushbu choralar eng avvalo nimaga xizmat qiladi?",
    "options": [
      "Ta’limdan chetlashishning oldini olishga",
      "Dars jarayonida tartib-intizomni kuchaytirishga",
      "O‘quvchilarni alohida guruhlarga ajratishga",
      "Baholash natijalarini tezkor oshirishga"
    ],
    "answer": 0,
    "topicId": "m9t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Ta’limdan chetlashishning oldini olishga. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-079"
  },
  {
    "question": "OTM bilan memorandum imzolandi, turli kafedralar maktabda tadbirlar o‘tkazdi, ammo yil oxirida ta’lim sifati ko‘rsatkichlari pasaydi. Samaradorlikni oshirish uchun qaysi ketma-ketlik to‘g‘ri?\n1) Har bir hamkorlik uchun mas’ul shaxslar va muddatlarni belgilash\n2) Maqsad va samaradorlik ko‘rsatkichlarini qaytadan ko‘rib chiqish\n3) Hamkorlik natijalarini baholashni yo‘lga qo‘yish\n4) Jarayonni muvofiqlashtiruvchi uchrashuvlarni tizimli o‘tkazish\n5) Harakatni tadbirga emas, natijaga yo‘naltirish",
    "options": [
      "1-5-2-4-3",
      "1-2-4-5-3",
      "2-1-5-4-3",
      "2-5-1-4-3"
    ],
    "answer": 3,
    "topicId": "m6t2",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 2-5-1-4-3. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-080"
  },
  {
    "question": "Maktabda o‘quvchilar olimpiadalarda muntazam yuqori natijalarga erishmoqda, pedagoglar malakali, biroq ota-onalar va mahalla o‘rtasida maktab faoliyati yetarlicha ochiq emas. Rasmiy axborot tez-tez berilmaydi, ijtimoiy tarmoqlardagi sahifalar faolsiz. Natijada maktabning tashqi imiji ichki imkoniyatlariga mos kelmayapti. Maktab imijini yaxshilash uchun eng to‘g‘ri boshqaruv qarori qaysi?",
    "options": [
      "Faoliyatni strategik asosda yo‘lga qo‘yib, yutuqlar va jarayonlar haqida tezkor, tizimli va shaffof axborot berish orqali jamoatchilik bilan ishonchli muloqot o‘rnatish",
      "Asosiy e’tiborni ichki nazorat va hujjatlashtirishga qaratib, jamoatchilik bilan aloqani keyingi bosqichga qoldirish",
      "Olimpiada natijalarini ichki hisobotlarda saqlab, tashqi axborot berishni faqat rasmiy tadbirlar bilan cheklash",
      "Maktabning ijtimoiy tarmoqdagi sahifalarini vaqtincha yopib, faqat ota-onalar yig‘ilishlari orqali axborot berishni yo‘lga qo‘yish"
    ],
    "answer": 0,
    "topicId": "m1t6",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Faoliyatni strategik asosda yo‘lga qo‘yib, yutuqlar va jarayonlar haqida tezkor, tizimli va shaffof axborot berish orqali jamoatchilik bilan ishonchli muloqot o‘rnatish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-081"
  },
  {
    "question": "O‘zgarishlar borasida odamlar eng ko‘p qaysi omildan qo‘rqadi?",
    "options": [
      "Jamoa ichidagi raqobatning ortishidan",
      "Vazifalarning qayta taqsimlanishidan",
      "Noaniqlikdan va kelajakka ishonchsizlikdan",
      "Nazoratning vaqtincha kuchayishidan"
    ],
    "answer": 2,
    "topicId": "m8t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Noaniqlikdan va kelajakka ishonchsizlikdan. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-082"
  },
  {
    "question": "O‘qituvchi dars jarayonida o‘quvchilarni kichik guruhlarga bo‘lib, ularga muayyan muammo yuzasidan loyiha ishlab chiqish vazifasini berdi. O‘quvchilar tadqiqot olib borib, yechimlarni taqdim etdilar hamda o‘zaro fikr almashdilar. Jarayonda hamkorlik va mustaqil izlanish ustuvor bo‘ldi. Ushbu vaziyat qaysi yondashuvni ifodalaydi?",
    "options": [
      "Ma’ruza asosidagi yondashuv",
      "Nazorat va baholash tizimi",
      "Faol va interfaol metodlar",
      "Reproduktiv o‘qitish usuli"
    ],
    "answer": 2,
    "topicId": "m2t2",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Faol va interfaol metodlar. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-085"
  },
  {
    "question": "Ta’lim sifatini boshqarishda jarayonli yondashuv va dalillarga asoslangan boshqaruv tamoyillari qo‘llanilmagan. Harakatlar qaysi ketma-ketlikda amalga oshirilishi lozim?\n1) Muammolar asosida boshqaruv qarorlari va chora-tadbirlarni belgilash\n2) O‘quv natijalari bo‘yicha monitoring o‘tkazish\n3) Belgilangan choralar samaradorligini qayta o‘rganish\n4) Monitoring natijalarini tahlil qilish\n5) Ta’lim sifati indikatorlarini aniqlash",
    "options": [
      "2-4-5-1-3",
      "5-2-4-3-1",
      "2-5-4-1-3",
      "5-2-4-1-3"
    ],
    "answer": 3,
    "topicId": "m2t1",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 5-2-4-1-3. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-086"
  },
  {
    "question": "Maktabda faqat hujjat yuritish va ichki qoidalarga amal qilishga urg‘u berilib, o‘qituvchilarning rivojlanishiga e’tibor chetda qolmoqda. Bu holat qaysi muammoni ko‘rsatadi?",
    "options": [
      "Ichki nazorat mexanizmlarining sustligini",
      "Hujjatlar bilan ishlash madaniyatining pasayganini",
      "Tashkiliy intizomning ortib borayotganini",
      "Strategik yondashuvning yetishmasligini"
    ],
    "answer": 3,
    "topicId": "m4t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Strategik yondashuvning yetishmasligini. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-088"
  },
  {
    "question": "Moliyaviy xarajatni samarali tashkil etishda direktor resurslar oqimini qarorlar zanjiri asosida boshqaradi. Jarayonlarni to‘g‘ri ketma-ketlikda joylashtiring:\n1) Mablag‘ ajratish\n2) Ehtiyojni aniqlash\n3) Nazorat\n4) Reja tuzish\n5) Tahlil va takomillashtirish\n6) Xarid ijrosi",
    "options": [
      "2-4-1-6-3-5",
      "4-2-1-6-5-3",
      "2-1-4-6-3-5",
      "2-4-6-1-3-5"
    ],
    "answer": 0,
    "topicId": "m10t1",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 2-4-1-6-3-5. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-090"
  },
  {
    "question": "Maktab direktori o‘qituvchilar uchun uzluksiz malaka oshirish dasturini joriy etish va yetakchi o‘qituvchilarni kelajakdagi boshqaruv lavozimlariga tayyorlashni rejalashtirmoqda. Ushbu faoliyat qaysi yondashuvga mos keladi?",
    "options": [
      "Strategik inson resurslarini boshqarish",
      "Ma’muriy nazoratga asoslangan boshqaruv",
      "Operativ vazifalarni taqsimlash yondashuvi",
      "Moliyaviy rag‘batlantirishga ustuvorlik berish"
    ],
    "answer": 0,
    "topicId": "m4t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Strategik inson resurslarini boshqarish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-091"
  },
  {
    "question": "Maktab sport zali ta’miri uchun ajratilgan mablag‘ smetaga muvofiq sarflandi, shartnomalar rasmiylashtirildi, uzoq muddatli foydali taklif tanlandi va manfaatlar to‘qnashuvi oldindan bartaraf etildi. Ushbu holatda moliyaviy boshqaruvga qo‘yilgan qaysi yondashuv eng to‘liq aks etgan?",
    "options": [
      "Moliyaviy nazoratning joriy hujjatlar bilan cheklangan yondashuvi",
      "Moliyaviy boshqaruvning asosiy tamoyillariga asoslangan yondashuv",
      "Xarajatlarni kamaytirishga ustuvor ahamiyat berilgan amaliy yondashuv",
      "Mablag‘lardan foydalanishda qisqa muddatli natijaga qaratilgan yondashuv"
    ],
    "answer": 1,
    "topicId": "m10t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Moliyaviy boshqaruvning asosiy tamoyillariga asoslangan yondashuv. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-092"
  },
  {
    "question": "O‘zgarishga qarshilik qilayotgan xodimni “muammo” manbai emas, signal deb ko‘rish direktor uchun nimani anglatadi?",
    "options": [
      "Jamoa ichidagi vaqtinchalik kelishmovchilikni yumshatishni",
      "Xodim faoliyatidagi ayrim kamchiliklarni alohida nazoratga olishni",
      "Tizim darajasidagi muammoni chuqurroq ko‘ra bilishni",
      "O‘zgarish jarayonida shaxsiy manfaatlarni ustun qo‘yishni"
    ],
    "answer": 2,
    "topicId": "m8t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Tizim darajasidagi muammoni chuqurroq ko‘ra bilishni. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-093"
  },
  {
    "question": "Direktor o'quvchining o'zlashtirishdagi qiyinchiligini faqat \"bola sust\" degan fikr bilan izohlash o'rniga dars metodikasi, sinf muhiti va ta'lim sharoitlarini ham tahlil qilishni topshirdi. Bu yondashuv inklyuziv ta'limning qaysi jihatini aks ettiradi?",
    "options": [
      "O'quvchilarni qobiliyatiga qarab guruhlash samaradorligini",
      "Dars natijalarini baholash mezonlarini qayta ko'rib chiqishni",
      "Ta'lim jarayonida individual yondashuvni kuchaytirish zarurligini",
      "Ta'limdagi cheklovlar talqinining o'zgarishini"
    ],
    "answer": 3,
    "topicId": "m9t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Ta'limdagi cheklovlar talqinining o'zgarishini. Manba: Test_savollari_Menejerlik (4).docx.",
    "id": "photo-094"
  },
  {
    "question": "Tashkilot rahbari buyruq va farmoyishlarni qonuniy asosda rasmiylashtirishni, hujjatlar bilan ishlash madaniyatini rivojlantirishni maqsad qilmoqda. Amaliy-huquqiy tahlil, hujjatlarni tekshirish va takomillashtirish ishlarini yo‘lga qo‘ymoqda. Bunda qaysi yo‘l uning huquqiy savodxonligini bevosita mustahkamlaydi?",
    "options": [
      "Amaliy huquqiy ko‘nikmalarni shakllantirish",
      "Hujjatlar aylanishi tezligini oshirish",
      "Tashkiliy nazorat mexanizmlarini kuchaytirish",
      "Boshqaruv topshiriqlarining ijro muddatlarini qisqartirish"
    ],
    "answer": 0,
    "topicId": "m5t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Amaliy huquqiy ko‘nikmalarni shakllantirish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-096"
  },
  {
    "question": "Qaysi davlatda aniqlangan muammolar shaxsga emas, tizimga bog‘lanadi?",
    "options": [
      "Yaponiya",
      "Singapur",
      "Amerika",
      "Finlandiya"
    ],
    "answer": 0,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan javob.",
    "id": "photo-111"
  },
  {
    "question": "Maktab innovatsion dars metodlarini sinovi boshlanmoqda. Direktor jamoani bir maqsad atrofida birlashtirib, yangilikni qabul qilish muhitini yaratmoqchi. Ushbu holat qaysi tamoyilga mos keladi?",
    "options": [
      "Maktab vizyonini jamoaga tushuntirib, yangiliklarni sinovdan o'tkazish uchun sharoit yaratish",
      "Darslarga aralashmasdan, o'quvchilarga mustaqil rivojlanish va erkinlik berish",
      "Jamoaga yangilikni qabul qilish maktabning jamiyat oldidagi asosiy vazifasi ekanligini tushuntirish",
      "Barcha o'quvchilarga qulay dars uslubini belgilab, yagona andozani joriy etish"
    ],
    "answer": 0,
    "topicId": "m3t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Maktab vizyonini jamoaga tushuntirib, yangiliklarni sinovdan o'tkazish uchun sharoit yaratish. Manba: Test_savollari_Menejerlik (4).docx.",
    "id": "photo-113"
  },
  {
    "question": "Texnologik evolutsiyaning gipotetik bosqichida sun’iy tizimlar o‘z-o‘zini avtonom tarzda qayta loyihalash va siklik ravishda takomillashtirish qobiliyatiga ega bo‘ladi. Bu jarayon global miqyosda kognitiv portlashni keltirib chiqarishi hamda insoniyat boshqaruvi va nazorat mexanizmlarining butkul yo‘qolishi xavfini yuzaga keltiradi. Ushbu prognozlarda qayd etilgan, inson nazoratidan tashqaridagi avtonom evolutsion tizim konsepsiyasi qaysi atama bilan ifodalanadi?",
    "options": [
      "Tor SI (Narrow AI)",
      "Super SI (Super AI)",
      "Neyro SI (Neuro AI)",
      "Umumiy SI (AGI)"
    ],
    "answer": 1,
    "topicId": "m7t2",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Super SI (Super AI). Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-116"
  },
  {
    "question": "Google akkauntdagi dasturlar:\n1) Google Slides\n2) Google Keep\n3) Google Sheets. Vazifalar:\nA) Rasm, diagramma, chizmalar va sxemalar yaratish uchun onlayn grafik vosita\nB) Jadval va ma’lumotlar bilan ishlash uchun elektron jadval (spreadsheet) dasturi\nC) Tezkor eslatmalar, ro‘yxatlar va g‘oyalarni saqlash uchun ilova\nD) Taqdimotlarni yaratish va ko‘rsatish uchun dastur",
    "options": [
      "1-D, 2-C, 3-B",
      "1-D, 2-C, 3-A",
      "1-C, 2-A, 3-B",
      "1-C, 2-D, 3-A"
    ],
    "answer": 0,
    "topicId": "m7t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: 1-D, 2-C, 3-B. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-120"
  },
  {
    "question": "Maktab direktori dars jarayonlarida o'qituvchi va o'quvchilarning darslikdagi mavzularni vizual media shakliga o'tkazish, ularni qiziqarli uslubda talqin etish va yangi raqamli mahsulotlar yaratish faoliyatini tahlil qildi. Ushbu yondashuv o'qituvchilarda o'quv materiallarini ijodiy anglash darajasini ko'rsatuvchi eng samarali mezon sifatida baholandi. Shu metodik tahlilda o'qituvchilarning axborotni o'ziga xos tarzda qayta ishlashi va taqdim etishi orqali namoyon bo'ladigan qaysi ko'nikmaning ta'limiy qiymati asoslab berilgan?",
    "options": [
      "Intellektual ko'nikmalar",
      "Pedagogik tahlil va prognoz",
      "Estetik va kreativ ko'nikmalar",
      "Innovatsion pedagogik monitoring"
    ],
    "answer": 2,
    "topicId": "m6t3",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Estetik va kreativ ko'nikmalar. Manba: Test_savollari_Menejerlik (4).docx.",
    "id": "photo-122"
  },
  {
    "question": "Ijtimoiy tarmoqlarda maktab reytingini tanqid qiluvchi va vizual xabar tarqaldi. Direktor ehtirosga berilmasdan, axborot manbasini, ushbu ma'lumotning vizual haqiqiyligini va uning ortidagi maqsadni tahlil qilib, asossiz qaror qabul qilishdan saqlandi. Ushbu vaziyatda rahbar samarali boshqaruv qaroriga kelishda qaysi ko'nikmasini namoyon etdi?",
    "options": [
      "Pedagogik tahlil",
      "Axborot gigiyenasi",
      "Kiberxavfsizlik",
      "Mediasavodxonlik"
    ],
    "answer": 3,
    "topicId": "m6t3",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Mediasavodxonlik. Manba: Test_savollari_Menejerlik (4).docx.",
    "id": "photo-124"
  },
  {
    "question": "Maktabda yangi ish boshlagan o'qituvchilar birinchi yil ichida yuqori darajada ishni tark etmoqda. Tahlil shuni ko'rsatdiki, ularga yuklama darhol to'liq berilgan va yetarli metodik yordam tashkil etilmagan. Savol: Quyidagi choralardan qaysi biri ushbu muammoni eng samarali bartaraf etadi?",
    "options": [
      "Yuklamani bosqichli oshirish va mentor biriktirish",
      "Yuklamani kamaytirish va nazoratni kuchaytirish",
      "Hisobotni kamaytirish va talabni soddalashtirish",
      "Dars kuzatuvini oshirish va baholashni qat'iylashtirish"
    ],
    "answer": 0,
    "topicId": "m4t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Yuklamani bosqichli oshirish va mentor biriktirish. Manba: Test_savollari_Menejerlik (4).docx.",
    "id": "photo-127"
  },
  {
    "question": "Maktab rahbari har bir pedagogni KPI asosida baholashni xohlaydi. Agar maqsad o'quvchilarning ta'lim darajasini oshirish va sifat ko'rsatkichlarini monitoring qilish bo'lsa, qaysi ko'rsatkich asosiy hisoblanadi?",
    "options": [
      "Boshqaruv faoliyati",
      "Professional rivojlanish",
      "O'quv natijalari indikatori",
      "Ilmiy-metodik faollik"
    ],
    "answer": 2,
    "topicId": "m4t4",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: O'quv natijalari indikatori. Manba: Test_savollari_Menejerlik (4).docx.",
    "id": "photo-135"
  },
  {
    "question": "Quyidagilardan qaysilari ta’lim xizmatlari sifatini ta’minlash yo‘llari sifatida ko‘rsatilgan?\nA) Baholash natijalarini yakuniy nazorat bilan umumlashtirib tahlil qilish\nB) O‘qituvchilarning kasbiy rivojlanishi va metodik hamkorligini yo‘lga qo‘yish\nC) O‘quv dasturi, dars ishlanmalari va baholash mezonlarining uyg‘unligini ta’minlash\nD) Xavfsiz va sog‘lom psixologik muhitni shakllantirish\nE) O‘quvchi va ota-onalar bilan muntazam teskari aloqa o‘rnatish",
    "options": [
      "B, C, D, E",
      "A, B, D, E",
      "A, C, D, E",
      "A, B, C, D"
    ],
    "answer": 0,
    "topicId": "m10t4",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: B, C, D, E. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-138"
  },
  {
    "question": "Maktabda moliyaviy ehtiyojlar ko‘p, ammo rejalashtirishda barcha xarajatlar bir qatorda ko‘rildi. Natijada zarur to‘lovlar bilan ta’lim sifatiga ta’sir qiluvchi sarflar o‘rtasidagi ustuvorlik chalkashdi. Bu holatda qaysi yondashuv yetarli ishlamagan?",
    "options": [
      "Xarajatlarni majburiylik va natijadorlik bo‘yicha ajratish yondashuvi",
      "Xarajatlarni hujjat va to‘lov asosiga qarab guruhlash yondashuvi",
      "Xarajatlarni smeta va shtat birligiga qarab biriktirish yondashuvi",
      "Xarajatlarni reja va ijro muddatiga qarab taqsimlash yondashuvi"
    ],
    "answer": 0,
    "topicId": "m10t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Xarajatlarni majburiylik va natijadorlik bo‘yicha ajratish yondashuvi. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-140"
  },
  {
    "question": "Boshqaruv qarorlarini qabul qilish va qarorlarning bajarilishini tashkil etish bosqichlarining to‘g‘ri ketma-ketligini aniqlang:\n1) Mezonlarini tanlash\n2) Vaziyatni tahlil qilish\n3) Muammoni aniqlash\n4) Muqobil variantlarni tanlash\n5) Muqobil variantlarni aniqlash",
    "options": [
      "2,1,4,3,5",
      "3,1,2,5,4",
      "1,2,3,4,5",
      "2,3,1,5,4"
    ],
    "answer": 3,
    "topicId": "m1t5",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 2,3,1,5,4. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-142"
  },
  {
    "question": "Homiylik mablag‘larini jalb qilish jarayonida qaysi bosqich moliyaviy shaffoflik va javobgarlikni mustahkamlashga xizmat qiladi?",
    "options": [
      "Homiy bilan muzokara va uchrashuvlar tashkil etish majburiyatlarini belgilash",
      "Shartnoma tuzish hamda hisobot berish majburiyatlarini belgilash",
      "Maktab ehtiyojlari va muammolarini tahlil qilish majburiyatlarini belgilash",
      "Loyiha taklifini mazmunan asoslab ishlab chiqish majburiyatlarini belgilash"
    ],
    "answer": 1,
    "topicId": "m10t3",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Shartnoma tuzish hamda hisobot berish majburiyatlarini belgilash. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-143"
  },
  {
    "question": "Maktab direktori yangi o‘quv yili uchun rivojlanish dasturini ishlab chiqmoqda. U “Dalilga asoslangan boshqaruv” tamoyiliga tayanib, shaxsiy taxminlarga tayanmaslik va muassasasidagi muhit hamda resurslar holatini aniq o‘lchanadigan ko‘rsatkichlar asosida xolis baholashni maqsad qilmoqda. Monitoring jarayonida direktor birinchi navbatda qaysi ko‘rsatkichlar bazasiga tayanishi lozim?",
    "options": [
      "Darslar ijrosi va sifatli o‘qitish jarayonini baholashning mezonliligi va xolisligi",
      "O‘quvchilarning davomiy dinamikasi, metodik ta’minot monitorinqi",
      "Yuqori tashkilotlardan kelgan buyruqlar va xatlarning o‘z vaqtida ijro etilishi",
      "O‘quvchilarning o‘quv rejalari va yutuqlarining ko‘pligi"
    ],
    "answer": 1,
    "topicId": "m2t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: O‘quvchilarning davomiy dinamikasi, metodik ta’minot monitorinqi. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-146"
  },
  {
    "question": "Ingliz tili o‘qituvchisi zamonaviy pedagogik texnologiyalar bo‘yicha uzoq muddatli malaka oshirish kursini tamomladi. Kursdan qaytgach, u o‘rgangan Project-based learning metodini o‘z darslariga tatbiq etdi. Maktab ma’muriyati o‘qituvchi faoliyatini KPI tizimi asosida baholashda ushbu kursning qaysi komponentiga e’tibor qaratishi lozim?",
    "options": [
      "Ilmiy-metodik faoliyat",
      "Reflektiv tahlil bloki",
      "O‘quv natijalari indikatori",
      "Professional rivojlanish"
    ],
    "answer": 3,
    "topicId": "m3t3",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Professional rivojlanish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-147"
  },
  {
    "question": "Maktabning 6-sinfida bullingga o‘xshash holat kuzatildi. Direktor quyidagi “tezkor choralar rejasi”ni shakllantirdi:\nA) Sinfda hamma ishtirokida jabrlanuvchini gapirtirib, muhokama o‘tkazish\nB) Xabarni yozma qayd etish, dalillarni maxfiy saqlash\nC) Jabrlanuvchini xavfsiz muhitga olish, tanaffuslarda nazoratni kuchaytirish\nD) Ota-onalar Telegram guruhida vaziyatni to‘liq bayon qilib, murojaat qoldirish\nE) Psixologni jalb qilib, risk belgilarini baholash va profilaktik trening tashkil etish\nF) Holatni “bir martalik” deb baholab, rasmiy hujjatlashtirmasdan qoldirish. Qaysi bandlar bola xavfsizligi va farovonligini ta’minlash tamoyillariga mos?",
    "options": [
      "B, C, E",
      "A, D, F",
      "A, B, C",
      "A, C, D"
    ],
    "answer": 0,
    "topicId": "m2t5",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: B, C, E. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-148"
  },
  {
    "question": "Maktab direktori o'quv-tarbiya jarayonini yaxshilash maqsadida ichki nazorat va monitoringni yo'lga qo'ydi, o'zining barcha ma'muriy qarorlarini amaldagi qonunchilik talablariga asosli ravishda muvofiqlashtirdi. Buning natijasida hodimlarning mas'uliyati keskin yuksaldi, tartibsiz xatti-harakatlar cheklandi va rahbarlik faoliyati tizimli qilindi. Ushbu vaziyat maktab hayotida qaysi omillarning amaliy ta'sirini yaxshilashni ifodalaydi?",
    "options": [
      "Maktab rahbarining normativ-huquqiy hujjatlar bilan ishlashdagi vazifalari",
      "Maktab boshqaruvini tartibga soluvchi asosiy normativ-huquqiy hujjatlar",
      "Normativ-huquqiy hujjatlarning nazariy tushunchasi va ahamiyati",
      "Boshqaruv samaradorligini oshirishda normativ-huquqiy hujjatlarning roli"
    ],
    "answer": 3,
    "topicId": "m5t2",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Boshqaruv samaradorligini oshirishda normativ-huquqiy hujjatlarning roli. Manba: Test_savollari_Menejerlik (4).docx.",
    "id": "photo-150"
  },
  {
    "question": "Xalqaro baholash dasturlarining o‘ziga xos xususiyatlaridan kelib chiqib, o‘quvchilarning maktab dasturi doirasida o‘zlashtirgan akademik bilimlarini xalqaro miqyosda qiyosiy tahlil qiluvchi tadqiqotni aniqlang.",
    "options": [
      "PISA tadqiqoti",
      "TALIS tadqiqoti",
      "TIMSS tadqiqoti",
      "PIRLS tadqiqoti"
    ],
    "answer": 2,
    "topicId": "m2t4",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: TIMSS tadqiqoti. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-151"
  },
  {
    "question": "Temperament turlarini xulq-atvor xususiyatlari va kamchiliklari bilan moslashtiring:\n1) Haddan tashqari optimizm sababli jiddiy narsalarni yetarlicha jiddiy qabul qilmaslik, beparvolik\n2) G‘azablanishga moyillik, hissiy reaksiyalarni boshqarishda qiyinchilik\n3) Ortiqcha xavotirli bo‘lish, noaniqlikdan qo‘rqish. Temperament turlari:\nA) Xolerik\nB) Sangvinik\nC) Flegmatik\nD) Melanxolik",
    "options": [
      "1-C, 2-D, 3-B",
      "1-B, 2-A, 3-D",
      "1-D, 2-B, 3-C",
      "1-B, 2-C, 3-A"
    ],
    "answer": 1,
    "topicId": "m1t3",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-B, 2-A, 3-D. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-152"
  },
  {
    "question": "Tushunchalarni ta’riflari bilan moslashtiring:\n1) Moslashuvchanlik\n2) O‘zgarish.\nA) Jarayon, u tadbir yoki hodisa emas; innovatsiya o‘z-o‘zidan yakunlanmaydi va inqirozga uchragan tashabbusning aksi sifatida qaraladi\nB) Tashkiliy tuzilmani tubdan isloh qilish, lavozim yo‘riqnomalarini majburiy yangilash va krizis davrida qat’iy ma’muriy nazorat o‘rnatish choralari majmuasi\nC) O‘zgarish jarayoniga va uni joriy etish harakatiga munosabat; moslashuvchanlik holati yagona emas",
    "options": [
      "1-A, 2-C",
      "1-B, 2-C",
      "1-C, 2-A",
      "1-A, 2-B"
    ],
    "answer": 2,
    "topicId": "m8t1",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-C, 2-A. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-154"
  },
  {
    "question": "Kasb tushunchasining mazmuniy chegaralariga eng mos keluvchi faoliyat tavsifi qaysi variantda ifodalangan?",
    "options": [
      "Ijtimoiy ehtiyojlardan mustaqil holda amalga oshiriladigan erkin mashg‘ulot faoliyati",
      "Muayyan tayyorgarlik talab qilmaydigan va vaqtinchalik daromadga yo‘naltiruvchi faoliyat",
      "Me’yoriy asosga ega bo‘lgan, maxsus tayyorgarlikni talab etuvchi va barqaror natija beruvchi faoliyat",
      "Shaxsning individual xohishlariga tayangan holda ixtiyoriy tarzda bajariluvchi faoliyat"
    ],
    "answer": 2,
    "topicId": "m2t3",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Me’yoriy asosga ega bo‘lgan, maxsus tayyorgarlikni talab etuvchi va barqaror natija beruvchi faoliyat. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-158"
  },
  {
    "question": "Maktabda tashqi talablar va ichki ehtiyojlar tez o‘zgarayotgan bir paytda rahbar ilgari belgilangan ish usullarini qayta ko‘rib chiqib, yangi sharoitga mos qarorlar qabul qildi. Bu holat nimani anglatadi?",
    "options": [
      "Nazoratlilik",
      "Rejalilik",
      "Barqarorlik",
      "Moslashuvchanlik"
    ],
    "answer": 3,
    "topicId": "m3t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Moslashuvchanlik. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-159"
  },
  {
    "question": "Maktab direktori muassasasining besh yillik rivojlanish strategiyasini ishlab chiqishni boshladi. U jamoa bilan birgalikda kuchli va kuchsiz tomonlari, tashqi imkoniyatlar hamda xavf-xatarni atroflicha o‘rganib chiqdi. Mazkur tahlillar natijasida eng muhim muammolar va rivojlanish nuqsonlari aniqlandi. Strategik rejalashtirishning ushbu jarayoni qaysi bosqichga mos keladi?",
    "options": [
      "Strategik maqsad va yo‘nalishlarni belgilash",
      "Rivojlanish uchun ustuvorlikni tanlash",
      "Boshlang‘ich tahlil, real holatni o‘rganish",
      "Ustuvor yo‘nalishlarni guruhlarga ajratish"
    ],
    "answer": 2,
    "topicId": "m1t2",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Boshlang‘ich tahlil, real holatni o‘rganish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-160"
  },
  {
    "question": "Matematika fanidan o‘quvchilarning o‘zlashtirish ko‘rsatkichlari solishtirish orqali sust ekani aniqlandi. Agarda zaruriy profilaktik choralar ko‘rilmasa, ushbu salbiy holat kelgusi o‘quv yilida ham takrorlanishi mumkinligi xulosa qilindi. Ushbu vaziyatda kelgusi o‘quv yili tendensiyasini va ehtimoliy natijalarni oldindan baholash faoliyatida eng avvalo qaysi boshqaruv/tahlil usuli namoyon bo‘ladi?",
    "options": [
      "Yakuniy tahlil",
      "Prognozlash",
      "Solishtirma tahlil",
      "Statistik tahlil"
    ],
    "answer": 1,
    "topicId": "m2t2",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Prognozlash. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-162"
  },
  {
    "question": "Reintegratsiya tushunchasiga berilgan eng to‘g‘ri ta’rifni aniqlang.",
    "options": [
      "Alohida ehtiyojli o‘quvchining umumta’lim maktabi muhitiga va sinf jamoasiga qo‘shilishi",
      "Muayyan sabablarga ko‘ra ta’limdan uzilib qolgan o‘quvchining akademik bilimlardagi bo‘shliqlarini to‘ldirish va qayta attestatsiyadan o‘tkazish jarayoni",
      "Sog‘lig‘ida nuqsoni bor o‘quvchini vaqtinchalik masofaviy ta’lim shakldan uyda ta’lim olish tizimiga o‘tkazish va moslashtirish",
      "Uzoq muddatli davolanishdan so‘ng o‘quvchining asosiy ta’lim muhitiga, ijtimoiy hayotga va tengdoshlar jamoasiga bosqichma-bosqich qaytishi"
    ],
    "answer": 3,
    "topicId": "m9t3",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Uzoq muddatli davolanishdan so‘ng o‘quvchining asosiy ta’lim muhitiga, ijtimoiy hayotga va tengdoshlar jamoasiga bosqichma-bosqich qaytishi. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-168"
  },
  {
    "question": "Past o‘zlashtirish sabablarini diagnostika qilish yo‘nalishlarini ta’riflari bilan moslashtiring:\n1) Kognitiv to‘siqlar\n2) Psixologik muhit\n3) Metodik xatolar.\nA) O‘qituvchi tushuntirish usuli o‘quvchining qabul qilish xususiyatiga mos kelmasligi natijasida mavzu yetarli o‘zlashtirilmaydi\nB) O‘quvchilarning past natijasi ortida nosog‘lom muhit, tazyiq yoki salbiy ijtimoiy omillar yotadi\nC) Past baholarning asosiy sababi sifatida avvalgi bosqichlarda mavzular o‘rtasida bilim uzilishi va bo‘shliqlar paydo bo‘lgan bo‘ladi\nD) O‘quvchilar davomat ko‘rsatkichlari asosida umumiy noto‘g‘ri xulosa chiqarilib, intizomiy choralar qo‘llanilmaydi",
    "options": [
      "1-A, 2-C, 3-B",
      "1-B, 2-A, 3-D",
      "1-C, 2-B, 3-A",
      "1-D, 2-B, 3-C"
    ],
    "answer": 2,
    "topicId": "m2t2",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-C, 2-B, 3-A. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-172"
  },
  {
    "question": "Maktab direktori iqtidorli, ammo moddiy imkoniyati cheklangan oila farzandiga nufuzli oliygohga kirishi uchun maxsus tayyorgarlik kurslariga qatnashishiga ko‘maklashdi. Natijada o‘quvchi talaba bo‘lib, o‘zining ijtimoiy mavqeini yaxshilash imkoniyatiga ega bo‘ldi. Ushbu jarayonda ta’limning qaysi funksiyasi namoyon bo‘lmoqda?",
    "options": [
      "Ta’limdagi adolat va moslashuvchanlik",
      "Ijtimoiy moslashuv funksiyasi",
      "Ijtimoiy inklyuziya funksiyasi",
      "Ijtimoiy lift funksiyasi"
    ],
    "answer": 3,
    "topicId": "m9t1",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Ijtimoiy lift funksiyasi. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-173"
  },
  {
    "question": "Sun’iy intellektga asoslangan vizualizatsiya va grafik yaratish vositalari hamda ularning o‘ziga xos xususiyatlarini to‘g‘ri moslashtiring:\n1) Midjourney\n2) Napkin AI.\nA) San-Fransisko (AQSh) — yuqori sifatli fotorealistik va badiiy tasvirlar, murakkab rang-barang dizaynlar taqdim etuvchi, pullik obuna talab qiluvchi platforma\nB) Kaliforniya (AQSh) — avtomatik ravishda diagramma, sxema va infografikalar yaratib, matnli g‘oyalarni vizual shaklga o‘tkazuvchi platforma\nC) Nyu-York (AQSh) — matnlarni avtomatik ravishda ko‘p tilli audio va videolarga o‘giruvchi platforma",
    "options": [
      "1-A, 2-C",
      "1-A, 2-B",
      "1-B, 2-A",
      "1-C, 2-B"
    ],
    "answer": 1,
    "topicId": "m7t2",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-A, 2-B. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-174"
  },
  {
    "question": "Maktabda yangi elektron jurnal tizimini joriy etish jarayonida ikki nafar tajribali o‘qituvchi o‘rtasida kelishmovchilik yuzaga keldi. Maktab direktori vaziyatni chuqur o‘rganmasdan turib, yig‘ilishda har ikki tomonni bir vaqtning o‘zida muhokamaga chaqirdi va zudlik bilan murosaga kelishni talab qildi. Natijada tomonlar o‘z pozitsiyalarida qoldi, konflikt yanada kuchaydi. Mazkur vaziyatda konfliktni samarali hal etish uchun maktab rahbari harakatlarni qaysi ketma-ketlikda amalga oshirishi lozim edi?\n1) Muqobil yechimlarni belgilash\n2) Holat bo‘yicha faktlarni aniqlash\n3) Tomonlarni tinglash\n4) Kelishuvga erishish va monitoring",
    "options": [
      "3-2-1-4",
      "2-1-3-4",
      "2-3-1-4",
      "3-1-2-4"
    ],
    "answer": 2,
    "topicId": "m8t2",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 2-3-1-4. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-178"
  },
  {
    "question": "Maktabning strategik boshqaruvida qo‘llaniladigan tahlil va boshqaruv vositalarini to‘g‘ri tarifi bilan moslashtiring:\n1) SWOT\n2) PEST\n3) SMART.\nA) Ta’lim muassasasi faoliyatiga ta’sir etuvchi siyosiy, iqtisodiy, ijtimoiy va texnologik omillarni tahlil qilish usuli\nB) Maktabning kuchli va zaif tomonlari, tashqi imkoniyat va xavf-xatarlarni aniqlashga xizmat qiluvchi tahlil modeli\nC) Maqsadlarni aniq, o‘lchovli, erishish mumkin, muhim va vaqt bilan bog‘langan holda belgilash mezonlari majmui\nD) Rahbar faoliyati va mavjud infratuzilma resurslarini taqsimlash va ko‘rsatkichlarini baholash mezoni",
    "options": [
      "1-B, 2-A, 3-C",
      "1-C, 2-A, 3-B",
      "1-D, 2-B, 3-A",
      "1-B, 2-D, 3-A"
    ],
    "answer": 0,
    "topicId": "m1t2",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-B, 2-A, 3-C. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-182"
  },
  {
    "question": "O‘quvchilarning alohida toifalari va ularga xos bo‘lgan pedagogik-psixologik xususiyatlarni to‘g‘ri moslashtiring:\n1) Til to‘sig‘i mavjud bolalar\n2) Iqtidorli va intellektual salohiyatli bolalar\n3) Deviant xulqli bolalar.\nA) Davlat tilini yetarli darajada bilmaslik, soddalashtirilgan tushuntirish va qo‘shimcha til ko‘maklariga muhtojlik\nB) Mustaqil va tanqidiy fikrlash ko‘nikmasi yuqori, tez o‘zlashtiruvchi, ammo moslashuvchanlikda alohida yondashuv talab etilishi\nC) Ijtimoiy-axloqiy va huquqiy me’yorlardan chetga chiqish, profilaktik hamda psixologik qo‘llab-quvvatlashga ehtiyojdorlik",
    "options": [
      "1-B, 2-A, 3-C",
      "1-A, 2-B, 3-C",
      "1-C, 2-B, 3-A",
      "1-A, 2-C, 3-B"
    ],
    "answer": 1,
    "topicId": "m9t2",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-A, 2-B, 3-C. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-184"
  },
  {
    "question": "Maktab rahbari ta’lim sifatini oshirish maqsadida o‘quvchilarning fanlardan o‘zlashtirish ko‘rsatkichlarini yaxshilash bo‘yicha yangi qaror qabul qildi. Qarorga ko‘ra, fan o‘qituvchilari uchun qo‘shimcha metodik seminarlar tashkil etildi, ichki monitoring tizimi yo‘lga qo‘yildi va har oy yakunida hisobotlar olinadigan bo‘ldi. Belgilangan muddat davomida barcha rejalashtirilgan tadbirlar amalga oshirildi. Nazorat jarayonida ayrim kamchiliklar aniqlanib, ish rejalariga tegishli tuzatishlar kiritildi. O‘quv yili yakunida rahbar erishilgan natijalarni dastlabki maqsadlar bilan solishtirdi. Natijalar asosida qabul qilingan qarorning samaradorligi va ta’sir darajasi aniqlandi. Rahbar tomonidan amalga oshirilgan boshqaruv bosqichi qaysi javobda to‘g‘ri ko‘rsatilgan?",
    "options": [
      "Qaror ijrosini ta’minlash",
      "Qarorni baholash",
      "Qaror bajarilishini kuzatish",
      "Tuzatishlar kiritish"
    ],
    "answer": 1,
    "topicId": "m1t5",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Qarorni baholash. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-185"
  },
  {
    "question": "Pulli ta’lim xizmatlarini tashkil etish tartibida quyidagi bosqichlar mavjud. Ularni to‘g‘ri ketma-ketlikda joylashtiring:\n1) Narxni asoslash\n2) Buyruq va nizom tayyorlash\n3) Alohida hisob raqam yuritish\n4) Shartnoma va kvitansiya joriy etish",
    "options": [
      "2-3-1-4",
      "1-2-4-3",
      "1-2-3-4",
      "2-1-4-3"
    ],
    "answer": 3,
    "topicId": "m10t4",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 2-1-4-3. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-186"
  },
  {
    "question": "Maktab hisob raqamida yetarli mablag‘ bo‘lishiga qaramay, direktor tomonidan imzolangan to‘lov topshiriqnomasi yuqori turuvchi moliya organi tomonidan rad etildi. Sababi, amalga oshirilgan xarajat tasdiqlangan smeta bandida ko‘rsatilmagan va tegishli dalolatnomalar bilan asoslanmaganligi edi. Ushbu holatda rahbar qaysi tizimli xavf nuqtasiga e’tibor bermagan?",
    "options": [
      "Korrupsiyaviy risk",
      "Moddiy aktivlar riski",
      "Me’yoriy-muvofiqlik riski",
      "Grantlar va homiylik riski"
    ],
    "answer": 2,
    "topicId": "m8t3",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Me’yoriy-muvofiqlik riski. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-194"
  },
  {
    "question": "Boshqaruv qarorining ijro jarayonini boshqarish siklining mantiqiy ketma-ketligini joylashtiring:\n1) Qaror natijalarining samaradorligi va ta’sir darajasini yakuniy baholash\n2) Aniqlangan og‘ishlar asosida ish usullari, muddatlar yoki resurslarni qayta ko‘rib chiqish\n3) Ijrochilarni vazifalar bilan ta’minlash, sharoit yaratish va hamkorlikni yo‘lga qo‘yish\n4) Rejalashtirilgan natijalar bilan amaldagi holatni taqqoslab, muntazam monitoring olib borish",
    "options": [
      "3-2-4-1",
      "4-3-2-1",
      "4-2-3-1",
      "3-4-2-1"
    ],
    "answer": 3,
    "topicId": "m1t5",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 3-4-2-1. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-195"
  },
  {
    "question": "Ta’lim sifatini baholash indikatorlari va ularning tarkibiy qismlarini to‘g‘ri moslashtiring:\n1) Natija indikatorlari\n2) Jarayon indikatorlari\n3) Muhit va resurs indikatorlari.\nA) O‘quvchilarning yutuqlari, umumiy ta’limiy jarayon, tarbiyaviy holat\nB) Davomat, xavfsizlik, psixologik iqlim, metodik ta’minot\nC) Yillik sifat reja, metodik kengash, intizom, baholash dinamikasi\nD) Dars sifati, o‘quv dasturlari ijrosi va baholashning mezonliligi",
    "options": [
      "1-A, 2-D, 3-B",
      "1-B, 2-A, 3-C",
      "1-B, 2-C, 3-D",
      "1-D, 2-B, 3-C"
    ],
    "answer": 0,
    "topicId": "m2t4",
    "level": "hard",
    "explanation": "Manba faylidagi javob kaliti: 1-A, 2-D, 3-B. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "id": "photo-198"
  },
  {
    "question": "\"Inson inson tomonidan yetarli aks ettirilmasligi qonuni\" rahbar uchun qaysi psixologik xulosani talab qiladi?",
    "options": [
      "Jamoada baholash mezonlarini qisqartirish zarurligini",
      "Xodim haqidagi dastlabki tasavvur har doim to'liq bo'lmasligini",
      "Xodimni faqat tashqi xulqi asosida baholash mumkinligini",
      "Kasbiy mahorat va shaxsiy fazilatlarni bir xil darajada ko'rishni"
    ],
    "answer": 1,
    "topicId": "m1t3",
    "level": "case",
    "explanation": "Manba faylidagi javob kaliti: Xodim haqidagi dastlabki tasavvur har doim to'liq bo'lmasligini. Manba: Test_savollari_Menejerlik (4).docx.",
    "id": "photo-200"
  }
]

// A queue is exhausted before repeats; one session never contains duplicate IDs.
export function takeExamQuestions(count = 30, userId = 'guest'): Question[] {
  const all = IMTIHON_TESTLARI
  if (all.length < count) return []
  const key = 'director-exam-rotation-v2:' + userId
  const byId = new Map(all.map(q => [q.id, q]))
  const shuffleIds = () => {
    const ids = [...byId.keys()]
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[ids[i], ids[j]] = [ids[j], ids[i]]
    }
    return ids
  }
  let queue: string[] = []
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) || 'null')
    if (Array.isArray(saved)) queue = [...new Set(saved.filter((id): id is string => typeof id === 'string' && byId.has(id)))]
  } catch {}
  if (!queue.length) queue = shuffleIds()
  const chosen = queue.splice(0, count)
  if (chosen.length < count) {
    const picked = new Set(chosen)
    const next = shuffleIds()
    const available = next.filter(id => !picked.has(id))
    chosen.push(...available.splice(0, count - chosen.length))
    queue = [...available, ...next.filter(id => picked.has(id))]
  }
  try { localStorage.setItem(key, JSON.stringify(queue)) } catch {}
  return chosen.map(id => byId.get(id)!)
}
