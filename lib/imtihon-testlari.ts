import type { Question } from './quiz-data'

// Complete photo review: unique text-based questions, including explicitly labeled context-reconstructed practice. Full source audit: data/imtihon-ocr-review.json.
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
    "id": "photo-005",
    "question": "Umumiy o‘rta ta’lim maktabida o‘quvchilarning chorak yakunlari bo‘yicha belgilangan ko‘rsatkichlari kutilgan natijaga erishilmadi. Maktab rahbari ushbu holatni tahlil qilib, ichki monitoring natijalari, pedagoglar fikri va o‘quvchilar ehtiyojlarini o‘rgandi. Bir nechta muqobil yechimlar ishlab chiqildi va ular pedagogik kengashda muhokama qilindi. Qabul qilingan qaror ijrosi uchun aniq muddatlar belgilandi, mas’ul ijrochilar ko‘rsatildi hamda nazorat va baholash mexanizmlari rejalashtirildi. Ushbu vaziyatda maktab rahbari tomonidan qabul qilingan qarorning eng aniq ilmiy boshqaruv tavsifi to‘g‘ri ko‘rsatilgan javob variantini aniqlang.",
    "options": [
      "Bu ma’muriy topshiriqlarni tezkor taqsimlashga asoslangan, ichki nazorat ustuvor qo‘yilgan va ijro intizomini kuchaytirishga qaratilgan boshqaruv qaroridir",
      "Bu natijalarni qisqa muddatda yaxshilashga qaratilgan, pedagoglar faoliyatini qayta taqsimlaydigan va operativ boshqaruv vositalariga tayangan qarordir",
      "Bu tashkiliy jarayonlarni umumiy tartibga solishga yo‘naltirilgan, hujjatlar ijrosini nazorat qiluvchi va ichki muvofiqlashtirishni kuchaytiruvchi boshqaruv qaroridir",
      "Bu pedagogik maqsadga yo‘naltirilgan, jamoaviy muhokamaga tayangan va qaror qabul qilish jarayonining asosiy bosqichlari ishtirok etgan boshqaruv qaroridir"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Bu pedagogik maqsadga yo‘naltirilgan, jamoaviy muhokamaga tayangan va qaror qabul qilish jarayonining asosiy bosqichlari ishtirok etgan boshqaruv qaroridir."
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
    "id": "photo-007",
    "question": "Maktab direktori tarix o‘qituvchisining darsini kuzatdi. Kuzatuv davomida o‘quvchilar intizomli bo‘lishiga qaramay, savol-javoblar yuzaki o‘tkazilganini, darsning asosiy qismi monolog tarzida tashkil etilganini ko‘rdi. Dars tugagach, direktor o‘qituvchiga qisqa og‘zaki mulohaza bildirdi: “Hammasi yaxshi, faqat darsni jonlantiring, yana-da rivojlantiring”. O‘qituvchi bu fikrdan keyin nimani jonlantirishi, nimaning ustida ishlash kerakligini tushunmadi. Natijada kuzatuv natijalari o‘qituvchiga amaliy foyda bermadi. U o‘zini rivojlantirish yo‘lida aniq yo‘nalishni bilmay qoldi. Savol: Bu vaziyatda maktab direktori o‘qituvchining faoliyatini rivojlantirish va samarali baholash tizimini mustahkamlash uchun qanday yondashuvni qo‘llashi kerak?",
    "options": [
      "Dars yuzasidan umumiy tavsiyalar berib, keyingi kuzatuvgacha o‘qituvchidan mustaqil ravishda usullarni yangilashni kutish va natijani keyinroq umumiy tarzda baholash",
      "Davlat ta’lim standartlariga asoslangan mezonlar orqali darsni tahlil qilib, SWOT asosida kuchli va zaif tomonlarga aniq konstruktiv fikr-mulohaza berish",
      "O‘qituvchining dars jarayonidagi kamchiliklarini pedagogik kengashda muhokama qilib, ularga mos umumiy metodik tavsiyalar ishlab chiqish va jamoaviy nazoratni kuchaytirish",
      "Darsni qayta kuzatishdan oldin o‘qituvchiga namunaviy ishlanmalar yuborib, keyingi safar faollik, tartib va savol-javoblarni umumiy mezonlar asosida og‘zaki baholash"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Davlat ta’lim standartlariga asoslangan mezonlar orqali darsni tahlil qilib, SWOT asosida kuchli va zaif tomonlarga aniq konstruktiv fikr-mulohaza berish."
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
    "id": "photo-011",
    "question": "Moslashtiring.\n1. Ijtimoiy o‘zaro ta’sirning yetishmasligi\n2. Chalg‘itish imkoniyati\n3. O‘quvchilarning izolyatsiya qilinishi\nA) Kam motivatsiyaga ega o‘quvchilar diqqatini o‘qishdan ko‘ra boshqa faoliyatga qaratib, o‘quv jarayonidan chetlashadi\nB) O‘quvchilar tashqi dunyodan uzilib, o‘zlarini yolg‘iz va ajratilgan his qiladi, olgan bilimi o‘qituvchi bilimigagina bog‘liq bo‘lib qoladi\nC) Onlayn o‘quv kurslari yakka tartibda o‘tilgani sabab o‘quvchilarning tengdoshlari bilan muloqoti cheklanib, ijtimoiy ko‘nikmalar rivoji qiyinlashadi\nD) O‘quvchilarda bilimlarni baholash jarayoni sustlashib, nazorat mexanizmlari samarasizlashadi",
    "options": [
      "1-C, 2-B, 3-D",
      "1-B, 2-C, 3-A",
      "1-A, 2-B, 3-C",
      "1-C, 2-A, 3-B"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: 1-C, 2-A, 3-B."
  },
  {
    "id": "photo-012",
    "question": "Maktab direktoriga Microsoft Excelda quyidagi jadval taqdim etildi. Ushbu ma’lumot asosida rahbar ta’lim sifati ko‘rsatkichlari haqida diagramma tayyorlash uchun Excel dasturida qanday ishlar amalga oshiriladi?\nKo‘rsatkichlar: I chorak | II chorak | III chorak | IV chorak | Yillik\nMaktabda o‘zlashtirish ko‘rsatkichi: 97% | 98% | 99% | 98% | 98%\nMaktabda sifat ko‘rsatkichi: 27% | 30% | 31% | 28% | 29%",
    "options": [
      "Jadvaldagi ma’lumotlarni alohida ustunlarga ajratib, “Glavnaya” menyusidan “Avtosumma” tugmasini bosadi va hosil bo‘lgan natijalarni diagrammaga aylantiradi",
      "Ko‘rsatkichlar nomini belgilab, “Razmetka stranitsy” bo‘limiga kiradi, jadval uslubini tanlaydi va grafik ko‘rinishini saqlash orqali diagramma hosil qiladi",
      "Barcha foiz ko‘rsatkichlarini qo‘lda qayta yozib, “Fayl” menyusidan eksport funksiyasini tanlaydi va tayyor shaklni grafik ko‘rinishda chiqaradi",
      "Sichqonchaning o‘ng tugmasini bosgan holda jadvaldagi barcha ma’lumotlarni belgilab, “Vstavka” menyusidagi “Rekomenduyemye diagrammy” bo‘limiga kiradi va u yerdan mos diagramma turini tanlaydi"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Sichqonchaning o‘ng tugmasini bosgan holda jadvaldagi barcha ma’lumotlarni belgilab, “Vstavka” menyusidagi “Rekomenduyemye diagrammy” bo‘limiga kiradi va u yerdan mos diagramma turini tanlaydi."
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
    "id": "photo-029",
    "question": "Moslashtiring.\n1. Shaxs tarbiyasidagi nuqsonlar\n2. Yoshlar o‘rtasidagi deviant xulq-atvor\n3. Ijtimoiy tengsizlik\nA) Huquqbuzarlik, zo‘ravonlik, giyohvandlik va internetga qaramlik kuchayadi\nB) Yoshlarning ta’lim natijalari pastlab, kasbiy yo‘nalishga qiziqishi susayadi\nC) Mas’uliyat, ijtimoiy faollik va axloqiy me’yorlar yetarli shakllanmaydi\nD) Sifatli ta’limdan chetda qolgan yoshlar jamiyatda faol bo‘la olmaydi",
    "options": [
      "1-C, 2-B, 3-D",
      "1-C, 2-A, 3-D",
      "1-D, 2-A, 3-C",
      "1-A, 2-C, 3-B"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: 1-C, 2-A, 3-D."
  },
  {
    "id": "photo-030",
    "question": "Maktabda yangi raqamli platforma joriy qilindi. Maqsad — o‘quvchilar va o‘qituvchilar faoliyatini onlayn nazorat qilish va tahlil qilish. Rahbar platformaning izchil ishlashini ta’minlash uchun trening tashkil qildi, mas’ullar tayinlandi va dastlabki ma’lumotlar yuklandi. Biroq bir necha oy o‘tib, platforma foydalanuvchilari texnik yordam va yo‘riqnomalarga ehtiyoj sezgani, ayrim ma’lumotlar noto‘g‘ri kiritilgani, jamoada kamchiliklar yuzaga kelgani va platforma samarasi pasaygani aniqlandi. Rahbar tizimdan kelayotgan ma’lumotlarni tahlil qilish va tuzatish bo‘yicha yetarli ish olib bormagan. Ushbu vaziyatda qaysi bosqich yetarli darajada amalga oshirilmagan?",
    "options": [
      "Dastlabki rejalashtirish va texnik tanlov bosqichi yetarli darajada amalga oshirilmagan",
      "Vazifalarni taqsimlash va ijro intizomini nazorat qilish bosqichi yetarli darajada amalga oshirilmagan",
      "Platformani ishga tushirish va boshlang‘ich ma’lumotlarni yuklash bosqichi yetarli darajada amalga oshirilmagan",
      "Qo‘llab-quvvatlash va o‘qitish bosqichi yetarli darajada amalga oshirilmagan"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Qo‘llab-quvvatlash va o‘qitish bosqichi yetarli darajada amalga oshirilmagan."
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
    "id": "photo-034",
    "question": "Pedagogik xodimlarni baholashda quyidagi mezonlardan qaysi biri ichki tartib qoidalariga rioya qilish hamda pedagogik odob-axloq normalariga moslikni o‘lchaydi?",
    "options": [
      "Jamoatchilik bilan aloqalar samaradorligi",
      "Kasbiy etika va intizom",
      "Metodik mahorat va innovatsion yondashuv",
      "Ta’lim natijalarining monitoringi va tahlili"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Kasbiy etika va intizom."
  },
  {
    "id": "photo-035",
    "question": "Kasbiy rivojlanish kuni tadbirlarini tashkil qilishda qanday ta’lim shakllaridan foydalaniladi?",
    "options": [
      "Mustaqil ta’lim, nazariy mashg‘ulotlar, amaliy kuzatuv va yakuniy nazorat",
      "Masofaviy ta’lim, ishlab chiqarishdan ajralgan holda ta’lim olish, dual ta’lim va mustaqil ta’lim",
      "Kunduzgi ta’lim, sirtqi ta’lim, oilaviy ta’lim va eksternat shakli",
      "Auditoriya mashg‘ulotlari, laboratoriya ishlari, sinfdan tashqari tadbirlar va seminarlar"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Masofaviy ta’lim, ishlab chiqarishdan ajralgan holda ta’lim olish, dual ta’lim va mustaqil ta’lim."
  },
  {
    "id": "photo-036",
    "question": "Kasb tushunchasini tavsiflovchi asosiy tamoyillar qaysi javobda to‘liq va to‘g‘ri belgilangan?",
    "options": [
      "Kasb mehnat qilish, topshiriq bajarish, nazorat va hisobdorlik bilan belgilanadi",
      "Kasb faqat malaka oshirishni, intizomni, nazoratni va daromad olishni talab etadi",
      "Kasb asosan tajriba, buyruqbozlik, ijro va bo‘ysunishga asoslanadi",
      "Kasb tarixiylikni, qonuniylikni, foyda keltirishni, ixtiyoriylikni talab etadi va faoliyat turi boshqasidan farqlanishi zarur"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Kasb tarixiylikni, qonuniylikni, foyda keltirishni, ixtiyoriylikni talab etadi va faoliyat turi boshqasidan farqlanishi zarur."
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
    "id": "photo-038",
    "question": "Maktab direktori o‘qituvchilarning malakasini muntazam ravishda oshirib borib, yetakchi o‘qituvchilarni kelajakdagi boshqaruv lavozimlariga tayyorlamoqda. Shu bilan birga, u kadrlar tarkibini rejalashtirish va maktabning barqaror rivojlanishini ta’minlashga harakat qilmoqda. Ushbu faoliyat qaysi yo‘nalishga mos keladi?",
    "options": [
      "Ma’muriy hujjatlar boshqaruvi",
      "Strategik HR boshqaruvi",
      "Operativ nazorat boshqaruvi",
      "Moliyaviy resurslar boshqaruvi"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Strategik HR boshqaruvi."
  },
  {
    "id": "photo-039",
    "question": "Pedagogning maqomi to‘g‘risidagi 901-sonli Qonunga ko‘ra, maktab direktori tomonidan unda belgilangan taqiqlar buzilganida, bu holat maktabda ta’lim sifatining pasayishiga olib kelishi sababli qaysi turdagi javobgarlikka tortilishi mumkin?",
    "options": [
      "Moddiy javobgarlik",
      "Ma’muriy javobgarlik",
      "Fuqarolik javobgarligi",
      "Intizomiy javobgarlik"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Ma’muriy javobgarlik."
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
    "id": "photo-041",
    "question": "Davlat ta’lim standartlariga rioya etilishini nazorat qilish qanday nazorat turlari orqali amalga oshiriladi?",
    "options": [
      "Ichki nazorat, tashqi nazorat, davlat-jamoatchilik nazorati, milliy va xalqaro baholash",
      "Tashqi nazorat, joriy nazorat, oraliq nazorat va yakuniy nazorat",
      "Pedagogik nazorat, ma’muriy nazorat, moliyaviy nazorat va auditorlik tekshiruvi",
      "Ichki nazorat, moliyaviy nazorat, attestatsiya va tarifikatsiya"
    ],
    "answer": 0,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Ichki nazorat, tashqi nazorat, davlat-jamoatchilik nazorati, milliy va xalqaro baholash."
  },
  {
    "id": "photo-042",
    "question": "Strategik rejalashtirish jarayonida ishchi guruh rasmiy hujjatlarni tayyorlamoqda. Ushbu hujjatlarda missiya, vizyon, strategik vazifalar va qadriyatlar alohida ko‘rsatilishi lozim. Maqsad aynan missiyani tanlash bo‘lsa, qaysi variant missiyaga eng mos?",
    "options": [
      "Har bir o‘quvchining qobiliyatini rivojlantirib, uni bilimli, mas’uliyatli va raqobatbardosh shaxs sifatida tarbiyalashga xizmat qilamiz",
      "O‘quvchilar natijadorligini yaqin uch yil ichida sezilarli oshirishni ko‘zlaymiz",
      "2030-yilgacha hududdagi eng ilg‘or maktablardan biriga aylanishni rejalashtiramiz",
      "Maktab infratuzilmasini zamonaviy talablar asosida takomillashtirishni maqsad qilamiz"
    ],
    "answer": 0,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Har bir o‘quvchining qobiliyatini rivojlantirib, uni bilimli, mas’uliyatli va raqobatbardosh shaxs sifatida tarbiyalashga xizmat qilamiz."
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
    "id": "photo-044",
    "question": "Moliyaviy boshqaruvning asosiy tamoyillari qaysi javobda to‘g‘ri va to‘liq keltirilgan?",
    "options": [
      "Rejalilik, moliyaviy intizom, hujjatlashtirish, tejamkorlik va nazorat",
      "Qonuniylik, tezkorlik, tejamkorlik, joriy nazorat va hisobotlilik",
      "Qonuniylik va me’yoriylik, maqsadli sarflash, shaffoflik va hisobdorlik, samaradorlik, riskka sezgir boshqaruv",
      "Me’yoriylik, markazlashuv, nazorat, iqtisodiylik va audit tizimi"
    ],
    "answer": 2,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Qonuniylik va me’yoriylik, maqsadli sarflash, shaffoflik va hisobdorlik, samaradorlik, riskka sezgir boshqaruv."
  },
  {
    "id": "photo-045",
    "question": "Direktor matematika darsini kuzatmoqda. Darsda foizlar mavzusi o‘tilib, o‘qituvchi o‘quvchilarga do‘kondagi chegirmalar, bank omonatlari va kredit foizlari orqali masalalar yechtirdi. Ushbu holatda qaysi yondashuv amalga oshirilgan?",
    "options": [
      "Ma’ruza usulidagi yondashuv",
      "Nazoratga asoslangan yondashuv",
      "Mavzular integratsiyasi",
      "Reproduktiv yondashuv"
    ],
    "answer": 2,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Mavzular integratsiyasi."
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
    "id": "photo-049",
    "question": "Maktabda to‘rtinchi sinflarda o‘quvchi savodxonligi pastligi aniqlandi. Direktor “uch yil ichida natija ko‘rsatadi” degan aniq maqsad qo‘yishni xohlaydi. Bunda qaysi variant aniq va o‘lchanadigan strategik maqsadga eng mos?",
    "options": [
      "2026–2028-yillarda to‘rtinchi sinf o‘quvchilarida matnni tushunish va tahlil qilish ko‘nikmalarini bosqichma-bosqich rivojlantiramiz.",
      "Uch yil davomida boshlang‘ich ta’limda savodxonlikni oshirishga qaratilgan metodik choralarni tizimli joriy qilamiz.",
      "2026–2028-yillarda to‘rtinchi sinf o‘quvchilari savodxonligi ko‘rsatkichini kamida 15 foizga oshiramiz.",
      "2028-yilga qadar to‘rtinchi sinf o‘quvchilarining o‘qish savodxonligi natijalarini belgilangan indikatorlar asosida yaxshilaymiz."
    ],
    "answer": 2,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmning o‘qilmagan qismi mazmun asosida tiklangan mashq. Javob: 2026–2028-yillarda to‘rtinchi sinf o‘quvchilari savodxonligi ko‘rsatkichini kamida 15 foizga oshiramiz.. Rasmdagi savolning salbiy shakli yashil javob bilan ziddiyatli bo‘lgani uchun savol mazmuni moslashtirildi."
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
    "id": "photo-054",
    "question": "Summativ baholashda qatnashmagan o‘quvchilar qayta topshirishdan uning ballari qayd etiladigan holatni aniqlang.",
    "options": [
      "Sinfdoshlaridan ko‘chirishga uringani uchun chiqarilgan bo‘lsa",
      "Uy vazifasini bajarmagani uchun kiritilmagan bo‘lsa",
      "Darsga kechikib kelgani sababli qatnashmagan bo‘lsa",
      "Respublika miqyosidagi tanlovda qatnashganligi sababli kelmagan bo‘lsa"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Respublika miqyosidagi tanlovda qatnashganligi sababli kelmagan bo‘lsa."
  },
  {
    "id": "photo-055",
    "question": "Maktabda turli ijtimoiy sharoit, xulq-atvor va emotsional holatga ega o‘quvchilarning birgalikda ta’lim olayotgani natijasida o‘quvchilar va ota-onalarda “farqlilik — bu tabiiy holat” degan qarash shakllanmoqda. Ushbu holat inklyuziv ta’limning qaysi ijtimoiy ta’sirini eng to‘g‘ri ifodalaydi?",
    "options": [
      "Ijtimoiy nazorat mexanizmlarining kuchayishi",
      "Insonparvarlik tafakkurining shakllanishi",
      "Ta’lim jarayonida yagona talablarning ustuvorligi",
      "O‘quvchilarni psixologik jihatdan saralash zarurati"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Insonparvarlik tafakkurining shakllanishi."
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
    "id": "photo-058",
    "question": "Umumiy o‘rta ta’lim maktablarida ta’lim jarayoni asosan qaysi me’yoriy hujjat asosida amalga oshiriladi?",
    "options": [
      "Pedagogik kengash qarori",
      "Hududiy boshqarma tavsiyalari",
      "Davlat ta’lim standarti",
      "Maktab ichki tartib qoidalari"
    ],
    "answer": 2,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Davlat ta’lim standarti."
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
    "id": "photo-060",
    "question": "Qaysi tamoyil qarorlarning tahlil va dalillarga asoslanishini talab etadi?",
    "options": [
      "Tejamkorlik",
      "Izchillik",
      "Ilmiylik",
      "Adolatlilik"
    ],
    "answer": 2,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Ilmiylik."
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
    "id": "photo-063",
    "question": "Direktor TALIS tavsiyalari va milliy islohotlar bilan uyg‘un holda maktab boshqaruvini transformatsiya qilish rejasini ishlab chiqmoqda. Qaysi variant boshqaruvda eng maqbul strategik yo‘nalishlarni ifodalaydi?",
    "options": [
      "Tashqi nazoratni kuchaytirish, moliyaviy hisobotlarni kengaytirish, o‘qituvchilar faoliyatini qat’iy tartibga solish, markazlashgan boshqaruvni kuchaytirish",
      "Infratuzilmani yangilash, sinf xonalarini ta’mirlash, ichki tartib-qoidalarni kuchaytirish, asosiy qarorlarni rahbar tomonidan qabul qilish",
      "Reyting ko‘rsatkichlariga yo‘naltirilgan ishlarni kuchaytirish, hujjatlar hajmini oshirish, ota-onalar ishtirokini cheklash, pedagogik tashabbuslarni kamaytirish",
      "Kadrlar zaxirasini shakllantirish, avtonomiya va hisobdorlik muvozanatini saqlash, jamoatchilik ishtirokini kengaytirish, pedagogik yetakchilikni ustuvor qilish, ilg‘or tajribalarni moslashtirish"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Kadrlar zaxirasini shakllantirish, avtonomiya va hisobdorlik muvozanatini saqlash, jamoatchilik ishtirokini kengaytirish, pedagogik yetakchilikni ustuvor qilish, ilg‘or tajribalarni moslashtirish."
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
    "id": "photo-066",
    "question": "Quyidagi sun’iy intellekt yordamchilarini vazifalari bilan moslashtiring.\n1. ChatGPT\n2. Grok\n3. Microsoft Copilot\nA) Google tomonidan yaratilgan kuchli sun’iy intellekt tizimi bo‘lib, u tabiiy tilni tushunish va turli vazifalarni bajarish (matn, kod, suhbat) uchun xizmat qiladi.\nB) Musk kompaniyasi tomonidan ishlab chiqarilgan sun’iy intellekt chat-boti bo‘lib, u tezkor javoblar, ijodiy matnlar, fikrlash va suhbat uchun xizmat qiladi.\nC) Microsoft tomonidan ishlab chiqarilgan sun’iy intellekt yordamchisi bo‘lib, u dasturlashda yordam berish, kod yozish, takliflar berish va tahlil qilishga xizmat qiladi.\nD) OpenAI tomonidan ishlab chiqarilgan sun’iy intellekt asosidagi chat-bot bo‘lib, u inson bilan muloqot qilish, matn yaratish, tushuntirish va maslahat berishga xizmat qiladi.",
    "options": [
      "1-D, 2-C, 3-B",
      "1-D, 2-B, 3-C",
      "1-A, 2-D, 3-C",
      "1-C, 2-B, 3-D"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmning o‘qilmagan qismi mazmun asosida tiklangan mashq. Javob: 1-D, 2-B, 3-C."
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
    "id": "photo-076",
    "question": "Maktab direktori ish rejasini strategik, taktik va operatsion darajaga bo‘ldi. Ushbu yondashuv nimani ifodalaydi?",
    "options": [
      "Pedagogik faoliyatni faqat qisqa muddatli natijalarga yo‘naltirishni",
      "Vazifalarning tasodifiy taqsimlanishini va kundalik boshqaruvni soddalashtirishni",
      "Ichki nazorat tizimini kuchaytirish va hisobotlarni ko‘paytirishni",
      "Vaqt va resurslarni boshqarish hamda rejalashtirish ierarxiyasini"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Vaqt va resurslarni boshqarish hamda rejalashtirish ierarxiyasini."
  },
  {
    "id": "photo-077",
    "question": "Umumiy o‘rta ta’lim muassasasini boshqarishda quyidagi tamoyillar va ularning natijalari o‘rtasidagi moslikni aniqlang.\n1. Adolatlilik\n2. Ilmiylik\n3. Demokratiklik\nA) Mas’uliyatning bo‘linishi\nB) Ishonch muhitining shakllanishi\nC) Asosli qarorlarning qabul qilinishi\nD) Maktabning ijtimoiy nufuzi oshishi",
    "options": [
      "1-B, 2-A, 3-D",
      "1-B, 2-C, 3-A",
      "1-A, 2-C, 3-B",
      "1-C, 2-B, 3-D"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: 1-B, 2-C, 3-A."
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
    "id": "photo-087",
    "question": "Siz maktab rahbarisiz. Dars kuzatuviga kirganingizda o‘qituvchi 45 daqiqa davomida o‘z nutqini asosiy qismga aylantirgan, o‘quvchilarning faol ishtiroki esa kam bo‘lgan. Siz sifat mezoni bo‘yicha eng katta kamchilikni belgilang.",
    "options": [
      "Vaqt taqsimotida nazariy tushuntirish ulushining yuqori bo‘lgani",
      "O‘qituvchining mavzuni izchil va tartibli bayon etishga ortiqcha urg‘u bergani",
      "Darsda o‘quvchi markazlashuvining yetarli darajada ta’minlanmagani",
      "Baholash va nazorat elementlarining dars jarayoniga sust integratsiya qilingani"
    ],
    "answer": 2,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Darsda o‘quvchi markazlashuvining yetarli darajada ta’minlanmagani."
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
    "id": "photo-095",
    "question": "Direktor o‘zgarishni tez amalga oshirish uchun barcha topshiriqlarni bir vaqtning o‘zida jamoaga yuklaydi. Natijada charchoq va qarshilik kuchayadi. Bunda qaysi tamoyil buzilgan?",
    "options": [
      "Ketma-ketlik tamoyili",
      "Moslashuvchanlik tamoyili",
      "Ishtirokchilik tamoyili",
      "Shaffoflik tamoyili"
    ],
    "answer": 0,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Ketma-ketlik tamoyili."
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
    "id": "photo-097",
    "question": "Xodimni ishga qabul qilishga oid harakatlar va ularning maqsadlarini moslashtiring.\n1. Nomzodni ish tartibi va ishga qabul qilish buyrug‘i bilan tanishtirish\n2. Mehnat munosabatlarini rasmiylashtirish va hisobga olish\n3. Mehnat shartnomasini tayyorlash va imzolash\nA) Mehnatni huquqiy tartibga solish, rasmiylashtirish va hisobga olish\nB) Tomonlarning manfaatlari muvozanati va kelishuv munosabatlarini ta’minlash\nC) Nomzodni ichki tartib bilan tanishtirish va ma’muriy buyruqlarni rasmiylashtirish\nD) Axborot etikasi va huquqiy oqibatlarning oldini olish",
    "options": [
      "1-C, 2-D, 3-B",
      "1-A, 2-B, 3-C",
      "1-B, 2-D, 3-A",
      "1-C, 2-A, 3-B"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmning o‘qilmagan qismi mazmun asosida tiklangan mashq. Javob: 1-C, 2-A, 3-B."
  },
  {
    "id": "photo-098",
    "question": "O‘zgarishlarni boshqarish bosqichlarini ta’riflari bilan moslashtiring.\n1. Strategik yo‘nalishni belgilash va jamoani tayyorlash\n2. O‘zgarishlarni amalda joriy etish va monitoring\n3. Natijalarni mustahkamlash va baholash\nTa’riflar:\nA) Qadamlar va amaliy harakat holatini tekshirish, yangi yondashuvlarni sinab ko‘rish, ko‘rsatkichlarni tahlil qilish va jamoaga tushuntirish.\nB) Nizolashayotgan tomonlarni individual o‘rganish, dalillarni to‘plash, muqobil yechimlar ishlab chiqish va kelishuvni nazorat qilish.\nC) Faoliyat natijalarining o‘zaro bog‘liqligini ta’minlash, tajribali jamoani shakllantirish va qarorlar ta’sir kuchini baholash va natijalarni jamoatchilikka ma’lum qilish.\nD) Kelgusidagi rivojlanish strategiyalarini belgilash, umumiy holatni to‘g‘ri anglash va ishonch muhitini mustahkamlash hamda xodimlarni umumiy maqsad atrofida birlashtirish.",
    "options": [
      "1-D, 2-C, 3-B",
      "1-C, 2-B, 3-A",
      "1-D, 2-A, 3-C",
      "1-C, 2-A, 3-D"
    ],
    "answer": 2,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmning o‘qilmagan qismi mazmun asosida tiklangan mashq. Javob: 1-D, 2-A, 3-C."
  },
  {
    "id": "photo-099",
    "question": "935-sonli umumiy o‘rta ta’lim maktabida yangi baholash mezonlari, raqamli platforma va metodik talablar bir vaqtning o‘zida joriy etilishi rejalashtirildi. Dastlab rahbariyat bu yangiliklar ta’lim sifatini oshirish, nazoratni kuchaytirish va hisobotlarni soddalashtirishga xizmat qilishini ta’kidladi. Biroq jamoada turli munosabatlar yuzaga keldi: ayrim o‘qituvchilar yangi tartiblarning mohiyatini yetarli tushunmadi, ba’zilari esa avvalgi muvaffaqiyatli ish usullari yo‘qolib ketishidan xavotir bildirdi. Yana bir guruh xodimlar vaqt, texnika va amaliy ko‘nikmalar yetishmasligini asosiy muammo sifatida ko‘rsatdi. Ayrim ota-onalar esa yangilikning mazmuni va uning farzandlariga qanday ta’sir qilishini aniq bilmagani sabab savollar bilan murojaat qila boshladi. Direktor ushbu holatni oddiy “yangilik kiritish” emas, balki puxta rejalashtirilishi, dalillar bilan asoslanishi, resurslari baholanishi va jamoaning moslashuvchanligini hisobga olgan holda bosqichma-bosqich amalga oshirilishi kerak bo‘lgan o‘zgarish jarayoni sifatida ko‘rmoqda.\nSavol: Ushbu vaziyatdan kelib chiqib, o‘zgarish sharoitida qiyinchiliklarni boshqarishning eng to‘g‘ri yondashuvi qaysi variantda berilgan?",
    "options": [
      "O‘zgarishni boshqarishda avvalo uning mavjud holatni yaxshilashiga doir dalillar, amalga oshirish mexanizmi, ta’sir doirasi, zarur resurslar va ehtimoliy xavflar baholanib, so‘ng jarayon rejalashtirilgan, izchil va muloqotga tayangan holda amalga oshirilishi lozim.",
      "O‘zgarishni boshqarishda jamoaning qarshiligini kamaytirish, resurslarni taqsimlash va yangi vazifalarni tushuntirish muhim bo‘lsa-da, amaliy jihatdan eng asosiy natija o‘zgarishning qisqa muddatda qo‘llana boshlashi va ichki jarayonlarga tez singib ketishi bilan belgilanadi.",
      "O‘zgarishni boshqarishda rahbarning asosiy vazifasi jamoani ruhlantirish, mavjud xavotirlarni pasaytirish va yangiliklarni avvalgi faoliyat turlariga zarar yetkazmaydigan shaklda joriy etishdan iborat bo‘lib, qolgan tashkiliy va resurs masalalari keyingi bosqichlarda aniqlashtirilishi mumkin.",
      "O‘zgarishni boshqarishda asosiy e’tibor yangi talablarni tez joriy etishga, jamoaning moslashuvini esa amaliy jarayon davomida shakllantirishga qaratilishi kerak, chunki o‘zgarishning haqiqiy samarasi ko‘pincha bevosita qo‘llash boshlanganidan keyin aniq ko‘rina boshlaydi."
    ],
    "answer": 0,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: O‘zgarishni boshqarishda avvalo uning mavjud holatni yaxshilashiga doir dalillar, amalga oshirish mexanizmi, ta’sir doirasi, zarur resurslar va ehtimoliy xavflar baholanib, so‘ng jarayon rejalashtirilgan, izchil va muloqotga tayangan holda amalga oshirilishi lozim.."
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
    "id": "photo-112",
    "question": "Baholash turlarini subyektivlikni kamaytirish mexanizmlarini to‘g‘ri moslashtiring.\n1. 360 darajali baholash\n2. Vaziyatli baholash\n3. O‘z-o‘zini baholash\nMexanizmlar:\nA) Faoliyatni tahlil qilish va refleksiya orqali anglashni chuqurlashtirish\nB) Aniq vazifa natijalariga tayangan holda baholash\nC) Turli manbalar fikrlarini solishtirish orqali xolislikni oshirish\nD) Oldindan belgilangan mezonlar asosida tahlil o‘tkazish",
    "options": [
      "1-A, 2-B, 3-D",
      "1-D, 2-C, 3-B",
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C"
    ],
    "answer": 2,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: 1-C, 2-B, 3-A."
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
    "id": "photo-114",
    "question": "Rahbarning temperamentidan kelib chiqadigan boshqaruv uslubini moslashtiring.\n1. O‘zini va boshqalarni doimiy tahlil qiladigan ehtiyotkor rahbar\n2. Tinch, sabrli va boshqarish qobiliyati yuqori bo‘lgan rahbar\n3. Ijtimoiy energiya bilan to‘la va har doim faol bo‘lgan rahbar\nTa’riflar:\nA. Flegmatik\nB. Sangvinik\nC. Melanxolik\nD. Xolerik",
    "options": [
      "1-C, 2-A, 3-B",
      "1-D, 2-A, 3-C",
      "1-A, 2-D, 3-C",
      "1-B, 2-C, 3-A"
    ],
    "answer": 0,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: 1-C, 2-A, 3-B."
  },
  {
    "id": "photo-115",
    "question": "Qaysi xalqaro tadqiqotda o‘quvchilarning akademik bilimlarining amaliyotga bog‘lanishi qiyosiy tahlil qilinadi?",
    "options": [
      "TALIS",
      "PISA",
      "TIMSS",
      "PIRLS"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: PISA."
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
    "id": "photo-117",
    "question": "PISA 2022 natijalarida o‘qish savodxonligi va tabiiy fanlar savodxonligi ko‘rsatkichini tanlang.",
    "options": [
      "O‘qish savodxonligi 336 ball (79-o‘rin), tabiiy fan savodxonligi 359 ball (79-o‘rin)",
      "O‘qish savodxonligi 336 ball (76-o‘rin), tabiiy fan savodxonligi 357 ball (77-o‘rin)",
      "O‘qish savodxonligi 336 ball (80-o‘rin), tabiiy fan savodxonligi 354 ball (80-o‘rin)",
      "O‘qish savodxonligi 336 ball (80-o‘rin), tabiiy fan savodxonligi 355 ball (80-o‘rin)"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: O‘qish savodxonligi 336 ball (80-o‘rin), tabiiy fan savodxonligi 355 ball (80-o‘rin)."
  },
  {
    "id": "photo-118",
    "question": "Quyidagi islohot yo‘nalishlarini ularning asosiy maqsadli natijalari bilan moslashtiring.\nYo‘nalish:\n1. Kompetensiyaviy yondashuv\n2. Raqamli ta’limni joriy etish\n3. Boshqaruv tizimini takomillashtirish\n4. O‘quvchilarni har tomonlama rivojlantirish\nNatijalar:\nA. Ta’lim jarayonining ochiqligi va samaradorligini oshirish\nB. Mustaqil fikrlash va amaliy ko‘nikmalarni shakllantirish\nC. Ichki nazorat, monitoring va rahbarlik samaradorligini kuchaytirish\nD. Ma’naviy-axloqiy tarbiya, vatanparvarlik, sport va madaniyatga jalb etish",
    "options": [
      "1-B, 2-C, 3-A, 4-D",
      "1-C, 2-A, 3-B, 4-D",
      "1-B, 2-A, 3-C, 4-D",
      "1-A, 2-B, 3-C, 4-D"
    ],
    "answer": 2,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: 1-B, 2-A, 3-C, 4-D."
  },
  {
    "id": "photo-119",
    "question": "O‘quvchi xavfsizligi va huquqbuzarlik profilaktikasi yo‘nalishining maktab boshqaruvidagi strategik mohiyati asosan qaysi jihatda namoyon bo‘ladi?",
    "options": [
      "O‘quvchilarning ta’lim jarayonidagi raqobatbardoshligini oshirish va reyting ko‘rsatkichlarini yaxshilashda",
      "O‘quvchilarni ijtimoiy faollikka jalb etish orqali ularning bo‘sh vaqtini samarali tashkil etishda va profilaktik boshqaruv yondashuvini kuchaytirishda",
      "Xavfli xatti-harakatlarni erta aniqlash, ularning oldini olish va profilaktik boshqaruv yondashuvini kuchaytirishda",
      "Intizomiy choralarni huquqiy asosda qo‘llash, javobgarlik mexanizmlarini tartibga solishda va profilaktik boshqaruv yondashuvini kuchaytirishda"
    ],
    "answer": 2,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Xavfli xatti-harakatlarni erta aniqlash, ularning oldini olish va profilaktik boshqaruv yondashuvini kuchaytirishda."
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
    "id": "photo-121",
    "question": "Maktab direktori o‘quvchilarning kasbiy ehtiyojlarini aniqlash va maktabdagi umumiy muhitni xalqaro standartlar darajasida tahlil qilish maqsadida TALIS tadqiqot metodologiyasidan foydalanishga qaror qildi. Ushbu tadqiqot doirasida olinadigan ma’lumotlarning ishonchliligini qanday usul bilan ta’minlash mumkin?",
    "options": [
      "Ta’lim oluvchilar o‘rtasida o‘qitish sifati va maktab muhiti bo‘yicha testlar o‘tkazish orqali",
      "Yuqori turuvchi tashkilotlar tomonidan berilgan rasmiy hisobotlarni qiyosiy tahlil qilish orqali",
      "Maktab rahbarlari va pedagoglarning dars jarayonlarini bevosita ekspertlar tomonidan kuzatish orqali",
      "O‘qituvchilar va direktorlarning kasbiy faoliyati yuzasidan anonim so‘rovnomalar o‘tkazish orqali"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: O‘qituvchilar va direktorlarning kasbiy faoliyati yuzasidan anonim so‘rovnomalar o‘tkazish orqali."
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
    "id": "photo-125",
    "question": "Maqsadlilik tamoyili maktab boshqaruvida qaysi boshqaruv muammosining oldini olishga xizmat qiladi?",
    "options": [
      "Faoliyatning tashqi talablar bilan haddan tashqari cheklanishiga",
      "Faoliyatning bir-biriga bog‘lanmagan vazifalar asosida olib borilishiga",
      "Faoliyatning nazorat mexanizmlariga ortiqcha tayanib qolishiga",
      "Faoliyatning aniq maqsad va vazifalardan uzilib qolishiga"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Faoliyatning aniq maqsad va vazifalardan uzilib qolishiga."
  },
  {
    "id": "photo-126",
    "question": "Maktabda yangi tizim tezkor ravishda ishga tushirildi, biroq ko‘p o‘tmay bir qator muammolar yuzaga chiqdi: ayrim o‘qituvchilar yangi tizimning maqsadini to‘liq anglamadi, boshqalarda esa ish hajmi ortishi haqidagi xavotir kuchaydi. Ayrim sinflarda noto‘g‘ri xabarlar tarqalib, ota-onalar orasida ham savollar ko‘paydi. Yana bir muammo shundaki, mas’ullar ayrim yo‘nalishlarda belgilangan bo‘lsa-da, ularning vazifalari aniq chegaralanmagani sabab jarayon izchil ketmadi. Direktor vaziyatni tahlil qilib, muammo faqat bitta omil bilan emas, balki o‘zgarish davrida bir nechta turdagi qiyinchiliklarning bir-biriga ta’siri bilan kuchayganini tushundi.\nSavol: Axborot, kadrlar va bir-birini kuchaytiruvchi omillar bilan bog‘liq qiyinchiliklarni aks ettiruvchi uchta holatni belgilang.\n1. Reja va mas’ullar to‘liq aniqlanmaganligi sabab jarayonning ayrim bo‘g‘inlarida tashkiliy qiyinchilik yuzaga kelgan.\n2. Ota-onalar savollarining ortishi asosan tashqi qiyinchilik bo‘lib, u ichki boshqaruvdagi boshqa muammolardan mustaqil ravishda yuzaga keladi.\n3. Yangi tizim maqsadining yetarli tushuntirilmagani va noto‘g‘ri xabarlar tarqalishi axborot bilan bog‘liq qiyinchilikni kuchaytirgan.\n4. Ish hajmi ortishi haqidagi xavotir va yangi talablarni to‘liq tushunmaslik faqat psixologik omil bo‘lib, kadrlar bilan bog‘liq qiyinchilikka kirmaydi.\n5. O‘qituvchilarda yangi tartibni qabul qilishdagi ikkilanish, o‘z kuchiga ishonchsizlik va motivatsiya pasayishi kadrlar bilan bog‘liq qiyinchilik belgisi bo‘lishi mumkin.\n6. Jarayondagi qiyinchiliklar bir necha turdagi omillar bir-birini kuchaytirganda yanada murakkablashishi mumkin.",
    "options": [
      "1, 3, 6",
      "1, 3, 5, 6",
      "3, 5, 6",
      "1, 2, 4, 6"
    ],
    "answer": 2,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmning o‘qilmagan qismi mazmun asosida tiklangan mashq. Javob: 3, 5, 6. Rasmdagi barcha mulohazalar va yashil javob orasidagi ziddiyatni bartaraf etish uchun savol doirasi aniqlashtirildi."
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
    "id": "photo-128",
    "question": "KPI tizimining ta’lim menejmentidagi asosiy akademik ustunligi matnda qaysi yondashuv orqali ochib berilgan?",
    "options": [
      "Pedagog faoliyatini umumiy tavsiflar asosida baholash imkoniyat rejasi bilan integratsiya qilish bilan",
      "O‘qituvchilar faoliyatini standartlashtirish va bir xil mezonlarga bo‘ysundirish bilan",
      "Maktab strategik maqsadlarini pedagogning individual ish rejasi bilan integratsiya qilish bilan",
      "Baholashni faqat miqdoriy natijalarga tayanib olib borish rejasi bilan integratsiya qilish bilan"
    ],
    "answer": 2,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Maktab strategik maqsadlarini pedagogning individual ish rejasi bilan integratsiya qilish bilan."
  },
  {
    "id": "photo-131",
    "question": "Direktor keskin vaziyatda qarorni tez qabul qilishi kerak edi, lekin u hissiyotga berilmay, vaziyatni tahlil qilib, xodimlar bilan muloqot orqali yechim topdi.\nSavol: Bu qaysi jihatga ko‘proq mos?",
    "options": [
      "Professional intizom",
      "Rahbar pozitsiyasi",
      "Emotsional intellekt",
      "O‘zini boshqarish"
    ],
    "answer": 2,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Emotsional intellekt."
  },
  {
    "id": "photo-132",
    "question": "Maktab direktori o‘quv ishlari bo‘yicha o‘rinbosariga 9-sinflarda bir kunda matematika (CHSB), ingliz tili, biologiya va fizika (BSB) fanlaridan summativ baholashlarni o‘tkazish bo‘yicha jadvalni tasdiqlashni buyurdi. Maktab ta’limi vazirligining amaldagi buyruqlari hamda summativ baholash tartibiga ko‘ra, ushbu vaziyatda qaysi me’yoriy talab buzilmoqda?",
    "options": [
      "BSB va CHSB tadbirlarini o‘tkazishda belgilangan baholash shakllari (test, loyiha, esse va boshqalar)ning o‘zaro mos kelmasligi holati.",
      "Direktor o‘rinbosari tomonidan summativ baholashlarni o‘tkazishning texnologik xaritasi noto‘g‘ri shakllantirilganligi",
      "Bir o‘quv kuni davomida bitta sinf uchun uch fandan ortiq summativ baholash tadbirlarini o‘tkazish taqiqlanganligi bilan bog‘liq me’yorning buzilishi.",
      "Summativ baholash turlari (BSB va CHSB) ularning maksimal ballar miqdorining o‘zaro mutanosibligi"
    ],
    "answer": 2,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Bir o‘quv kuni davomida bitta sinf uchun uch fandan ortiq summativ baholash tadbirlarini o‘tkazish taqiqlanganligi bilan bog‘liq me’yorning buzilishi.."
  },
  {
    "id": "photo-134",
    "question": "Hujjatlar va ularning mazmunini moslashtiring.\n1. Prezident farmonlari va qarorlari\n2. Vazirlar Mahkamasi qarorlari\n3. Maktabgacha va maktab ta’limi vazirligi buyruqlari\nA) Ta’lim tizimini isloh qilish, rahbar kadrlar mas’uliyatini oshirish, ta’lim samaradorligini yuksaltirish\nB) Hududiy boshqaruv organlari vakolatlari, moliyalashtirish tartibi va hisobot mexanizmlarini belgilash\nC) Maktab faoliyatini tashkil etish, o‘quv yuklamalari, boshqaruv tuzilmasi, nazorat va monitoringni belgilash\nD) Direktor va o‘rinbosarlar vazifalari, ichki nazorat, hujjat yuritish, pedagoglar faoliyatini baholash",
    "options": [
      "1-A, 2-C, 3-D",
      "1-B, 2-A, 3-D",
      "1-B, 2-C, 3-A",
      "1-D, 2-A, 3-C"
    ],
    "answer": 0,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: 1-A, 2-C, 3-D."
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
    "id": "photo-136",
    "question": "Davolanayotgan bolalar ta’limini tashkil qilish mexanizmlarini moslashtiring.\n1. O‘quv jarayonini moslashtirish mexanizmi\n2. Individual yondashuv mexanizmi\n3. Baholash tizimini tashkil etish mexanizmlari\nA) Sinovlar hajmini kamaytirish, jamlovchi usullardan voz kechish, og‘zaki fikr-mulohazalar hamda o‘quvchining shaxsiy ishlari, jamlanmasi, portfolio orqali rivojlanish dinamikasini kuzatish.\nB) O‘quv materiallarini qisqa, 30 daqiqalik modullarga bo‘lish, fanlar hajmini qisqartirish, asosiy mavzular ketma-ketligini tibbiy muolajalar vaqtiga ko‘ra kechiktirish yoki jadvalga solish.\nC) Bolaning kognitiv, ruhiy-emotsional holati va shifokor tashxisi asosida uning haftalik yuklama darajasini, darslar davomiyligini hamda fanlar ustuvorligini qat’iy shaxsiylashtirish.\nD) Ta’lim jarayonining davolash muolajalariga xalaqit bermasligini ta’minlash, tibbiyot xodimlari bilan doimiy hamkorlik qilish hamda bolalarda kasallikka nisbatan ijobiy munosabatni shakllantirish.",
    "options": [
      "1-C, 2-D, 3-A",
      "1-B, 2-C, 3-A",
      "1-A, 2-C, 3-D",
      "1-D, 2-B, 3-C"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmning o‘qilmagan qismi mazmun asosida tiklangan mashq. Javob: 1-B, 2-C, 3-A."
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
    "id": "photo-139",
    "question": "Pedagog davlat tizimidagi bo‘sh ish o‘rinlarini qidirayotgan bo‘lib, u faqat milliy vakansiyalar bazasi va ijtimoiy himoya tizimi orqali ish topishni maqsad qilmoqda. Ushbu vaziyat qaysi portalga mos keladi?",
    "options": [
      "Tanlov.uzedu.uz / Vacancy.argos.uz",
      "Ishplus.uz / ish.plus.uz",
      "It.uzedu.uz (Vacancy)",
      "Ish.mehnat.uz (My.Mehnat.uz)"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Ish.mehnat.uz (My.Mehnat.uz)."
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
    "id": "photo-141",
    "question": "Yagona identifikatsiya tizimidan (OneID) yuridik shaxs sifatida foydalanishning boshqaruvdagi asosiy afzalligi nimada namoyon bo‘ladi?",
    "options": [
      "Maktab rahbariga barcha elektron platformalarda cheklanmagan huquqlar berilishida",
      "Davlat va xo‘jalik boshqaruvi portallariga yagona autentifikatsiya orqali kirish imkoniyatida",
      "Elektron raqamli imzoni tizim ichida majburiy yangilash autentifikatsiya orqali kirish imkoniyatida",
      "Ta’lim muassasasining barcha ichki hujjatlarini avtomatik tasdiqlash autentifikatsiya orqali kirish imkoniyatida"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Davlat va xo‘jalik boshqaruvi portallariga yagona autentifikatsiya orqali kirish imkoniyatida."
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
    "id": "photo-144",
    "question": "Maktab direktori o‘z muassasasining hududiy o‘ziga xosligi va o‘qituvchilar jamoasining real imkoniyatlarini chuqur tahlil qilmasdan, yuqori turuvchi organlar tomonidan berilgan umumiy tavsiyalarni tahlilsiz “qolip” ko‘rinishida tatbiq etishda davom etmoqda. Natijada esa maktabdagi real muammolar yechilmay qolmoqda. Ushbu holatda boshqaruv jarayonida qaysi turdagi muammo yoki kamchilik namoyon bo‘lmoqda?",
    "options": [
      "Nazorat va korrupsiyaga oid xavflar",
      "Malaka va boshqaruv ko‘nikmalarining yetishmasligi",
      "Jamoa bilan ishlashdagi muammolar",
      "Statistika va axborotni boshqarishdagi noaniqlik"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Malaka va boshqaruv ko‘nikmalarining yetishmasligi."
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
    "id": "photo-153",
    "question": "Maktabda uzoq muddatli reja asosida ish olib borilgach, ota-onalar va hamkorlar ishonchi sezilarli oshdi.\nSavol: Bu qaysi natijaga ko‘proq mos?",
    "options": [
      "Obro‘",
      "Tejamkorlik",
      "Barqarorlik",
      "Samaradorlik"
    ],
    "answer": 0,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Obro‘."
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
    "id": "photo-155",
    "question": "Inklyuziv sinfda o‘quvchilarni kichik guruhlarga ajratadi. Vazifa bajarish jarayonida o‘quvchilar bir-biriga yordam berish, fikr almashish va umumiy mas’uliyatni his qilish orqali jamoaviy loyihalarni yakunladilar. Natijada o‘quvchilarda hamkorlik darajasi sezilarli darajada oshdi. Ushbu natija jadvalning qaysi bandi bilan izohlanadi?",
    "options": [
      "Ijtimoiy tafakkur barqarorligi",
      "Ijtimoiy va kommunikativ ko‘nikmalarni rivojlantirish",
      "Ijtimoiy lift funksiyasi",
      "Ta’limdagi cheklovlar talqinining o‘zgartirilishi"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Ijtimoiy va kommunikativ ko‘nikmalarni rivojlantirish."
  },
  {
    "id": "photo-156",
    "question": "Maktabda kadrlar barqarorligini ta’minlash va strategik inson resurslarini boshqarish uchun qaysi chora-tadbirlar eng maqbul?\nA) Fanlar kesimida o‘rta muddatli kadrlar ehtiyojini tahlil qilish, ehtimoliy bo‘shliqlarni oldindan ko‘rish va ichki kadrlar zaxirasini shakllantirish imkoniyatlarini belgilash\nB) Mehnat intizomini mustahkamlash maqsadida umumiy talablarni qayta ko‘rib chiqish va barcha bo‘limlarda nazorat mexanizmlarini bir xilda qo‘llash\nC) Yangi o‘qituvchilar uchun moslashuv jarayonini tizimlashtirish: mentorlik, bosqichma-bosqich yuklama, dars tahlili va rivojlantiruvchi fikr-mulohazalarni joriy etish\nD) Faoliyatni boshqarish tizimini rivojlanishga yo‘naltirish: aniq kutilmalar, muntazam kuzatuv, shaffof mezonlar va takomillashtirishga xizmat qiluvchi feedback\nE) Motivatsiya siyosatida moddiy rag‘batlantirish mexanizmlarini asosiy tayanch sifatida ko‘rib chiqish\nF) O‘qituvchilarning maktabda qolishiga ta’sir etuvchi nomoddiy omillarni kuchaytirish: kasbiy yutuqlarni tan olish, ishtirokni oshirish, muloqot va qo‘llab-quvvatlash muhitini rivojlantirish\nG) Ichki yetakchilarni aniqlash va ularni strategik delegatsiya orqali rahbarlik va metodik yetakchilik rollariga tayyorlash",
    "options": [
      "A, B, C, D, G",
      "A, C, D, E, F",
      "A, C, D, F, G",
      "B, C, D, E, F"
    ],
    "answer": 2,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmning o‘qilmagan qismi mazmun asosida tiklangan mashq. Javob: A, C, D, F, G."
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
    "id": "photo-163",
    "question": "Kelajakda insondek fikrlash va qaror qabul qilish bilan birga, o‘zini o‘zi uzluksiz takomillashtira oladigan hamda barcha sohalarda inson aql-idrokidan ustun bo‘ladigan sun’iy intellekt turi qaysi javobda to‘g‘ri ko‘rsatilgan?",
    "options": [
      "Super SI",
      "Tor SI",
      "Umumiy SI",
      "Neyro SI"
    ],
    "answer": 0,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Super SI."
  },
  {
    "id": "photo-165",
    "question": "Maktab direktori o‘zini har tomonlama mukammal rahbar deb hisoblar edi. Biroq so‘nggi vaqtlarda jamoa hamda xodimlar orasida rahbar faoliyatiga nisbatan yashirin va ochiq salbiy fikrlar sezila boshladi. O‘zidagi kamchiliklarni xolis aniqlab, o‘z ustida ishlash uchun rahbar eng avvalo qaysi baholash usulini tanlashi to‘g‘ri bo‘ladi?",
    "options": [
      "360 darajali baholash",
      "Individual refleksiya",
      "O‘zini o‘zi tahlil qilish",
      "Tashqi ma’muriy audit"
    ],
    "answer": 0,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: 360 darajali baholash."
  },
  {
    "id": "photo-166",
    "question": "6-sinf o‘quvchilarining kasbiy faoliyati va qiziqishlarini rivojlantirishning asosiy maqsadi qaysi javobda to‘g‘ri va aniq ko‘rsatilgan?",
    "options": [
      "O‘quvchilar uchun chuqurlashtirilgan akademik ta’lim muhiti yaratiladi hamda muayyan fanlar bo‘yicha tor mutaxassislik beriladi",
      "O‘quvchilar uchun turli kasb-hunar maskanlariga ekskursiya tashkil etiladi hamda ishlab chiqarish obyektlari bilan tanishtiriladi",
      "O‘quvchilarda mehnat va turli kasblar haqida ilk tasavvur shakllantiriladi hamda boshlang‘ich amaliy ko‘nikmalar poydevori yaratiladi",
      "O‘quvchilarning kasbiy faoliyati va qiziqishlari rivojlantiriladi hamda kelajakdagi kasbiy tanlovga tayyorgarlikning asosi yaratiladi"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: O‘quvchilarning kasbiy faoliyati va qiziqishlari rivojlantiriladi hamda kelajakdagi kasbiy tanlovga tayyorgarlikning asosi yaratiladi."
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
    "id": "photo-169",
    "question": "Xalqaro baholash tadqiqotlari va ularning davriyligi haqida berilgan to‘g‘ri ma’lumotni aniqlang.",
    "options": [
      "Boshlang‘ich sinf o‘quvchilarining matnni tushunish va o‘qish savodxonligi darajasini baholash xalqaro tadqiqoti 2000-yildan yo‘lga qo‘yilgan bo‘lib, har 3 yilda (2025-yildan e’tiboran har 4 yilda) o‘tkaziladi",
      "O‘quvchi yoshlarning o‘qish, matematika, tabiiy fanlar bo‘yicha savodxonligi va hayotiy ko‘nikmalarini baholash tadqiqoti 2000-yildan yo‘lga qo‘yilgan bo‘lib, har 3 yilda (2025-yildan e’tiboran har 4 yilda) o‘tkaziladi",
      "O‘quvchi yoshlarning raqamli savodxonlik hamda kreativ fikrlash ko‘nikmalarini baholash xalqaro tadqiqoti 2000-yildan yo‘lga qo‘yilgan bo‘lib, har 3 yilda (2025-yildan e’tiboran har 4 yilda) o‘tkaziladi",
      "4 va 8-sinf o‘quvchilarining matematika hamda tabiiy fanlar bo‘yicha bilim va ko‘nikmalarini baholash tadqiqoti 2000-yildan yo‘lga qo‘yilgan bo‘lib, har 3 yilda (2025-yildan e’tiboran har 4 yilda) o‘tkaziladi"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: O‘quvchi yoshlarning o‘qish, matematika, tabiiy fanlar bo‘yicha savodxonligi va hayotiy ko‘nikmalarini baholash tadqiqoti 2000-yildan yo‘lga qo‘yilgan bo‘lib, har 3 yilda (2025-yildan e’tiboran har 4 yilda) o‘tkaziladi."
  },
  {
    "id": "photo-170",
    "question": "Maktab direktori o‘quv yili davomida tasdiqlangan smeta hamda me’yoriy hujjatlarga muvofiq maktab ehtiyojlari uchun zaruriy moddiy boyliklarni xarid qilish va tegishli to‘lovlarni o‘z vaqtida amalga oshirish jarayonini belgilangan me’yorlar hamda moliyaviy intizomga qat’iy rioya etgan holda tashkil etdi. Ushbu holatda moliyaviy boshqaruvning qaysi tamoyili eng avvalo namoyon bo‘ladi?",
    "options": [
      "Samaradorlik",
      "Shaffoflik va hisobdorlik",
      "Riskka sezgir boshqaruv",
      "Qonuniylik va me’yoriylik"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Qonuniylik va me’yoriylik."
  },
  {
    "id": "photo-171",
    "question": "Tashkilot direktori huquqiy qarorlarni qabul qilish jarayonida xatoliklardan saqlanish va boshqarish sifatini oshirishni maqsad qilgan, shu maqsadda u yuqori tashkilotlar bilan muntazam aloqani yo‘lga qo‘ymoqchi va tajribali mutaxassislarning ekspert fikrini hisobga oladigan mexanizmlarni joriy etishni rejalashtirdi. Bunda qaysi yo‘l uning huquqiy savodxonligini bevosita mustahkamlaydi?",
    "options": [
      "Maslahat va hamkorlikni yo‘lga qo‘yish",
      "Doimiy huquqiy bilimlarni yangilab borish",
      "Amaliy huquqiy ko‘nikmalarni shakllantirish",
      "Malaka oshirish va tajriba almashish seminarlari"
    ],
    "answer": 0,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Maslahat va hamkorlikni yo‘lga qo‘yish."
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
    "id": "photo-175",
    "question": "Maktabda rag‘batlantirish ayrim rahbarlarga yaqin bo‘lgan xodimlarga berilmoqda, yuqori natija ko‘rsatgan ayrim o‘qituvchilar e’tibordan chetda qolmoqda. Jamoada adolatsizlik hissi shakllanib, ichki nizolar ortgan, ba’zi pedagoglar o‘quvchilar manfaatidan ko‘ra shaxsiy manfaatini ustun qo‘ya boshlagan. Baholash jarayonida ham xolislik pasaygani sezilmoqda. O‘qituvchilar o‘z qarorlarining maktab obro‘siga ta’siri haqida yetarlicha o‘ylamayapti. Natijada ta’lim sifati va ota-onalar ishonchi pasaymoqda. Rahbar vaziyatni tahlil qilib muammoni chuqurroq omillar bilan bog‘liqligini anglaydi.\nSavol: Mazkur vaziyatda manfaatlar to‘qnashuvining ildiz sababini bartaraf etish uchun eng maqbul chora qaysi?",
    "options": [
      "Fiziologik omillarni bartaraf etish, xolislikni tiklash bo‘yicha tizimli choralarni amalga oshirish",
      "Axloqiy va ijtimoiy omillarni adolatli bartaraf etish bo‘yicha izchil choralarni amalga oshirish",
      "Moliyaviy va iqtisodiy omillarni nazorat va qoidabuzarliklarga nisbatan choralarni amalga oshirish",
      "Tashkiliy omillarni bartaraf etish va moddiy rag‘batni kuchaytirish choralarini amalga oshirish"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmning o‘qilmagan qismi mazmun asosida tiklangan mashq. Javob: Axloqiy va ijtimoiy omillarni adolatli bartaraf etish bo‘yicha izchil choralarni amalga oshirish. Rasmda A belgilangan, lekin berilgan vaziyat axloqiy va ijtimoiy omillarga tegishli. Mashqda B tanlandi."
  },
  {
    "id": "photo-176",
    "question": "Gospital maktabda (shifoxona huzuridagi ta’lim muassasasida) o‘quv jarayonini tashkil etish mezonlari va ularning tub mazmuniga xos bo‘lgan ta’riflarni to‘g‘ri moslashtiring.\n1. O‘quv reja va dasturlarini moslashtirish mezonlari\n2. Individual yondashish mezonlari\n3. Boladagi ehtiyojlarni e’tiborga olish mezonlari\nA) Sinovlar hajmini kamaytirish, baholashda o‘quvchining shaxsiy ishlar natijasini (portfolio) o‘rganish va erishilgan rivojlanish dinamikasini baholab borish\nB) O‘quv materiallarini qisqa 30 daqiqalik modullarga bo‘lish, asosiy mavzular ketma-ketligini tibbiy muolajalar vaqtiga ko‘ra moslashtirilgan jadvalga solish\nC) Bolaning kognitiv, ruhiy-emotsional holati hamda joriy tashxisi asosida uning faollik yuklamasini va darslar davomiyligini qayta shakllantirish\nD) Ta’lim jarayonining davolash muolajalariga xalaqit bermasligini ta’minlash, tibbiyot xodimlari bilan doimiy hamkorlik qilish va bolada kasallikka nisbatan ijobiy munosabatni shakllantirish",
    "options": [
      "1-B, 2-D, 3-A",
      "1-C, 2-A, 3-D",
      "1-B, 2-C, 3-D",
      "1-A, 2-B, 3-C"
    ],
    "answer": 2,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmning o‘qilmagan qismi mazmun asosida tiklangan mashq. Javob: 1-B, 2-C, 3-D. Rasmda 1-B, 2-D, 3-A belgilangan. Ta’riflar mazmuniga muvofiq 1-B, 2-C, 3-D tanlandi."
  },
  {
    "id": "photo-177",
    "question": "Kasb standartiga muvofiq umumiy o‘rta ta’lim muassasasini rivojlantirish hamda o‘quv-tarbiya jarayoniga doir mehnat vazifalari mazmuni qaysi javobda to‘g‘ri va aniq ko‘rsatilgan?",
    "options": [
      "Natijaga erishish uchun moliyaviy, moddiy va kadrlar resurslarini safarbar etuvchi hamda samarali ta’minlovchi menejer vazifasini bajaradi",
      "O‘quvchilarning DTS talablarini bajarishini ta’minlovchi va ta’lim sifatini oshirishga yo‘naltirilgan rejasini tuzuvchi metodist vazifasini bajaradi",
      "O‘quv jarayonini metodik jihatdan muvofiqlashtiruvchi va jamoa intizomi hamda kasbiy faoliyatni qat’iy nazorat qiluvchi tashkilotchi vazifasini bajaradi",
      "Ta’lim muassasasining ochiqligini ta’minlovchi va kuzatuv kengashi bilan hamkorlikda jamoatchilik nazoratini o‘rnatuvchi hisobdor vazifasini bajaradi"
    ],
    "answer": 0,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Natijaga erishish uchun moliyaviy, moddiy va kadrlar resurslarini safarbar etuvchi hamda samarali ta’minlovchi menejer vazifasini bajaradi."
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
    "id": "photo-179",
    "question": "Maktab direktori muassasada yangi o‘zgarish va islohotlarni joriy etish uchun mas’ullarni tayinladi, aniq muddatlarni belgiladi va zaruriy sharoitlarni yaratib berdi. Dastlabki bosqichda ishlar ko‘zlanganidek rivojlandi, biroq vaqt o‘tishi bilan nazorat va e’tibor susayganligi sababli jarayonda o‘sish sekinlashdi. Ushbu holatda rahbar faoliyatida eng avvalo boshqaruvning qaysi tamoyili yetishmadi?",
    "options": [
      "Boshqaruv faoliyatida qarorlar ijrosining qonuniy va me’yoriy asoslarga to‘liq mosligini ta’minlash",
      "Boshqaruv faoliyatida monitoring va qo‘llab-quvvatlashning uzluksizligi hamda uzviyligini ta’minlash",
      "Boshqaruv faoliyatida jamoaviy mas’uliyat va vakolatlarni adolatli taqsimlash ko‘nikmasini namoyon etish",
      "Boshqaruv faoliyatida topshiriqlar ijrosini va resurslar taqsimotini qat’iy izchillikda tashkil etish"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Boshqaruv faoliyatida monitoring va qo‘llab-quvvatlashning uzluksizligi hamda uzviyligini ta’minlash."
  },
  {
    "id": "photo-180",
    "question": "Mediasavodxonlik ko‘nikmalarini ta’riflari bilan moslashtiring.\n1. Ijodiy media ko‘nikmasi\n2. Ijtimoiy-kommunikativ ko‘nikma\n3. Tanqidiy tahlil ko‘nikmasi\nA) Ota-onalar va jamoatchilik bilan elektron tizimlar orqali avtomatik tarzda xabar hamda ma’lumot almashish\nB) Media kontentlarini va axborot oqimini tahliliy vositalar orqali mazmunli, mantiqiy va xolis talqin qilish\nC) Media muhiti orqali faol muloqotga kirishish, o‘zaro hamkorlik qilish hamda turli media rollarini bajarish\nD) Media mahsulotlarini ijodiy jihatdan idrok etish, ularni mustaqil yaratish va badiiy-vizual shaklda talqin etish",
    "options": [
      "1-A, 2-B, 3-C",
      "1-D, 2-C, 3-B",
      "1-C, 2-D, 3-A",
      "1-B, 2-D, 3-C"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmning o‘qilmagan qismi mazmun asosida tiklangan mashq. Javob: 1-D, 2-C, 3-B."
  },
  {
    "id": "photo-181",
    "question": "Maktab direktori o‘z muassasasining hududiy o‘ziga xosligi va o‘qituvchilar jamoasining real imkoniyatlarini tahlil qilmasdan, yuqori turuvchi organlar tomonidan berilgan umumiy ko‘rsatmalarni tahlilsiz, “qolip” ko‘rinishida tatbiq etishda davom etmoqda. Bu esa maktabdagi real muammolarning yechilmay qolishiga sabab bo‘lmoqda. Mazkur vaziyatda rahbar faoliyatida eng avvalo qaysi boshqaruv bo‘shlig‘i (nuqsoni) yaqqol namoyon bo‘lmoqda?",
    "options": [
      "Boshqaruv faoliyatida vakolatlarni o‘z vaqtida va adolatli taqsimlay olmaslikda namoyon bo‘ladigan avtoritarizm va bosim",
      "Boshqaruv faoliyatida kelgusi rivojlanish bosqichlarini to‘liq ko‘ra bilmaslikda namoyon bo‘ladigan strategik bo‘shliq",
      "Boshqaruv faoliyatida topshiriqlarni ko‘r-ko‘rona va yuzaki ijro etishda namoyon bo‘ladigan formalizm va rasmiyatchilik",
      "Boshqaruv faoliyatida jamoaning emotsional holati hamda ehtiyojini anglamaslikda namoyon bo‘ladigan sovuqqonlik"
    ],
    "answer": 2,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Boshqaruv faoliyatida topshiriqlarni ko‘r-ko‘rona va yuzaki ijro etishda namoyon bo‘ladigan formalizm va rasmiyatchilik."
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
    "id": "photo-183",
    "question": "Ingliz tili o‘qituvchisi dars jarayonida zamonaviy pedagogik va axborot-kommunikatsiya texnologiyalaridan, interaktiv metodlardan unumli foydalangan holda mashg‘ulotlarni tashkil etmoqda. Ushbu holat pedagoglar faoliyatini baholashning qaysi mezoniga muvofiq baholanadi?",
    "options": [
      "Dars mashg‘ulotlarida o‘quvchilarning o‘zlashtirish va bilim darajasini ifodalovchi o‘quv-tarbiya natijadorligi",
      "Dars mashg‘ulotlarida va faoliyatda mehnat intizomi hamda odob normalarini ifodalovchi kasbiy etika va intizomi",
      "Dars mashg‘ulotlaridan tashqari tashabbuskorlik hamda amaliy faollikni ifodalovchi ijtimoiy-pedagogik faolligi",
      "Dars mashg‘ulotlarini interaktiv usullar va AKT bilan tashkil etishni ifodalovchi kasbiy bilim va kompetensiyasi"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Dars mashg‘ulotlarini interaktiv usullar va AKT bilan tashkil etishni ifodalovchi kasbiy bilim va kompetensiyasi."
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
    "id": "photo-187",
    "question": "Umumiy o‘rta ta’lim muassasasida rahbarning ichki nazorat va teskari aloqa (feedback) jarayonining to‘g‘ri ketma-ketligini aniqlang.\n1. Kamchiliklar aniqlanadi va muammolar tahlil qilinadi.\n2. Rahbar tavsiyalar beradi va tuzatish choralarini belgilaydi.\n3. Rahbar darslarni kuzatadi va nazorat jarayonini amalga oshiradi.\n4. Rahbar zarur yordamni ko‘rsatadi va jarayonni yaxshilaydi.",
    "options": [
      "3–1–2–4",
      "1–2–4–3",
      "1–4–2–3",
      "2–3–4–1"
    ],
    "answer": 0,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmning o‘qilmagan qismi mazmun asosida tiklangan mashq. Javob: 3–1–2–4. Rasmda 3-2-1-4 belgilangan. Kuzatuv, tahlil, tavsiya va yordam ketma-ketligi 3-1-2-4 qilib tuzatildi."
  },
  {
    "id": "photo-188",
    "question": "Zamonaviy ta’lim tizimining kamchiliklarini izohlari bilan moslashtiring.\n1. Ijtimoiy o‘zaro munosabatlarning yetishmasligi\n2. Chalg‘ish imkoniyati\n3. O‘quvchilarning izolyatsiya qilinishi\nA) Kam motivatsiyaga ega o‘quvchilar diqqatini o‘qishdan ko‘ra boshqa faoliyatga ham qaratadi va o‘qish jarayonida chetlashadi.\nB) O‘quvchilar tashqi dunyodan uzilib, o‘zlarini yolg‘iz, ajralgan his qiladi, ularning olgan bilimi o‘quvchining bilishigagina bog‘liq bo‘ladi.\nC) Onlayn o‘quv kurslari mustaqil o‘tkazilganligi o‘quvchilarning tengdoshlari bilan muloqotini cheklab, ijtimoiy ko‘nikmalarni rivojlantirishini qiyinlashtiradi.\nD) O‘quvchilarning qiziqishi va bilimini oshirish uchun o‘qituvchilarni jalb etgan holda faqat nazariy mashg‘ulotlarni o‘zlashtiradi.",
    "options": [
      "1-A, 2-C, 3-D",
      "1-C, 2-B, 3-D",
      "1-C, 2-A, 3-B",
      "1-D, 2-A, 3-C"
    ],
    "answer": 2,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: 1-C, 2-A, 3-B."
  },
  {
    "id": "photo-189",
    "question": "Moliyaviy resurslarni boshqarish bosqichlarining to‘g‘ri ketma-ketligini belgilang.\n1. Mablag‘ ajratish\n2. Ehtiyojni aniqlash\n3. Nazorat\n4. Reja tuzish\n5. Tahlil va takomillashtirish\n6. Xarid / ijro",
    "options": [
      "2–1–4–6–3–5",
      "2–4–1–6–3–5",
      "4–2–1–6–5–3",
      "2–4–6–1–3–5"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmning o‘qilmagan qismi mazmun asosida tiklangan mashq. Javob: 2–4–1–6–3–5."
  },
  {
    "id": "photo-192",
    "question": "Maktab direktori muassasani rivojlantirish va ta’lim sifatini oshirish bo‘yicha muhim strategik qarorlar qabul qilish jarayonida soha mutaxassislaridan iborat ekspertlar fikrini oldi. Ushbu amaliyot rahbar faoliyatida eng avvalo qaysi maqsadga xizmat qiladi?",
    "options": [
      "Boshqaruv jarayonida intizomni kuchaytirish uchun me’yoriy va ijro intizomini ta’minlash",
      "Boshqaruv jarayonida adolatni ta’minlash uchun ma’muriy va ishchanlik muhitini saqlash",
      "Boshqaruv jarayonida ochiqlikni oshirish uchun monitoring va jamoat nazoratini o‘rnatish",
      "Boshqaruv jarayonida samaradorlikka erishish uchun maslahat va hamkorlikni yo‘lga qo‘yish"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Boshqaruv jarayonida samaradorlikka erishish uchun maslahat va hamkorlikni yo‘lga qo‘yish."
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
    "id": "photo-196",
    "question": "Maktab o‘quvchilari va o‘qituvchilar dars jarayonida ma’lumotlarni qidirish va tahlil qilish uchun zamonaviy sun’iy intellekt texnologiyalaridan foydalanishni boshladilar. Maktab direktori ushbu yangiliklarning dars o‘tishga xalaqit beruvchi omil sifatida taqiqlash o‘rniga mazkur vositalardan o‘qituvchilarning ish samaradorligini oshirish va vaqtni tejashda qanday foydalanish mumkinligi bo‘yicha maxsus seminar tashkil etdi. Direktorning ushbu yondashuvi rahbar shaxsining qay bir xususiyatini ifodalaydi?",
    "options": [
      "Ish va hayot muvozanati",
      "Muvaffaqiyatsizlikka munosabat",
      "Hissiy intellekt",
      "Moslashuvchanlik"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Moslashuvchanlik."
  },
  {
    "id": "photo-197",
    "question": "Direktor yangi tartib bo‘yicha buyruq chiqardi, ammo unda huquqiy asos aniq ko‘rsatilmagan. Keyin ayrim xodimlar buyruqning qo‘llanishiga e’tiroz bildirdi. Bu holatda qaysi xulosa kuchayadi?",
    "options": [
      "Buyruq ijrosi bo‘yicha nazorat shakli sust belgilangan",
      "Buyruqni tushuntirish mexanizmi yetarli rejalashtirilmagan",
      "Buyruq mazmuni ichki tartib bilan yetarli uyg‘unlashmagan",
      "Buyruqning huquqiy tayanchi yetarli aniqlashtirilmagan"
    ],
    "answer": 3,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Buyruqning huquqiy tayanchi yetarli aniqlashtirilmagan."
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
    "id": "photo-199",
    "question": "Texnologik laboratoriyada ishlayotgan yangi tizim o‘quvchilar va jismoniy matematik masalalarni mustaqil ravishda yechish, badiiy matn yozish va turli xil vaziyatlarga moslashgan holda yangi bilimlarni o‘zlashtirish qobiliyatini namoyon etmoqdaki, hali to‘liq amalda mavjud bo‘lmagan bo‘lsa-da, ChatGPT va Claude AI kabi vositalar ushbu darajaga qisman yaqinlashgan deb hisoblanadi. Inson intellektual darajasidagi ushbu SI tizimi qaysi guruhga kiradi?",
    "options": [
      "Super SI (Super AI)",
      "Umumiy SI (General AI)",
      "Tor SI (Narrow AI)",
      "Neyronli SI (Neural AI)"
    ],
    "answer": 1,
    "topicId": "director-exam",
    "level": "case",
    "explanation": "Rasmda belgilangan to‘g‘ri javob: Umumiy SI (General AI)."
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
  const key = 'director-exam-rotation-v3:' + userId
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
