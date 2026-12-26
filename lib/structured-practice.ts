import type { Question } from './quiz-data'

// Original practice based on the supplied lectures. Not official exam questions.
export type PracticeFormat = 'matching' | 'sequence' | 'case'
export type StructuredQuestion = Question & {format: PracticeFormat; source: string}
export const STRUCTURED_PRACTICE: StructuredQuestion[] = [
  {
    "id": "curated-2026-m1t1-m1",
    "topicId": "m1t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Boshqaruv tamoyillarini amaliy holatlarga moslang.\nHolatlar:\n1. Davomat pasayishining sabablarini raqam va kuzatuv orqali tekshirish\n2. Yillik rejani pedagoglar takliflari asosida muhokama qilish\n3. Dars sifati bilan psixologik muhitni birgalikda tahlil qilish\nTushunchalar:\nA. Tizimlilik\nB. Demokratiklik\nC. Ilmiylik",
    "options": [
      "1–C; 2–B; 3–A",
      "1–C; 2–A; 3–B",
      "1–A; 2–B; 3–C",
      "1–B; 2–C; 3–A"
    ],
    "answer": 0,
    "explanation": "1 – Ilmiylik; 2 – Demokratiklik; 3 – Tizimlilik. Manba: 1.1. UMUMIY O‘RTA TA’LIM MUASSASASINI BOSHQARISH.pdf.",
    "source": "https://drive.google.com/file/d/17W44gbn5gmfU7tos2nmxQ8C33grzkhiA/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t1-m2",
    "topicId": "m1t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Rahbar harakatini tegishli tamoyilga bog‘lang.\nHolatlar:\n1. Dars kuzatuvidan so‘ng rivojlantiruvchi tavsiya berish\n2. Choraklik nazorat tadbirlarini oldindan taqvimga kiritish\n3. Rag‘batlantirish mezonlarini jamoaga oldindan e’lon qilish\nTushunchalar:\nA. Teskari aloqa\nB. Shaffoflik\nC. Rejalilik",
    "options": [
      "1–B; 2–C; 3–A",
      "1–C; 2–A; 3–B",
      "1–A; 2–C; 3–B",
      "1–A; 2–B; 3–C"
    ],
    "answer": 2,
    "explanation": "1 – Teskari aloqa; 2 – Rejalilik; 3 – Shaffoflik. Manba: 1.1. UMUMIY O‘RTA TA’LIM MUASSASASINI BOSHQARISH.pdf.",
    "source": "https://drive.google.com/file/d/17W44gbn5gmfU7tos2nmxQ8C33grzkhiA/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t1-s1",
    "topicId": "m1t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Davomatni yaxshilash bo‘yicha boshqaruv sikli. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Davomat tahlili orqali muammoni aniqlash\n2. Mas’ullar bilan chora-tadbirni bajarish\n3. Natijani indikator bilan taqqoslab tuzatish kiritish\n4. O‘lchanadigan natija va vazifalarni belgilash",
    "options": [
      "1 → 4 → 3 → 2",
      "1 → 4 → 2 → 3",
      "4 → 1 → 2 → 3",
      "1 → 2 → 4 → 3"
    ],
    "answer": 1,
    "explanation": "To‘g‘ri jarayon: Davomat tahlili orqali muammoni aniqlash → O‘lchanadigan natija va vazifalarni belgilash → Mas’ullar bilan chora-tadbirni bajarish → Natijani indikator bilan taqqoslab tuzatish kiritish. Manba: 1.1. UMUMIY O‘RTA TA’LIM MUASSASASINI BOSHQARISH.pdf.",
    "source": "https://drive.google.com/file/d/17W44gbn5gmfU7tos2nmxQ8C33grzkhiA/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t1-s2",
    "topicId": "m1t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Yillik reja uchun monitoring mexanizmi. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Maqsadli indikator va nazorat davrini kelishish\n2. Davriy o‘lchov natijalarini qayd etish\n3. Boshlang‘ich ko‘rsatkichlarni yig‘ish\n4. Og‘ishlar asosida rejani qayta ko‘rib chiqish",
    "options": [
      "3 → 2 → 1 → 4",
      "3 → 1 → 4 → 2",
      "1 → 3 → 2 → 4",
      "3 → 1 → 2 → 4"
    ],
    "answer": 3,
    "explanation": "To‘g‘ri jarayon: Boshlang‘ich ko‘rsatkichlarni yig‘ish → Maqsadli indikator va nazorat davrini kelishish → Davriy o‘lchov natijalarini qayd etish → Og‘ishlar asosida rejani qayta ko‘rib chiqish. Manba: 1.1. UMUMIY O‘RTA TA’LIM MUASSASASINI BOSHQARISH.pdf.",
    "source": "https://drive.google.com/file/d/17W44gbn5gmfU7tos2nmxQ8C33grzkhiA/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t1-c1",
    "topicId": "m1t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Maktabda matematika o‘zlashtirishi pastligi aniqlandi. O‘rinbosar dars kuzatuvini kuchaytirdi, ammo psixolog davomat va sinf muhitidagi muammolarni ko‘rsatdi. Direktorning yondashuvi qanday bo‘lishi kerak?",
    "options": [
      "Dars kuzatuvi sonini oshirib, davomatni keyin o‘rganish",
      "Psixologik tadbirlarni kuchaytirib, metodik tahlilni to‘xtatish",
      "Metodik va psixologik sabablarni birgalikda tizimli tahlil qilish",
      "Fan natijalarini boshqa sinflar bilan taqqoslash bilan cheklanish"
    ],
    "answer": 2,
    "explanation": "Tizimlilik muammoning o‘zaro bog‘liq sabablarini birgalikda boshqarishni talab qiladi. Manba: 1.1. UMUMIY O‘RTA TA’LIM MUASSASASINI BOSHQARISH.pdf.",
    "source": "https://drive.google.com/file/d/17W44gbn5gmfU7tos2nmxQ8C33grzkhiA/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t1-c2",
    "topicId": "m1t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Ikki metodik birlashma bir xil natija ko‘rsatdi, lekin mukofot faqat direktor bilan yaqin ishlagan birlashmaga berildi. Qaysi chora muammoning asosiy sababini bartaraf etadi?",
    "options": [
      "Yagona mezonda mukofotni qayta baholash",
      "Birlashma rahbarlarini o‘zaro maslahatga jalb qilish",
      "Mukofotni keyingi chorak natijalariga ko‘chirib qo‘yish",
      "Birlashmalarga navbatma-navbat mukofot tayinlash"
    ],
    "answer": 0,
    "explanation": "Adolatlilik va shaffoflik mezonlarning barcha uchun bir xil qo‘llanishini anglatadi. Manba: 1.1. UMUMIY O‘RTA TA’LIM MUASSASASINI BOSHQARISH.pdf.",
    "source": "https://drive.google.com/file/d/17W44gbn5gmfU7tos2nmxQ8C33grzkhiA/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t2-m1",
    "topicId": "m1t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Strategik rejalashtirish elementlarini mazmuniga moslang.\nHolatlar:\n1. Maktab nima sababdan faoliyat yuritishini ifodalash\n2. Kelajakdagi natijani o‘lchash mumkin bo‘lgan ko‘rsatkichga aylantirish\n3. Kelajakda qanday maktabga aylanishni tasvirlash\nTushunchalar:\nA. Missiya\nB. Vizyon\nC. Strategik maqsad",
    "options": [
      "1–A; 2–B; 3–C",
      "1–A; 2–C; 3–B",
      "1–C; 2–A; 3–B",
      "1–B; 2–C; 3–A"
    ],
    "answer": 1,
    "explanation": "1 – Missiya; 2 – Strategik maqsad; 3 – Vizyon. Manba: 1.2. Strategik menejment.pdf.",
    "source": "https://drive.google.com/file/d/1BnyfudoCjfhewtogG_M4sXptxAUxU--t/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t2-m2",
    "topicId": "m1t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: SWOT tahlilidagi omillarni tasniflang.\nHolatlar:\n1. Ichki metodik hamkorlikning muntazam emasligi\n2. Yaqin OTMning bepul laboratoriya hamkorligi taklifi\n3. Maktabning tajribali mentorlar jamoasi\nTushunchalar:\nA. Imkoniyat\nB. Kuchli jihat\nC. Zaif jihat",
    "options": [
      "1–C; 2–B; 3–A",
      "1–B; 2–A; 3–C",
      "1–A; 2–C; 3–B",
      "1–C; 2–A; 3–B"
    ],
    "answer": 3,
    "explanation": "1 – Zaif jihat; 2 – Imkoniyat; 3 – Kuchli jihat. Manba: 1.2. Strategik menejment.pdf.",
    "source": "https://drive.google.com/file/d/1BnyfudoCjfhewtogG_M4sXptxAUxU--t/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t2-s1",
    "topicId": "m1t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Maktab rivojlanish strategiyasini tuzish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Ijro natijalarini kuzatib strategiyani yangilash\n2. Maqsadlar uchun indikator va resursli rejani belgilash\n3. Missiya va vizyon asosida ustuvor yo‘nalishlarni tanlash\n4. Ichki va tashqi muhitni tahlil qilish",
    "options": [
      "3 → 4 → 2 → 1",
      "4 → 3 → 1 → 2",
      "4 → 3 → 2 → 1",
      "4 → 2 → 3 → 1"
    ],
    "answer": 2,
    "explanation": "To‘g‘ri jarayon: Ichki va tashqi muhitni tahlil qilish → Missiya va vizyon asosida ustuvor yo‘nalishlarni tanlash → Maqsadlar uchun indikator va resursli rejani belgilash → Ijro natijalarini kuzatib strategiyani yangilash. Manba: 1.2. Strategik menejment.pdf.",
    "source": "https://drive.google.com/file/d/1BnyfudoCjfhewtogG_M4sXptxAUxU--t/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t2-s2",
    "topicId": "m1t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Strategik loyiha uchun ish rejasini ishlab chiqish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Natijaga eltuvchi vazifalarni ajratish\n2. Muammo va loyiha maqsadini aniqlash\n3. Bajarilishni indikatorlar orqali baholash\n4. Vazifalarga muddat, mas’ul va resurs biriktirish",
    "options": [
      "2 → 1 → 4 → 3",
      "2 → 1 → 3 → 4",
      "1 → 2 → 4 → 3",
      "2 → 4 → 1 → 3"
    ],
    "answer": 0,
    "explanation": "To‘g‘ri jarayon: Muammo va loyiha maqsadini aniqlash → Natijaga eltuvchi vazifalarni ajratish → Vazifalarga muddat, mas’ul va resurs biriktirish → Bajarilishni indikatorlar orqali baholash. Manba: 1.2. Strategik menejment.pdf.",
    "source": "https://drive.google.com/file/d/1BnyfudoCjfhewtogG_M4sXptxAUxU--t/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t2-c1",
    "topicId": "m1t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Direktor bir yil ichida barcha pedagoglar IELTS sertifikati olishini maqsad qildi. O‘qituvchilarning boshlang‘ich darajasi har xil, tayyorlov uchun mablag‘ rejalashtirilmagan. SMARTning qaysi talabi eng jiddiy buzilgan?",
    "options": [
      "Vaqt bilan chegaralanganligi",
      "Maqsadning yo‘nalganligi",
      "Raqam bilan o‘lchanishi",
      "Maqsadga erishish imkoniyati"
    ],
    "answer": 3,
    "explanation": "Maqsadning bajarilishi mavjud imkoniyatlar va resurslarga mos bo‘lishi kerak. Manba: 1.2. Strategik menejment.pdf.",
    "source": "https://drive.google.com/file/d/1BnyfudoCjfhewtogG_M4sXptxAUxU--t/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t2-c2",
    "topicId": "m1t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Maktabda strategik maqsad o‘qish savodxonligidan natijani oshirish. Joriy rejada faqat 20 ta seminar soni ko‘rsatilgan. Qaysi indikator maqsadga yaqinroq?",
    "options": [
      "Seminar rejasiga ajratilgan dars soatlari ulushi",
      "O‘qish diagnostikasidagi o‘sish ulushi",
      "Seminarlarda qatnashgan o‘qituvchilar ulushi",
      "Metodik yig‘ilishlarda ko‘rilgan mavzular ulushi"
    ],
    "answer": 1,
    "explanation": "Strategik indikator tadbir sonini emas, kutilgan natijani o‘lchashi kerak. Manba: 1.2. Strategik menejment.pdf.",
    "source": "https://drive.google.com/file/d/1BnyfudoCjfhewtogG_M4sXptxAUxU--t/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t3-m1",
    "topicId": "m1t3",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Psixologik boshqaruv ko‘nikmalarini holatlarga moslang.\nHolatlar:\n1. Shaxsni emas, kuzatilgan xatti-harakatni muhokama qilish\n2. Tanqid eshitganda ovoz ohangini boshqarib fakt so‘rash\n3. O‘qituvchining qiyinchiligini uning nuqtayi nazaridan tushunish\nTushunchalar:\nA. Empatiya\nB. Emotsional nazorat\nC. Konstruktiv teskari aloqa",
    "options": [
      "1–A; 2–B; 3–C",
      "1–B; 2–C; 3–A",
      "1–C; 2–B; 3–A",
      "1–C; 2–A; 3–B"
    ],
    "answer": 2,
    "explanation": "1 – Konstruktiv teskari aloqa; 2 – Emotsional nazorat; 3 – Empatiya. Manba: 1.3. BOSHQARUV PSIXOLOGIYASI.pdf.",
    "source": "https://drive.google.com/file/d/1SMpBq0-lcgXMedyQTTc-40_7jEIcy3P9/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t3-m2",
    "topicId": "m1t3",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Rahbar xatti-harakatini boshqaruv uslubiga moslang.\nHolatlar:\n1. Kelishilgan natija doirasida ijrochiga mustaqil usul tanlash huquqini berish\n2. Qarorni yakka o‘zi belgilab, bajarish tartibini buyurish\n3. Muqobil takliflarni jamoa bilan baholab qaror qilish\nTushunchalar:\nA. Avtoritar uslub\nB. Demokratik uslub\nC. Delegatsiya",
    "options": [
      "1–C; 2–A; 3–B",
      "1–A; 2–C; 3–B",
      "1–C; 2–B; 3–A",
      "1–B; 2–A; 3–C"
    ],
    "answer": 0,
    "explanation": "1 – Delegatsiya; 2 – Avtoritar uslub; 3 – Demokratik uslub. Manba: 1.3. BOSHQARUV PSIXOLOGIYASI.pdf.",
    "source": "https://drive.google.com/file/d/1SMpBq0-lcgXMedyQTTc-40_7jEIcy3P9/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t3-s1",
    "topicId": "m1t3",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Pedagoglar o‘rtasidagi nizoni xolis muhokama qilish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Umumiy manfaat va haqiqiy muammoni ajratish\n2. Kelishuv natijasini keyingi uchrashuvda tekshirish\n3. Har ikki tomonni alohida tinglab dalillarni aniqlash\n4. Birgalikda maqbul yechim va vazifani kelishish",
    "options": [
      "3 → 4 → 1 → 2",
      "1 → 3 → 4 → 2",
      "3 → 1 → 2 → 4",
      "3 → 1 → 4 → 2"
    ],
    "answer": 3,
    "explanation": "To‘g‘ri jarayon: Har ikki tomonni alohida tinglab dalillarni aniqlash → Umumiy manfaat va haqiqiy muammoni ajratish → Birgalikda maqbul yechim va vazifani kelishish → Kelishuv natijasini keyingi uchrashuvda tekshirish. Manba: 1.3. BOSHQARUV PSIXOLOGIYASI.pdf.",
    "source": "https://drive.google.com/file/d/1SMpBq0-lcgXMedyQTTc-40_7jEIcy3P9/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t3-s2",
    "topicId": "m1t3",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Rivojlantiruvchi tanqid suhbatini tashkil etish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Xodimga uning nuqtayi nazarini aytish imkonini berish\n2. O‘zgarishlarni belgilangan vaqtda muhokama qilish\n3. Kuzatilgan holatni faktlar bilan aniqlash\n4. Aniq takomillashtirish choralarini kelishish",
    "options": [
      "1 → 3 → 4 → 2",
      "3 → 1 → 4 → 2",
      "3 → 4 → 1 → 2",
      "3 → 1 → 2 → 4"
    ],
    "answer": 1,
    "explanation": "To‘g‘ri jarayon: Kuzatilgan holatni faktlar bilan aniqlash → Xodimga uning nuqtayi nazarini aytish imkonini berish → Aniq takomillashtirish choralarini kelishish → O‘zgarishlarni belgilangan vaqtda muhokama qilish. Manba: 1.3. BOSHQARUV PSIXOLOGIYASI.pdf.",
    "source": "https://drive.google.com/file/d/1SMpBq0-lcgXMedyQTTc-40_7jEIcy3P9/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t3-c1",
    "topicId": "m1t3",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Yangi o‘qituvchi tajribali hamkasbi oldida xato qildi. Direktor tanbeh bermoqchi, ammo xodimning kelajakdagi tashabbuskorligini saqlashi kerak. Qaysi muloqot to‘g‘ri?",
    "options": [
      "Xususiy suhbatda fakt, uning ta’siri va yechimni muhokama qilish",
      "Yozma eslatma berib, suhbatni keyingi oyga qoldirish",
      "Yig‘ilishda faktni aytib, jamoa fikrini so‘rash",
      "Hamkasbga xatoni tuzatishni va qayd etishni topshirish"
    ],
    "answer": 0,
    "explanation": "Konstruktiv fikr-mulohaza shaxsiyatni kamsitmasdan xatti-harakatni o‘zgartiradi. Manba: 1.3. BOSHQARUV PSIXOLOGIYASI.pdf.",
    "source": "https://drive.google.com/file/d/1SMpBq0-lcgXMedyQTTc-40_7jEIcy3P9/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t3-c2",
    "topicId": "m1t3",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Rahbarning taklifiga metodik kengashda e’tiroz bildirildi. U e’tirozni dushmanlik deb qabul qilmoqda. Birinchi reaksiyada nima muhim?",
    "options": [
      "Qarorni vaqtincha to‘xtatib, tarafdorlar fikrini so‘rash",
      "Muhokamani yakunlab, oldingi rejani davom ettirish",
      "Hissiy javob bermay, dalillarni aniqlash",
      "E’tiroz bildirgan xodimga yozma asos tayyorlatish"
    ],
    "answer": 2,
    "explanation": "Emotsional intellekt hissiy reaksiyani boshqarish va dalilga e’tibor berishni talab qiladi. Manba: 1.3. BOSHQARUV PSIXOLOGIYASI.pdf.",
    "source": "https://drive.google.com/file/d/1SMpBq0-lcgXMedyQTTc-40_7jEIcy3P9/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t4-m1",
    "topicId": "m1t4",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Korrupsiyaga qarshi boshqaruv choralarini moslang.\nHolatlar:\n1. Tanlov komissiyasi a’zosining qarindoshlik aloqasi haqida xabar berishi\n2. To‘lov hujjatini haqiqiy bajarilgan ish bilan solishtirish\n3. Xarid mezonlari va tanlov natijalarini e’lon qilish\nTushunchalar:\nA. Shaffoflik\nB. Ichki nazorat\nC. Manfaatlar to‘qnashuvi profilaktikasi",
    "options": [
      "1–B; 2–C; 3–A",
      "1–C; 2–A; 3–B",
      "1–A; 2–B; 3–C",
      "1–C; 2–B; 3–A"
    ],
    "answer": 3,
    "explanation": "1 – Manfaatlar to‘qnashuvi profilaktikasi; 2 – Ichki nazorat; 3 – Shaffoflik. Manba: 1.4. Korrupsiyaviy xavf-xatarlarni oldini olish va bartaraf etish (1).pdf.",
    "source": "https://drive.google.com/file/d/1WGbQbm2v3BesxlJQZyUHnfVDWd6Ys8uK/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t4-m2",
    "topicId": "m1t4",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Korrupsiyaviy xavfning manbalarini ajrating.\nHolatlar:\n1. Manfaatdor tomonlarga tanlov sabablari tushuntirilmasligi\n2. Bir xodim buyurtma va qabul qilishni yakka nazorat qilishi\n3. Vakansiya bo‘yicha oldindan belgilanmagan mezonlar\nTushunchalar:\nA. Subyektiv tanlov\nB. Moliyaviy nazorat zaifligi\nC. Axborot yopiq ekanligi",
    "options": [
      "1–A; 2–B; 3–C",
      "1–C; 2–B; 3–A",
      "1–B; 2–C; 3–A",
      "1–C; 2–A; 3–B"
    ],
    "answer": 1,
    "explanation": "1 – Axborot yopiq ekanligi; 2 – Moliyaviy nazorat zaifligi; 3 – Subyektiv tanlov. Manba: 1.4. Korrupsiyaviy xavf-xatarlarni oldini olish va bartaraf etish (1).pdf.",
    "source": "https://drive.google.com/file/d/1WGbQbm2v3BesxlJQZyUHnfVDWd6Ys8uK/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t4-s1",
    "topicId": "m1t4",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Jarayon bo‘yicha korrupsiyaviy xavfni oldindan kamaytirish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Zaif bo‘g‘inlarni aniqlash\n2. Xavf ehtimoli va oqibatini baholash\n3. Chora samaradorligini tekshirib yangilash\n4. Nazorat chorasi va mas’ulni belgilash",
    "options": [
      "1 → 2 → 4 → 3",
      "2 → 1 → 4 → 3",
      "1 → 4 → 2 → 3",
      "1 → 2 → 3 → 4"
    ],
    "answer": 0,
    "explanation": "To‘g‘ri jarayon: Zaif bo‘g‘inlarni aniqlash → Xavf ehtimoli va oqibatini baholash → Nazorat chorasi va mas’ulni belgilash → Chora samaradorligini tekshirib yangilash. Manba: 1.4. Korrupsiyaviy xavf-xatarlarni oldini olish va bartaraf etish (1).pdf.",
    "source": "https://drive.google.com/file/d/1WGbQbm2v3BesxlJQZyUHnfVDWd6Ys8uK/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t4-s2",
    "topicId": "m1t4",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Xaridni shaffof tashkil qilish uchun ichki reja. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Natija va asoslovchi hujjatlarni qayd qilish\n2. Takliflarni yagona mezon bilan baholash\n3. Vakolat va manfaatlar to‘qnashuvini tekshirish\n4. Ehtiyoj va texnik mezonlarni hujjatlashtirish",
    "options": [
      "3 → 4 → 2 → 1",
      "4 → 2 → 3 → 1",
      "4 → 3 → 2 → 1",
      "4 → 3 → 1 → 2"
    ],
    "answer": 2,
    "explanation": "To‘g‘ri jarayon: Ehtiyoj va texnik mezonlarni hujjatlashtirish → Vakolat va manfaatlar to‘qnashuvini tekshirish → Takliflarni yagona mezon bilan baholash → Natija va asoslovchi hujjatlarni qayd qilish. Manba: 1.4. Korrupsiyaviy xavf-xatarlarni oldini olish va bartaraf etish (1).pdf.",
    "source": "https://drive.google.com/file/d/1WGbQbm2v3BesxlJQZyUHnfVDWd6Ys8uK/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t4-c1",
    "topicId": "m1t4",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Tanlov komissiyasining a’zosi nomzodlardan biri bilan yaqin qarindosh ekanligini aytdi. Nomzodning malakasi yaxshi. Qaysi yechim xolislikni eng yaxshi ta’minlaydi?",
    "options": [
      "Qarindosh nomzodni baholamasdan tanlovdan chiqarib yuborish",
      "Manfaatlar to‘qnashuvini qayd etib, a’zoni baholashdan chetlatish",
      "Nomzodning yuqori malakasini hisobga olib tanlovni davom ettirish",
      "A’zoga baho berishga ruxsat etib, ovozini keyin tekshirish"
    ],
    "answer": 1,
    "explanation": "Xolis tanlov uchun shaxsiy aloqadorlik boshqarilishi, nomzod esa umumiy mezon bo‘yicha baholanishi kerak. Manba: 1.4. Korrupsiyaviy xavf-xatarlarni oldini olish va bartaraf etish (1).pdf.",
    "source": "https://drive.google.com/file/d/1WGbQbm2v3BesxlJQZyUHnfVDWd6Ys8uK/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t4-c2",
    "topicId": "m1t4",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Xo‘jalik bo‘limi bir xil yetkazib beruvchini muntazam tanlaydi. Hujjatlar bor, ammo muqobil takliflar to‘liq qayd etilmagan. Qaysi chora tizimli profilaktika hisoblanadi?",
    "options": [
      "Xaridlar bo‘yicha bitta yangi mas’ul xodimni tayinlash",
      "Yetkazib beruvchi bilan narxlarni qayta muzokara qilish",
      "Har chorakda xaridlar haqida umumiy ma’lumot yig‘ish",
      "Tanlov mezonlari va muqobil takliflarni qayd etish"
    ],
    "answer": 3,
    "explanation": "Xavfni kamaytirish qaror asoslari va solishtiriladigan takliflarni tekshirish imkoniga bog‘liq. Manba: 1.4. Korrupsiyaviy xavf-xatarlarni oldini olish va bartaraf etish (1).pdf.",
    "source": "https://drive.google.com/file/d/1WGbQbm2v3BesxlJQZyUHnfVDWd6Ys8uK/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t5-m1",
    "topicId": "m1t5",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Qaror turlarini holatga moslang.\nHolatlar:\n1. Bugungi dars jadvalidagi kutilmagan uzilishni bartaraf etish\n2. Uch yillik rivojlanish yo‘nalishini belgilash\n3. Yillik metodik dastur orqali strategiyani bajarish\nTushunchalar:\nA. Operativ\nB. Taktik\nC. Strategik",
    "options": [
      "1–A; 2–C; 3–B",
      "1–B; 2–C; 3–A",
      "1–C; 2–A; 3–B",
      "1–A; 2–B; 3–C"
    ],
    "answer": 0,
    "explanation": "1 – Operativ; 2 – Strategik; 3 – Taktik. Manba: 1.5. Boshqaruv qarorlari.pdf.",
    "source": "https://drive.google.com/file/d/1YmyxfinZ2pXUVOihLZuVUYmEBwanZ-sV/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t5-m2",
    "topicId": "m1t5",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Qaror qabul qilish jarayonidagi yondashuvlarni moslang.\nHolatlar:\n1. Ta’sir qiladigan xodimlardan muqobil taklif olish\n2. Qaror ijrosi uchun mas’ul va natijani aniq qayd etish\n3. Qabul qilingan qaror sababini jamoaga tushuntirish\nTushunchalar:\nA. Ishtirokchilik\nB. Ochiqlik\nC. Hisobdorlik",
    "options": [
      "1–B; 2–C; 3–A",
      "1–A; 2–B; 3–C",
      "1–A; 2–C; 3–B",
      "1–C; 2–A; 3–B"
    ],
    "answer": 2,
    "explanation": "1 – Ishtirokchilik; 2 – Hisobdorlik; 3 – Ochiqlik. Manba: 1.5. Boshqaruv qarorlari.pdf.",
    "source": "https://drive.google.com/file/d/1YmyxfinZ2pXUVOihLZuVUYmEBwanZ-sV/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t5-s1",
    "topicId": "m1t5",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Muammoni boshqaruv qaroriga aylantirish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Muqobil yechimlarni ishlab chiqish\n2. Ijro rejasini mas’ul va muddat bilan belgilash\n3. Mezonlar asosida muqobilni tanlash\n4. Muammo sababini dalillar bilan aniqlash",
    "options": [
      "4 → 3 → 1 → 2",
      "4 → 1 → 3 → 2",
      "1 → 4 → 3 → 2",
      "4 → 1 → 2 → 3"
    ],
    "answer": 1,
    "explanation": "To‘g‘ri jarayon: Muammo sababini dalillar bilan aniqlash → Muqobil yechimlarni ishlab chiqish → Mezonlar asosida muqobilni tanlash → Ijro rejasini mas’ul va muddat bilan belgilash. Manba: 1.5. Boshqaruv qarorlari.pdf.",
    "source": "https://drive.google.com/file/d/1YmyxfinZ2pXUVOihLZuVUYmEBwanZ-sV/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t5-s2",
    "topicId": "m1t5",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Qabul qilingan qarorning ijrosini nazorat qilish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Kutilgan natija va nazorat indikatorini belgilash\n2. Haqiqiy ijro ma’lumotlarini yig‘ish\n3. Sababga mos tuzatish choralarini belgilash\n4. Natija bilan reja orasidagi og‘ishni topish",
    "options": [
      "1 → 2 → 3 → 4",
      "2 → 1 → 4 → 3",
      "1 → 4 → 2 → 3",
      "1 → 2 → 4 → 3"
    ],
    "answer": 3,
    "explanation": "To‘g‘ri jarayon: Kutilgan natija va nazorat indikatorini belgilash → Haqiqiy ijro ma’lumotlarini yig‘ish → Natija bilan reja orasidagi og‘ishni topish → Sababga mos tuzatish choralarini belgilash. Manba: 1.5. Boshqaruv qarorlari.pdf.",
    "source": "https://drive.google.com/file/d/1YmyxfinZ2pXUVOihLZuVUYmEBwanZ-sV/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t5-c1",
    "topicId": "m1t5",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Ikki taklif bir xil mablag‘ talab qiladi. Birinchisi tez samara beradi, ikkinchisi uch yil davomida ko‘proq bolani qamraydi. Strategik qaror uchun qaysi mezon ustuvor?",
    "options": [
      "Birinchi oyda bajarilgan tadbirlar soni va tezligi",
      "Taklifni bildirgan xodimlarning tajribasi va mavqeyi",
      "Uzoq muddatli ta’sir va resurs samaradorligi",
      "Hujjatlarni tayyorlashga ketadigan vaqt va ish hajmi"
    ],
    "answer": 2,
    "explanation": "Strategik tanlov uzoq muddatli natijaga muvofiq muqobillarni solishtiradi. Manba: 1.5. Boshqaruv qarorlari.pdf.",
    "source": "https://drive.google.com/file/d/1YmyxfinZ2pXUVOihLZuVUYmEBwanZ-sV/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t5-c2",
    "topicId": "m1t5",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Direktor yangi monitoring tartibini tasdiqladi. Bir oy o‘tgach hisobotlar ko‘paydi, lekin o‘qituvchilar natijasi o‘zgarmadi. Qaysi boshqaruv bosqichi hozir zarur?",
    "options": [
      "Ijroni maqsadli indikator bilan solishtirib, qarorni tuzatish",
      "Qaror matnini jamoaga yana bir marta tushuntirish",
      "Hisobot topshirish jarayoniga yana bitta nazoratchi qo‘shish",
      "Keyingi oy uchun yangi hisobot shaklini tayyorlash"
    ],
    "answer": 0,
    "explanation": "Nazoratning maqsadi bajarilgan ishni emas, qaror samaradorligini aniqlashdir. Manba: 1.5. Boshqaruv qarorlari.pdf.",
    "source": "https://drive.google.com/file/d/1YmyxfinZ2pXUVOihLZuVUYmEBwanZ-sV/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t6-m1",
    "topicId": "m1t6",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Maktab imiji elementlarini tasniflang.\nHolatlar:\n1. Maktab axborot kanallarida yagona rang va ramzdan foydalanish\n2. Pedagoglarning jamoada o‘zini qadrlangan deb bilishi\n3. Mahalla vakillarining maktabga nisbatan ishonchi\nTushunchalar:\nA. Ichki imij\nB. Tashqi imij\nC. Vizual imij",
    "options": [
      "1–B; 2–A; 3–C",
      "1–C; 2–A; 3–B",
      "1–A; 2–C; 3–B",
      "1–C; 2–B; 3–A"
    ],
    "answer": 1,
    "explanation": "1 – Vizual imij; 2 – Ichki imij; 3 – Tashqi imij. Manba: 1.6 Maktab imiji.pdf.",
    "source": "https://drive.google.com/file/d/1FkwjOPldWEVgqnDTcoZ7BKFgYf-0Qu6z/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t6-m2",
    "topicId": "m1t6",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Imijni boshqarish tamoyillarini moslang.\nHolatlar:\n1. E’lon qilingan natijani tasdiqlovchi ma’lumot bilan berish\n2. Ota-onalar bilan aloqani yil davomida muntazam olib borish\n3. Noto‘g‘ri xabar tarqalganda tekshirilgan izohni vaqtida berish\nTushunchalar:\nA. Barqarorlik\nB. Haqiqiylik\nC. Tezkorlik",
    "options": [
      "1–C; 2–A; 3–B",
      "1–B; 2–C; 3–A",
      "1–A; 2–B; 3–C",
      "1–B; 2–A; 3–C"
    ],
    "answer": 3,
    "explanation": "1 – Haqiqiylik; 2 – Barqarorlik; 3 – Tezkorlik. Manba: 1.6 Maktab imiji.pdf.",
    "source": "https://drive.google.com/file/d/1FkwjOPldWEVgqnDTcoZ7BKFgYf-0Qu6z/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t6-s1",
    "topicId": "m1t6",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Maktab imijini yaxshilash strategiyasi. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Ota-onalar va jamoa fikrini o‘rganish\n2. Ustuvor imij muammosi va PR rejasini belgilash\n3. Rejadagi aloqa tadbirlarini bajarish\n4. Jamoatchilik fikri o‘zgarishini baholash",
    "options": [
      "1 → 3 → 2 → 4",
      "2 → 1 → 3 → 4",
      "1 → 2 → 3 → 4",
      "1 → 2 → 4 → 3"
    ],
    "answer": 2,
    "explanation": "To‘g‘ri jarayon: Ota-onalar va jamoa fikrini o‘rganish → Ustuvor imij muammosi va PR rejasini belgilash → Rejadagi aloqa tadbirlarini bajarish → Jamoatchilik fikri o‘zgarishini baholash. Manba: 1.6 Maktab imiji.pdf.",
    "source": "https://drive.google.com/file/d/1FkwjOPldWEVgqnDTcoZ7BKFgYf-0Qu6z/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t6-s2",
    "topicId": "m1t6",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Maktabga oid xato xabar yuzasidan kommunikatsiya. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Xabarning manbasi va haqiqiy holatni aniqlash\n2. Jamoatchilik savollari va javob ta’sirini kuzatish\n3. Tegishli kanalda izohni tarqatish\n4. Tasdiqlangan faktlardan mas’ul izohni shakllantirish",
    "options": [
      "1 → 4 → 3 → 2",
      "1 → 3 → 4 → 2",
      "1 → 4 → 2 → 3",
      "4 → 1 → 3 → 2"
    ],
    "answer": 0,
    "explanation": "To‘g‘ri jarayon: Xabarning manbasi va haqiqiy holatni aniqlash → Tasdiqlangan faktlardan mas’ul izohni shakllantirish → Tegishli kanalda izohni tarqatish → Jamoatchilik savollari va javob ta’sirini kuzatish. Manba: 1.6 Maktab imiji.pdf.",
    "source": "https://drive.google.com/file/d/1FkwjOPldWEVgqnDTcoZ7BKFgYf-0Qu6z/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t6-c1",
    "topicId": "m1t6",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Maktab o‘quvchilari tanlovda yaxshi natijaga erishdi. PR guruh bu natijani barcha o‘quvchilarga tegishlidek e’lon qilishni taklif qildi. Direktor qanday yo‘l tutadi?",
    "options": [
      "Natijani maktabning yillik o‘rtacha ko‘rsatkichi bilan almashtirish",
      "Jamoa birdamligini ko‘rsatish uchun umumiy yutuq deb taqdim etish",
      "Faqat tanlov nomini ko‘rsatib, natijalarni e’lon qilmaslik",
      "Ishtirokchilar natijasini dalillar bilan e’lon qilish"
    ],
    "answer": 3,
    "explanation": "Haqiqiylik tamoyili ishonchli va aniq natijalarni taqdim etishni talab qiladi. Manba: 1.6 Maktab imiji.pdf.",
    "source": "https://drive.google.com/file/d/1FkwjOPldWEVgqnDTcoZ7BKFgYf-0Qu6z/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m1t6-c2",
    "topicId": "m1t6",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Maktabning yangi logotipi va sahifasi tayyor. So‘rovnomada esa ota-onalar javobsiz murojaatlar ko‘pligini aytdi. Qaysi chora imijni ko‘proq mustahkamlaydi?",
    "options": [
      "Tanlov va tadbirlar haqidagi postlarni ikki baravar ko‘paytirish",
      "Murojaatga javob berishni takomillashtirib, natijani muntazam o‘lchash",
      "Ota-onalar ishtirokidagi bayram tadbirlarini rejalashtirish",
      "Logotipni ota-onalar takliflariga muvofiq qayta ishlash"
    ],
    "answer": 1,
    "explanation": "Real xizmat sifati va barqaror muloqot imijning tayanchidir. Manba: 1.6 Maktab imiji.pdf.",
    "source": "https://drive.google.com/file/d/1FkwjOPldWEVgqnDTcoZ7BKFgYf-0Qu6z/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t1-m1",
    "topicId": "m2t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Ta’limni tartibga soluvchi hujjatlarni vazifasiga moslang.\nHolatlar:\n1. Fanlar va ularga ajratiladigan o‘quv soatlarini ifodalash\n2. Fan mazmuni va o‘rganiladigan kompetensiyalarni yoritish\n3. Kutiladigan ta’lim natijasi va me’yorini belgilash\nTushunchalar:\nA. O‘quv rejasi\nB. O‘quv dasturi\nC. Davlat ta’lim standarti",
    "options": [
      "1–C; 2–B; 3–A",
      "1–A; 2–C; 3–B",
      "1–A; 2–B; 3–C",
      "1–B; 2–A; 3–C"
    ],
    "answer": 2,
    "explanation": "1 – O‘quv rejasi; 2 – O‘quv dasturi; 3 – Davlat ta’lim standarti. Manba: 2.1.1. Ta’lim sifatini boshqarish.pdf.",
    "source": "https://drive.google.com/file/d/1gQ2QK6MHQR7MbYuG2VmrYqsQ3CKzjepn/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t1-m2",
    "topicId": "m2t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Sifat boshqaruvida kuzatiladigan dalillarni tasniflang.\nHolatlar:\n1. O‘quvchining o‘quv dasturi kompetensiyasini namoyon qilishi\n2. O‘qituvchi darsda mezon asosidagi fikr-mulohaza berishi\n3. Sinfdagi laboratoriya jihozlarining foydalanishga tayyorligi\nTushunchalar:\nA. Jarayon\nB. Natija\nC. Sharoit",
    "options": [
      "1–B; 2–A; 3–C",
      "1–B; 2–C; 3–A",
      "1–A; 2–B; 3–C",
      "1–C; 2–A; 3–B"
    ],
    "answer": 0,
    "explanation": "1 – Natija; 2 – Jarayon; 3 – Sharoit. Manba: 2.1.1. Ta’lim sifatini boshqarish.pdf.",
    "source": "https://drive.google.com/file/d/1gQ2QK6MHQR7MbYuG2VmrYqsQ3CKzjepn/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t1-s1",
    "topicId": "m2t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Dars mazmunining standartga muvofiqligini tekshirish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Kutiladigan kompetensiyani hujjatdan aniqlash\n2. Aniqlangan farqqa metodik chorani belgilash\n3. Dars reja va faoliyatini kuzatish\n4. O‘quvchi ishlari orqali egallangan ko‘nikmani baholash",
    "options": [
      "1 → 3 → 2 → 4",
      "1 → 4 → 3 → 2",
      "3 → 1 → 4 → 2",
      "1 → 3 → 4 → 2"
    ],
    "answer": 3,
    "explanation": "To‘g‘ri jarayon: Kutiladigan kompetensiyani hujjatdan aniqlash → Dars reja va faoliyatini kuzatish → O‘quvchi ishlari orqali egallangan ko‘nikmani baholash → Aniqlangan farqqa metodik chorani belgilash. Manba: 2.1.1. Ta’lim sifatini boshqarish.pdf.",
    "source": "https://drive.google.com/file/d/1gQ2QK6MHQR7MbYuG2VmrYqsQ3CKzjepn/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t1-s2",
    "topicId": "m2t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: O‘quv rejasi asosida ta’lim sifatini monitoring qilish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Kuzatuv indikatorlari va ma’lumot manbasini belgilash\n2. Natija asosida keyingi rejalashtirishni takomillashtirish\n3. Dalillarni indikatorlar bo‘yicha yig‘ish\n4. O‘quv davri uchun reja talablarini tahlil qilish",
    "options": [
      "4 → 1 → 2 → 3",
      "4 → 1 → 3 → 2",
      "1 → 4 → 3 → 2",
      "4 → 3 → 1 → 2"
    ],
    "answer": 1,
    "explanation": "To‘g‘ri jarayon: O‘quv davri uchun reja talablarini tahlil qilish → Kuzatuv indikatorlari va ma’lumot manbasini belgilash → Dalillarni indikatorlar bo‘yicha yig‘ish → Natija asosida keyingi rejalashtirishni takomillashtirish. Manba: 2.1.1. Ta’lim sifatini boshqarish.pdf.",
    "source": "https://drive.google.com/file/d/1gQ2QK6MHQR7MbYuG2VmrYqsQ3CKzjepn/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t1-c1",
    "topicId": "m2t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Sinf o‘quvchilari mavzu ta’riflarini yaxshi yodlagan, lekin yangi vaziyatda o‘rgangan qoidasini qo‘llay olmaydi. Sifat boshqaruvining qaysi yo‘nalishini kuchaytirish kerak?",
    "options": [
      "Amaliy vazifa orqali kompetensiyani baholash",
      "Mavzu ta’riflarini qayta yozdirish va eslab qolishni baholash",
      "Nazariy savollar soni va yozma nazorat davrini ko‘paytirish",
      "O‘tilgan mavzular sonini o‘quv rejasi bilan solishtirish"
    ],
    "answer": 0,
    "explanation": "Kompetensiya bilimni yangi vaziyatda ishlata olish bilan namoyon bo‘ladi. Manba: 2.1.1. Ta’lim sifatini boshqarish.pdf.",
    "source": "https://drive.google.com/file/d/1gQ2QK6MHQR7MbYuG2VmrYqsQ3CKzjepn/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t1-c2",
    "topicId": "m2t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Dars jadvali o‘quv rejasiga mos, darsliklar yetarli. Lekin diagnostikada kutilgan natija bajarilmagan. Qaysi xulosa asosli?",
    "options": [
      "Standart bajarilmaganligi faqat darsliklarning kamligidan keladi",
      "Dars soati rejaga mos bo‘lsa, sifat bo‘yicha muammo bo‘lmaydi",
      "Reja va resursning mavjudligi o‘quv natijasining o‘zini kafolatlamaydi",
      "Diagnostika natijasidan qat’i nazar reja bajarilgan deb hisoblanadi"
    ],
    "answer": 2,
    "explanation": "Sifatni boshqarish sharoit, jarayon va o‘quv natijasini birgalikda tahlil qiladi. Manba: 2.1.1. Ta’lim sifatini boshqarish.pdf.",
    "source": "https://drive.google.com/file/d/1gQ2QK6MHQR7MbYuG2VmrYqsQ3CKzjepn/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t2-m1",
    "topicId": "m2t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: O‘zlashtirishdagi sabablarni dalillarga moslang.\nHolatlar:\n1. Tushuntirish usuli bolaning ehtiyojiga mos bo‘lmasligi\n2. O‘quvchi xato qilishdan qo‘rqib javob bermasligi\n3. O‘quvchi oldingi mavzu asosini bilmagani uchun yangi masalani yecha olmasligi\nTushunchalar:\nA. Psixologik to‘siq\nB. Metodik to‘siq\nC. Kognitiv bo‘shliq",
    "options": [
      "1–B; 2–C; 3–A",
      "1–A; 2–B; 3–C",
      "1–C; 2–A; 3–B",
      "1–B; 2–A; 3–C"
    ],
    "answer": 3,
    "explanation": "1 – Metodik to‘siq; 2 – Psixologik to‘siq; 3 – Kognitiv bo‘shliq. Manba: 2.2. O‘QUVCHILARNING TA’LIM DASTURLARINI O‘ZLASHTIRISH MASALALARI.pdf.",
    "source": "https://drive.google.com/file/d/1V20ivnet30m_mfXuIu5ez67W9pgW8NzO/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t2-m2",
    "topicId": "m2t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Individual rivojlanish vositalarini vazifasiga moslang.\nHolatlar:\n1. O‘quvchining vaqt davomida bajargan ishlari va o‘sishini ko‘rsatish\n2. Qaysi fan va faoliyat o‘quvchini jalb etishini aniqlash\n3. Bir maqsadga turli darajadagi mashqlar orqali yetish\nTushunchalar:\nA. Portfolio\nB. Qiziqishlar xaritasi\nC. Differensial topshiriq",
    "options": [
      "1–B; 2–A; 3–C",
      "1–A; 2–B; 3–C",
      "1–A; 2–C; 3–B",
      "1–C; 2–B; 3–A"
    ],
    "answer": 1,
    "explanation": "1 – Portfolio; 2 – Qiziqishlar xaritasi; 3 – Differensial topshiriq. Manba: 2.2. O‘QUVCHILARNING TA’LIM DASTURLARINI O‘ZLASHTIRISH MASALALARI.pdf.",
    "source": "https://drive.google.com/file/d/1V20ivnet30m_mfXuIu5ez67W9pgW8NzO/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t2-s1",
    "topicId": "m2t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Past o‘zlashtirishni diagnostika orqali yaxshilash. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Bo‘shliq va uning sababini aniqlash\n2. Qayta baholab o‘sish dinamikasini tekshirish\n3. Mavzu bo‘yicha qiyinchilik dalilini yig‘ish\n4. Sababga mos differensial yordamni yo‘lga qo‘yish",
    "options": [
      "3 → 1 → 4 → 2",
      "3 → 4 → 1 → 2",
      "3 → 1 → 2 → 4",
      "1 → 3 → 4 → 2"
    ],
    "answer": 0,
    "explanation": "To‘g‘ri jarayon: Mavzu bo‘yicha qiyinchilik dalilini yig‘ish → Bo‘shliq va uning sababini aniqlash → Sababga mos differensial yordamni yo‘lga qo‘yish → Qayta baholab o‘sish dinamikasini tekshirish. Manba: 2.2. O‘QUVCHILARNING TA’LIM DASTURLARINI O‘ZLASHTIRISH MASALALARI.pdf.",
    "source": "https://drive.google.com/file/d/1V20ivnet30m_mfXuIu5ez67W9pgW8NzO/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t2-s2",
    "topicId": "m2t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: O‘quvchi uchun individual rivojlanish trayektoriyasi. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Erishilgan natijaga ko‘ra navbatdagi maqsadni tanlash\n2. Boshlang‘ich holat va qiziqishni aniqlash\n3. Yaqin natija va mos vazifani belgilash\n4. Portfolioga dalillarni muntazam to‘plash",
    "options": [
      "2 → 3 → 1 → 4",
      "3 → 2 → 4 → 1",
      "2 → 3 → 4 → 1",
      "2 → 4 → 3 → 1"
    ],
    "answer": 2,
    "explanation": "To‘g‘ri jarayon: Boshlang‘ich holat va qiziqishni aniqlash → Yaqin natija va mos vazifani belgilash → Portfolioga dalillarni muntazam to‘plash → Erishilgan natijaga ko‘ra navbatdagi maqsadni tanlash. Manba: 2.2. O‘QUVCHILARNING TA’LIM DASTURLARINI O‘ZLASHTIRISH MASALALARI.pdf.",
    "source": "https://drive.google.com/file/d/1V20ivnet30m_mfXuIu5ez67W9pgW8NzO/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t2-c1",
    "topicId": "m2t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Geometriyada past natija ko‘rsatgan bolalar darsda faol. Qisqa diagnostikada ular kasrlarni qo‘llashda qiynalishi ma’lum bo‘ldi. Eng aniq sabab qaysi?",
    "options": [
      "Jamoa muhitidagi ijtimoiy yakkalanish",
      "Oldingi bilimlardagi kognitiv bo‘shliq",
      "Ota-onalar nazoratining sust tashkil qilinishi",
      "Amaldagi darsning motivatsion yetishmovchiligi"
    ],
    "answer": 1,
    "explanation": "Diagnostika avvalgi tayanch ko‘nikma yetishmasligini ko‘rsatgan. Manba: 2.2. O‘QUVCHILARNING TA’LIM DASTURLARINI O‘ZLASHTIRISH MASALALARI.pdf.",
    "source": "https://drive.google.com/file/d/1V20ivnet30m_mfXuIu5ez67W9pgW8NzO/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t2-c2",
    "topicId": "m2t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Ikki o‘quvchi bir xil past ball oldi. Birida mavzu tushunchasi shakllanmagan, ikkinchisi biladi, ammo baholashda kuchli hayajonlanadi. O‘qituvchi qanday reja tuzishi kerak?",
    "options": [
      "Har ikkisiga bir xil murakkab mashqlar va vaqt belgilash",
      "Har ikki o‘quvchini qo‘shimcha nazorat guruhiga kiritish",
      "Har ikkisi uchun umumiy rag‘batlantirish jadvalini tuzish",
      "Tayanch mashq va xavfsiz baholashni alohida rejalash"
    ],
    "answer": 3,
    "explanation": "Bir xil ball bir xil sabab degani emas; yordam tashxisga mos bo‘lishi kerak. Manba: 2.2. O‘QUVCHILARNING TA’LIM DASTURLARINI O‘ZLASHTIRISH MASALALARI.pdf.",
    "source": "https://drive.google.com/file/d/1V20ivnet30m_mfXuIu5ez67W9pgW8NzO/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t3-m1",
    "topicId": "m2t3",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Kasbga yo‘naltirish tadbirlarini vazifasiga moslang.\nHolatlar:\n1. Turli kasblarning mazmuni va talablarini tanishtirish\n2. Amaliy topshiriq orqali kasb faoliyatini tajribada ko‘rish\n3. Qiziqish va qobiliyatlarni aniqlash uchun suhbat va so‘rov\nTushunchalar:\nA. Kasbiy axborot\nB. Kasbiy sinov\nC. Kasbiy diagnostika",
    "options": [
      "1–A; 2–B; 3–C",
      "1–C; 2–B; 3–A",
      "1–B; 2–A; 3–C",
      "1–A; 2–C; 3–B"
    ],
    "answer": 0,
    "explanation": "1 – Kasbiy axborot; 2 – Kasbiy sinov; 3 – Kasbiy diagnostika. Manba: 2.3. O‘QUVCHILARNI KASBGA YO‘NALTIRISH VA KASB TANLASH MASALALARI.pdf.",
    "source": "https://drive.google.com/file/d/1w6n8U1kuAuRXv72byY3yxAIYjt7yRQRi/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t3-m2",
    "topicId": "m2t3",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Hamkorlar rolini moslang.\nHolatlar:\n1. O‘quvchining tanlovini muhokama va hissiy qo‘llash\n2. Qiziqish va individual imkoniyatlarni tahlil qilish\n3. Kasb jarayonini amaliy muhitda namoyish etish\nTushunchalar:\nA. Ish beruvchi\nB. Oila\nC. Psixolog",
    "options": [
      "1–C; 2–B; 3–A",
      "1–B; 2–A; 3–C",
      "1–B; 2–C; 3–A",
      "1–A; 2–C; 3–B"
    ],
    "answer": 2,
    "explanation": "1 – Oila; 2 – Psixolog; 3 – Ish beruvchi. Manba: 2.3. O‘QUVCHILARNI KASBGA YO‘NALTIRISH VA KASB TANLASH MASALALARI.pdf.",
    "source": "https://drive.google.com/file/d/1w6n8U1kuAuRXv72byY3yxAIYjt7yRQRi/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t3-s1",
    "topicId": "m2t3",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: O‘quvchini ongli kasb tanlashga tayyorlash. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Tajriba natijasini tahlil qilib individual yo‘nalish tanlash\n2. Amaliy tanishuv yoki kasbiy sinovni tashkil qilish\n3. Qobiliyat, qiziqish va ehtiyojni aniqlash\n4. Mos kasblar haqida ishonchli axborot berish",
    "options": [
      "3 → 2 → 4 → 1",
      "3 → 4 → 2 → 1",
      "4 → 3 → 2 → 1",
      "3 → 4 → 1 → 2"
    ],
    "answer": 1,
    "explanation": "To‘g‘ri jarayon: Qobiliyat, qiziqish va ehtiyojni aniqlash → Mos kasblar haqida ishonchli axborot berish → Amaliy tanishuv yoki kasbiy sinovni tashkil qilish → Tajriba natijasini tahlil qilib individual yo‘nalish tanlash. Manba: 2.3. O‘QUVCHILARNI KASBGA YO‘NALTIRISH VA KASB TANLASH MASALALARI.pdf.",
    "source": "https://drive.google.com/file/d/1w6n8U1kuAuRXv72byY3yxAIYjt7yRQRi/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t3-s2",
    "topicId": "m2t3",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Maktabda kasbga yo‘naltirish hamkorlik loyihasi. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Hamkorlar bilan kasbiy tadbir vazifalarini kelishish\n2. O‘quvchilar ehtiyoji va mahalliy imkoniyatlarni o‘rganish\n3. Natija va o‘quvchi fikri asosida rejani yangilash\n4. Amaliy mashg‘ulotlarni tashkil qilish",
    "options": [
      "1 → 2 → 4 → 3",
      "2 → 1 → 3 → 4",
      "2 → 4 → 1 → 3",
      "2 → 1 → 4 → 3"
    ],
    "answer": 3,
    "explanation": "To‘g‘ri jarayon: O‘quvchilar ehtiyoji va mahalliy imkoniyatlarni o‘rganish → Hamkorlar bilan kasbiy tadbir vazifalarini kelishish → Amaliy mashg‘ulotlarni tashkil qilish → Natija va o‘quvchi fikri asosida rejani yangilash. Manba: 2.3. O‘QUVCHILARNI KASBGA YO‘NALTIRISH VA KASB TANLASH MASALALARI.pdf.",
    "source": "https://drive.google.com/file/d/1w6n8U1kuAuRXv72byY3yxAIYjt7yRQRi/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t3-c1",
    "topicId": "m2t3",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Ota-ona farzandini shifokor bo‘lishga undamoqda, o‘quvchi esa texnik loyihalarga qiziqadi. Maktab psixologi qanday yordam beradi?",
    "options": [
      "Eng yuqori daromadli kasblar ro‘yxatiga qarab tanlash",
      "Ota-onaning tanlovini asos deb olib tayyorlovga yo‘naltirish",
      "Qobiliyat va qiziqish dalillarini oila bilan xolis muhokama qilish",
      "O‘quvchini qiziqqan sohaga sinovsiz biriktirish"
    ],
    "answer": 2,
    "explanation": "Ongli tanlov qobiliyat, qiziqish va haqiqiy imkoniyatlarni uyg‘unlashtiradi. Manba: 2.3. O‘QUVCHILARNI KASBGA YO‘NALTIRISH VA KASB TANLASH MASALALARI.pdf.",
    "source": "https://drive.google.com/file/d/1w6n8U1kuAuRXv72byY3yxAIYjt7yRQRi/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t3-c2",
    "topicId": "m2t3",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Kasb kuni o‘tkazildi, bolalar ko‘plab ma’ruza tingladi, ammo kasblarga nisbatan fikri o‘zgarmadi. Keyingi chora qaysi bo‘lishi maqsadga muvofiq?",
    "options": [
      "Kasbga oid amaliy sinov va undan keyingi refleksiyani tashkil qilish",
      "Ma’ruza mavzularini ko‘paytirib boshqa spikerlarni jalb qilish",
      "Tadbirga qatnashgan o‘quvchilar sonini yana oshirish",
      "Kasb nomlarini yodlash bo‘yicha nazorat savollari o‘tkazish"
    ],
    "answer": 0,
    "explanation": "Kasbiy sinov o‘quvchiga kasbning real faoliyatini boshdan kechirish imkonini beradi. Manba: 2.3. O‘QUVCHILARNI KASBGA YO‘NALTIRISH VA KASB TANLASH MASALALARI.pdf.",
    "source": "https://drive.google.com/file/d/1w6n8U1kuAuRXv72byY3yxAIYjt7yRQRi/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t4-m1",
    "topicId": "m2t4",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Baholash turlarini vazifasiga moslang.\nHolatlar:\n1. O‘rganish davomida natijani yaxshilash uchun tavsiya berish\n2. Davr oxirida erishilgan natijani mezon asosida aniqlash\n3. O‘qitishdan oldingi bilim bo‘shliqlarini aniqlash\nTushunchalar:\nA. Diagnostik\nB. Summativ\nC. Formativ",
    "options": [
      "1–A; 2–B; 3–C",
      "1–C; 2–B; 3–A",
      "1–C; 2–A; 3–B",
      "1–B; 2–C; 3–A"
    ],
    "answer": 1,
    "explanation": "1 – Formativ; 2 – Summativ; 3 – Diagnostik. Manba: 2.4. TAʼLIM SIFATINI BAHOLASH.pdf.",
    "source": "https://drive.google.com/file/d/17dSm-NentF_EfqUKepl1CJ-W4FfFUmja/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t4-m2",
    "topicId": "m2t4",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Sifatni baholash yo‘nalishini dalillarga moslang.\nHolatlar:\n1. Darsdagi metod va muloqotning ta’limga ta’siri\n2. O‘quvchilarning yangi vazifani mustaqil bajarish darajasi\n3. Xavfsizlik, jihoz va o‘rganish sharoitining holati\nTushunchalar:\nA. Muhit\nB. Jarayon\nC. Natija",
    "options": [
      "1–A; 2–C; 3–B",
      "1–B; 2–A; 3–C",
      "1–C; 2–B; 3–A",
      "1–B; 2–C; 3–A"
    ],
    "answer": 3,
    "explanation": "1 – Jarayon; 2 – Natija; 3 – Muhit. Manba: 2.4. TAʼLIM SIFATINI BAHOLASH.pdf.",
    "source": "https://drive.google.com/file/d/17dSm-NentF_EfqUKepl1CJ-W4FfFUmja/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t4-s1",
    "topicId": "m2t4",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Ichki monitoringning ma’ruzada ko‘rsatilgan sikli. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Yig‘ilgan dalillarni tahlil qilish\n2. Rejalashtirish\n3. Baholash mezonlarini aniqlash\n4. Boshqaruv qarorini qabul qilish",
    "options": [
      "2 → 1 → 3 → 4",
      "2 → 3 → 4 → 1",
      "2 → 3 → 1 → 4",
      "3 → 2 → 1 → 4"
    ],
    "answer": 2,
    "explanation": "To‘g‘ri jarayon: Rejalashtirish → Baholash mezonlarini aniqlash → Yig‘ilgan dalillarni tahlil qilish → Boshqaruv qarorini qabul qilish. Manba: 2.4. TAʼLIM SIFATINI BAHOLASH.pdf.",
    "source": "https://drive.google.com/file/d/17dSm-NentF_EfqUKepl1CJ-W4FfFUmja/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t4-s2",
    "topicId": "m2t4",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Darsdagi formativ baholashning amaliy sikli. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. O‘quvchidan qisqa topshiriq orqali dalil olish\n2. Dalil asosida rivojlantiruvchi fikr berish\n3. Keyingi faoliyatda aniqlangan bo‘shliqni to‘ldirish\n4. Kutiladigan o‘quv natijasini tushuntirish",
    "options": [
      "4 → 1 → 2 → 3",
      "4 → 2 → 1 → 3",
      "1 → 4 → 2 → 3",
      "4 → 1 → 3 → 2"
    ],
    "answer": 0,
    "explanation": "To‘g‘ri jarayon: Kutiladigan o‘quv natijasini tushuntirish → O‘quvchidan qisqa topshiriq orqali dalil olish → Dalil asosida rivojlantiruvchi fikr berish → Keyingi faoliyatda aniqlangan bo‘shliqni to‘ldirish. Manba: 2.4. TAʼLIM SIFATINI BAHOLASH.pdf.",
    "source": "https://drive.google.com/file/d/17dSm-NentF_EfqUKepl1CJ-W4FfFUmja/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t4-c1",
    "topicId": "m2t4",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: O‘qituvchi dars o‘rtasida qisqa topshiriq berdi, xatolarni aniqlab shu darsning qolgan qismini o‘zgartirdi. Bu qaysi baholash?",
    "options": [
      "Kirish diagnostikasi",
      "Yakuniy summativ baholash",
      "Tashqi akkreditatsiya",
      "Joriy formativ baholash"
    ],
    "answer": 3,
    "explanation": "Baholash natijasi ayni o‘rganish jarayonini yaxshilash uchun ishlatildi. Manba: 2.4. TAʼLIM SIFATINI BAHOLASH.pdf.",
    "source": "https://drive.google.com/file/d/17dSm-NentF_EfqUKepl1CJ-W4FfFUmja/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t4-c2",
    "topicId": "m2t4",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Ikki sinf natijasi 75 foiz. Birinchi sinf avval 50 foiz, ikkinchisi 72 foiz edi. Qaysi xulosa o‘sish bo‘yicha asosli?",
    "options": [
      "Ikkala sinfning o‘sishi teng, chunki yakuniy ball bir xil",
      "Birinchi sinfning o‘sish sur’ati yuqoriroq, yakuniy natija esa teng",
      "O‘sishni taqqoslash uchun faqat o‘quvchilar soni yetarli",
      "Ikkinchi sinf yuqori boshlang‘ich daraja tufayli ko‘proq o‘sgan"
    ],
    "answer": 1,
    "explanation": "Boshlang‘ich va yakuniy natija farqi ta’lim dinamikasini ko‘rsatadi. Manba: 2.4. TAʼLIM SIFATINI BAHOLASH.pdf.",
    "source": "https://drive.google.com/file/d/17dSm-NentF_EfqUKepl1CJ-W4FfFUmja/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t5-m1",
    "topicId": "m2t5",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Bola xavfsizligi yo‘nalishlarini holatlarga moslang.\nHolatlar:\n1. Bolaning qo‘rqmasdan xabar bera olishini ta’minlash\n2. Sport maydonchasi jihozining nosozligini bartaraf etish\n3. Shaxsiy tasvir va ma’lumotni ruxsatsiz tarqatishning oldini olish\nTushunchalar:\nA. Jismoniy\nB. Axborot\nC. Psixologik",
    "options": [
      "1–A; 2–C; 3–B",
      "1–C; 2–B; 3–A",
      "1–C; 2–A; 3–B",
      "1–B; 2–A; 3–C"
    ],
    "answer": 2,
    "explanation": "1 – Psixologik; 2 – Jismoniy; 3 – Axborot. Manba: 2.5. BOLA XAVFSIZLIGI VA FAROVONLIGI.pdf.",
    "source": "https://drive.google.com/file/d/10kZzIBzxnveRBzptbZPMAy9cV7MXRVz8/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t5-m2",
    "topicId": "m2t5",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: SOPning amaliy bosqichlarini holatga moslang.\nHolatlar:\n1. Yordamdan keyin bolaning holatini muntazam tekshirish\n2. Tahdidning takroriyligi va darajasini aniqlash\n3. Tegishli dalillarni maxfiy tartibda saqlash\nTushunchalar:\nA. Qisqa baholash\nB. Hujjatlashtirish\nC. Kuzatuv",
    "options": [
      "1–C; 2–A; 3–B",
      "1–A; 2–C; 3–B",
      "1–B; 2–A; 3–C",
      "1–C; 2–B; 3–A"
    ],
    "answer": 0,
    "explanation": "1 – Kuzatuv; 2 – Qisqa baholash; 3 – Hujjatlashtirish. Manba: 2.5. BOLA XAVFSIZLIGI VA FAROVONLIGI.pdf.",
    "source": "https://drive.google.com/file/d/10kZzIBzxnveRBzptbZPMAy9cV7MXRVz8/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t5-s1",
    "topicId": "m2t5",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Bola xavfsizligi bo‘yicha dastlabki to‘rtta SOP bosqichi. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Vaziyatni qisqa baholash\n2. Tegishli dalillarni hujjatlashtirish\n3. Tezkor xavfsizlikni ta’minlash\n4. Xabarni qabul qilish",
    "options": [
      "4 → 1 → 3 → 2",
      "4 → 3 → 2 → 1",
      "3 → 4 → 1 → 2",
      "4 → 3 → 1 → 2"
    ],
    "answer": 3,
    "explanation": "To‘g‘ri jarayon: Xabarni qabul qilish → Tezkor xavfsizlikni ta’minlash → Vaziyatni qisqa baholash → Tegishli dalillarni hujjatlashtirish. Manba: 2.5. BOLA XAVFSIZLIGI VA FAROVONLIGI.pdf.",
    "source": "https://drive.google.com/file/d/10kZzIBzxnveRBzptbZPMAy9cV7MXRVz8/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t5-s2",
    "topicId": "m2t5",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Kiberbulling bo‘yicha profilaktik tizimni takomillashtirish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Maxfiy xabar kanali va mas’ulni belgilash\n2. O‘quvchi va xodimlarni tushuntirish mashg‘ulotlari bilan qamrash\n3. Kelgan xabarlar va yordam natijalarini kuzatish\n4. Xabar berish imkoniyatlari va xavf holatlarini o‘rganish",
    "options": [
      "4 → 1 → 3 → 2",
      "4 → 1 → 2 → 3",
      "1 → 4 → 2 → 3",
      "4 → 2 → 1 → 3"
    ],
    "answer": 1,
    "explanation": "To‘g‘ri jarayon: Xabar berish imkoniyatlari va xavf holatlarini o‘rganish → Maxfiy xabar kanali va mas’ulni belgilash → O‘quvchi va xodimlarni tushuntirish mashg‘ulotlari bilan qamrash → Kelgan xabarlar va yordam natijalarini kuzatish. Manba: 2.5. BOLA XAVFSIZLIGI VA FAROVONLIGI.pdf.",
    "source": "https://drive.google.com/file/d/10kZzIBzxnveRBzptbZPMAy9cV7MXRVz8/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t5-c1",
    "topicId": "m2t5",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: O‘quvchi sinf guruhidagi masxarani aytdi. Xavfsizligi ta’minlandi, psixolog suhbatlashdi, ammo yozishmalar o‘chirilishidan oldin saqlanmadi. Qaysi bosqich yetarli bajarilmagan?",
    "options": [
      "Hujjatlashtirish va dalillarni saqlash",
      "Tezkor xavfsizlikni ta’minlash",
      "Psixologik yordamni tashkil etish",
      "O‘quvchidan xabarni qabul qilish"
    ],
    "answer": 0,
    "explanation": "Holatga oid dalillar keyingi xolis o‘rganish va yordamni ta’minlaydi. Manba: 2.5. BOLA XAVFSIZLIGI VA FAROVONLIGI.pdf.",
    "source": "https://drive.google.com/file/d/10kZzIBzxnveRBzptbZPMAy9cV7MXRVz8/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m2t5-c2",
    "topicId": "m2t5",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Ota-ona boshqa bolalar ismlari bilan birga nizoli voqeani sinf guruhiga yozishni so‘radi. Direktor qanday yo‘l tutishi kerak?",
    "options": [
      "Vaziyatga oid yozishmalarni hamma ko‘rishi uchun vaqtincha saqlash",
      "Guruhdagi barcha ota-onalarga to‘liq ma’lumot yuborib munozara qilish",
      "Holatni maxfiy tartibda tekshirishi va tegishli tomonlarga izoh berishi",
      "Faqat umumiy yig‘ilishda shaxslar nomini aytib muhokama qilish"
    ],
    "answer": 2,
    "explanation": "Maxfiylikni saqlash va bolaning manfaatini ustuvor qo‘yish zarur. Manba: 2.5. BOLA XAVFSIZLIGI VA FAROVONLIGI.pdf.",
    "source": "https://drive.google.com/file/d/10kZzIBzxnveRBzptbZPMAy9cV7MXRVz8/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3t1-m1",
    "topicId": "m3t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Rahbarning kompetensiyalarini moslang.\nHolatlar:\n1. Pedagogga amaliy kuzatuv asosida rivojlantiruvchi tavsiya berish\n2. Uzoq muddatli maqsad va resursni uyg‘unlashtirish\n3. Qarorni manfaatlar to‘qnashuvisiz xolis qabul qilish\nTushunchalar:\nA. Strategik fikrlash\nB. Murabbiylik\nC. Etik boshqaruv",
    "options": [
      "1–C; 2–A; 3–B",
      "1–A; 2–B; 3–C",
      "1–B; 2–C; 3–A",
      "1–B; 2–A; 3–C"
    ],
    "answer": 3,
    "explanation": "1 – Murabbiylik; 2 – Strategik fikrlash; 3 – Etik boshqaruv. Manba: 3.1. Zamonaviy rahbar xususiyatlari va boshqaruv kompetensiyasi.pdf.",
    "source": "https://drive.google.com/file/d/1wY8UZ6oKvQHQW9G58HVI6-iR8muiABkT/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3t1-m2",
    "topicId": "m3t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Liderlikdagi faoliyatni yo‘nalishga moslang.\nHolatlar:\n1. Kunlik ish tartibi va ijroni muvofiqlashtirish\n2. Dars sifati va o‘quvchi rivojiga yo‘naltirish\n3. Jamoada ekspertlarga yetakchilik vakolatini berish\nTushunchalar:\nA. Pedagogik liderlik\nB. Taqsimlangan liderlik\nC. Ma’muriy boshqaruv",
    "options": [
      "1–A; 2–C; 3–B",
      "1–C; 2–A; 3–B",
      "1–B; 2–A; 3–C",
      "1–C; 2–B; 3–A"
    ],
    "answer": 1,
    "explanation": "1 – Ma’muriy boshqaruv; 2 – Pedagogik liderlik; 3 – Taqsimlangan liderlik. Manba: 3.1. Zamonaviy rahbar xususiyatlari va boshqaruv kompetensiyasi.pdf.",
    "source": "https://drive.google.com/file/d/1wY8UZ6oKvQHQW9G58HVI6-iR8muiABkT/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3t1-s1",
    "topicId": "m3t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Pedagogik lider sifatida maktabni rivojlantirish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Ta’lim natijasidagi bo‘shliqni aniqlash\n2. O‘sish dalillari asosida yordamni moslashtirish\n3. Jamoa bilan ustuvor kompetensiyani belgilash\n4. Mentorlik va metodik yordamni tashkil qilish",
    "options": [
      "1 → 3 → 4 → 2",
      "1 → 3 → 2 → 4",
      "3 → 1 → 4 → 2",
      "1 → 4 → 3 → 2"
    ],
    "answer": 0,
    "explanation": "To‘g‘ri jarayon: Ta’lim natijasidagi bo‘shliqni aniqlash → Jamoa bilan ustuvor kompetensiyani belgilash → Mentorlik va metodik yordamni tashkil qilish → O‘sish dalillari asosida yordamni moslashtirish. Manba: 3.1. Zamonaviy rahbar xususiyatlari va boshqaruv kompetensiyasi.pdf.",
    "source": "https://drive.google.com/file/d/1wY8UZ6oKvQHQW9G58HVI6-iR8muiABkT/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3t1-s2",
    "topicId": "m3t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Direktorning o‘z kasbiy kompetensiyasini rivojlantirishi. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Rivojlantirish kerak bo‘lgan ko‘nikmani aniqlash\n2. O‘z faoliyatiga dalillar asosida baho berish\n3. O‘zgarishni tahlil qilib navbatdagi maqsadni tanlash\n4. O‘rganish va amaliy sinov rejasini bajarish",
    "options": [
      "1 → 2 → 4 → 3",
      "2 → 1 → 3 → 4",
      "2 → 1 → 4 → 3",
      "2 → 4 → 1 → 3"
    ],
    "answer": 2,
    "explanation": "To‘g‘ri jarayon: O‘z faoliyatiga dalillar asosida baho berish → Rivojlantirish kerak bo‘lgan ko‘nikmani aniqlash → O‘rganish va amaliy sinov rejasini bajarish → O‘zgarishni tahlil qilib navbatdagi maqsadni tanlash. Manba: 3.1. Zamonaviy rahbar xususiyatlari va boshqaruv kompetensiyasi.pdf.",
    "source": "https://drive.google.com/file/d/1wY8UZ6oKvQHQW9G58HVI6-iR8muiABkT/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3t1-c1",
    "topicId": "m3t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Rahbar hisobotlar bo‘yicha kuchli, ammo dars sifatida o‘sish sezilmaydi. Maktab maqsadi o‘quvchi natijasi. Qaysi rolni kuchaytirishi kerak?",
    "options": [
      "Tashqi kommunikatsiya liderligi",
      "Pedagogik jarayon liderligi",
      "Ma’muriy ishlar nazorati",
      "Moddiy resurslar boshqaruvi"
    ],
    "answer": 1,
    "explanation": "Pedagogik liderlik o‘qitish va o‘rganish sifatiga bevosita yo‘naltiriladi. Manba: 3.1. Zamonaviy rahbar xususiyatlari va boshqaruv kompetensiyasi.pdf.",
    "source": "https://drive.google.com/file/d/1wY8UZ6oKvQHQW9G58HVI6-iR8muiABkT/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3t1-c2",
    "topicId": "m3t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Metodbirlashma rahbarlari tajribali, lekin har bir kichik metodik qarorni direktor tasdiqlaydi. Qaysi o‘zgarish ularning yetakchiligini rivojlantiradi?",
    "options": [
      "Vazifalarni faqat o‘rinbosarlar orqali uzatish",
      "Har haftalik metodik hisobotni kengaytirish",
      "Barcha qarorni yagona jadvalda nazorat qilish",
      "Qaror vakolatlarini kelishilgan aniq chegaralarda taqsimlash"
    ],
    "answer": 3,
    "explanation": "Taqsimlangan liderlikda ekspertlar mas’uliyat va qaror huquqiga ega bo‘ladi. Manba: 3.1. Zamonaviy rahbar xususiyatlari va boshqaruv kompetensiyasi.pdf.",
    "source": "https://drive.google.com/file/d/1wY8UZ6oKvQHQW9G58HVI6-iR8muiABkT/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3-spiritual-m1",
    "topicId": "m3-spiritual",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Rahbarning ma’naviy fazilatlarini moslang.\nHolatlar:\n1. Kamchilikni yashirmasdan ishonchli ma’lumot taqdim etish\n2. Bir xil sharoitda xodimlarga yagona mezon qo‘llash\n3. Qarorning oqibati uchun javobgarlikni qabul qilish\nTushunchalar:\nA. Mas’uliyat\nB. Halollik\nC. Adolat",
    "options": [
      "1–B; 2–C; 3–A",
      "1–B; 2–A; 3–C",
      "1–A; 2–C; 3–B",
      "1–C; 2–B; 3–A"
    ],
    "answer": 0,
    "explanation": "1 – Halollik; 2 – Adolat; 3 – Mas’uliyat. Manba: 3.2. Ta’lim muassasasi rahbarlari ma’naviy qiyofasining rivojlanishi.pdf.",
    "source": "https://drive.google.com/file/d/1wp1R3dP9-gJbK_oPhQ3tTCtnCOrVOrrf/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3-spiritual-m2",
    "topicId": "m3-spiritual",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Foresayt elementlarini mazmuniga moslang.\nHolatlar:\n1. Vaqt davomida kuzatilayotgan o‘zgarish yo‘nalishi\n2. Ehtimoliy manzaralarni hisobga olib ustuvor chorani belgilash\n3. Kelajakning dalillarga asoslangan ehtimoliy manzarasi\nTushunchalar:\nA. Trend\nB. Strategik tanlov\nC. Ssenariy",
    "options": [
      "1–C; 2–B; 3–A",
      "1–A; 2–C; 3–B",
      "1–A; 2–B; 3–C",
      "1–B; 2–A; 3–C"
    ],
    "answer": 2,
    "explanation": "1 – Trend; 2 – Strategik tanlov; 3 – Ssenariy. Manba: 3.2. Ta’lim muassasasi rahbarlari ma’naviy qiyofasining rivojlanishi.pdf.",
    "source": "https://drive.google.com/file/d/1wp1R3dP9-gJbK_oPhQ3tTCtnCOrVOrrf/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3-spiritual-s1",
    "topicId": "m3-spiritual",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Axloqiy ziddiyat yuzasidan qaror. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Natijani tahlil qilib mas’uliyatni ta’minlash\n2. Qadriyatlar va oqibatlarni baholash\n3. Fakt va manfaatdor tomonlarni aniqlash\n4. Adolatli muqobilni tanlab asoslash",
    "options": [
      "3 → 4 → 2 → 1",
      "3 → 2 → 4 → 1",
      "2 → 3 → 4 → 1",
      "3 → 2 → 1 → 4"
    ],
    "answer": 1,
    "explanation": "To‘g‘ri jarayon: Fakt va manfaatdor tomonlarni aniqlash → Qadriyatlar va oqibatlarni baholash → Adolatli muqobilni tanlab asoslash → Natijani tahlil qilib mas’uliyatni ta’minlash. Manba: 3.2. Ta’lim muassasasi rahbarlari ma’naviy qiyofasining rivojlanishi.pdf.",
    "source": "https://drive.google.com/file/d/1wp1R3dP9-gJbK_oPhQ3tTCtnCOrVOrrf/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3-spiritual-s2",
    "topicId": "m3-spiritual",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Foresayt asosida maktab madaniyatini rivojlantirish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Yangi tendensiyalar asosida rejani yangilash\n2. Hozirgi madaniyat va tendensiyalarni o‘rganish\n3. Kelajak uchun muqobil manzaralarni shakllantirish\n4. Istalgan manzaraga yaqinlashtiruvchi rejani tanlash",
    "options": [
      "2 → 3 → 1 → 4",
      "3 → 2 → 4 → 1",
      "2 → 4 → 3 → 1",
      "2 → 3 → 4 → 1"
    ],
    "answer": 3,
    "explanation": "To‘g‘ri jarayon: Hozirgi madaniyat va tendensiyalarni o‘rganish → Kelajak uchun muqobil manzaralarni shakllantirish → Istalgan manzaraga yaqinlashtiruvchi rejani tanlash → Yangi tendensiyalar asosida rejani yangilash. Manba: 3.2. Ta’lim muassasasi rahbarlari ma’naviy qiyofasining rivojlanishi.pdf.",
    "source": "https://drive.google.com/file/d/1wp1R3dP9-gJbK_oPhQ3tTCtnCOrVOrrf/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3-spiritual-c1",
    "topicId": "m3-spiritual",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Direktor yuqori natijani ko‘rsatish uchun muammoli sinf ko‘rsatkichini hisobotdan chiqarishni taklif qildi. Qaysi fazilat sinovdan o‘tmoqda?",
    "options": [
      "Tashabbuskorlik va ijodkorlik",
      "Vaqtni boshqarish va intizom",
      "Halollik va javobgarlik",
      "Muloqot va moslashuvchanlik"
    ],
    "answer": 2,
    "explanation": "Ishonchli hisobotni saqlash halollik va javobgarlikka bog‘liq. Manba: 3.2. Ta’lim muassasasi rahbarlari ma’naviy qiyofasining rivojlanishi.pdf.",
    "source": "https://drive.google.com/file/d/1wp1R3dP9-gJbK_oPhQ3tTCtnCOrVOrrf/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3-spiritual-c2",
    "topicId": "m3-spiritual",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Rahbar malakali yaqin tanishi va boshqa nomzod o‘rtasida tanlov qilmoqda. Uning shaxsiy moyilligi bor. Qaysi yondashuv axloqiy?",
    "options": [
      "Nomzodlarni xolis va yagona mezonda baholash",
      "Tanlovni tajribali xodimlar fikriga to‘liq topshirish",
      "Nomzodlarni tanlashni keyingi yig‘ilishga qoldirish",
      "Har ikki nomzoddan qo‘shimcha tavsiyanoma olish"
    ],
    "answer": 0,
    "explanation": "Adolat shaxsiy yaqinlik emas, bir xil dalil va mezonga tayanadi. Manba: 3.2. Ta’lim muassasasi rahbarlari ma’naviy qiyofasining rivojlanishi.pdf.",
    "source": "https://drive.google.com/file/d/1wp1R3dP9-gJbK_oPhQ3tTCtnCOrVOrrf/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3t2-m1",
    "topicId": "m3t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Eyzenxauer matritsasidagi vazifalarni moslang.\nHolatlar:\n1. Bugungi avariya tufayli sinflar xavfsizligini ta’minlash\n2. Kelgusi chorak uchun pedagoglar rivojlanish rejasini tuzish\n3. Boshqa xodim bajara oladigan tezkor tashkiliy qo‘ng‘iroq\nTushunchalar:\nA. Muhim, shoshilinch emas\nB. Muhim va shoshilinch\nC. Shoshilinch, muhim emas",
    "options": [
      "1–C; 2–A; 3–B",
      "1–B; 2–A; 3–C",
      "1–B; 2–C; 3–A",
      "1–A; 2–B; 3–C"
    ],
    "answer": 1,
    "explanation": "1 – Muhim va shoshilinch; 2 – Muhim, shoshilinch emas; 3 – Shoshilinch, muhim emas. Manba: 3.3. RAHBARNING BOSHQARUV VA SHAXSIY SAMARADORLIGINI RIVOJLANTIRISH.pdf.",
    "source": "https://drive.google.com/file/d/1llb-chZcgQOy5VmmC5P0agxPq-_rHa2X/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3t2-m2",
    "topicId": "m3t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Delegatsiya elementlarini moslang.\nHolatlar:\n1. Vazifa kompetensiyaga mos xodimga biriktirilishi\n2. Kelishilgan muddatda mahsulot va indikatorni tekshirish\n3. Ijrochiga zarur qaror huquqi va resurs ajratilishi\nTushunchalar:\nA. Natija nazorati\nB. Ijrochini tanlash\nC. Vakolat berish",
    "options": [
      "1–B; 2–C; 3–A",
      "1–C; 2–A; 3–B",
      "1–A; 2–B; 3–C",
      "1–B; 2–A; 3–C"
    ],
    "answer": 3,
    "explanation": "1 – Ijrochini tanlash; 2 – Natija nazorati; 3 – Vakolat berish. Manba: 3.3. RAHBARNING BOSHQARUV VA SHAXSIY SAMARADORLIGINI RIVOJLANTIRISH.pdf.",
    "source": "https://drive.google.com/file/d/1llb-chZcgQOy5VmmC5P0agxPq-_rHa2X/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3t2-s1",
    "topicId": "m3t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Direktorning kunlik ustuvorliklarini tartiblash. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Bajarish, rejalash va topshirishni belgilash\n2. Kun yakunida natijani tahlil qilish\n3. Muhimlik va shoshilinchlikni ajratish\n4. Vazifalar ro‘yxatini yig‘ish",
    "options": [
      "3 → 4 → 1 → 2",
      "4 → 1 → 3 → 2",
      "4 → 3 → 1 → 2",
      "4 → 3 → 2 → 1"
    ],
    "answer": 2,
    "explanation": "To‘g‘ri jarayon: Vazifalar ro‘yxatini yig‘ish → Muhimlik va shoshilinchlikni ajratish → Bajarish, rejalash va topshirishni belgilash → Kun yakunida natijani tahlil qilish. Manba: 3.3. RAHBARNING BOSHQARUV VA SHAXSIY SAMARADORLIGINI RIVOJLANTIRISH.pdf.",
    "source": "https://drive.google.com/file/d/1llb-chZcgQOy5VmmC5P0agxPq-_rHa2X/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3t2-s2",
    "topicId": "m3t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Mas’uliyatli delegatsiyani tashkil etish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Natijani muhokama qilib fikr bildirish\n2. Topshiriladigan vazifa natijasini aniqlash\n3. Muddat va nazorat nuqtasini kelishish\n4. Mos ijrochi va zarur vakolatni tanlash",
    "options": [
      "2 → 4 → 3 → 1",
      "4 → 2 → 3 → 1",
      "2 → 3 → 4 → 1",
      "2 → 4 → 1 → 3"
    ],
    "answer": 0,
    "explanation": "To‘g‘ri jarayon: Topshiriladigan vazifa natijasini aniqlash → Mos ijrochi va zarur vakolatni tanlash → Muddat va nazorat nuqtasini kelishish → Natijani muhokama qilib fikr bildirish. Manba: 3.3. RAHBARNING BOSHQARUV VA SHAXSIY SAMARADORLIGINI RIVOJLANTIRISH.pdf.",
    "source": "https://drive.google.com/file/d/1llb-chZcgQOy5VmmC5P0agxPq-_rHa2X/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3t2-c1",
    "topicId": "m3t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Direktor kunini mayda qo‘ng‘iroqlarga sarflaydi, yillik strategik reja esa kechikmoqda. Matritsada qaysi yo‘nalishga vaqt ajratishi kerak?",
    "options": [
      "Shoshilinch, muhim bo‘lmagan vazifalar",
      "Muhim ham, shoshilinch ham bo‘lmagan vazifalar",
      "Muhim va doimiy shoshilinch vazifalar",
      "Muhim, shoshilinch bo‘lmagan vazifalar"
    ],
    "answer": 3,
    "explanation": "Strategik rejalashtirish ikkinchi kvadrantga kiradi. Manba: 3.3. RAHBARNING BOSHQARUV VA SHAXSIY SAMARADORLIGINI RIVOJLANTIRISH.pdf.",
    "source": "https://drive.google.com/file/d/1llb-chZcgQOy5VmmC5P0agxPq-_rHa2X/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3t2-c2",
    "topicId": "m3t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Rahbar o‘rinbosarga loyiha topshirdi, ammo har bir kichik harakat uchun ruxsat so‘rashni talab qildi. Qaysi delegatsiya elementi yetishmayapti?",
    "options": [
      "Loyiha uchun aniq muddat",
      "Mustaqil qaror uchun vakolat",
      "Bajarilgan ishga yakuniy baho",
      "Ijrochining kasbiy kompetensiyasi"
    ],
    "answer": 1,
    "explanation": "Vazifa bilan birga kerakli qaror vakolati berilmasa, delegatsiya ishlamaydi. Manba: 3.3. RAHBARNING BOSHQARUV VA SHAXSIY SAMARADORLIGINI RIVOJLANTIRISH.pdf.",
    "source": "https://drive.google.com/file/d/1llb-chZcgQOy5VmmC5P0agxPq-_rHa2X/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3t3-m1",
    "topicId": "m3t3",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Kasbiy rivojlanish rejalarini darajasiga moslang.\nHolatlar:\n1. Maktabda uch yillik pedagogik kompetensiya ustuvorligi\n2. Kelasi haftadagi o‘zaro dars kuzatuvi jadvali\n3. Chorak uchun mentorlik va metodik seminarlar rejasi\nTushunchalar:\nA. Operatsion\nB. Taktik\nC. Strategik",
    "options": [
      "1–C; 2–B; 3–A",
      "1–A; 2–C; 3–B",
      "1–C; 2–A; 3–B",
      "1–B; 2–A; 3–C"
    ],
    "answer": 2,
    "explanation": "1 – Strategik; 2 – Operatsion; 3 – Taktik. Manba: 3.4. Pedagog xodimlarni kasbiy rivojlantirish va ish samaradorligini oshirish.pdf.",
    "source": "https://drive.google.com/file/d/1UAVS68ieu2Ftjjc1qlX53K8OQZXsfGaa/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3t3-m2",
    "topicId": "m3t3",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Kasbiy rivojlanish shakllarini moslang.\nHolatlar:\n1. Tajribali ustoz yangi pedagogga individual yordam beradi\n2. Pedagoglar darsni birgalikda rejalab kuzatadi va tahlil qiladi\n3. Pedagog o‘z darsidagi natija va kamchilikni dalil bilan tahlil qiladi\nTushunchalar:\nA. Lesson Study\nB. Mentorlik\nC. Refleksiya",
    "options": [
      "1–B; 2–A; 3–C",
      "1–C; 2–A; 3–B",
      "1–B; 2–C; 3–A",
      "1–A; 2–B; 3–C"
    ],
    "answer": 0,
    "explanation": "1 – Mentorlik; 2 – Lesson Study; 3 – Refleksiya. Manba: 3.4. Pedagog xodimlarni kasbiy rivojlantirish va ish samaradorligini oshirish.pdf.",
    "source": "https://drive.google.com/file/d/1UAVS68ieu2Ftjjc1qlX53K8OQZXsfGaa/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3t3-s1",
    "topicId": "m3t3",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Kasbiy ehtiyojga mos metodik yordam. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Mos metodik yordamni tanlab amalga oshirish\n2. Dars va o‘quvchi natijasidagi o‘sishni baholash\n3. Rivojlantiriladigan pedagog kompetensiyasini aniqlash\n4. O‘quvchi natijasi va dars dalillarini yig‘ish",
    "options": [
      "3 → 4 → 1 → 2",
      "4 → 1 → 3 → 2",
      "4 → 3 → 2 → 1",
      "4 → 3 → 1 → 2"
    ],
    "answer": 3,
    "explanation": "To‘g‘ri jarayon: O‘quvchi natijasi va dars dalillarini yig‘ish → Rivojlantiriladigan pedagog kompetensiyasini aniqlash → Mos metodik yordamni tanlab amalga oshirish → Dars va o‘quvchi natijasidagi o‘sishni baholash. Manba: 3.4. Pedagog xodimlarni kasbiy rivojlantirish va ish samaradorligini oshirish.pdf.",
    "source": "https://drive.google.com/file/d/1UAVS68ieu2Ftjjc1qlX53K8OQZXsfGaa/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3t3-s2",
    "topicId": "m3t3",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Tadqiqotga asoslangan dars sikli. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Kuzatuvni tahlil qilib darsni takomillashtirish\n2. Hamkorlikda tadqiqot darsini rejalash\n3. Darsni o‘tkazib o‘quvchi faoliyatini kuzatish\n4. O‘rganish muammosini va maqsadni aniqlash",
    "options": [
      "4 → 2 → 1 → 3",
      "4 → 2 → 3 → 1",
      "4 → 3 → 2 → 1",
      "2 → 4 → 3 → 1"
    ],
    "answer": 1,
    "explanation": "To‘g‘ri jarayon: O‘rganish muammosini va maqsadni aniqlash → Hamkorlikda tadqiqot darsini rejalash → Darsni o‘tkazib o‘quvchi faoliyatini kuzatish → Kuzatuvni tahlil qilib darsni takomillashtirish. Manba: 3.4. Pedagog xodimlarni kasbiy rivojlantirish va ish samaradorligini oshirish.pdf.",
    "source": "https://drive.google.com/file/d/1UAVS68ieu2Ftjjc1qlX53K8OQZXsfGaa/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3t3-c1",
    "topicId": "m3t3",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Maktabda past natijalar aynan matnli masalalarda ko‘rinadi. Rejada barcha pedagog uchun bir xil AKT seminari bor. Qanday o‘zgartirish asosli?",
    "options": [
      "Yordamni aniq metodik bo‘shliqqa yo‘naltirish",
      "Seminar natijasini ishtirokchilar soni bilan baholash",
      "Seminar sonini oshirib qatnashuvni majburiy qilish",
      "AKT bo‘yicha eng tajribali trenerni almashtirish"
    ],
    "answer": 0,
    "explanation": "UKR real o‘quv ehtiyojiga va pedagog kompetensiyasidagi bo‘shliqqa moslanadi. Manba: 3.4. Pedagog xodimlarni kasbiy rivojlantirish va ish samaradorligini oshirish.pdf.",
    "source": "https://drive.google.com/file/d/1UAVS68ieu2Ftjjc1qlX53K8OQZXsfGaa/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m3t3-c2",
    "topicId": "m3t3",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Tajribali ustoz yangi o‘qituvchining darsini kuzatdi. U faqat yakuniy ball qo‘ydi, rivojlanish tavsiyasi bermadi. Qaysi element kam?",
    "options": [
      "Davriy ma’muriy nazorat jadvali",
      "O‘quv rejasining bajarilish hisobi",
      "Kuzatuv daliliga tayangan konstruktiv fikr",
      "Pedagogning umumiy reytingini e’lon qilish"
    ],
    "answer": 2,
    "explanation": "Mentorlikda kuzatuv natijasi rivojlanish bo‘yicha aniq yordamga aylanishi kerak. Manba: 3.4. Pedagog xodimlarni kasbiy rivojlantirish va ish samaradorligini oshirish.pdf.",
    "source": "https://drive.google.com/file/d/1UAVS68ieu2Ftjjc1qlX53K8OQZXsfGaa/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t1-m1",
    "topicId": "m4t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: HR strategik sikli elementlarini moslang.\nHolatlar:\n1. Muhim vazifalarni kelajakda bajara oladigan kadrlarni tayyorlash\n2. Kelgusi yil qaysi fanlardan mutaxassis kerakligini hisoblash\n3. Yangi xodimni maktab tartibi va jamoa bilan tanishtirish\nTushunchalar:\nA. Vorislik\nB. Kadrlar rejalashtiruvi\nC. Induksiya",
    "options": [
      "1–C; 2–B; 3–A",
      "1–A; 2–C; 3–B",
      "1–B; 2–A; 3–C",
      "1–A; 2–B; 3–C"
    ],
    "answer": 3,
    "explanation": "1 – Vorislik; 2 – Kadrlar rejalashtiruvi; 3 – Induksiya. Manba: 4.1. INSON RESURSLARINI BOSHQARISH STRATEGIYASI.pdf.",
    "source": "https://drive.google.com/file/d/1RD99v0UlfcxPHUvEhuzWiZQZGvID4tcF/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t1-m2",
    "topicId": "m4t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Xodimni saqlab qolish yondashuvlarini moslang.\nHolatlar:\n1. Mezon asosida belgilangan moliyaviy rag‘bat\n2. Kompetensiya bo‘shlig‘iga mos mentorlik va trening\n3. Yutuqni e’tirof etish va kasbiy o‘sish imkoniyati\nTushunchalar:\nA. Moddiy motivatsiya\nB. Nomoddiy motivatsiya\nC. Kasbiy rivojlanish",
    "options": [
      "1–C; 2–A; 3–B",
      "1–A; 2–C; 3–B",
      "1–B; 2–C; 3–A",
      "1–A; 2–B; 3–C"
    ],
    "answer": 1,
    "explanation": "1 – Moddiy motivatsiya; 2 – Kasbiy rivojlanish; 3 – Nomoddiy motivatsiya. Manba: 4.1. INSON RESURSLARINI BOSHQARISH STRATEGIYASI.pdf.",
    "source": "https://drive.google.com/file/d/1RD99v0UlfcxPHUvEhuzWiZQZGvID4tcF/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t1-s1",
    "topicId": "m4t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: HR siklining dastlabki bosqichlari. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Yangi xodimni kasbiy muhitga moslashtirish\n2. Kasbiy rivojlanish rejasini amalga oshirish\n3. Kadrlar tarkibiga ehtiyojni aniqlash\n4. Kompetensiyaga mos nomzodni tanlash",
    "options": [
      "3 → 4 → 1 → 2",
      "4 → 3 → 1 → 2",
      "3 → 4 → 2 → 1",
      "3 → 1 → 4 → 2"
    ],
    "answer": 0,
    "explanation": "To‘g‘ri jarayon: Kadrlar tarkibiga ehtiyojni aniqlash → Kompetensiyaga mos nomzodni tanlash → Yangi xodimni kasbiy muhitga moslashtirish → Kasbiy rivojlanish rejasini amalga oshirish. Manba: 4.1. INSON RESURSLARINI BOSHQARISH STRATEGIYASI.pdf.",
    "source": "https://drive.google.com/file/d/1RD99v0UlfcxPHUvEhuzWiZQZGvID4tcF/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t1-s2",
    "topicId": "m4t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Kadrlar vorisligini rejalash. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Tayyorlikni natijalar bilan tekshirish\n2. Maktab uchun muhim vazifa va kompetensiyalarni aniqlash\n3. Salohiyatli xodimlarni dalil asosida tanlash\n4. Maqsadli mentorlik va rivojlantiruvchi vazifa berish",
    "options": [
      "3 → 2 → 4 → 1",
      "2 → 4 → 3 → 1",
      "2 → 3 → 4 → 1",
      "2 → 3 → 1 → 4"
    ],
    "answer": 2,
    "explanation": "To‘g‘ri jarayon: Maktab uchun muhim vazifa va kompetensiyalarni aniqlash → Salohiyatli xodimlarni dalil asosida tanlash → Maqsadli mentorlik va rivojlantiruvchi vazifa berish → Tayyorlikni natijalar bilan tekshirish. Manba: 4.1. INSON RESURSLARINI BOSHQARISH STRATEGIYASI.pdf.",
    "source": "https://drive.google.com/file/d/1RD99v0UlfcxPHUvEhuzWiZQZGvID4tcF/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t1-c1",
    "topicId": "m4t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Maktabda ikki tajribali matematika o‘qituvchisi keyingi yil ketadi. Direktor vakansiya ochilgandan keyin chora ko‘rishni rejalashtirmoqda. Qaysi yo‘nalish sust?",
    "options": [
      "Nomoddiy rag‘batlantirish tizimi",
      "Strategik kadrlar rejalashtiruvi",
      "Yangi xodimni induksiya qilish",
      "Joriy faoliyatni davriy baholash"
    ],
    "answer": 1,
    "explanation": "Kadrlar ehtiyojini oldindan prognozlash HR rejalashtiruvidir. Manba: 4.1. INSON RESURSLARINI BOSHQARISH STRATEGIYASI.pdf.",
    "source": "https://drive.google.com/file/d/1RD99v0UlfcxPHUvEhuzWiZQZGvID4tcF/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t1-c2",
    "topicId": "m4t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Yangi o‘qituvchi malakali, ammo maktabning ichki tartibi va metodik ishlariga moslasholmayapti. Eng tegishli HR chorasi qaysi?",
    "options": [
      "Vakansiya mezonlarini qayta ishlab chiqish",
      "Kadrlar zaxirasini qayta hisoblash",
      "Yillik attestatsiya rejasini tuzish",
      "Induksiya va individual mentorlik"
    ],
    "answer": 3,
    "explanation": "Induksiya yangi xodimning kasbiy va ijtimoiy moslashuviga yordam beradi. Manba: 4.1. INSON RESURSLARINI BOSHQARISH STRATEGIYASI.pdf.",
    "source": "https://drive.google.com/file/d/1RD99v0UlfcxPHUvEhuzWiZQZGvID4tcF/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t2-m1",
    "topicId": "m4t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Mehnat hujjatlarining maqsadini moslang.\nHolatlar:\n1. Xodim va ish beruvchining individual mehnat shartlari\n2. Jamoa darajasidagi o‘zaro mehnat va ijtimoiy majburiyatlar\n3. Muassasadagi ish intizomi va tashkiliy tartib\nTushunchalar:\nA. Jamoa shartnomasi\nB. Ichki mehnat tartibi\nC. Mehnat shartnomasi",
    "options": [
      "1–C; 2–A; 3–B",
      "1–A; 2–C; 3–B",
      "1–C; 2–B; 3–A",
      "1–B; 2–A; 3–C"
    ],
    "answer": 0,
    "explanation": "1 – Mehnat shartnomasi; 2 – Jamoa shartnomasi; 3 – Ichki mehnat tartibi. Manba: 4.2. Ta’lim muassasalarida mehnat munosabatlari va mehnat qonunchiligi..pdf.",
    "source": "https://drive.google.com/file/d/1-PwQwPzRzXD5pRQSoyopq6LYtby2Q4KX/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t2-m2",
    "topicId": "m4t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Mehnat munosabatlari vaziyatini tasniflang.\nHolatlar:\n1. Xodim xizmat vazifalarini bajaradigan davr\n2. Sog‘lom va xavfsiz ishlash sharoitlarini ta’minlash\n3. Xodim mehnat vazifasidan ozod bo‘lgan davr\nTushunchalar:\nA. Ish vaqti\nB. Dam olish vaqti\nC. Mehnatni muhofaza qilish",
    "options": [
      "1–C; 2–A; 3–B",
      "1–B; 2–C; 3–A",
      "1–A; 2–C; 3–B",
      "1–A; 2–B; 3–C"
    ],
    "answer": 2,
    "explanation": "1 – Ish vaqti; 2 – Mehnatni muhofaza qilish; 3 – Dam olish vaqti. Manba: 4.2. Ta’lim muassasalarida mehnat munosabatlari va mehnat qonunchiligi..pdf.",
    "source": "https://drive.google.com/file/d/1-PwQwPzRzXD5pRQSoyopq6LYtby2Q4KX/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t2-s1",
    "topicId": "m4t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Yangi xodimni ishga qabul qilishning hujjatli jarayoni. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Mehnat shartnomasini rasmiylashtirish\n2. Tomonlar bilan mehnat shartlarini kelishish\n3. Xodimni vazifasi va ichki tartib bilan tanishtirish\n4. Lavozim talabi va nomzod hujjatlarini tekshirish",
    "options": [
      "4 → 1 → 2 → 3",
      "4 → 2 → 1 → 3",
      "2 → 4 → 1 → 3",
      "4 → 2 → 3 → 1"
    ],
    "answer": 1,
    "explanation": "To‘g‘ri jarayon: Lavozim talabi va nomzod hujjatlarini tekshirish → Tomonlar bilan mehnat shartlarini kelishish → Mehnat shartnomasini rasmiylashtirish → Xodimni vazifasi va ichki tartib bilan tanishtirish. Manba: 4.2. Ta’lim muassasalarida mehnat munosabatlari va mehnat qonunchiligi..pdf.",
    "source": "https://drive.google.com/file/d/1-PwQwPzRzXD5pRQSoyopq6LYtby2Q4KX/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t2-s2",
    "topicId": "m4t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Mehnat nizosini dastlabki o‘rganish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Asosli yechimni belgilangan tartibda rasmiylashtirish\n2. Mehnat shartlari va amaldagi me’yorni tekshirish\n3. Tomonlarning dalil va izohlarini baholash\n4. Nizoga sabab bo‘lgan holatni qayd etish",
    "options": [
      "4 → 3 → 2 → 1",
      "2 → 4 → 3 → 1",
      "4 → 2 → 1 → 3",
      "4 → 2 → 3 → 1"
    ],
    "answer": 3,
    "explanation": "To‘g‘ri jarayon: Nizoga sabab bo‘lgan holatni qayd etish → Mehnat shartlari va amaldagi me’yorni tekshirish → Tomonlarning dalil va izohlarini baholash → Asosli yechimni belgilangan tartibda rasmiylashtirish. Manba: 4.2. Ta’lim muassasalarida mehnat munosabatlari va mehnat qonunchiligi..pdf.",
    "source": "https://drive.google.com/file/d/1-PwQwPzRzXD5pRQSoyopq6LYtby2Q4KX/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t2-c1",
    "topicId": "m4t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Xodimning individual ish sharti og‘zaki o‘zgartirilgan, hujjatlar esa eski holicha. Rahbar nima tekshirishi kerak?",
    "options": [
      "Pedagogik kengashning o‘tgan yil qarorlarini",
      "O‘quvchi davomatining umumiy ko‘rsatkichlarini",
      "Mehnat shartlari va rasmiy kelishuvni",
      "Yillik ta’til jadvali va mukofot ro‘yxatini"
    ],
    "answer": 2,
    "explanation": "Individual mehnat shartlari amaldagi qonunchilik va rasmiy hujjatlar asosida yuritiladi. Manba: 4.2. Ta’lim muassasalarida mehnat munosabatlari va mehnat qonunchiligi..pdf.",
    "source": "https://drive.google.com/file/d/1-PwQwPzRzXD5pRQSoyopq6LYtby2Q4KX/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t2-c2",
    "topicId": "m4t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Xodim sport zali jihozlari nosozligi haqida xabar berdi. Direktor ish jarayonini uzmaslikni istaydi. Qaysi yo‘nalish ustuvor?",
    "options": [
      "Mehnatni muhofaza qilish va aniqlangan xavfni bartaraf etish",
      "Mavjud jihozlar inventar sonini tekshirish",
      "Ish hajmini reja bo‘yicha qayta taqsimlash",
      "Xodimlar davomatini to‘liq qayd etishni kuchaytirish"
    ],
    "answer": 0,
    "explanation": "Xavfsiz mehnat sharoiti jarayonning uzluksizligidan ustuvor. Manba: 4.2. Ta’lim muassasalarida mehnat munosabatlari va mehnat qonunchiligi..pdf.",
    "source": "https://drive.google.com/file/d/1-PwQwPzRzXD5pRQSoyopq6LYtby2Q4KX/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t3-m1",
    "topicId": "m4t3",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Kadr hujjatlarini vazifasiga moslang.\nHolatlar:\n1. Kadrlar buyruqlarini qayd etish va izlashga xizmat qiladi\n2. Xodim vazifasi va vakolatlarini belgilaydi\n3. Xodimga oid asoslovchi hujjatlarni tizimlaydi\nTushunchalar:\nA. Buyruqlar jurnali\nB. Lavozim yo‘riqnomasi\nC. Shaxsiy yig‘majild",
    "options": [
      "1–A; 2–C; 3–B",
      "1–A; 2–B; 3–C",
      "1–B; 2–A; 3–C",
      "1–C; 2–B; 3–A"
    ],
    "answer": 1,
    "explanation": "1 – Buyruqlar jurnali; 2 – Lavozim yo‘riqnomasi; 3 – Shaxsiy yig‘majild. Manba: 4.3. UMUMIY O‘RTA TA’LIM TIZIMIDA KADRLARGA OID HUJJATLARNING YURITILISHI .pdf.",
    "source": "https://drive.google.com/file/d/1WnRPDhw6DlANX_jQHinCvLr3yY1JosmH/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t3-m2",
    "topicId": "m4t3",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Hujjat yuritish vositalarini moslang.\nHolatlar:\n1. Safarga yuborilgan xodim haqidagi ma’lumotni hisobga oladi\n2. Xodim ichki hujjat bilan tanishganini qayd etadi\n3. Yig‘majild ichidagi hujjatlar tarkibini ko‘rsatadi\nTushunchalar:\nA. Ichki ro‘yxat\nB. Xizmat safari reyestri\nC. Tanishtirish jurnali",
    "options": [
      "1–B; 2–A; 3–C",
      "1–A; 2–C; 3–B",
      "1–C; 2–B; 3–A",
      "1–B; 2–C; 3–A"
    ],
    "answer": 3,
    "explanation": "1 – Xizmat safari reyestri; 2 – Tanishtirish jurnali; 3 – Ichki ro‘yxat. Manba: 4.3. UMUMIY O‘RTA TA’LIM TIZIMIDA KADRLARGA OID HUJJATLARNING YURITILISHI .pdf.",
    "source": "https://drive.google.com/file/d/1WnRPDhw6DlANX_jQHinCvLr3yY1JosmH/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t3-s1",
    "topicId": "m4t3",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Xodim shaxsiy yig‘majildini tashkil etish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Zarur asoslovchi hujjatlarni tekshirish\n2. Hujjatlarni mantiqiy tartibda yig‘majildga joylash\n3. Maxfiy saqlash hamda yangilanish tartibini ta’minlash\n4. Ichki ro‘yxat va hisobga olishni yuritish",
    "options": [
      "2 → 1 → 4 → 3",
      "1 → 4 → 2 → 3",
      "1 → 2 → 4 → 3",
      "1 → 2 → 3 → 4"
    ],
    "answer": 2,
    "explanation": "To‘g‘ri jarayon: Zarur asoslovchi hujjatlarni tekshirish → Hujjatlarni mantiqiy tartibda yig‘majildga joylash → Ichki ro‘yxat va hisobga olishni yuritish → Maxfiy saqlash hamda yangilanish tartibini ta’minlash. Manba: 4.3. UMUMIY O‘RTA TA’LIM TIZIMIDA KADRLARGA OID HUJJATLARNING YURITILISHI .pdf.",
    "source": "https://drive.google.com/file/d/1WnRPDhw6DlANX_jQHinCvLr3yY1JosmH/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t3-s2",
    "topicId": "m4t3",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Kadrlar buyrug‘i ijrosini kuzatish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Buyruqni rasmiylashtirib ro‘yxatdan o‘tkazish\n2. Tegishli xodimlarni hujjat bilan tanishtirish\n3. Buyruq uchun asosni tekshirish\n4. Ijro va saqlanishni nazorat qilish",
    "options": [
      "3 → 1 → 2 → 4",
      "3 → 1 → 4 → 2",
      "1 → 3 → 2 → 4",
      "3 → 2 → 1 → 4"
    ],
    "answer": 0,
    "explanation": "To‘g‘ri jarayon: Buyruq uchun asosni tekshirish → Buyruqni rasmiylashtirib ro‘yxatdan o‘tkazish → Tegishli xodimlarni hujjat bilan tanishtirish → Ijro va saqlanishni nazorat qilish. Manba: 4.3. UMUMIY O‘RTA TA’LIM TIZIMIDA KADRLARGA OID HUJJATLARNING YURITILISHI .pdf.",
    "source": "https://drive.google.com/file/d/1WnRPDhw6DlANX_jQHinCvLr3yY1JosmH/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t3-c1",
    "topicId": "m4t3",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Xodimga yangi vazifalar yuklandi, ammo lavozim yo‘riqnomasi eski. Keyin mas’uliyat yuzasidan nizo chiqdi. Qaysi hujjat eng bevosita ahamiyatli?",
    "options": [
      "Shaxsiy varaqalar reyestri",
      "Xizmat safari jurnali",
      "Tanishtirish jurnali",
      "Lavozim yo‘riqnomasi"
    ],
    "answer": 3,
    "explanation": "Vazifa va vakolat chegarasini lavozim yo‘riqnomasi aniqlashtiradi. Manba: 4.3. UMUMIY O‘RTA TA’LIM TIZIMIDA KADRLARGA OID HUJJATLARNING YURITILISHI .pdf.",
    "source": "https://drive.google.com/file/d/1WnRPDhw6DlANX_jQHinCvLr3yY1JosmH/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t3-c2",
    "topicId": "m4t3",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Kadrlar bo‘limi xodimlarning ma’lumotlarini umumiy ochiq papkada saqlamoqda. Qaysi nazorat birinchi o‘rinda?",
    "options": [
      "Hujjatlarning nusxalarini ko‘paytirish",
      "Kirish huquqini vazifaga mos cheklash",
      "Jildlar nomini yagona shaklga keltirish",
      "Arxiv ko‘rsatkichlarini umumiy jadvalga kiritish"
    ],
    "answer": 1,
    "explanation": "Kadr hujjatlariga kirish faqat xizmat zarurati asosida beriladi. Manba: 4.3. UMUMIY O‘RTA TA’LIM TIZIMIDA KADRLARGA OID HUJJATLARNING YURITILISHI .pdf.",
    "source": "https://drive.google.com/file/d/1WnRPDhw6DlANX_jQHinCvLr3yY1JosmH/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t4-m1",
    "topicId": "m4t4",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Faoliyat baholash shakllarini moslang.\nHolatlar:\n1. Xodimning o‘z faoliyatini dalillar bilan tahlil qilishi\n2. Muayyan vazifa tugagach natijani baholash\n3. Chorak yoki yil yakunida reja bo‘yicha baholash\nTushunchalar:\nA. Operativ\nB. Davriy\nC. O‘z-o‘zini baholash",
    "options": [
      "1–B; 2–A; 3–C",
      "1–A; 2–C; 3–B",
      "1–C; 2–A; 3–B",
      "1–C; 2–B; 3–A"
    ],
    "answer": 2,
    "explanation": "1 – O‘z-o‘zini baholash; 2 – Operativ; 3 – Davriy. Manba: 4.4. Inson resurslari faoliyatini baholash.pdf.",
    "source": "https://drive.google.com/file/d/1csNC2hRQXWPcOiDvWZfyN-zH2ZjRDdK-/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t4-m2",
    "topicId": "m4t4",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Baholash vositalarini moslang.\nHolatlar:\n1. Natijani aniq miqdoriy ko‘rsatkich bilan kuzatish\n2. Kasbiy faoliyat dalillarini tizimli jamlash\n3. Kuchli va zaif jihat, imkoniyat va tahdidlarni ajratish\nTushunchalar:\nA. Portfolio\nB. KPI\nC. SWOT",
    "options": [
      "1–B; 2–A; 3–C",
      "1–A; 2–B; 3–C",
      "1–C; 2–A; 3–B",
      "1–B; 2–C; 3–A"
    ],
    "answer": 0,
    "explanation": "1 – KPI; 2 – Portfolio; 3 – SWOT. Manba: 4.4. Inson resurslari faoliyatini baholash.pdf.",
    "source": "https://drive.google.com/file/d/1csNC2hRQXWPcOiDvWZfyN-zH2ZjRDdK-/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t4-s1",
    "topicId": "m4t4",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Dars kuzatuvi asosida pedagog faoliyatini baholash. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Pedagog bilan rivojlantiruvchi fikrni muhokama qilish\n2. Dars rejasi va kuzatuv mezonini o‘rganish\n3. Dalillarni mezon bilan solishtirish\n4. Dars jarayonida dalillarni qayd etish",
    "options": [
      "2 → 3 → 4 → 1",
      "2 → 4 → 1 → 3",
      "4 → 2 → 3 → 1",
      "2 → 4 → 3 → 1"
    ],
    "answer": 3,
    "explanation": "To‘g‘ri jarayon: Dars rejasi va kuzatuv mezonini o‘rganish → Dars jarayonida dalillarni qayd etish → Dalillarni mezon bilan solishtirish → Pedagog bilan rivojlantiruvchi fikrni muhokama qilish. Manba: 4.4. Inson resurslari faoliyatini baholash.pdf.",
    "source": "https://drive.google.com/file/d/1csNC2hRQXWPcOiDvWZfyN-zH2ZjRDdK-/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t4-s2",
    "topicId": "m4t4",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: KPI tizimini joriy qilish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Ko‘rsatkich va o‘lchov usulini belgilash\n2. Natijaga mos rivojlantiruvchi choralarni belgilash\n3. Maktab maqsadiga mos natijani tanlash\n4. Davriy ma’lumotni tekshirish",
    "options": [
      "1 → 3 → 4 → 2",
      "3 → 1 → 4 → 2",
      "3 → 1 → 2 → 4",
      "3 → 4 → 1 → 2"
    ],
    "answer": 1,
    "explanation": "To‘g‘ri jarayon: Maktab maqsadiga mos natijani tanlash → Ko‘rsatkich va o‘lchov usulini belgilash → Davriy ma’lumotni tekshirish → Natijaga mos rivojlantiruvchi choralarni belgilash. Manba: 4.4. Inson resurslari faoliyatini baholash.pdf.",
    "source": "https://drive.google.com/file/d/1csNC2hRQXWPcOiDvWZfyN-zH2ZjRDdK-/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t4-c1",
    "topicId": "m4t4",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Pedagog ko‘plab metodik tadbirga qatnashgan, lekin dars natijalari o‘smagan. Qaysi KPI maqsadga yaqinroq?",
    "options": [
      "O‘quvchilarning amaliy kompetensiyasidagi o‘sish",
      "Seminarlarda ishtirok etish chastotasi",
      "Metodik yig‘ilishlarda qatnashish ulushi",
      "Taqdimot va ishlanmalar umumiy soni"
    ],
    "answer": 0,
    "explanation": "KPI faoliyat hajmi o‘rniga maqsadga tegishli natijani o‘lchashi kerak. Manba: 4.4. Inson resurslari faoliyatini baholash.pdf.",
    "source": "https://drive.google.com/file/d/1csNC2hRQXWPcOiDvWZfyN-zH2ZjRDdK-/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m4t4-c2",
    "topicId": "m4t4",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Dars kuzatuvi bo‘yicha rahbar faqat tanqid va past ball berdi. O‘qituvchi xatoni qanday tuzatishni bilmayapti. Qaysi yondashuv yetishmagan?",
    "options": [
      "Davriy kuzatuvning umumiy jadvali",
      "Baholash natijasining elektron hisobi",
      "Dalilga tayangan rivojlantiruvchi fikr",
      "Dars rejasini oldindan nazorat qilish"
    ],
    "answer": 2,
    "explanation": "Baholash kamchilikni tuzatish uchun aniq yo‘l ko‘rsatishi kerak. Manba: 4.4. Inson resurslari faoliyatini baholash.pdf.",
    "source": "https://drive.google.com/file/d/1csNC2hRQXWPcOiDvWZfyN-zH2ZjRDdK-/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m5t1-m1",
    "topicId": "m5t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Hujjat turlarini vazifasiga moslang.\nHolatlar:\n1. Muassasa tuzilishi va faoliyat tartibini ifodalash\n2. Muayyan boshqaruv qarori va ijro topshirig‘ini rasmiylashtirish\n3. Umumiy qoida va talablarni belgilash\nTushunchalar:\nA. Farmoyish hujjati\nB. Tashkiliy hujjat\nC. Normativ hujjat",
    "options": [
      "1–A; 2–B; 3–C",
      "1–C; 2–A; 3–B",
      "1–B; 2–C; 3–A",
      "1–B; 2–A; 3–C"
    ],
    "answer": 3,
    "explanation": "1 – Tashkiliy hujjat; 2 – Farmoyish hujjati; 3 – Normativ hujjat. Manba: 5.1. Boshqaruvda normativ-huquqiy hujjatlar bilan ishlash.pdf.",
    "source": "https://drive.google.com/file/d/1SsXu-91ivk71cTsSSRHDfbicK82AeFUL/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m5t1-m2",
    "topicId": "m5t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Huquqiy savodxonlik tekshiruvlarini moslang.\nHolatlar:\n1. Talab aynan qaysi tashkilot va holatlarga tegishli ekanini aniqlash\n2. Hujjatga keyingi o‘zgartirishlar kiritilganini aniqlash\n3. Qarorni qaysi organ yoki mansabdor shaxs qabul qilishi mumkinligini tekshirish\nTushunchalar:\nA. Amaldagi tahrir\nB. Qo‘llanish doirasi\nC. Vakolat",
    "options": [
      "1–C; 2–A; 3–B",
      "1–B; 2–A; 3–C",
      "1–A; 2–B; 3–C",
      "1–B; 2–C; 3–A"
    ],
    "answer": 1,
    "explanation": "1 – Qo‘llanish doirasi; 2 – Amaldagi tahrir; 3 – Vakolat. Manba: 5.1. Boshqaruvda normativ-huquqiy hujjatlar bilan ishlash.pdf.",
    "source": "https://drive.google.com/file/d/1SsXu-91ivk71cTsSSRHDfbicK82AeFUL/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m5t1-s1",
    "topicId": "m5t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Qaror uchun huquqiy asosni tekshirish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Boshqaruv masalasini aniq ifodalash\n2. Amaldagi tahrir va qo‘llanish doirasini tekshirish\n3. Tegishli hujjatlarni rasmiy manbadan topish\n4. Qarorni aniqlangan huquqiy asos bilan rasmiylashtirish",
    "options": [
      "1 → 3 → 2 → 4",
      "1 → 2 → 3 → 4",
      "3 → 1 → 2 → 4",
      "1 → 3 → 4 → 2"
    ],
    "answer": 0,
    "explanation": "To‘g‘ri jarayon: Boshqaruv masalasini aniq ifodalash → Tegishli hujjatlarni rasmiy manbadan topish → Amaldagi tahrir va qo‘llanish doirasini tekshirish → Qarorni aniqlangan huquqiy asos bilan rasmiylashtirish. Manba: 5.1. Boshqaruvda normativ-huquqiy hujjatlar bilan ishlash.pdf.",
    "source": "https://drive.google.com/file/d/1SsXu-91ivk71cTsSSRHDfbicK82AeFUL/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m5t1-s2",
    "topicId": "m5t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Yangi normativ talabni maktab amaliyotiga tatbiq etish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Talabning mazmun va doirasini tahlil qilish\n2. Ichki hujjat va jarayonlardagi farqni aniqlash\n3. Ijroni tekshirish va aniqlangan kamchilikni tuzatish\n4. Ichki tartibni moslashtirib mas’ullarga tushuntirish",
    "options": [
      "1 → 2 → 3 → 4",
      "1 → 4 → 2 → 3",
      "1 → 2 → 4 → 3",
      "2 → 1 → 4 → 3"
    ],
    "answer": 2,
    "explanation": "To‘g‘ri jarayon: Talabning mazmun va doirasini tahlil qilish → Ichki hujjat va jarayonlardagi farqni aniqlash → Ichki tartibni moslashtirib mas’ullarga tushuntirish → Ijroni tekshirish va aniqlangan kamchilikni tuzatish. Manba: 5.1. Boshqaruvda normativ-huquqiy hujjatlar bilan ishlash.pdf.",
    "source": "https://drive.google.com/file/d/1SsXu-91ivk71cTsSSRHDfbicK82AeFUL/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m5t1-c1",
    "topicId": "m5t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Direktor internetdan olingan uch yil avvalgi yo‘riqnomaga asoslanib qaror qilmoqchi. Xodim yangi tahrir chiqqanini aytdi. Birinchi vazifa qaysi?",
    "options": [
      "Eski yo‘riqnomani kengash muhokamasiga qo‘yish",
      "Rasmiy manbadan amaldagi tartibni tekshirish",
      "Boshqa maktablarning amaliyotini solishtirish",
      "Ish yurituvchi xodimning og‘zaki fikrini olish"
    ],
    "answer": 1,
    "explanation": "Huquqiy qaror amaldagi hujjatga asoslanishi kerak. Manba: 5.1. Boshqaruvda normativ-huquqiy hujjatlar bilan ishlash.pdf.",
    "source": "https://drive.google.com/file/d/1SsXu-91ivk71cTsSSRHDfbicK82AeFUL/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m5t1-c2",
    "topicId": "m5t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Maktab ichki nizomi yuqori turuvchi me’yor bilan mos kelmayapti. Qaysi harakat to‘g‘ri?",
    "options": [
      "Ichki nizomni avvalgidek qo‘llash haqida bayonnoma tuzish",
      "Ichki qoidani direktor buyrug‘i bilan ustuvor deb e’lon qilish",
      "Me’yorni faqat yangi xodimlarga qo‘llashni belgilash",
      "Ichki nizomni amaldagi qoida va talablarga moslashtirish"
    ],
    "answer": 3,
    "explanation": "Ichki hujjat yuqori yuridik kuchdagi amaldagi talablarga zid bo‘lmasligi lozim. Manba: 5.1. Boshqaruvda normativ-huquqiy hujjatlar bilan ishlash.pdf.",
    "source": "https://drive.google.com/file/d/1SsXu-91ivk71cTsSSRHDfbicK82AeFUL/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m5t2-m1",
    "topicId": "m5t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Ish yuritish hujjatlarini vazifasiga moslang.\nHolatlar:\n1. Aniqlangan holat yoki bajarilgan ishni tasdiqlash\n2. Rahbarning ijro uchun rasmiy topshirig‘ini belgilash\n3. Yig‘ilish muhokamasi va qabul qilingan qarorlarni qayd etish\nTushunchalar:\nA. Buyruq\nB. Dalolatnoma\nC. Bayonnoma",
    "options": [
      "1–B; 2–A; 3–C",
      "1–A; 2–B; 3–C",
      "1–C; 2–A; 3–B",
      "1–B; 2–C; 3–A"
    ],
    "answer": 0,
    "explanation": "1 – Dalolatnoma; 2 – Buyruq; 3 – Bayonnoma. Manba: 5.2. Maktabda ish yuritish hujjatlari bilan ishlash va hisobdorlik.pdf.",
    "source": "https://drive.google.com/file/d/1LgLxXIw_y17WLR6O9zRapGnR-TdfcZGJ/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m5t2-m2",
    "topicId": "m5t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Murojaatlar bilan ishlash elementlarini moslang.\nHolatlar:\n1. Ijrochi va topshiriqni belgilash\n2. Javob tayyorlanishi va bajarilish holatini kuzatish\n3. Kelgan murojaatga kuzatiladigan qayd berish\nTushunchalar:\nA. Ijro nazorati\nB. Rezolyutsiya\nC. Ro‘yxatga olish",
    "options": [
      "1–A; 2–B; 3–C",
      "1–C; 2–A; 3–B",
      "1–B; 2–A; 3–C",
      "1–B; 2–C; 3–A"
    ],
    "answer": 2,
    "explanation": "1 – Rezolyutsiya; 2 – Ijro nazorati; 3 – Ro‘yxatga olish. Manba: 5.2. Maktabda ish yuritish hujjatlari bilan ishlash va hisobdorlik.pdf.",
    "source": "https://drive.google.com/file/d/1LgLxXIw_y17WLR6O9zRapGnR-TdfcZGJ/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m5t2-s1",
    "topicId": "m5t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Yozma murojaat bilan ishlashning umumiy jarayoni. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Murojaat mazmunini tekshirib javob tayyorlash\n2. Javob yuborilganini va ijroni qayd qilish\n3. Murojaatni qabul qilib ro‘yxatga olish\n4. Vakolatli ijrochi va vazifani belgilash",
    "options": [
      "3 → 4 → 2 → 1",
      "3 → 4 → 1 → 2",
      "3 → 1 → 4 → 2",
      "4 → 3 → 1 → 2"
    ],
    "answer": 1,
    "explanation": "To‘g‘ri jarayon: Murojaatni qabul qilib ro‘yxatga olish → Vakolatli ijrochi va vazifani belgilash → Murojaat mazmunini tekshirib javob tayyorlash → Javob yuborilganini va ijroni qayd qilish. Manba: 5.2. Maktabda ish yuritish hujjatlari bilan ishlash va hisobdorlik.pdf.",
    "source": "https://drive.google.com/file/d/1LgLxXIw_y17WLR6O9zRapGnR-TdfcZGJ/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m5t2-s2",
    "topicId": "m5t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Hujjatni arxivga topshirish uchun tayyorlash. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Saqlash muddatlarini amaldagi ro‘yxat bilan tekshirish\n2. Yig‘majild va ichki hisobni rasmiylashtirish\n3. Bajarilgan hujjatlarni turlarga ajratish\n4. Arxivga topshirish va saqlanishni qayd etish",
    "options": [
      "3 → 1 → 4 → 2",
      "3 → 2 → 1 → 4",
      "1 → 3 → 2 → 4",
      "3 → 1 → 2 → 4"
    ],
    "answer": 3,
    "explanation": "To‘g‘ri jarayon: Bajarilgan hujjatlarni turlarga ajratish → Saqlash muddatlarini amaldagi ro‘yxat bilan tekshirish → Yig‘majild va ichki hisobni rasmiylashtirish → Arxivga topshirish va saqlanishni qayd etish. Manba: 5.2. Maktabda ish yuritish hujjatlari bilan ishlash va hisobdorlik.pdf.",
    "source": "https://drive.google.com/file/d/1LgLxXIw_y17WLR6O9zRapGnR-TdfcZGJ/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m5t2-c1",
    "topicId": "m5t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Murojaatga javob yozildi, lekin qachon kelgani va kimga topshirilgani qayd qilinmagan. Qaysi kamchilik ustuvor?",
    "options": [
      "Arxiv papkalari bo‘yicha tasnif yetishmasligi",
      "Javob xatining til uslubi yetarli emasligi",
      "Qabul va ijro izining yuritilmaganligi",
      "Murojaat matnining hajmi noto‘g‘ri tanlangani"
    ],
    "answer": 2,
    "explanation": "Hisobdorlik qabul, ijrochi va yakuniy javobni kuzatish imkonini talab qiladi. Manba: 5.2. Maktabda ish yuritish hujjatlari bilan ishlash va hisobdorlik.pdf.",
    "source": "https://drive.google.com/file/d/1LgLxXIw_y17WLR6O9zRapGnR-TdfcZGJ/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m5t2-c2",
    "topicId": "m5t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Kotib bir xil nomdagi hujjatlarning eski va yangi nusxalarini aralashtirib yubordi. Qaysi chora xatoni takrorlanishidan saqlaydi?",
    "options": [
      "Versiya va ro‘yxat bo‘yicha yagona tartib",
      "Qo‘shimcha nusxalarni barcha xodimga yuborish",
      "Hujjatlar sonini chorakda bir hisoblash",
      "Hujjatlarni mavzu nomi bilan umumiy papkaga to‘plash"
    ],
    "answer": 0,
    "explanation": "Versiya nazorati aynan qaysi nusxa amalda ekanini aniqlashga yordam beradi. Manba: 5.2. Maktabda ish yuritish hujjatlari bilan ishlash va hisobdorlik.pdf.",
    "source": "https://drive.google.com/file/d/1LgLxXIw_y17WLR6O9zRapGnR-TdfcZGJ/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m6t1-m1",
    "topicId": "m6t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Ota-onalar bilan hamkorlik shakllarini moslang.\nHolatlar:\n1. Maktab va oila o‘zaro fikr va taklif almashishi\n2. Ota-onaning maktab tadbiriga ixtiyoriy ko‘magi\n3. Mutaxassis ota-onaning kasbi haqida bolaga amaliy yo‘l ko‘rsatishi\nTushunchalar:\nA. Ikki tomonlama muloqot\nB. Mentorlik\nC. Volonterlik",
    "options": [
      "1–B; 2–C; 3–A",
      "1–A; 2–C; 3–B",
      "1–A; 2–B; 3–C",
      "1–C; 2–A; 3–B"
    ],
    "answer": 1,
    "explanation": "1 – Ikki tomonlama muloqot; 2 – Volonterlik; 3 – Mentorlik. Manba: 6_1_MAKTABNING_OTA_ONALAR_VA_JAMOATCHILIK_BILAN_HAMKORLIGI_KSA.pdf.",
    "source": "https://drive.google.com/file/d/12kZTyx_CjTeaRVTYr3HcsMt8HPlpfJjf/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m6t1-m2",
    "topicId": "m6t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Hamkorlik ishtirokchilari rolini moslang.\nHolatlar:\n1. Sinf darajasidagi doimiy oila bilan muloqotni yuritish\n2. Farzandining rivojlanishi yuzasidan maktab bilan hamkorlik qilish\n3. Jamoatchilikning maktab rivojidagi ishtirokini kuchaytirish\nTushunchalar:\nA. Ota-ona\nB. Sinf rahbari\nC. Kuzatuv kengashi",
    "options": [
      "1–C; 2–A; 3–B",
      "1–A; 2–B; 3–C",
      "1–B; 2–C; 3–A",
      "1–B; 2–A; 3–C"
    ],
    "answer": 3,
    "explanation": "1 – Sinf rahbari; 2 – Ota-ona; 3 – Kuzatuv kengashi. Manba: 6_1_MAKTABNING_OTA_ONALAR_VA_JAMOATCHILIK_BILAN_HAMKORLIGI_KSA.pdf.",
    "source": "https://drive.google.com/file/d/12kZTyx_CjTeaRVTYr3HcsMt8HPlpfJjf/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m6t1-s1",
    "topicId": "m6t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Ota-onalar bilan hamkorlik rejasini shakllantirish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Umumiy ustuvor maqsadlarni kelishish\n2. Oilalarning ehtiyoj va imkoniyatlarini o‘rganish\n3. Ishtirok va natijani baholash\n4. Tadbir, mas’ul va muddatni belgilash",
    "options": [
      "2 → 4 → 1 → 3",
      "2 → 1 → 3 → 4",
      "2 → 1 → 4 → 3",
      "1 → 2 → 4 → 3"
    ],
    "answer": 2,
    "explanation": "To‘g‘ri jarayon: Oilalarning ehtiyoj va imkoniyatlarini o‘rganish → Umumiy ustuvor maqsadlarni kelishish → Tadbir, mas’ul va muddatni belgilash → Ishtirok va natijani baholash. Manba: 6_1_MAKTABNING_OTA_ONALAR_VA_JAMOATCHILIK_BILAN_HAMKORLIGI_KSA.pdf.",
    "source": "https://drive.google.com/file/d/12kZTyx_CjTeaRVTYr3HcsMt8HPlpfJjf/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m6t1-s2",
    "topicId": "m6t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Sinfda oila bilan muammoni hamkorlikda hal qilish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Ota-ona bilan xususiy muloqot o‘tkazish\n2. Muammo va dalillarni aniqlash\n3. Bolaning rivojini birgalikda kuzatish\n4. Kelishilgan qo‘llab-quvvatlash choralarini bajarish",
    "options": [
      "2 → 1 → 4 → 3",
      "2 → 4 → 1 → 3",
      "1 → 2 → 4 → 3",
      "2 → 1 → 3 → 4"
    ],
    "answer": 0,
    "explanation": "To‘g‘ri jarayon: Muammo va dalillarni aniqlash → Ota-ona bilan xususiy muloqot o‘tkazish → Kelishilgan qo‘llab-quvvatlash choralarini bajarish → Bolaning rivojini birgalikda kuzatish. Manba: 6_1_MAKTABNING_OTA_ONALAR_VA_JAMOATCHILIK_BILAN_HAMKORLIGI_KSA.pdf.",
    "source": "https://drive.google.com/file/d/12kZTyx_CjTeaRVTYr3HcsMt8HPlpfJjf/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m6t1-c1",
    "topicId": "m6t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Yig‘ilishlarda ota-onalar faqat hisobot tinglaydi. Takliflari olinmaydi, ishtirok pasaymoqda. Qaysi yechim eng mos?",
    "options": [
      "Tadbirlar sonini orttirib qatnashuvni muntazam belgilash",
      "Majlislarni uzoqroq o‘tkazib hisobotni kengaytirish",
      "Ota-onalarga yozma tavsiya va vazifalar ro‘yxatini tarqatish",
      "Ota-onalar bilan ikki tomonlama muloqot va birgalikda hamkorlik rejasini tuzish"
    ],
    "answer": 3,
    "explanation": "Samarali sheriklik ota-ona fikrini qarorga qo‘shishni talab qiladi. Manba: 6_1_MAKTABNING_OTA_ONALAR_VA_JAMOATCHILIK_BILAN_HAMKORLIGI_KSA.pdf.",
    "source": "https://drive.google.com/file/d/12kZTyx_CjTeaRVTYr3HcsMt8HPlpfJjf/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m6t1-c2",
    "topicId": "m6t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Ota-onalardan biri dasturchi, kasbga yo‘naltirishda yordam berishga tayyor. U bolalarga amaliy vazifa va fikr-mulohaza berishni taklif qildi. Shakl qaysi?",
    "options": [
      "Ixtiyoriy moliyaviy homiylik",
      "Amaliy kasbiy mentorlik",
      "Ommaviy ma’rifiy targ‘ibot",
      "Jamoatchilik nazorati"
    ],
    "answer": 1,
    "explanation": "Kasbiy tajriba orqali yo‘l ko‘rsatish mentorlikdir. Manba: 6_1_MAKTABNING_OTA_ONALAR_VA_JAMOATCHILIK_BILAN_HAMKORLIGI_KSA.pdf.",
    "source": "https://drive.google.com/file/d/12kZTyx_CjTeaRVTYr3HcsMt8HPlpfJjf/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m6t2-m1",
    "topicId": "m6t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Hamkorlik yo‘nalishlarini tashkilotlarga moslang.\nHolatlar:\n1. Profilaktik tibbiy tushuntirish va sog‘lom turmush bo‘yicha yordam\n2. Oilalar bilan mahalliy ijtimoiy hamkorlik va profilaktika\n3. Kasbiy va ilmiy-metodik hamkorlik faoliyati\nTushunchalar:\nA. Sog‘liqni saqlash\nB. Oliy ta’lim muassasasi\nC. Mahalla",
    "options": [
      "1–B; 2–C; 3–A",
      "1–A; 2–B; 3–C",
      "1–A; 2–C; 3–B",
      "1–C; 2–A; 3–B"
    ],
    "answer": 2,
    "explanation": "1 – Sog‘liqni saqlash; 2 – Mahalla; 3 – Oliy ta’lim muassasasi. Manba: 6_2_Maktabning_davlat_va_jamoat_tashkilotlari_bilan_hamkorligi.pdf.",
    "source": "https://drive.google.com/file/d/1Ct2tZk-BSyTfAE6WNIuJ07FzCWqEmbGo/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m6t2-m2",
    "topicId": "m6t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Hamkorlik boshqaruvi vazifalarini moslang.\nHolatlar:\n1. Muammo, maqsad va hamkor resursini bog‘lash\n2. Turli hamkorlar faoliyatini yagona mas’ul orqali muvofiqlashtirish\n3. Erishilgan natijalarni indikator bilan o‘lchash\nTushunchalar:\nA. Koordinatsiya\nB. Rejalashtirish\nC. Monitoring",
    "options": [
      "1–B; 2–A; 3–C",
      "1–C; 2–A; 3–B",
      "1–B; 2–C; 3–A",
      "1–A; 2–B; 3–C"
    ],
    "answer": 0,
    "explanation": "1 – Rejalashtirish; 2 – Koordinatsiya; 3 – Monitoring. Manba: 6_2_Maktabning_davlat_va_jamoat_tashkilotlari_bilan_hamkorligi.pdf.",
    "source": "https://drive.google.com/file/d/1Ct2tZk-BSyTfAE6WNIuJ07FzCWqEmbGo/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m6t2-s1",
    "topicId": "m6t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Tashqi hamkorlikni amaliy tashkil etish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Mos hamkor va resurslarni belgilash\n2. Vazifa va mas’uliyatni kelishib rasmiylashtirish\n3. Hamkorlik natijasini o‘lchab rejasini yangilash\n4. Maktabning ustuvor ehtiyojini aniqlash",
    "options": [
      "4 → 1 → 3 → 2",
      "4 → 2 → 1 → 3",
      "1 → 4 → 2 → 3",
      "4 → 1 → 2 → 3"
    ],
    "answer": 3,
    "explanation": "To‘g‘ri jarayon: Maktabning ustuvor ehtiyojini aniqlash → Mos hamkor va resurslarni belgilash → Vazifa va mas’uliyatni kelishib rasmiylashtirish → Hamkorlik natijasini o‘lchab rejasini yangilash. Manba: 6_2_Maktabning_davlat_va_jamoat_tashkilotlari_bilan_hamkorligi.pdf.",
    "source": "https://drive.google.com/file/d/1Ct2tZk-BSyTfAE6WNIuJ07FzCWqEmbGo/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m6t2-s2",
    "topicId": "m6t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Hamkorlik loyihasini baholash. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Kutilgan natija va indikatorni aniqlash\n2. Ijro bo‘yicha dalillarni yig‘ish\n3. Natijani maqsad bilan solishtirish\n4. Hamkor bilan keyingi chora bo‘yicha kelishish",
    "options": [
      "1 → 3 → 2 → 4",
      "1 → 2 → 3 → 4",
      "1 → 2 → 4 → 3",
      "2 → 1 → 3 → 4"
    ],
    "answer": 1,
    "explanation": "To‘g‘ri jarayon: Kutilgan natija va indikatorni aniqlash → Ijro bo‘yicha dalillarni yig‘ish → Natijani maqsad bilan solishtirish → Hamkor bilan keyingi chora bo‘yicha kelishish. Manba: 6_2_Maktabning_davlat_va_jamoat_tashkilotlari_bilan_hamkorligi.pdf.",
    "source": "https://drive.google.com/file/d/1Ct2tZk-BSyTfAE6WNIuJ07FzCWqEmbGo/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m6t2-c1",
    "topicId": "m6t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Maktabda hamkor tashkilotlar ko‘p, ammo uchrashuvlar faqat surat bilan yakunlanadi. Qaysi chora natijadorlikni oshiradi?",
    "options": [
      "Har hamkor uchun aniq vazifa va indikator belgilash",
      "Hamkorlar bilan uchrashuvlar sonini yanada ko‘paytirish",
      "Har uchrashuvdan keyin alohida fotoalbom tayyorlash",
      "Hamkorlik ro‘yxatini kengroq tashkilotlar bilan to‘ldirish"
    ],
    "answer": 0,
    "explanation": "Hamkorlik tadbir soni emas, o‘lchanadigan natijaga yo‘naltiriladi. Manba: 6_2_Maktabning_davlat_va_jamoat_tashkilotlari_bilan_hamkorligi.pdf.",
    "source": "https://drive.google.com/file/d/1Ct2tZk-BSyTfAE6WNIuJ07FzCWqEmbGo/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m6t2-c2",
    "topicId": "m6t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Bir nechta hamkor ayni bir sinfda takroriy tadbir tashkil qilmoqda, boshqa sinflar qamralmagan. Muammo qaysi funksiyada?",
    "options": [
      "Moliyaviy rag‘bat tizimi",
      "Axborot va targ‘ibot ishlari",
      "Hamkorlik koordinatsiyasi",
      "Yakuniy faoliyat hisoboti"
    ],
    "answer": 2,
    "explanation": "Vazifalar va qamrovni uyg‘unlashtirish uchun koordinatsiya zarur. Manba: 6_2_Maktabning_davlat_va_jamoat_tashkilotlari_bilan_hamkorligi.pdf.",
    "source": "https://drive.google.com/file/d/1Ct2tZk-BSyTfAE6WNIuJ07FzCWqEmbGo/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m6t3-m1",
    "topicId": "m6t3",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Axborot tahlili tushunchalarini moslang.\nHolatlar:\n1. Muallifning shaxsiy bahosi yoki talqini\n2. Tekshiriladigan dalil bilan tasdiqlanishi mumkin bo‘lgan da’vo\n3. Hodisa yoki ma’lumotni bevosita hujjatlashtirgan manba\nTushunchalar:\nA. Birlamchi manba\nB. Fakt\nC. Fikr",
    "options": [
      "1–C; 2–A; 3–B",
      "1–B; 2–C; 3–A",
      "1–A; 2–B; 3–C",
      "1–C; 2–B; 3–A"
    ],
    "answer": 3,
    "explanation": "1 – Fikr; 2 – Fakt; 3 – Birlamchi manba. Manba: 6.3.BOSHQARUVDA MEDIASAVODXONLIK.pdf.",
    "source": "https://drive.google.com/file/d/1pDDQiqgGKerAEhzSVTBnbOdTCY-64yj_/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m6t3-m2",
    "topicId": "m6t3",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Media xatari belgilarini moslang.\nHolatlar:\n1. Hissiyotga ta’sir qiluvchi, matnga mos kelmaydigan da’vo\n2. Muallifi va dalili aniqlanmagan tarqatma matn\n3. Eski suratni yangi voqea sifatida ishlatish\nTushunchalar:\nA. Kontekstdan uzish\nB. Manipulyativ sarlavha\nC. Tasdiqlanmagan xabar",
    "options": [
      "1–A; 2–C; 3–B",
      "1–B; 2–C; 3–A",
      "1–B; 2–A; 3–C",
      "1–C; 2–B; 3–A"
    ],
    "answer": 1,
    "explanation": "1 – Manipulyativ sarlavha; 2 – Tasdiqlanmagan xabar; 3 – Kontekstdan uzish. Manba: 6.3.BOSHQARUVDA MEDIASAVODXONLIK.pdf.",
    "source": "https://drive.google.com/file/d/1pDDQiqgGKerAEhzSVTBnbOdTCY-64yj_/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m6t3-s1",
    "topicId": "m6t3",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Fact-checking qilish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Mustaqil dalillar bilan solishtirish\n2. Xabardagi tekshiriladigan da’voni ajratish\n3. Birlamchi manba va sanani izlash\n4. Xulosa chiqarib asoslangan axborotni tarqatish",
    "options": [
      "2 → 3 → 1 → 4",
      "3 → 2 → 1 → 4",
      "2 → 3 → 4 → 1",
      "2 → 1 → 3 → 4"
    ],
    "answer": 0,
    "explanation": "To‘g‘ri jarayon: Xabardagi tekshiriladigan da’voni ajratish → Birlamchi manba va sanani izlash → Mustaqil dalillar bilan solishtirish → Xulosa chiqarib asoslangan axborotni tarqatish. Manba: 6.3.BOSHQARUVDA MEDIASAVODXONLIK.pdf.",
    "source": "https://drive.google.com/file/d/1pDDQiqgGKerAEhzSVTBnbOdTCY-64yj_/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m6t3-s2",
    "topicId": "m6t3",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Maktab rasmiy sahifasida xabar tayyorlash. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Xolis matnni rasmiy kanalga joylash\n2. Xabarning maqsad va auditoriyasini aniqlash\n3. Faktlar hamda foydalanish ruxsatlarini tekshirish\n4. Teskari aloqa va mumkin bo‘lgan xatolarni kuzatish",
    "options": [
      "3 → 2 → 1 → 4",
      "2 → 1 → 3 → 4",
      "2 → 3 → 1 → 4",
      "2 → 3 → 4 → 1"
    ],
    "answer": 2,
    "explanation": "To‘g‘ri jarayon: Xabarning maqsad va auditoriyasini aniqlash → Faktlar hamda foydalanish ruxsatlarini tekshirish → Xolis matnni rasmiy kanalga joylash → Teskari aloqa va mumkin bo‘lgan xatolarni kuzatish. Manba: 6.3.BOSHQARUVDA MEDIASAVODXONLIK.pdf.",
    "source": "https://drive.google.com/file/d/1pDDQiqgGKerAEhzSVTBnbOdTCY-64yj_/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m6t3-c1",
    "topicId": "m6t3",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Ijtimoiy tarmoqda maktabga tegishli deb eski surat tarqaldi. Matnda bugungi voqea deyilgan. Qaysi tekshiruv eng muhim?",
    "options": [
      "Xabar ostidagi izohlar sonini hisoblash",
      "Suratning dastlabki manbasi va sanasini aniqlash",
      "Uni tarqatgan kanal a’zolarini solishtirish",
      "Suratga berilgan sarlavhani tahrir qilish"
    ],
    "answer": 1,
    "explanation": "Tasvirning asl konteksti tekshirilmasa, xato xulosaga kelinadi. Manba: 6.3.BOSHQARUVDA MEDIASAVODXONLIK.pdf.",
    "source": "https://drive.google.com/file/d/1pDDQiqgGKerAEhzSVTBnbOdTCY-64yj_/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m6t3-c2",
    "topicId": "m6t3",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Rahbar ommabop kanalda yangi tartib haqidagi xabarni ko‘rdi, lekin rasmiy manba ko‘rsatilmagan. Nima qilishi kerak?",
    "options": [
      "Xabarni faqat o‘rinbosarlarga tarqatib tekshirtirish",
      "Ommabopligiga qarab jamoaga yetkazish",
      "Sarlavhani ehtiyotkor shaklga almashtirib e’lon qilish",
      "Rasmiy manbadan mazkur xabarni tekshirish"
    ],
    "answer": 3,
    "explanation": "Manba ishonchliligi ommaboplikdan muhimroq. Manba: 6.3.BOSHQARUVDA MEDIASAVODXONLIK.pdf.",
    "source": "https://drive.google.com/file/d/1pDDQiqgGKerAEhzSVTBnbOdTCY-64yj_/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m7t1-m1",
    "topicId": "m7t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Raqamli vositalarni vazifasiga moslang.\nHolatlar:\n1. Yagona identifikatsiya orqali tizimga kirish\n2. Ishtirokchilardan tuzilmali fikr yig‘ish\n3. O‘quvchi bahosi va davomatini yuritish\nTushunchalar:\nA. Elektron so‘rovnoma\nB. OneID\nC. Elektron jurnal",
    "options": [
      "1–B; 2–A; 3–C",
      "1–B; 2–C; 3–A",
      "1–C; 2–A; 3–B",
      "1–A; 2–B; 3–C"
    ],
    "answer": 0,
    "explanation": "1 – OneID; 2 – Elektron so‘rovnoma; 3 – Elektron jurnal. Manba: 7.1. BOSHQARUVDA RAQAMLI KOMPETENTLIK.pdf.",
    "source": "https://drive.google.com/file/d/12JKbkOh1hBuhV7X36VvfeBoIT4gD43-j/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m7t1-m2",
    "topicId": "m7t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Ofis vositalarini vazifasiga moslang.\nHolatlar:\n1. Buyruq loyihasi va matnli hujjat tayyorlash\n2. Tahlil natijalarini vizual taqdim etish\n3. Jadvaldagi ko‘rsatkichlarni formula bilan hisoblash\nTushunchalar:\nA. Excel\nB. PowerPoint\nC. Word",
    "options": [
      "1–B; 2–C; 3–A",
      "1–C; 2–A; 3–B",
      "1–C; 2–B; 3–A",
      "1–A; 2–B; 3–C"
    ],
    "answer": 2,
    "explanation": "1 – Word; 2 – PowerPoint; 3 – Excel. Manba: 7.1. BOSHQARUVDA RAQAMLI KOMPETENTLIK.pdf.",
    "source": "https://drive.google.com/file/d/12JKbkOh1hBuhV7X36VvfeBoIT4gD43-j/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m7t1-s1",
    "topicId": "m7t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Elektron so‘rovnoma yaratish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Savollar hamda javob turlarini yaratish\n2. Javoblar ma’lumotini tahlil qilish\n3. So‘rov sozlamalarini tekshirib ulashish\n4. So‘rov maqsadi va auditoriyasini belgilash",
    "options": [
      "4 → 3 → 1 → 2",
      "4 → 1 → 3 → 2",
      "4 → 1 → 2 → 3",
      "1 → 4 → 3 → 2"
    ],
    "answer": 1,
    "explanation": "To‘g‘ri jarayon: So‘rov maqsadi va auditoriyasini belgilash → Savollar hamda javob turlarini yaratish → So‘rov sozlamalarini tekshirib ulashish → Javoblar ma’lumotini tahlil qilish. Manba: 7.1. BOSHQARUVDA RAQAMLI KOMPETENTLIK.pdf.",
    "source": "https://drive.google.com/file/d/12JKbkOh1hBuhV7X36VvfeBoIT4gD43-j/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m7t1-s2",
    "topicId": "m7t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Raqamli monitoring jadvalini tashkil qilish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. O‘lchanadigan ko‘rsatkich va ma’lumot manbasini aniqlash\n2. Natijalarni tahliliy ko‘rinishda taqdim qilish\n3. Ma’lumotlarni to‘ldirib xatolarini tekshirish\n4. Jadval tuzilmasi va kiritish qoidalarini belgilash",
    "options": [
      "4 → 1 → 3 → 2",
      "1 → 4 → 2 → 3",
      "1 → 3 → 4 → 2",
      "1 → 4 → 3 → 2"
    ],
    "answer": 3,
    "explanation": "To‘g‘ri jarayon: O‘lchanadigan ko‘rsatkich va ma’lumot manbasini aniqlash → Jadval tuzilmasi va kiritish qoidalarini belgilash → Ma’lumotlarni to‘ldirib xatolarini tekshirish → Natijalarni tahliliy ko‘rinishda taqdim qilish. Manba: 7.1. BOSHQARUVDA RAQAMLI KOMPETENTLIK.pdf.",
    "source": "https://drive.google.com/file/d/12JKbkOh1hBuhV7X36VvfeBoIT4gD43-j/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m7t1-c1",
    "topicId": "m7t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Direktor sinflar natijasini har chorak qo‘lda hisoblaydi, xatolar ko‘p. Qaysi raqamli vosita mos?",
    "options": [
      "Word hujjatida har bir sinf natijasi",
      "PowerPointda ko‘rsatkichlar taqdimoti",
      "Excelda hisoblash formulalari va tekshiruv qoidalari",
      "OneID orqali foydalanuvchilarni tasdiqlash"
    ],
    "answer": 2,
    "explanation": "Jadval formulalari ma’lumotni hisoblash va takroriy ishni avtomatlashtiradi. Manba: 7.1. BOSHQARUVDA RAQAMLI KOMPETENTLIK.pdf.",
    "source": "https://drive.google.com/file/d/12JKbkOh1hBuhV7X36VvfeBoIT4gD43-j/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m7t1-c2",
    "topicId": "m7t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: So‘rovnomada o‘quvchilar shaxsiy ma’lumotlari yig‘ilmoqda. Natijalarni umumiy ochiq havolada ko‘rsatishmoqchi. Qaysi chora ustuvor?",
    "options": [
      "Kirishni cheklab ma’lumotni minimallashtirish",
      "So‘rov savollarini yanada batafsil tuzib chiqish",
      "Javob berganlar sonini har kuni kuzatish",
      "Natijalarni rangli grafiklarda umumiy taqdim qilish"
    ],
    "answer": 0,
    "explanation": "Raqamli kompetentlik shaxsiy ma’lumot xavfsizligini ham qamrab oladi. Manba: 7.1. BOSHQARUVDA RAQAMLI KOMPETENTLIK.pdf.",
    "source": "https://drive.google.com/file/d/12JKbkOh1hBuhV7X36VvfeBoIT4gD43-j/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m7t2-m1",
    "topicId": "m7t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: SI imkoniyatlarini vazifalarga moslang.\nHolatlar:\n1. Anonim ko‘rsatkichlardan umumiy tendensiyani aniqlash\n2. Ta’limiy e’lon uchun original tasvir yaratish\n3. Yig‘ilish bayoni uchun dastlabki matn loyihasini yaratish\nTushunchalar:\nA. Ma’lumot tahlili\nB. Matn generatsiyasi\nC. Tasvir generatsiyasi",
    "options": [
      "1–B; 2–C; 3–A",
      "1–A; 2–C; 3–B",
      "1–C; 2–A; 3–B",
      "1–A; 2–B; 3–C"
    ],
    "answer": 1,
    "explanation": "1 – Ma’lumot tahlili; 2 – Tasvir generatsiyasi; 3 – Matn generatsiyasi. Manba: 7.2. SUN’IY INTELLEKT TIZIMLARIDAN FOYDALANISH.pdf.",
    "source": "https://drive.google.com/file/d/11KUa79zadqR2EnvR7CyrgCcYAABM_ioH/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m7t2-m2",
    "topicId": "m7t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: So‘rov yozish qismlarini moslang.\nHolatlar:\n1. Muammoning sharoiti va muhim ma’lumotlarini berish\n2. Kutilgan natijaning jadval yoki ro‘yxat shaklini belgilash\n3. Model qaysi mutaxassis vazifasida yordam berishini aytish\nTushunchalar:\nA. Javob formati\nB. Rol\nC. Kontekst",
    "options": [
      "1–C; 2–B; 3–A",
      "1–B; 2–A; 3–C",
      "1–A; 2–C; 3–B",
      "1–C; 2–A; 3–B"
    ],
    "answer": 3,
    "explanation": "1 – Kontekst; 2 – Javob formati; 3 – Rol. Manba: 7.2. SUN’IY INTELLEKT TIZIMLARIDAN FOYDALANISH.pdf.",
    "source": "https://drive.google.com/file/d/11KUa79zadqR2EnvR7CyrgCcYAABM_ioH/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m7t2-s1",
    "topicId": "m7t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: SI yordamida maktab rejasi loyihasini yaratish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Maqsad va maxfiy bo‘lmagan ma’lumotni aniqlash\n2. Javobdagi fakt va takliflarni tekshirish\n3. Rol, kontekst va format bilan aniq so‘rov yozish\n4. Rahbar tomonidan moslashtirib yakuniy rejani tasdiqlash",
    "options": [
      "3 → 1 → 2 → 4",
      "1 → 2 → 3 → 4",
      "1 → 3 → 2 → 4",
      "1 → 3 → 4 → 2"
    ],
    "answer": 2,
    "explanation": "To‘g‘ri jarayon: Maqsad va maxfiy bo‘lmagan ma’lumotni aniqlash → Rol, kontekst va format bilan aniq so‘rov yozish → Javobdagi fakt va takliflarni tekshirish → Rahbar tomonidan moslashtirib yakuniy rejani tasdiqlash. Manba: 7.2. SUN’IY INTELLEKT TIZIMLARIDAN FOYDALANISH.pdf.",
    "source": "https://drive.google.com/file/d/11KUa79zadqR2EnvR7CyrgCcYAABM_ioH/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m7t2-s2",
    "topicId": "m7t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: SI yaratgan tahliliy xulosani tekshirish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Xulosadagi da’volarni ajratish\n2. Asl ma’lumot va xulosa talabini belgilash\n3. Da’volarni ishonchli manba bilan solishtirish\n4. Xatolarni tuzatib faqat tasdiqlangan natijani ishlatish",
    "options": [
      "2 → 1 → 3 → 4",
      "2 → 3 → 1 → 4",
      "2 → 1 → 4 → 3",
      "1 → 2 → 3 → 4"
    ],
    "answer": 0,
    "explanation": "To‘g‘ri jarayon: Asl ma’lumot va xulosa talabini belgilash → Xulosadagi da’volarni ajratish → Da’volarni ishonchli manba bilan solishtirish → Xatolarni tuzatib faqat tasdiqlangan natijani ishlatish. Manba: 7.2. SUN’IY INTELLEKT TIZIMLARIDAN FOYDALANISH.pdf.",
    "source": "https://drive.google.com/file/d/11KUa79zadqR2EnvR7CyrgCcYAABM_ioH/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m7t2-c1",
    "topicId": "m7t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Rahbar chatbotga maktab sharoitini va mutaxassis rolini aytdi. Natija uzun izchil bo‘lmagan matn bo‘ldi. So‘rovning qaysi qismi yetishmaydi?",
    "options": [
      "Modelning kasbiy roli",
      "Muammoning umumiy mavzusi",
      "Maktab haqidagi kontekst",
      "Javobning kerakli formati"
    ],
    "answer": 3,
    "explanation": "Format talab qilinishi natijani kerakli tuzilmada olishga yordam beradi. Manba: 7.2. SUN’IY INTELLEKT TIZIMLARIDAN FOYDALANISH.pdf.",
    "source": "https://drive.google.com/file/d/11KUa79zadqR2EnvR7CyrgCcYAABM_ioH/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m7t2-c2",
    "topicId": "m7t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: SI ta’limga oid norma va raqamlarni keltirdi, manba bo‘yicha ishonch yo‘q. Direktor xulosadan rasmiy hujjatda foydalanmoqchi. Nima zarur?",
    "options": [
      "Xulosani qisqaroq shaklda qayta yozdirish",
      "Da’volarni rasmiy manbada tekshirish",
      "Javobni boshqa modelga savol bermay uzatish",
      "Matnni jadval ko‘rinishiga o‘tkazish"
    ],
    "answer": 1,
    "explanation": "SI xatosiz manba emas, rasmiy hujjat uchun faktlar tekshiriladi. Manba: 7.2. SUN’IY INTELLEKT TIZIMLARIDAN FOYDALANISH.pdf.",
    "source": "https://drive.google.com/file/d/11KUa79zadqR2EnvR7CyrgCcYAABM_ioH/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m8t1-m1",
    "topicId": "m8t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: O‘zgarish davridagi qiyinchiliklarni tasniflang.\nHolatlar:\n1. Mas’ul va muddatlarning belgilab berilmaganligi\n2. Vazifani bajarish uchun texnika yetishmasligi\n3. Yangi tartib mazmuni turlicha talqin qilinishi\nTushunchalar:\nA. Axborotga oid\nB. Resursga oid\nC. Tashkiliy",
    "options": [
      "1–B; 2–C; 3–A",
      "1–A; 2–B; 3–C",
      "1–C; 2–B; 3–A",
      "1–C; 2–A; 3–B"
    ],
    "answer": 2,
    "explanation": "1 – Tashkiliy; 2 – Resursga oid; 3 – Axborotga oid. Manba: 8.1. O‘zgarishlar sharoitida qiyinchiliklarni boshqarish.pdf.",
    "source": "https://drive.google.com/file/d/1uNwBiuLyQBOjJlqq-dpm9SyozH2j4K_j/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m8t1-m2",
    "topicId": "m8t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: O‘zgarishni boshqarish choralarini moslang.\nHolatlar:\n1. Muammoni keltirgan ildiz omilni topish\n2. Eng katta zarar yetkazayotgan muammolarni ajratish\n3. Muammoning mavjud ko‘rinishi va darajasini aniqlash\nTushunchalar:\nA. Ustuvorlashtirish\nB. Diagnostika\nC. Sabab tahlili",
    "options": [
      "1–C; 2–A; 3–B",
      "1–A; 2–C; 3–B",
      "1–B; 2–A; 3–C",
      "1–C; 2–B; 3–A"
    ],
    "answer": 0,
    "explanation": "1 – Sabab tahlili; 2 – Ustuvorlashtirish; 3 – Diagnostika. Manba: 8.1. O‘zgarishlar sharoitida qiyinchiliklarni boshqarish.pdf.",
    "source": "https://drive.google.com/file/d/1uNwBiuLyQBOjJlqq-dpm9SyozH2j4K_j/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m8t1-s1",
    "topicId": "m8t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: O‘zgarishdagi qiyinchilikni dastlabki boshqarish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Muammoning sababini aniqlash\n2. Eng muhim muammolarni ustuvorlashtirish\n3. Vaziyatni diagnostika qilish\n4. Mas’ul, muddat va resurs bilan rejani tuzish",
    "options": [
      "3 → 2 → 1 → 4",
      "1 → 3 → 2 → 4",
      "3 → 1 → 4 → 2",
      "3 → 1 → 2 → 4"
    ],
    "answer": 3,
    "explanation": "To‘g‘ri jarayon: Vaziyatni diagnostika qilish → Muammoning sababini aniqlash → Eng muhim muammolarni ustuvorlashtirish → Mas’ul, muddat va resurs bilan rejani tuzish. Manba: 8.1. O‘zgarishlar sharoitida qiyinchiliklarni boshqarish.pdf.",
    "source": "https://drive.google.com/file/d/1uNwBiuLyQBOjJlqq-dpm9SyozH2j4K_j/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m8t1-s2",
    "topicId": "m8t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Yangi baholash usulini bosqichma-bosqich joriy etish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Jamoaga maqsad va kutilgan natijani tushuntirish\n2. Tayyorlangan tartibni keng joriy qilib yutuqlarni kuzatish\n3. Sinovdagi qiyinchiliklarni baholab tartibni takomillashtirish\n4. Kichik guruhda yangi tartibni sinash va yordam berish",
    "options": [
      "4 → 1 → 3 → 2",
      "1 → 4 → 3 → 2",
      "1 → 4 → 2 → 3",
      "1 → 3 → 4 → 2"
    ],
    "answer": 1,
    "explanation": "To‘g‘ri jarayon: Jamoaga maqsad va kutilgan natijani tushuntirish → Kichik guruhda yangi tartibni sinash va yordam berish → Sinovdagi qiyinchiliklarni baholab tartibni takomillashtirish → Tayyorlangan tartibni keng joriy qilib yutuqlarni kuzatish. Manba: 8.1. O‘zgarishlar sharoitida qiyinchiliklarni boshqarish.pdf.",
    "source": "https://drive.google.com/file/d/1uNwBiuLyQBOjJlqq-dpm9SyozH2j4K_j/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m8t1-c1",
    "topicId": "m8t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Yangi tizimni joriy qilishda o‘qituvchilar qarshilik bildiryapti. So‘rovda ular yangi tartibni bilmasligi aniqlandi. Qaysi sabab ustun?",
    "options": [
      "Axborot almashinuvi muammosi",
      "Tashqi tashkilotlar bosimi",
      "Texnik vositalar yetishmasligi",
      "Moliyaviy rejalashtirish muammosi"
    ],
    "answer": 0,
    "explanation": "O‘zgarish mazmuni tushuntirilmagani axborotga oid to‘siqdir. Manba: 8.1. O‘zgarishlar sharoitida qiyinchiliklarni boshqarish.pdf.",
    "source": "https://drive.google.com/file/d/1uNwBiuLyQBOjJlqq-dpm9SyozH2j4K_j/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m8t1-c2",
    "topicId": "m8t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Maktab raqamli jurnalga o‘tdi, ayrim ma’lumotlar muntazam yo‘qolmoqda. Rahbar aybdor qidirish o‘rniga ma’lumot oqimidagi zaif bo‘g‘inni topdi. Qaysi yondashuv?",
    "options": [
      "Individual mehnat yukini baholash",
      "Natijani tashqi auditoriyaga taqdim etish",
      "Muammoning ildiz sababini tahlil qilish",
      "O‘zgarishni tezkor kengaytirish"
    ],
    "answer": 2,
    "explanation": "Muammoni tizimli boshqarish ildiz sababni aniqlashga asoslanadi. Manba: 8.1. O‘zgarishlar sharoitida qiyinchiliklarni boshqarish.pdf.",
    "source": "https://drive.google.com/file/d/1uNwBiuLyQBOjJlqq-dpm9SyozH2j4K_j/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m8t2-m1",
    "topicId": "m8t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Sog‘lom jamoa belgilarini moslang.\nHolatlar:\n1. Qarorlar haqida ikki tomonlama axborot almashish\n2. Vazifa va e’tirofda yagona izchil mezon\n3. Xodim xatosi yoki taklifini qo‘rqmasdan ayta olishi\nTushunchalar:\nA. Psixologik xavfsizlik\nB. Ochiq muloqot\nC. Adolat",
    "options": [
      "1–B; 2–A; 3–C",
      "1–C; 2–B; 3–A",
      "1–A; 2–C; 3–B",
      "1–B; 2–C; 3–A"
    ],
    "answer": 3,
    "explanation": "1 – Ochiq muloqot; 2 – Adolat; 3 – Psixologik xavfsizlik. Manba: 8.2. JAMOADA SOG‘LOM MUHITNI TASHKIL ETISH VA AHIL JAMOANI SHAKLLANTIRISH.pdf.",
    "source": "https://drive.google.com/file/d/15qRjUUPeNbFQICc2wBcLmeHNSzXHTHom/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m8t2-m2",
    "topicId": "m8t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Yangi xodim moslashuvi elementlarini moslang.\nHolatlar:\n1. Hamkasblar va jamoa madaniyatiga qo‘shilish\n2. Muassasa ichki tartibi bilan tanishish\n3. Lavozim talabi va ish usullarini o‘rganish\nTushunchalar:\nA. Kasbiy moslashuv\nB. Ijtimoiy moslashuv\nC. Tashkiliy moslashuv",
    "options": [
      "1–B; 2–A; 3–C",
      "1–B; 2–C; 3–A",
      "1–A; 2–C; 3–B",
      "1–C; 2–B; 3–A"
    ],
    "answer": 1,
    "explanation": "1 – Ijtimoiy moslashuv; 2 – Tashkiliy moslashuv; 3 – Kasbiy moslashuv. Manba: 8.2. JAMOADA SOG‘LOM MUHITNI TASHKIL ETISH VA AHIL JAMOANI SHAKLLANTIRISH.pdf.",
    "source": "https://drive.google.com/file/d/15qRjUUPeNbFQICc2wBcLmeHNSzXHTHom/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m8t2-s1",
    "topicId": "m8t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Jamoa muhitini yaxshilash. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Ishonch va hamkorlikdagi o‘zgarishni baholash\n2. Ishonchga to‘sqinlik qiluvchi omillarni aniqlash\n3. Jamoa bilan kelishilgan choralarni amalga oshirish\n4. Anonim fikr va xatti-harakat dalillarini yig‘ish",
    "options": [
      "4 → 2 → 3 → 1",
      "4 → 3 → 2 → 1",
      "4 → 2 → 1 → 3",
      "2 → 4 → 3 → 1"
    ],
    "answer": 0,
    "explanation": "To‘g‘ri jarayon: Anonim fikr va xatti-harakat dalillarini yig‘ish → Ishonchga to‘sqinlik qiluvchi omillarni aniqlash → Jamoa bilan kelishilgan choralarni amalga oshirish → Ishonch va hamkorlikdagi o‘zgarishni baholash. Manba: 8.2. JAMOADA SOG‘LOM MUHITNI TASHKIL ETISH VA AHIL JAMOANI SHAKLLANTIRISH.pdf.",
    "source": "https://drive.google.com/file/d/15qRjUUPeNbFQICc2wBcLmeHNSzXHTHom/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m8t2-s2",
    "topicId": "m8t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Yangi pedagogni moslashtirish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Lavozim vazifasi va ichki tartib bilan tanishtirish\n2. Mentor va jamoaviy aloqalarni belgilash\n3. Dastlabki ish jarayonida qo‘llab-quvvatlash\n4. Moslashuv natijasini muhokama qilib yordamni yangilash",
    "options": [
      "1 → 2 → 4 → 3",
      "2 → 1 → 3 → 4",
      "1 → 2 → 3 → 4",
      "1 → 3 → 2 → 4"
    ],
    "answer": 2,
    "explanation": "To‘g‘ri jarayon: Lavozim vazifasi va ichki tartib bilan tanishtirish → Mentor va jamoaviy aloqalarni belgilash → Dastlabki ish jarayonida qo‘llab-quvvatlash → Moslashuv natijasini muhokama qilib yordamni yangilash. Manba: 8.2. JAMOADA SOG‘LOM MUHITNI TASHKIL ETISH VA AHIL JAMOANI SHAKLLANTIRISH.pdf.",
    "source": "https://drive.google.com/file/d/15qRjUUPeNbFQICc2wBcLmeHNSzXHTHom/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m8t2-c1",
    "topicId": "m8t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Yig‘ilishlarda xodimlar rozilik bildiradi, ammo yopiq suhbatda muammolarni aytadi. Qaysi belgi yetishmayapti?",
    "options": [
      "Mehnat vazifasining aniq taqsimoti",
      "Jamoada psixologik xavfsizlik",
      "Moddiy rag‘batning davriy hisobi",
      "Raqamli axborot resurslari"
    ],
    "answer": 1,
    "explanation": "Ochiq fikr bildirish qo‘rquvsiz muhitda rivojlanadi. Manba: 8.2. JAMOADA SOG‘LOM MUHITNI TASHKIL ETISH VA AHIL JAMOANI SHAKLLANTIRISH.pdf.",
    "source": "https://drive.google.com/file/d/15qRjUUPeNbFQICc2wBcLmeHNSzXHTHom/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m8t2-c2",
    "topicId": "m8t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Yangi pedagog darsni yaxshi o‘tadi, lekin hamkasblar bilan muloqotda qiynaladi. Qaysi moslashuvni kuchaytirish kerak?",
    "options": [
      "Moliyaviy hisob yuritish",
      "O‘quv dasturini rejalash",
      "Kasbiy fan kompetensiyasi",
      "Ijtimoiy jamoaviy moslashuv"
    ],
    "answer": 3,
    "explanation": "Muammo jamoaga qo‘shilish bilan bog‘liq. Manba: 8.2. JAMOADA SOG‘LOM MUHITNI TASHKIL ETISH VA AHIL JAMOANI SHAKLLANTIRISH.pdf.",
    "source": "https://drive.google.com/file/d/15qRjUUPeNbFQICc2wBcLmeHNSzXHTHom/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m8t3-m1",
    "topicId": "m8t3",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Maktab risklarini manbasiga moslang.\nHolatlar:\n1. Resurs sarfi va reja o‘rtasida nazoratsiz farq\n2. Noto‘g‘ri ko‘rsatkich asosida qaror qabul qilinishi\n3. Ustuvor maqsad bilan joriy ishlar o‘rtasida uzilish\nTushunchalar:\nA. Strategik\nB. Moliyaviy\nC. Axborot",
    "options": [
      "1–B; 2–C; 3–A",
      "1–C; 2–B; 3–A",
      "1–A; 2–C; 3–B",
      "1–B; 2–A; 3–C"
    ],
    "answer": 0,
    "explanation": "1 – Moliyaviy; 2 – Axborot; 3 – Strategik. Manba: 8.3. TA’LIM MUASSASASIDA RISK VA XAVF-XATARLARNI BOSHQARISH.pdf.",
    "source": "https://drive.google.com/file/d/11OcKAWwOxvwjNhBUm-cZ7l8n3_V--nmr/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m8t3-m2",
    "topicId": "m8t3",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Risk boshqaruvi elementlarini moslang.\nHolatlar:\n1. Hodisaning ro‘y berish imkoniyati\n2. Hodisa yuz berganda kutiladigan zarar darajasi\n3. Ehtimolni yoki oqibatni pasaytiradigan boshqaruv harakati\nTushunchalar:\nA. Ta’sir\nB. Ehtimol\nC. Kamaytirish chorasi",
    "options": [
      "1–C; 2–A; 3–B",
      "1–B; 2–C; 3–A",
      "1–B; 2–A; 3–C",
      "1–A; 2–B; 3–C"
    ],
    "answer": 2,
    "explanation": "1 – Ehtimol; 2 – Ta’sir; 3 – Kamaytirish chorasi. Manba: 8.3. TA’LIM MUASSASASIDA RISK VA XAVF-XATARLARNI BOSHQARISH.pdf.",
    "source": "https://drive.google.com/file/d/11OcKAWwOxvwjNhBUm-cZ7l8n3_V--nmr/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m8t3-s1",
    "topicId": "m8t3",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Riskni boshqarish sikli. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Xavflarni aniqlash\n2. Ehtimol va ta’sir asosida baholash\n3. Ustuvor riskka chora va mas’ul belgilash\n4. Qoldiq riskni kuzatib rejani yangilash",
    "options": [
      "1 → 2 → 4 → 3",
      "1 → 2 → 3 → 4",
      "1 → 3 → 2 → 4",
      "2 → 1 → 3 → 4"
    ],
    "answer": 1,
    "explanation": "To‘g‘ri jarayon: Xavflarni aniqlash → Ehtimol va ta’sir asosida baholash → Ustuvor riskka chora va mas’ul belgilash → Qoldiq riskni kuzatib rejani yangilash. Manba: 8.3. TA’LIM MUASSASASIDA RISK VA XAVF-XATARLARNI BOSHQARISH.pdf.",
    "source": "https://drive.google.com/file/d/11OcKAWwOxvwjNhBUm-cZ7l8n3_V--nmr/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m8t3-s2",
    "topicId": "m8t3",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Davomat bo‘yicha tashkiliy riskni tahlil qilish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Davomat va yordam ta’sirini qayta baholash\n2. Muammoning sabab va ta’sirini baholash\n3. Davomatdagi o‘zgarishni dalilda aniqlash\n4. Sababga mos profilaktik yordamni amalga oshirish",
    "options": [
      "3 → 2 → 1 → 4",
      "3 → 4 → 2 → 1",
      "2 → 3 → 4 → 1",
      "3 → 2 → 4 → 1"
    ],
    "answer": 3,
    "explanation": "To‘g‘ri jarayon: Davomatdagi o‘zgarishni dalilda aniqlash → Muammoning sabab va ta’sirini baholash → Sababga mos profilaktik yordamni amalga oshirish → Davomat va yordam ta’sirini qayta baholash. Manba: 8.3. TA’LIM MUASSASASIDA RISK VA XAVF-XATARLARNI BOSHQARISH.pdf.",
    "source": "https://drive.google.com/file/d/11OcKAWwOxvwjNhBUm-cZ7l8n3_V--nmr/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m8t3-c1",
    "topicId": "m8t3",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Risk A juda kam uchraydi, lekin xavfsizlikka jiddiy ta’sir qiladi. Risk B tez-tez uchraydi, zarari kichik. Qaysi mezon to‘g‘ri?",
    "options": [
      "Risklarni faqat xarajat bo‘yicha saralash",
      "Eng so‘nggi qayd etilgan riskka e’tibor berish",
      "Ehtimol va ta’sirni yagona mezonda baholash",
      "Risklarni faqat chastota bo‘yicha saralash"
    ],
    "answer": 2,
    "explanation": "Ustuvorlik ehtimol bilan birga oqibatni ham hisobga oladi. Manba: 8.3. TA’LIM MUASSASASIDA RISK VA XAVF-XATARLARNI BOSHQARISH.pdf.",
    "source": "https://drive.google.com/file/d/11OcKAWwOxvwjNhBUm-cZ7l8n3_V--nmr/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m8t3-c2",
    "topicId": "m8t3",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Maktabning ikki hisobotida o‘quvchilar soni farq qiladi. Direktor bu raqamlarga resurs taqsimotini asoslamoqchi. Qaysi risk paydo bo‘ladi?",
    "options": [
      "Axborot sifati riski",
      "Tashqi raqobat riski",
      "Kasbiy moslashuv riski",
      "Jamoa madaniyati riski"
    ],
    "answer": 0,
    "explanation": "Noto‘g‘ri ma’lumot qaror sifatini pasaytiradi. Manba: 8.3. TA’LIM MUASSASASIDA RISK VA XAVF-XATARLARNI BOSHQARISH.pdf.",
    "source": "https://drive.google.com/file/d/11OcKAWwOxvwjNhBUm-cZ7l8n3_V--nmr/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m9t1-m1",
    "topicId": "m9t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Inklyuziv yondashuv elementlarini moslang.\nHolatlar:\n1. Binoga qulay kirish va harakatlanishni ta’minlash\n2. Vazifani individual o‘rganish ehtiyojiga moslash\n3. Barcha bolaga ta’limda ishtirok etish uchun sharoit yaratish\nTushunchalar:\nA. Differensial yondashuv\nB. Teng imkoniyat\nC. Jismoniy kirish imkoniyati",
    "options": [
      "1–A; 2–C; 3–B",
      "1–C; 2–A; 3–B",
      "1–B; 2–A; 3–C",
      "1–C; 2–B; 3–A"
    ],
    "answer": 1,
    "explanation": "1 – Jismoniy kirish imkoniyati; 2 – Differensial yondashuv; 3 – Teng imkoniyat. Manba: 9.1. INKLYUZIV TA’LIMNING MAZMUN-MOHIYATI VA AHAMIYATI.pdf.",
    "source": "https://drive.google.com/file/d/142cl1NQE4CBmMclCIWydWIoKiHh-4tkn/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m9t1-m2",
    "topicId": "m9t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Ta’limiy ehtiyoj va yordamni moslang.\nHolatlar:\n1. Sodda tushuntirish va tilga mos yordam\n2. Ko‘rgazmali tushuntirish va yozma ko‘rsatma\n3. Ovozli yoki kattalashtirilgan material\nTushunchalar:\nA. Til to‘sig‘i\nB. Eshitishda qiyinchilik\nC. Ko‘rishda qiyinchilik",
    "options": [
      "1–B; 2–A; 3–C",
      "1–A; 2–C; 3–B",
      "1–C; 2–B; 3–A",
      "1–A; 2–B; 3–C"
    ],
    "answer": 3,
    "explanation": "1 – Til to‘sig‘i; 2 – Eshitishda qiyinchilik; 3 – Ko‘rishda qiyinchilik. Manba: 9.1. INKLYUZIV TA’LIMNING MAZMUN-MOHIYATI VA AHAMIYATI.pdf.",
    "source": "https://drive.google.com/file/d/142cl1NQE4CBmMclCIWydWIoKiHh-4tkn/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m9t1-s1",
    "topicId": "m9t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Inklyuziv maktab muhitini shakllantirish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Bolalar duch kelayotgan ishtirok to‘siqlarini aniqlash\n2. Sharoit va pedagogik moslashtirish rejasini tuzish\n3. Ishtirok va o‘rganish natijalarini kuzatish\n4. Zarur vosita va o‘qituvchi yordamini joriy qilish",
    "options": [
      "2 → 1 → 4 → 3",
      "1 → 2 → 3 → 4",
      "1 → 2 → 4 → 3",
      "1 → 4 → 2 → 3"
    ],
    "answer": 2,
    "explanation": "To‘g‘ri jarayon: Bolalar duch kelayotgan ishtirok to‘siqlarini aniqlash → Sharoit va pedagogik moslashtirish rejasini tuzish → Zarur vosita va o‘qituvchi yordamini joriy qilish → Ishtirok va o‘rganish natijalarini kuzatish. Manba: 9.1. INKLYUZIV TA’LIMNING MAZMUN-MOHIYATI VA AHAMIYATI.pdf.",
    "source": "https://drive.google.com/file/d/142cl1NQE4CBmMclCIWydWIoKiHh-4tkn/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m9t1-s2",
    "topicId": "m9t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Teng ishtirokni tashkil etish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. O‘quvchining ta’limiy ehtiyojini aniqlash\n2. Umumiy dars maqsadini belgilash\n3. O‘quvchi natijasi va ishtirokini baholash\n4. Maqsadga erishish uchun mos usulni tanlash",
    "options": [
      "1 → 2 → 4 → 3",
      "1 → 2 → 3 → 4",
      "1 → 4 → 2 → 3",
      "2 → 1 → 4 → 3"
    ],
    "answer": 0,
    "explanation": "To‘g‘ri jarayon: O‘quvchining ta’limiy ehtiyojini aniqlash → Umumiy dars maqsadini belgilash → Maqsadga erishish uchun mos usulni tanlash → O‘quvchi natijasi va ishtirokini baholash. Manba: 9.1. INKLYUZIV TA’LIMNING MAZMUN-MOHIYATI VA AHAMIYATI.pdf.",
    "source": "https://drive.google.com/file/d/142cl1NQE4CBmMclCIWydWIoKiHh-4tkn/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m9t1-c1",
    "topicId": "m9t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Eshitishda qiyinchiligi bor o‘quvchi darsdan ajratilmasligi kerak. Mashg‘ulotda asosiy axborot faqat og‘zaki beriladi. Qaysi moslashtirish mos?",
    "options": [
      "Dars yakunidagi savollar sonini kamaytirish",
      "O‘quvchini mustaqil dars qilishga yuborish",
      "Har doim bir xil tezlikda og‘zaki takrorlash",
      "Yozma hamda ko‘rgazmali ko‘rsatmalar berish"
    ],
    "answer": 3,
    "explanation": "Muayyan ehtiyojga mos axborot shakli ishtirokni ta’minlaydi. Manba: 9.1. INKLYUZIV TA’LIMNING MAZMUN-MOHIYATI VA AHAMIYATI.pdf.",
    "source": "https://drive.google.com/file/d/142cl1NQE4CBmMclCIWydWIoKiHh-4tkn/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m9t1-c2",
    "topicId": "m9t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Rahbar barcha bolalar uchun bir xil topshiriq va bir xil yordam tenglik deb o‘ylaydi. Inklyuziyada qaysi yondashuv to‘g‘ri?",
    "options": [
      "Hamma o‘quvchiga bir xil murakkablikdagi mashq",
      "Umumiy maqsadga muvofiq individual yordam berish",
      "Sharoitni o‘zgartirmay natijani umumiy hisoblash",
      "Qiyinchiligi bor bolalarni alohida doimiy o‘qitish"
    ],
    "answer": 1,
    "explanation": "Teng imkoniyat turli ehtiyoj uchun turli yordamni taqozo qiladi. Manba: 9.1. INKLYUZIV TA’LIMNING MAZMUN-MOHIYATI VA AHAMIYATI.pdf.",
    "source": "https://drive.google.com/file/d/142cl1NQE4CBmMclCIWydWIoKiHh-4tkn/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m9t2-m1",
    "topicId": "m9t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Inklyuziv jamoa vazifalarini moslang.\nHolatlar:\n1. Resurs, jamoa hamkorligi va monitoringni muvofiqlashtirish\n2. Dars topshiriq va usullarini moslashtirish\n3. Alohida ta’lim ehtiyojiga mos metodik yordam ko‘rsatish\nTushunchalar:\nA. Maktab rahbari\nB. Maxsus pedagog\nC. Fan o‘qituvchisi",
    "options": [
      "1–B; 2–C; 3–A",
      "1–A; 2–B; 3–C",
      "1–A; 2–C; 3–B",
      "1–C; 2–A; 3–B"
    ],
    "answer": 2,
    "explanation": "1 – Maktab rahbari; 2 – Fan o‘qituvchisi; 3 – Maxsus pedagog. Manba: 9.2. INKLYUZIV TA’LIMNI TASHKIL ETISH MEXANIZMI.pdf.",
    "source": "https://drive.google.com/file/d/1LXr-bJk1NTR72QvB9W1iTN6KeXerRqT8/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m9t2-m2",
    "topicId": "m9t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Individual ta’lim rejasini elementlarga moslang.\nHolatlar:\n1. Hozir bajara oladigan ko‘nikmalarni qayd etish\n2. Erishiladigan aniq o‘quv natijasini belgilash\n3. Belgilangan natijaga erishish dalillarini muntazam yig‘ish\nTushunchalar:\nA. Boshlang‘ich daraja\nB. Maqsad\nC. Monitoring",
    "options": [
      "1–A; 2–B; 3–C",
      "1–C; 2–B; 3–A",
      "1–B; 2–A; 3–C",
      "1–A; 2–C; 3–B"
    ],
    "answer": 0,
    "explanation": "1 – Boshlang‘ich daraja; 2 – Maqsad; 3 – Monitoring. Manba: 9.2. INKLYUZIV TA’LIMNI TASHKIL ETISH MEXANIZMI.pdf.",
    "source": "https://drive.google.com/file/d/1LXr-bJk1NTR72QvB9W1iTN6KeXerRqT8/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m9t2-s1",
    "topicId": "m9t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Individual ta’lim rejasini shakllantirish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Natijani baholab ITRni yangilash\n2. Moslashtirilgan usul va yordamni bajarish\n3. Jamoa va oila bilan individual maqsadni kelishish\n4. Ehtiyoj va boshlang‘ich ko‘nikmani baholash",
    "options": [
      "4 → 3 → 1 → 2",
      "4 → 2 → 3 → 1",
      "3 → 4 → 2 → 1",
      "4 → 3 → 2 → 1"
    ],
    "answer": 3,
    "explanation": "To‘g‘ri jarayon: Ehtiyoj va boshlang‘ich ko‘nikmani baholash → Jamoa va oila bilan individual maqsadni kelishish → Moslashtirilgan usul va yordamni bajarish → Natijani baholab ITRni yangilash. Manba: 9.2. INKLYUZIV TA’LIMNI TASHKIL ETISH MEXANIZMI.pdf.",
    "source": "https://drive.google.com/file/d/1LXr-bJk1NTR72QvB9W1iTN6KeXerRqT8/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m9t2-s2",
    "topicId": "m9t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Maktabning inklyuziyaga tayyorligini baholash. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Jamoa, resurs va moslashtirish choralarini taqsimlash\n2. Infratuzilma va pedagog imkoniyatlarini o‘rganish\n3. Aniqlangan to‘siqlarni ustuvorlashtirish\n4. Ishtirok natijasiga qarab rejani yaxshilash",
    "options": [
      "2 → 1 → 3 → 4",
      "2 → 3 → 1 → 4",
      "3 → 2 → 1 → 4",
      "2 → 3 → 4 → 1"
    ],
    "answer": 1,
    "explanation": "To‘g‘ri jarayon: Infratuzilma va pedagog imkoniyatlarini o‘rganish → Aniqlangan to‘siqlarni ustuvorlashtirish → Jamoa, resurs va moslashtirish choralarini taqsimlash → Ishtirok natijasiga qarab rejani yaxshilash. Manba: 9.2. INKLYUZIV TA’LIMNI TASHKIL ETISH MEXANIZMI.pdf.",
    "source": "https://drive.google.com/file/d/1LXr-bJk1NTR72QvB9W1iTN6KeXerRqT8/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m9t2-c1",
    "topicId": "m9t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: O‘quvchi uchun ITR tuzildi, biroq maqsadlar faqat umumiy sinf dasturidan ko‘chirildi. Qaysi element birinchi qayta ko‘riladi?",
    "options": [
      "Ehtiyojga mos aniq individual maqsadlar",
      "Maktabdagi barcha dars jadvalining davomiyligi",
      "Sinfning umumiy yillik ish rejasi",
      "Pedagoglar uchun yig‘ilish bayonnomalari"
    ],
    "answer": 0,
    "explanation": "ITR individual boshlang‘ich holat va ehtiyojga tayangan maqsadni belgilaydi. Manba: 9.2. INKLYUZIV TA’LIMNI TASHKIL ETISH MEXANIZMI.pdf.",
    "source": "https://drive.google.com/file/d/1LXr-bJk1NTR72QvB9W1iTN6KeXerRqT8/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m9t2-c2",
    "topicId": "m9t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: O‘quvchining akademik bali sekin o‘smoqda, ammo muloqot va mustaqil faoliyati ancha yaxshilandi. Qanday baholash kerak?",
    "options": [
      "Faqat yakuniy test balini asosiy natija deb olish",
      "O‘quv dasturidagi mavzular sonini hisoblash",
      "Individual o‘sishni ko‘p yo‘nalishda baholash",
      "Barcha bolalar o‘rtacha bali bilan solishtirish"
    ],
    "answer": 2,
    "explanation": "Inklyuziv monitoring akademik va ijtimoiy rivojlanishni birgalikda ko‘radi. Manba: 9.2. INKLYUZIV TA’LIMNI TASHKIL ETISH MEXANIZMI.pdf.",
    "source": "https://drive.google.com/file/d/1LXr-bJk1NTR72QvB9W1iTN6KeXerRqT8/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m9t3-m1",
    "topicId": "m9t3",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Gospital pedagogika tamoyillarini moslang.\nHolatlar:\n1. Mashg‘ulot davomiyligini bolaning holatiga muvofiqlashtirish\n2. Davolanish davrida asosiy o‘quv kompetensiyalarini davom ettirish\n3. Dars yuklamasini tibbiyot jamoasi bilan kelishish\nTushunchalar:\nA. Tibbiy-pedagogik hamkorlik\nB. Ta’lim uzluksizligi\nC. Moslashuvchanlik",
    "options": [
      "1–B; 2–C; 3–A",
      "1–A; 2–B; 3–C",
      "1–C; 2–A; 3–B",
      "1–C; 2–B; 3–A"
    ],
    "answer": 3,
    "explanation": "1 – Moslashuvchanlik; 2 – Ta’lim uzluksizligi; 3 – Tibbiy-pedagogik hamkorlik. Manba: 9.3.Gospital pedagogikasi (ma'ruza matni).pdf.",
    "source": "https://drive.google.com/file/d/1NLb7T_T5VonRPn-xEz99dSfleZZw5K9H/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m9t3-m2",
    "topicId": "m9t3",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Reintegratsiya elementlarini moslang.\nHolatlar:\n1. Maktabga qaytgach moslashuv holatini tekshirib turish\n2. Bola qaytishidan oldin ta’limiy va ijtimoiy tayyorligini baholash\n3. Qaytish uchun individual yuklama va yordamni kelishish\nTushunchalar:\nA. Rejalashtirish\nB. Diagnostika\nC. Kuzatuv",
    "options": [
      "1–A; 2–B; 3–C",
      "1–C; 2–B; 3–A",
      "1–B; 2–C; 3–A",
      "1–C; 2–A; 3–B"
    ],
    "answer": 1,
    "explanation": "1 – Kuzatuv; 2 – Diagnostika; 3 – Rejalashtirish. Manba: 9.3.Gospital pedagogikasi (ma'ruza matni).pdf.",
    "source": "https://drive.google.com/file/d/1NLb7T_T5VonRPn-xEz99dSfleZZw5K9H/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m9t3-s1",
    "topicId": "m9t3",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Davolanayotgan bolaga darsni tashkil etish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Bolaning holati va ta’lim ehtiyojini aniqlash\n2. Mos o‘quv maqsadi va mashg‘ulot rejimini kelishish\n3. Moslashtirilgan faoliyatni amalga oshirish\n4. Bola holati va o‘rganish daliliga qarab rejani yangilash",
    "options": [
      "1 → 2 → 3 → 4",
      "1 → 3 → 2 → 4",
      "2 → 1 → 3 → 4",
      "1 → 2 → 4 → 3"
    ],
    "answer": 0,
    "explanation": "To‘g‘ri jarayon: Bolaning holati va ta’lim ehtiyojini aniqlash → Mos o‘quv maqsadi va mashg‘ulot rejimini kelishish → Moslashtirilgan faoliyatni amalga oshirish → Bola holati va o‘rganish daliliga qarab rejani yangilash. Manba: 9.3.Gospital pedagogikasi (ma'ruza matni).pdf.",
    "source": "https://drive.google.com/file/d/1NLb7T_T5VonRPn-xEz99dSfleZZw5K9H/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m9t3-s2",
    "topicId": "m9t3",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Bolaning umumiy maktabga reintegratsiyasi. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Bosqichma-bosqich ta’lim va jamoaga qaytishni tashkil qilish\n2. Moslashuvni kuzatib yordamni davom ettirish\n3. Maktab, oila va mutaxassislar bilan qaytish rejasini tuzish\n4. Qaytishga tayyorlikni diagnostika qilish",
    "options": [
      "4 → 3 → 2 → 1",
      "3 → 4 → 1 → 2",
      "4 → 3 → 1 → 2",
      "4 → 1 → 3 → 2"
    ],
    "answer": 2,
    "explanation": "To‘g‘ri jarayon: Qaytishga tayyorlikni diagnostika qilish → Maktab, oila va mutaxassislar bilan qaytish rejasini tuzish → Bosqichma-bosqich ta’lim va jamoaga qaytishni tashkil qilish → Moslashuvni kuzatib yordamni davom ettirish. Manba: 9.3.Gospital pedagogikasi (ma'ruza matni).pdf.",
    "source": "https://drive.google.com/file/d/1NLb7T_T5VonRPn-xEz99dSfleZZw5K9H/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m9t3-c1",
    "topicId": "m9t3",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Davolanayotgan o‘quvchi tez charchaydi. Maktab dasturining barcha mavzularini ayni jadvalda bajarish talabi qo‘yildi. Qaysi yondashuv mos?",
    "options": [
      "Davolanish tugaguncha ta’lim aloqasini to‘xtatib turish",
      "Yuklamani holatga moslab asosiy kompetensiyalarni saqlash",
      "Mavzularni bir kunda umumlashtirib tekshiruv o‘tkazish",
      "Darslar sonini o‘zgartirmay qo‘shimcha topshiriqlar berish"
    ],
    "answer": 1,
    "explanation": "Gospital pedagogika sog‘liq holatiga moslashuv va uzluksiz o‘rganishni birlashtiradi. Manba: 9.3.Gospital pedagogikasi (ma'ruza matni).pdf.",
    "source": "https://drive.google.com/file/d/1NLb7T_T5VonRPn-xEz99dSfleZZw5K9H/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m9t3-c2",
    "topicId": "m9t3",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Bola uzoq davolanishdan keyin maktabga qaytdi. Bilimlari yaxshi, lekin sinf jamoasida o‘zini begona his qiladi. Qaysi yordam zarur?",
    "options": [
      "Yuklamani darhol to‘liq jadvalga qaytarish",
      "Faqat fan bo‘yicha qo‘shimcha nazorat o‘tkazish",
      "Bolaning davolanish tarixini jamoada muhokama qilish",
      "Ijtimoiy moslashuv uchun bosqichli jamoaviy yordam"
    ],
    "answer": 3,
    "explanation": "Reintegratsiya ijtimoiy va ruhiy moslashuvni ham qamrab oladi. Manba: 9.3.Gospital pedagogikasi (ma'ruza matni).pdf.",
    "source": "https://drive.google.com/file/d/1NLb7T_T5VonRPn-xEz99dSfleZZw5K9H/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t1-m1",
    "topicId": "m10t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Moliyaviy boshqaruv tamoyillarini moslang.\nHolatlar:\n1. Xarid bo‘yicha asoslar va hisobotni tekshirish imkonini yaratish\n2. Jihozning xizmat muddati va foydasini xarajat bilan taqqoslash\n3. Sport uchun belgilangan mablag‘ni aynan shu ehtiyojga ishlatish\nTushunchalar:\nA. Samaradorlik\nB. Maqsadli sarflash\nC. Shaffoflik",
    "options": [
      "1–C; 2–A; 3–B",
      "1–C; 2–B; 3–A",
      "1–B; 2–A; 3–C",
      "1–A; 2–C; 3–B"
    ],
    "answer": 0,
    "explanation": "1 – Shaffoflik; 2 – Samaradorlik; 3 – Maqsadli sarflash. Manba: 10.1. Ta'lim muassasasi moliyasi.pdf.",
    "source": "https://drive.google.com/file/d/13lcG-jMJ_LPIo-XXSA8lERXattJ3qpH8/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t1-m2",
    "topicId": "m10t1",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Xarajatlarni ustuvor toifalarga moslang.\nHolatlar:\n1. Darsni yaxshilaydigan laboratoriya vositalarini xarid qilish\n2. Xodimlar ish haqi bilan bog‘liq rejalashtirilgan to‘lovlar\n3. Yangi STEAM loyihasi uchun ajratilgan resurs\nTushunchalar:\nA. Ta’lim sifatiga oid\nB. Majburiy\nC. Rivojlantiruvchi",
    "options": [
      "1–C; 2–B; 3–A",
      "1–A; 2–C; 3–B",
      "1–A; 2–B; 3–C",
      "1–B; 2–A; 3–C"
    ],
    "answer": 2,
    "explanation": "1 – Ta’lim sifatiga oid; 2 – Majburiy; 3 – Rivojlantiruvchi. Manba: 10.1. Ta'lim muassasasi moliyasi.pdf.",
    "source": "https://drive.google.com/file/d/13lcG-jMJ_LPIo-XXSA8lERXattJ3qpH8/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t1-s1",
    "topicId": "m10t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Maqsadli moliyaviy reja tuzish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Majburiy va ustuvor xarajatlarni ajratish\n2. Maktab ehtiyojlarini aniqlash\n3. Ijro va natijani hisobot bilan nazorat qilish\n4. Mavjud resurs doirasida asoslangan reja tuzish",
    "options": [
      "2 → 1 → 3 → 4",
      "2 → 1 → 4 → 3",
      "1 → 2 → 4 → 3",
      "2 → 4 → 1 → 3"
    ],
    "answer": 1,
    "explanation": "To‘g‘ri jarayon: Maktab ehtiyojlarini aniqlash → Majburiy va ustuvor xarajatlarni ajratish → Mavjud resurs doirasida asoslangan reja tuzish → Ijro va natijani hisobot bilan nazorat qilish. Manba: 10.1. Ta'lim muassasasi moliyasi.pdf.",
    "source": "https://drive.google.com/file/d/13lcG-jMJ_LPIo-XXSA8lERXattJ3qpH8/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t1-s2",
    "topicId": "m10t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Moliyaviy xavfni kamaytirish uchun nazorat. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Hujjatli nazorat va mas’ulni belgilash\n2. Xavf va ehtimoliy zararini baholash\n3. Moliyaviy jarayondagi zaif bo‘g‘inni aniqlash\n4. Nazorat dalillarini muntazam tekshirish",
    "options": [
      "2 → 3 → 1 → 4",
      "3 → 1 → 2 → 4",
      "3 → 2 → 4 → 1",
      "3 → 2 → 1 → 4"
    ],
    "answer": 3,
    "explanation": "To‘g‘ri jarayon: Moliyaviy jarayondagi zaif bo‘g‘inni aniqlash → Xavf va ehtimoliy zararini baholash → Hujjatli nazorat va mas’ulni belgilash → Nazorat dalillarini muntazam tekshirish. Manba: 10.1. Ta'lim muassasasi moliyasi.pdf.",
    "source": "https://drive.google.com/file/d/13lcG-jMJ_LPIo-XXSA8lERXattJ3qpH8/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t1-c1",
    "topicId": "m10t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Maktab ikki printer taklifini solishtirdi. Birinchisi arzonroq, lekin sarf materiallari qimmat; ikkinchisi uzoq muddatda arzonroq ishlaydi. Qaysi tamoyil asosiy?",
    "options": [
      "Qonuniylik va me’yoriylik",
      "Shaffoflik va hisobdorlik",
      "Resurs samaradorligi",
      "Maqsadli mablag‘ sarflash"
    ],
    "answer": 2,
    "explanation": "Natija-xarajat nisbati xarid narxidan kengroq baholanadi. Manba: 10.1. Ta'lim muassasasi moliyasi.pdf.",
    "source": "https://drive.google.com/file/d/13lcG-jMJ_LPIo-XXSA8lERXattJ3qpH8/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t1-c2",
    "topicId": "m10t1",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Rejada kutubxona uchun ko‘zda tutilgan mablag‘ boshqa jihozga sarflandi. Xaridning dalolatnomasi va hisob hujjati bor. Qaysi tamoyil muammoli?",
    "options": [
      "Maqsadli mablag‘ sarflash",
      "Riskni oldindan baholash",
      "Xarajat samaradorligini solishtirish",
      "Shaffoflik va hisobdorlik"
    ],
    "answer": 0,
    "explanation": "Hujjat borligi mablag‘ rejalashtirilgan maqsadga ishlatilganini anglatmaydi. Manba: 10.1. Ta'lim muassasasi moliyasi.pdf.",
    "source": "https://drive.google.com/file/d/13lcG-jMJ_LPIo-XXSA8lERXattJ3qpH8/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t2-m1",
    "topicId": "m10t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Tarifikatsiya elementlarini vazifasiga moslang.\nHolatlar:\n1. Xodimning yuklamasi va mehnatga haq to‘lash asoslarini qayd etish\n2. O‘quvchilar kontingenti asosida sinf tarkibini shakllantirish\n3. O‘quv rejasi bo‘yicha fanlar kesimida soatni aniqlash\nTushunchalar:\nA. Sinf komplekti\nB. Dars soatlari setkasi\nC. Tarifikatsiya ro‘yxati",
    "options": [
      "1–B; 2–A; 3–C",
      "1–C; 2–A; 3–B",
      "1–C; 2–B; 3–A",
      "1–A; 2–C; 3–B"
    ],
    "answer": 1,
    "explanation": "1 – Tarifikatsiya ro‘yxati; 2 – Sinf komplekti; 3 – Dars soatlari setkasi. Manba: 10.2. XODIMLAR MEHNATIGA HAQ TOʻLASH VA TARIFIKATSIYALARNI MEʼYOR ASOSIDA TUZISH AMALIYOTI .pdf.",
    "source": "https://drive.google.com/file/d/1bpYIIeFGIS_almZAlAFTpzu2S9MYZdJd/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t2-m2",
    "topicId": "m10t2",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Tarifikatsiya nazorati dalillarini moslang.\nHolatlar:\n1. Pedagogning malaka va tegishli ko‘rsatkichlarini tekshirish manbasi\n2. Taqsimlangan yuklamaning joriy ijrosini solishtirish manbasi\n3. Fanlar uchun ajratilgan soatni tekshirish manbasi\nTushunchalar:\nA. Amaldagi dars jadvali\nB. Kadr hujjati\nC. O‘quv rejasi",
    "options": [
      "1–B; 2–C; 3–A",
      "1–C; 2–A; 3–B",
      "1–A; 2–B; 3–C",
      "1–B; 2–A; 3–C"
    ],
    "answer": 3,
    "explanation": "1 – Kadr hujjati; 2 – Amaldagi dars jadvali; 3 – O‘quv rejasi. Manba: 10.2. XODIMLAR MEHNATIGA HAQ TOʻLASH VA TARIFIKATSIYALARNI MEʼYOR ASOSIDA TUZISH AMALIYOTI .pdf.",
    "source": "https://drive.google.com/file/d/1bpYIIeFGIS_almZAlAFTpzu2S9MYZdJd/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t2-s1",
    "topicId": "m10t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Tarifikatsiyaga tayyorgarlikning umumiy mantiqiy tartibi. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. O‘quv rejasiga mos fan soatlarini hisoblash\n2. O‘quvchilar kontingenti va sinflarni aniqlash\n3. Pedagoglar yuklamasini amaldagi talablar bilan taqsimlash\n4. Tarifikatsiya ma’lumotlarini tekshirib rasmiylashtirish",
    "options": [
      "1 → 2 → 3 → 4",
      "2 → 1 → 4 → 3",
      "2 → 1 → 3 → 4",
      "2 → 3 → 1 → 4"
    ],
    "answer": 2,
    "explanation": "To‘g‘ri jarayon: O‘quvchilar kontingenti va sinflarni aniqlash → O‘quv rejasiga mos fan soatlarini hisoblash → Pedagoglar yuklamasini amaldagi talablar bilan taqsimlash → Tarifikatsiya ma’lumotlarini tekshirib rasmiylashtirish. Manba: 10.2. XODIMLAR MEHNATIGA HAQ TOʻLASH VA TARIFIKATSIYALARNI MEʼYOR ASOSIDA TUZISH AMALIYOTI .pdf.",
    "source": "https://drive.google.com/file/d/1bpYIIeFGIS_almZAlAFTpzu2S9MYZdJd/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t2-s2",
    "topicId": "m10t2",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Yuklama o‘zgarganda tarifikatsiyani qayta ko‘rib chiqish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Hisob va dars jadvalining mosligini nazorat qilish\n2. O‘zgarishni tegishli tartibda rasmiylashtirish\n3. O‘zgarishga sabab bo‘lgan asoslovchi holatni aniqlash\n4. Yuklamaning o‘quv rejasi va amaldagi me’yorga mosligini tekshirish",
    "options": [
      "3 → 4 → 2 → 1",
      "3 → 2 → 4 → 1",
      "3 → 4 → 1 → 2",
      "4 → 3 → 2 → 1"
    ],
    "answer": 0,
    "explanation": "To‘g‘ri jarayon: O‘zgarishga sabab bo‘lgan asoslovchi holatni aniqlash → Yuklamaning o‘quv rejasi va amaldagi me’yorga mosligini tekshirish → O‘zgarishni tegishli tartibda rasmiylashtirish → Hisob va dars jadvalining mosligini nazorat qilish. Manba: 10.2. XODIMLAR MEHNATIGA HAQ TOʻLASH VA TARIFIKATSIYALARNI MEʼYOR ASOSIDA TUZISH AMALIYOTI .pdf.",
    "source": "https://drive.google.com/file/d/1bpYIIeFGIS_almZAlAFTpzu2S9MYZdJd/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t2-c1",
    "topicId": "m10t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Sinf komplekti o‘zgardi, ammo tarifikatsiya jadvali yangilanmadi. Qaysi nazorat eng zarur?",
    "options": [
      "Pedagoglarning metodik tadbirlarini ko‘rib chiqish",
      "O‘quvchilar qiziqishlari bo‘yicha so‘rovnoma olish",
      "Sinfning fan bo‘yicha o‘rtacha balini aniqlash",
      "Haqiqiy yuklama va tarif ma’lumotini solishtirish"
    ],
    "answer": 3,
    "explanation": "Tarifikatsiya amaldagi o‘quv yuklamasi va uning hujjatli asosiga mos bo‘lishi kerak. Manba: 10.2. XODIMLAR MEHNATIGA HAQ TOʻLASH VA TARIFIKATSIYALARNI MEʼYOR ASOSIDA TUZISH AMALIYOTI .pdf.",
    "source": "https://drive.google.com/file/d/1bpYIIeFGIS_almZAlAFTpzu2S9MYZdJd/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t2-c2",
    "topicId": "m10t2",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Direktor dars soatlarini taqsimlashda faqat xodimlarning ish stajiga qarayapti. Qaysi yondashuv to‘g‘ri?",
    "options": [
      "Faqat o‘qituvchilarning og‘zaki xohishiga ko‘ra taqsimlash",
      "Amaldagi ustuvorlik mezonlarini hujjatlar asosida tekshirish",
      "Faqat o‘tgan yil yuklamasi miqdoriga tayangan holda taqsimlash",
      "Barcha pedagogga teng soat berish bo‘yicha kelishish"
    ],
    "answer": 1,
    "explanation": "Ustuvorlik mezonlari qonunchilikning amaldagi tahriri va tasdiqlovchi hujjatlar asosida tekshiriladi. Manba: 10.2. XODIMLAR MEHNATIGA HAQ TOʻLASH VA TARIFIKATSIYALARNI MEʼYOR ASOSIDA TUZISH AMALIYOTI .pdf.",
    "source": "https://drive.google.com/file/d/1bpYIIeFGIS_almZAlAFTpzu2S9MYZdJd/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t3-m1",
    "topicId": "m10t3",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Qo‘shimcha resurs manbalarini moslang.\nHolatlar:\n1. Talab va amaldagi tartib doirasida tashkil etiladigan qo‘shimcha xizmat\n2. Ixtiyoriy ravishda ko‘rsatiladigan maqsadli ko‘mak\n3. Tanlov asosida aniq loyiha uchun ajratiladigan mablag‘\nTushunchalar:\nA. Pullik xizmat\nB. Homiylik\nC. Grant",
    "options": [
      "1–B; 2–A; 3–C",
      "1–A; 2–C; 3–B",
      "1–A; 2–B; 3–C",
      "1–C; 2–B; 3–A"
    ],
    "answer": 2,
    "explanation": "1 – Pullik xizmat; 2 – Homiylik; 3 – Grant. Manba: 10.3. Budjetdan tashqari mablag'lar topish.pdf.",
    "source": "https://drive.google.com/file/d/1mWis4--EW-rHcEeXVhlT9OpSyc24-5BJ/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t3-m2",
    "topicId": "m10t3",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Resurs boshqaruvini bosqichlarga moslang.\nHolatlar:\n1. Maktabdagi mavjud moddiy va tashkiliy imkoniyatlarni aniqlash\n2. Jalb qilingan mablag‘ va natija haqida dalilli ma’lumot yuritish\n3. Qaysi muammoga qanday resurs kerakligini solishtirish\nTushunchalar:\nA. Ehtiyoj tahlili\nB. Inventarizatsiya\nC. Hisobdorlik",
    "options": [
      "1–B; 2–C; 3–A",
      "1–A; 2–C; 3–B",
      "1–B; 2–A; 3–C",
      "1–C; 2–B; 3–A"
    ],
    "answer": 0,
    "explanation": "1 – Inventarizatsiya; 2 – Hisobdorlik; 3 – Ehtiyoj tahlili. Manba: 10.3. Budjetdan tashqari mablag'lar topish.pdf.",
    "source": "https://drive.google.com/file/d/1mWis4--EW-rHcEeXVhlT9OpSyc24-5BJ/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t3-s1",
    "topicId": "m10t3",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Budjetdan tashqari resurs loyihasini tayyorlash. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Maktabning muammo va ehtiyojini aniqlash\n2. Jalb qilingan resursdan foydalanish va natijani hisobotda ko‘rsatish\n3. Mos qonuniy resurs manbasini tanlash\n4. Maqsad va sarf rejasini kelishib rasmiylashtirish",
    "options": [
      "1 → 3 → 2 → 4",
      "3 → 1 → 4 → 2",
      "1 → 4 → 3 → 2",
      "1 → 3 → 4 → 2"
    ],
    "answer": 3,
    "explanation": "To‘g‘ri jarayon: Maktabning muammo va ehtiyojini aniqlash → Mos qonuniy resurs manbasini tanlash → Maqsad va sarf rejasini kelishib rasmiylashtirish → Jalb qilingan resursdan foydalanish va natijani hisobotda ko‘rsatish. Manba: 10.3. Budjetdan tashqari mablag'lar topish.pdf.",
    "source": "https://drive.google.com/file/d/1mWis4--EW-rHcEeXVhlT9OpSyc24-5BJ/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t3-s2",
    "topicId": "m10t3",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Homiylik loyihasini boshqarish. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Maqsadli kelishuv va sarf tartibini rasmiylashtirish\n2. Ixtiyoriy hamkor imkoniyatini aniqlash\n3. Natija va foydalanishni dalillar bilan tekshirish\n4. Ustuvor ehtiyoj va kutilgan natijani belgilash",
    "options": [
      "2 → 4 → 1 → 3",
      "4 → 2 → 1 → 3",
      "4 → 1 → 2 → 3",
      "4 → 2 → 3 → 1"
    ],
    "answer": 1,
    "explanation": "To‘g‘ri jarayon: Ustuvor ehtiyoj va kutilgan natijani belgilash → Ixtiyoriy hamkor imkoniyatini aniqlash → Maqsadli kelishuv va sarf tartibini rasmiylashtirish → Natija va foydalanishni dalillar bilan tekshirish. Manba: 10.3. Budjetdan tashqari mablag'lar topish.pdf.",
    "source": "https://drive.google.com/file/d/1mWis4--EW-rHcEeXVhlT9OpSyc24-5BJ/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t3-c1",
    "topicId": "m10t3",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Mahalliy korxona maktab kutubxonasini jihozlash uchun ixtiyoriy yordam bermoqchi. Direktorning asosiy vazifasi qaysi?",
    "options": [
      "Maqsad, rasmiylashtirish va hisobdorlikni belgilash",
      "Yordamni mavjud boshqa xarajatlarga teng taqsimlash",
      "Korxonaga maktabdagi barcha resurslarni boshqarishni topshirish",
      "Jihozlar kelgach mablag‘ manbasini aniqlashtirish"
    ],
    "answer": 0,
    "explanation": "Qo‘shimcha resurs qonuniy, maqsadli va shaffof boshqariladi. Manba: 10.3. Budjetdan tashqari mablag'lar topish.pdf.",
    "source": "https://drive.google.com/file/d/1mWis4--EW-rHcEeXVhlT9OpSyc24-5BJ/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t3-c2",
    "topicId": "m10t3",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Maktabda qo‘shimcha to‘garak tashkillashtirish taklifi bor. Talab borligi aniqlanmagan va xarajat hisoblanmagan. Birinchi chora?",
    "options": [
      "Xizmatning reklama matnini tayyorlash",
      "O‘qituvchilar orasidan mas’ulni saylash",
      "Ehtiyoj va resursni o‘rganish",
      "To‘garak jadvalini darhol e’lon qilish"
    ],
    "answer": 2,
    "explanation": "Xizmatni tashkil etish ehtiyoj va imkoniyat tahlilidan boshlanadi. Manba: 10.3. Budjetdan tashqari mablag'lar topish.pdf.",
    "source": "https://drive.google.com/file/d/1mWis4--EW-rHcEeXVhlT9OpSyc24-5BJ/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t4-m1",
    "topicId": "m10t4",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Ta’lim xizmatlarini amaliy holatlarga moslang.\nHolatlar:\n1. O‘quv dasturi doirasidagi majburiy matematika darsi\n2. Ixtiyoriy robototexnika to‘garagi\n3. O‘quvchiga individual psixologik yordam\nTushunchalar:\nA. Qo‘shimcha xizmat\nB. Qo‘llab-quvvatlovchi xizmat\nC. Asosiy xizmat",
    "options": [
      "1–B; 2–A; 3–C",
      "1–C; 2–B; 3–A",
      "1–A; 2–C; 3–B",
      "1–C; 2–A; 3–B"
    ],
    "answer": 3,
    "explanation": "1 – Asosiy xizmat; 2 – Qo‘shimcha xizmat; 3 – Qo‘llab-quvvatlovchi xizmat. Manba: 10.4. Ta'lim xizmatlari.pdf.",
    "source": "https://drive.google.com/file/d/1j68l2rms2LwQ_Uh0icR50yN2J-IS_SVO/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t4-m2",
    "topicId": "m10t4",
    "level": "medium",
    "format": "matching",
    "question": "Moslashtirish: Ta’lim xizmatining sifat mezonlarini moslang.\nHolatlar:\n1. Xizmat natijasi o‘quv dasturi maqsadini qamrashi\n2. Mashg‘ulotlar bolalarning haqiqiy qiziqishiga mos kelishi\n3. Ishtirokchi fikridan xizmatni takomillashtirishda foydalanish\nTushunchalar:\nA. Teskari aloqa\nB. Maqsadga muvofiqlik\nC. Ehtiyojga yo‘naltirilganlik",
    "options": [
      "1–B; 2–A; 3–C",
      "1–B; 2–C; 3–A",
      "1–A; 2–C; 3–B",
      "1–C; 2–B; 3–A"
    ],
    "answer": 1,
    "explanation": "1 – Maqsadga muvofiqlik; 2 – Ehtiyojga yo‘naltirilganlik; 3 – Teskari aloqa. Manba: 10.4. Ta'lim xizmatlari.pdf.",
    "source": "https://drive.google.com/file/d/1j68l2rms2LwQ_Uh0icR50yN2J-IS_SVO/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t4-s1",
    "topicId": "m10t4",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Qo‘shimcha ta’lim xizmatini rejalash. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. O‘quvchi ehtiyoji va qiziqishini o‘rganish\n2. Xizmat maqsadi va zarur resursni aniqlash\n3. Amaldagi tartibga mos dastur va sharoitni tashkil etish\n4. Natija hamda foydalanuvchi fikrini baholash",
    "options": [
      "1 → 2 → 3 → 4",
      "1 → 3 → 2 → 4",
      "2 → 1 → 3 → 4",
      "1 → 2 → 4 → 3"
    ],
    "answer": 0,
    "explanation": "To‘g‘ri jarayon: O‘quvchi ehtiyoji va qiziqishini o‘rganish → Xizmat maqsadi va zarur resursni aniqlash → Amaldagi tartibga mos dastur va sharoitni tashkil etish → Natija hamda foydalanuvchi fikrini baholash. Manba: 10.4. Ta'lim xizmatlari.pdf.",
    "source": "https://drive.google.com/file/d/1j68l2rms2LwQ_Uh0icR50yN2J-IS_SVO/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t4-s2",
    "topicId": "m10t4",
    "level": "hard",
    "format": "sequence",
    "question": "Ketma-ketlik: Ta’lim xizmati sifatini yaxshilash. Bosqichlarni mantiqiy tartibda joylashtiring.\n1. Mezon bilan taqqoslab kamchilikni aniqlash\n2. Xizmat bo‘yicha kutilgan natijani belgilash\n3. Ishtirok va ta’lim natijalarini yig‘ish\n4. Kamchilikka mos takomillashtirish choralarini joriy qilish",
    "options": [
      "3 → 2 → 1 → 4",
      "2 → 1 → 3 → 4",
      "2 → 3 → 1 → 4",
      "2 → 3 → 4 → 1"
    ],
    "answer": 2,
    "explanation": "To‘g‘ri jarayon: Xizmat bo‘yicha kutilgan natijani belgilash → Ishtirok va ta’lim natijalarini yig‘ish → Mezon bilan taqqoslab kamchilikni aniqlash → Kamchilikka mos takomillashtirish choralarini joriy qilish. Manba: 10.4. Ta'lim xizmatlari.pdf.",
    "source": "https://drive.google.com/file/d/1j68l2rms2LwQ_Uh0icR50yN2J-IS_SVO/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t4-c1",
    "topicId": "m10t4",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Sinf rahbari ota-onalarga elektron jurnal orqali fanlardagi baholash natijalarini tushuntirdi. Xizmat qaysi toifaga yaqin?",
    "options": [
      "Qo‘shimcha kasbiy ta’lim xizmati",
      "Axborot-kommunikatsiya xizmati",
      "Asosiy majburiy fan xizmati",
      "Individual psixologik yordam xizmati"
    ],
    "answer": 1,
    "explanation": "Ta’lim natijasi haqida axborot almashish kommunikatsiya xizmatiga kiradi. Manba: 10.4. Ta'lim xizmatlari.pdf.",
    "source": "https://drive.google.com/file/d/1j68l2rms2LwQ_Uh0icR50yN2J-IS_SVO/view?usp=drivesdk"
  },
  {
    "id": "curated-2026-m10t4-c2",
    "topicId": "m10t4",
    "level": "case",
    "format": "case",
    "question": "Vaziyatli test: Maktabda ixtiyoriy fan to‘garagi ochildi. Qatnashuv yuqori, lekin ko‘nikmalar o‘sishi o‘lchanmagan. Qaysi sifat chorasi kerak?",
    "options": [
      "To‘garakka qabul qilinganlar sonini ko‘paytirish",
      "To‘garaklar jadvalining rangli dizaynini yangilash",
      "Mashg‘ulotlar sonini har hafta umumlashtirib e’lon qilish",
      "Kutilgan kompetensiyalarni aniq mezonlar bilan baholash"
    ],
    "answer": 3,
    "explanation": "Xizmat sifati qatnashuvdan tashqari o‘rganish natijasini ham o‘lchaydi. Manba: 10.4. Ta'lim xizmatlari.pdf.",
    "source": "https://drive.google.com/file/d/1j68l2rms2LwQ_Uh0icR50yN2J-IS_SVO/view?usp=drivesdk"
  },
  {
    "id": "uploaded-54",
    "topicId": "m1t1",
    "level": "case",
    "format": "case",
    "question": "Qaysi tamoyil qarorlarning tahlil va dalillarga asoslanishini talab etadi?",
    "options": [
      "Tejamkorlik",
      "Ilmiylik",
      "Adolatlilik",
      "Izchillik"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: Ilmiylik. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-36",
    "topicId": "m1t2",
    "level": "hard",
    "format": "sequence",
    "question": "Maktabning loyiha asosida boshqaruv jarayoni bosqichlari to‘g‘ri ketma-ketligini aniqlang:\n1) Loyihaning vizyon va strategik maqsadlarga mosligini aniqlash\n2) Reja asosida bosqichma-bosqich amalga oshirish\n3) KPIlar orqali natijalarni baholash\n4) Resurslar, muddat va mas’ullarni belgilash\n5) Muvaffaqiyatli loyihani barqaror strategiyaga aylantirish",
    "options": [
      "1-4-2-3-5",
      "4-1-2-3-5",
      "1-2-4-3-5",
      "1-4-3-2-5"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: 1-4-2-3-5. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-58",
    "topicId": "m1t2",
    "level": "case",
    "format": "case",
    "question": "Missiya asosan qaysi savolga javob beradi?",
    "options": [
      "Biz qayerga erishmoqchimiz?",
      "Biz qachon natijaga chiqamiz?",
      "Biz qanday nazorat qilamiz?",
      "Biz nimaga mavjudmiz?"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: Biz nimaga mavjudmiz?. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-94",
    "topicId": "m1t2",
    "level": "case",
    "format": "case",
    "question": "Maktab direktori muassasasining besh yillik rivojlanish strategiyasini ishlab chiqishni boshladi. U jamoa bilan birgalikda kuchli va kuchsiz tomonlari, tashqi imkoniyatlar hamda xavf-xatarni atroflicha o‘rganib chiqdi. Mazkur tahlillar natijasida eng muhim muammolar va rivojlanish nuqsonlari aniqlandi. Strategik rejalashtirishning ushbu jarayoni qaysi bosqichga mos keladi?",
    "options": [
      "Strategik maqsad va yo‘nalishlarni belgilash",
      "Rivojlanish uchun ustuvorlikni tanlash",
      "Boshlang‘ich tahlil, real holatni o‘rganish",
      "Ustuvor yo‘nalishlarni guruhlarga ajratish"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: Boshlang‘ich tahlil, real holatni o‘rganish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-120",
    "topicId": "m1t2",
    "level": "hard",
    "format": "matching",
    "question": "Maktabning strategik boshqaruvida qo‘llaniladigan tahlil va boshqaruv vositalarini to‘g‘ri tarifi bilan moslashtiring:\n1) SWOT\n2) PEST\n3) SMART.\nA) Ta’lim muassasasi faoliyatiga ta’sir etuvchi siyosiy, iqtisodiy, ijtimoiy va texnologik omillarni tahlil qilish usuli\nB) Maktabning kuchli va zaif tomonlari, tashqi imkoniyat va xavf-xatarlarni aniqlashga xizmat qiluvchi tahlil modeli\nC) Maqsadlarni aniq, o‘lchovli, erishish mumkin, muhim va vaqt bilan bog‘langan holda belgilash mezonlari majmui\nD) Rahbar faoliyati va mavjud infratuzilma resurslarini taqsimlash va ko‘rsatkichlarini baholash mezoni",
    "options": [
      "1-B, 2-A, 3-C",
      "1-C, 2-A, 3-B",
      "1-D, 2-B, 3-A",
      "1-B, 2-D, 3-A"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: 1-B, 2-A, 3-C. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-99",
    "topicId": "m1t3",
    "level": "hard",
    "format": "matching",
    "question": "Temperament turlarini xulq-atvor xususiyatlari va kamchiliklari bilan moslashtiring:\n1) Haddan tashqari optimizm sababli jiddiy narsalarni yetarlicha jiddiy qabul qilmaslik, beparvolik\n2) G‘azablanishga moyillik, hissiy reaksiyalarni boshqarishda qiyinchilik\n3) Ortiqcha xavotirli bo‘lish, noaniqlikdan qo‘rqish. Temperament turlari:\nA) Xolerik\nB) Sangvinik\nC) Flegmatik\nD) Melanxolik",
    "options": [
      "1-C, 2-D, 3-B",
      "1-B, 2-A, 3-D",
      "1-D, 2-B, 3-C",
      "1-B, 2-C, 3-A"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: 1-B, 2-A, 3-D. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-184",
    "topicId": "m1t3",
    "level": "case",
    "format": "case",
    "question": "\"Inson inson tomonidan yetarli aks ettirilmasligi qonuni\" rahbar uchun qaysi psixologik xulosani talab qiladi?",
    "options": [
      "Jamoada baholash mezonlarini qisqartirish zarurligini",
      "Xodim haqidagi dastlabki tasavvur har doim to'liq bo'lmasligini",
      "Xodimni faqat tashqi xulqi asosida baholash mumkinligini",
      "Kasbiy mahorat va shaxsiy fazilatlarni bir xil darajada ko'rishni"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: Xodim haqidagi dastlabki tasavvur har doim to'liq bo'lmasligini. Manba: Test_savollari_Menejerlik (4).docx.",
    "source": ""
  },
  {
    "id": "uploaded-2",
    "topicId": "m1t4",
    "level": "hard",
    "format": "sequence",
    "question": "Rahbar mas’uliyatining quyidagi jihatlari qanday ketma-ketlikda amalga oshiriladi?\n1) Xavf-xatarlarni tahlil qilish\n2) Xodimlarni o‘qitish\n3) Shaffoflik va monitoringni yo‘lga qo‘yish\n4) Tizimli chora-tadbirlar ishlab chiqish\n5) Qoidabuzarliklarga nisbatan chora belgilash",
    "options": [
      "1-4-2-3-5",
      "1-3-2-4-5",
      "4-1-2-3-5",
      "1-2-4-3-5"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: 1-4-2-3-5. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-122",
    "topicId": "m1t4",
    "level": "case",
    "format": "case",
    "question": "Maktab o‘qituvchilarini rag‘batlantirish va lavozimlarga tavsiya etish jarayonida subyektiv yondashuv kuchaygan. Mukofot va ustamalar ko‘proq rahbariyatga yaqin bo‘lgan xodimlarga berilmoqda, yuqori natija ko‘rsatgan ayrim o‘qituvchilar etibordan chetda qolmoqda. Jamoada adolatsizlik hissi shakllanib, ichki nizolar ortgan. Baholash jarayonida ham xolislik pasaygan. Natijada ta’lim sifati va ota-onalar ishonchi pasaymoqda. Mazkur vaziyatda manfaatlar to‘qnashuvining ildiz sababini bartaraf etish uchun eng maqbul chora qaysi?",
    "options": [
      "Axloqiy va ijtimoiy omillarni adolatli bartaraf etish bo‘yicha izchil choralarni amalga oshirish",
      "Fiziologik omillarni bartaraf etish. Xolislikni tiklash bo‘yicha tizimli choralarni amalga oshirish",
      "Moliyaviy va iqtisodiy omillarni nazorat va qoidabuzarliklarga nisbatan choralarni amalga oshirish",
      "Tashkiliy omillarni bartaraf etish va moddiy rag‘batni kuchaytirish choralarini amalga oshirish"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: Axloqiy va ijtimoiy omillarni adolatli bartaraf etish bo‘yicha izchil choralarni amalga oshirish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-35",
    "topicId": "m1t5",
    "level": "hard",
    "format": "sequence",
    "question": "Boshqaruv qarorini qabul qilish jarayonining to‘g‘ri ketma-ketligini aniqlang:\n1) Monitoring\n2) Qaror qabul qilish\n3) Teskari aloqa\n4) Tahlil",
    "options": [
      "4-1-2-3",
      "1-2-4-3",
      "1-4-2-3",
      "1-4-3-2"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: 1-4-2-3. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-64",
    "topicId": "m1t5",
    "level": "case",
    "format": "case",
    "question": "Maktabda tabiiy fanlardan o‘zlashtirish ko‘rsatkichlari pasaygani kuzatildi. Rahbar tezkor yig‘ilish o‘tkazib, mavjud vaziyatni muhokama qildi va fan o‘qituvchilarining dars jarayonini kuchaytirish hamda ichki nazoratni qat’iylashtirish bo‘yicha qaror qabul qildi. Qarorga muvofiq qo‘shimcha hisobotlar joriy etildi va o‘quvchilarga qo‘shimcha vazifalar yuklatildi. Biroq o‘quvchilarning laboratoriya jihozlari yetishmasligi, o‘quv materiallarining eskirgani va dars yuklamasining ortgani masalalari chuqur o‘rganilmadi. Kuzatuv kengashi vaziyatni qayta ko‘rib chiqishni tavsiya etdi. Qaysi bo‘g‘inda jiddiy kamchilikka yo‘l qo‘yilgan?",
    "options": [
      "O‘quvchilarga qo‘shimcha topshiriqlar berish va o‘qituvchilardan natijadorlik talab qilish jarayoni izchil tashkil etilmagan",
      "Qaror ijrosini muddatlar asosida muvofiqlashtirish va mas’ullar faoliyatini baholash bosqichi sust olib borilgan",
      "Nazorat mexanizmlarini kuchaytirish va hisobotlarni yuritish bosqichi yetarli darajada tashkil etilmagan",
      "Boshqaruv qarorini qabul qilish va bajarilishini tashkil etishda muammo"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: Boshqaruv qarorini qabul qilish va bajarilishini tashkil etishda muammo. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-95",
    "topicId": "m1t5",
    "level": "hard",
    "format": "sequence",
    "question": "Boshqaruv qarorining ijro jarayonini boshqarish siklining mantiqiy ketma-ketligini joylashtiring:\n1) Qaror natijalarining samaradorligi va ta’sir darajasini yakuniy baholash\n2) Aniqlangan og‘ishlar asosida ish usullari, muddatlar yoki resurslarni qayta ko‘rib chiqish\n3) Ijrochilarni vazifalar bilan ta’minlash, sharoit yaratish va hamkorlikni yo‘lga qo‘yish\n4) Rejalashtirilgan natijalar bilan amaldagi holatni taqqoslab, muntazam monitoring olib borish",
    "options": [
      "3-2-4-1",
      "4-3-2-1",
      "4-2-3-1",
      "3-4-2-1"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: 3-4-2-1. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-110",
    "topicId": "m1t5",
    "level": "hard",
    "format": "sequence",
    "question": "Boshqaruv qarorlarini qabul qilish va qarorlarning bajarilishini tashkil etish bosqichlarining to‘g‘ri ketma-ketligini aniqlang:\n1) Mezonlarini tanlash\n2) Vaziyatni tahlil qilish\n3) Muammoni aniqlash\n4) Muqobil variantlarni tanlash\n5) Muqobil variantlarni aniqlash",
    "options": [
      "2,1,4,3,5",
      "3,1,2,5,4",
      "1,2,3,4,5",
      "2,3,1,5,4"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: 2,3,1,5,4. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-136",
    "topicId": "m1t5",
    "level": "case",
    "format": "case",
    "question": "Maktab rahbari ta’lim sifatini oshirish maqsadida o‘quvchilarning fanlardan o‘zlashtirish ko‘rsatkichlarini yaxshilash bo‘yicha yangi qaror qabul qildi. Qarorga ko‘ra, fan o‘qituvchilari uchun qo‘shimcha metodik seminarlar tashkil etildi, ichki monitoring tizimi yo‘lga qo‘yildi va har oy yakunida hisobotlar olinadigan bo‘ldi. Belgilangan muddat davomida barcha rejalashtirilgan tadbirlar amalga oshirildi. Nazorat jarayonida ayrim kamchiliklar aniqlanib, ish rejalariga tegishli tuzatishlar kiritildi. O‘quv yili yakunida rahbar erishilgan natijalarni dastlabki maqsadlar bilan solishtirdi. Natijalar asosida qabul qilingan qarorning samaradorligi va ta’sir darajasi aniqlandi. Rahbar tomonidan amalga oshirilgan boshqaruv bosqichi qaysi javobda to‘g‘ri ko‘rsatilgan?",
    "options": [
      "Qaror ijrosini ta’minlash",
      "Qarorni baholash",
      "Qaror bajarilishini kuzatish",
      "Tuzatishlar kiritish"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: Qarorni baholash. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-33",
    "topicId": "m1t6",
    "level": "hard",
    "format": "sequence",
    "question": "Maktab PR faoliyatini samarali tashkil etish bosqichlari to‘g‘ri ketma-ketligini aniqlang:\n1) Monitoring\n2) Amalga oshirish\n3) Takomillashtirish\n4) Tahlil\n5) Rejalashtirish",
    "options": [
      "4-2-5-1-3",
      "5-4-2-1-3",
      "5-2-1-4-3",
      "4-5-2-1-3"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: 5-2-1-4-3. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-65",
    "topicId": "m1t6",
    "level": "case",
    "format": "case",
    "question": "Ijtimoiy tarmoqlarda maktabga oid bahsli holat yuzasidan tasdiqlanmagan salbiy axborot tarqaldi. Rahbariyat vaziyatni ichki tartibda o‘rganishga vaqt ajratib, bir necha kun rasmiy munosabat bildirmadi. Shu vaqt ichida mish-mishlar kuchaydi, ota-onalar orasida ishonchsizlik paydo bo‘ldi. Kelgusida bunday holatlar maktab imijiga salbiy ta’sir ko‘rsatmasligi uchun eng asosli va samarali yondashuvni aniqlang.",
    "options": [
      "Vaziyatni pedagogik kengash va ota-onalar yig‘ilishida ko‘rib chiqib, ijtimoiy tarmoqlarda rasmiy munosabatni kechiktirib berish",
      "Salbiy munosabatlarga javob bermasdan, ijtimoiy tarmoqlardagi faollikni vaqtincha kamaytirib, keyinchalik umumiy ma’lumot bilan chiqish",
      "Inqirozli vaziyatlarda tezkor, aniq va ochiq shaklda rasmiy pozitsiya bildirish, axborot tashabbusini o‘z qo‘liga olish",
      "Bahsli axborotlarni dastlab ichki muhokamada saqlab, vaziyat to‘liq oydinlashgach cheklangan doirada rasmiy izoh berish"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: Inqirozli vaziyatlarda tezkor, aniq va ochiq shaklda rasmiy pozitsiya bildirish, axborot tashabbusini o‘z qo‘liga olish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-14",
    "topicId": "m2t1",
    "level": "hard",
    "format": "sequence",
    "question": "Ta’lim sifatini boshqarishda jarayonli yondashuv va dalillarga asoslangan boshqaruv tamoyillari qo‘llanilmagan. Harakatlar qaysi ketma-ketlikda amalga oshirilishi lozim?\n1) Muammolar asosida boshqaruv qarorlari va chora-tadbirlarni belgilash\n2) O‘quv natijalari bo‘yicha monitoring o‘tkazish\n3) Belgilangan choralar samaradorligini qayta o‘rganish\n4) Monitoring natijalarini tahlil qilish\n5) Ta’lim sifati indikatorlarini aniqlash",
    "options": [
      "2-4-5-1-3",
      "5-2-4-3-1",
      "2-5-4-1-3",
      "5-2-4-1-3"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: 5-2-4-1-3. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-61",
    "topicId": "m2t1",
    "level": "hard",
    "format": "matching",
    "question": "Moslashtiring:\n1) Jarayon yondashuvi\n2) Dalilga asoslangan boshqaruv\n3) Doimiy takomillashtirish.\nA) “Menimcha” emas, monitoring, diagnostika va ko‘rsatkichlar asosida qaror qabul qilish\nB) Natija jarayonlardan kelib chiqadi\nC) Har chorak va yil yakunida kamchiliklarni tahlil qilib, aniq chora-tadbirlarni belgilash\nD) Ta’lim jarayonida vazifalarni umumiy tarzda taqsimlab, ijro intizomini kuzatib borish",
    "options": [
      "1-B, 2-A, 3-C",
      "1-A, 2-B, 3-D",
      "1-B, 2-C, 3-D",
      "1-C, 2-A, 3-B"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: 1-B, 2-A, 3-C. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-98",
    "topicId": "m2t1",
    "level": "case",
    "format": "case",
    "question": "Maktab direktori yangi o‘quv yili uchun rivojlanish dasturini ishlab chiqmoqda. U “Dalilga asoslangan boshqaruv” tamoyiliga tayanib, shaxsiy taxminlarga tayanmaslik va muassasasidagi muhit hamda resurslar holatini aniq o‘lchanadigan ko‘rsatkichlar asosida xolis baholashni maqsad qilmoqda. Monitoring jarayonida direktor birinchi navbatda qaysi ko‘rsatkichlar bazasiga tayanishi lozim?",
    "options": [
      "Darslar ijrosi va sifatli o‘qitish jarayonini baholashning mezonliligi va xolisligi",
      "O‘quvchilarning davomiy dinamikasi, metodik ta’minot monitorinqi",
      "Yuqori tashkilotlardan kelgan buyruqlar va xatlarning o‘z vaqtida ijro etilishi",
      "O‘quvchilarning o‘quv rejalari va yutuqlarining ko‘pligi"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: O‘quvchilarning davomiy dinamikasi, metodik ta’minot monitorinqi. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-1",
    "topicId": "m2t2",
    "level": "case",
    "format": "case",
    "question": "O‘qituvchi dars jarayonida o‘quvchilarni kichik guruhlarga bo‘lib, ularga muayyan muammo yuzasidan loyiha ishlab chiqish vazifasini berdi. O‘quvchilar tadqiqot olib borib, yechimlarni taqdim etdilar hamda o‘zaro fikr almashdilar. Jarayonda hamkorlik va mustaqil izlanish ustuvor bo‘ldi. Ushbu vaziyat qaysi yondashuvni ifodalaydi?",
    "options": [
      "Ma’ruza asosidagi yondashuv",
      "Nazorat va baholash tizimi",
      "Faol va interfaol metodlar",
      "Reproduktiv o‘qitish usuli"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: Faol va interfaol metodlar. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-55",
    "topicId": "m2t2",
    "level": "case",
    "format": "case",
    "question": "Yangi baholash tizimida formativ baholash qanday maqsadda qo‘llaniladi?",
    "options": [
      "O‘quvchi xatosini aniqlab, uni tuzatishga yo‘naltirish uchun",
      "Choraklik natijalarni rasmiylashtirishni tezlashtirish uchun",
      "O‘quvchini yakuniy baholash natijasiga tayyorlash uchun",
      "O‘quvchilarni o‘zaro solishtirish va saralash uchun"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: O‘quvchi xatosini aniqlab, uni tuzatishga yo‘naltirish uchun. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-119",
    "topicId": "m2t2",
    "level": "hard",
    "format": "matching",
    "question": "Past o‘zlashtirish sabablarini diagnostika qilish yo‘nalishlarini ta’riflari bilan moslashtiring:\n1) Kognitiv to‘siqlar\n2) Psixologik muhit\n3) Metodik xatolar.\nA) O‘qituvchi tushuntirish usuli o‘quvchining qabul qilish xususiyatiga mos kelmasligi natijasida mavzu yetarli o‘zlashtirilmaydi\nB) O‘quvchilarning past natijasi ortida nosog‘lom muhit, tazyiq yoki salbiy ijtimoiy omillar yotadi\nC) Past baholarning asosiy sababi sifatida avvalgi bosqichlarda mavzular o‘rtasida bilim uzilishi va bo‘shliqlar paydo bo‘lgan bo‘ladi\nD) O‘quvchilar davomat ko‘rsatkichlari asosida umumiy noto‘g‘ri xulosa chiqarilib, intizomiy choralar qo‘llanilmaydi",
    "options": [
      "1-A, 2-C, 3-B",
      "1-B, 2-A, 3-D",
      "1-C, 2-B, 3-A",
      "1-D, 2-B, 3-C"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: 1-C, 2-B, 3-A. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-132",
    "topicId": "m2t2",
    "level": "case",
    "format": "case",
    "question": "Matematika fanidan o‘quvchilarning o‘zlashtirish ko‘rsatkichlari solishtirish orqali sust ekani aniqlandi. Agarda zaruriy profilaktik choralar ko‘rilmasa, ushbu salbiy holat kelgusi o‘quv yilida ham takrorlanishi mumkinligi xulosa qilindi. Ushbu vaziyatda kelgusi o‘quv yili tendensiyasini va ehtimoliy natijalarni oldindan baholash faoliyatida eng avvalo qaysi boshqaruv/tahlil usuli namoyon bo‘ladi?",
    "options": [
      "Yakuniy tahlil",
      "Prognozlash",
      "Solishtirma tahlil",
      "Statistik tahlil"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: Prognozlash. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-125",
    "topicId": "m2t3",
    "level": "case",
    "format": "case",
    "question": "6-sinf o‘quvchilarining kasbiy faoliyati va qiziqishlarini rivojlantirishning asosiy maqsadi qaysi javobda to‘g‘ri va aniq ko‘rsatilgan?",
    "options": [
      "O‘quvchilarda mehnat va turli kasblar haqida ilk tasavvur shakllantiriladi hamda boshlang‘ich amaliy ko‘nikmalar poydevori yaratiladi",
      "O‘quvchilarning kasbiy faoliyati va qiziqishlari rivojlantiriladi hamda kelajakdagi kasbiy tanlovga tayyorgarlikning asosi yaratiladi",
      "O‘quvchilar uchun chuqurlashtirilgan akademik ta’lim muhiti yaratiladi hamda muayyan fanlar bo‘yicha tor mutaxassislik beriladi",
      "O‘quvchilar uchun turli kasb-hunar maskanlariga ekskursiya tashkil etiladi hamda ishlab chiqarish obyektlari bilan tanishtiriladi"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: O‘quvchilarda mehnat va turli kasblar haqida ilk tasavvur shakllantiriladi hamda boshlang‘ich amaliy ko‘nikmalar poydevori yaratiladi. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-86",
    "topicId": "m2t4",
    "level": "hard",
    "format": "sequence",
    "question": "Umumta’lim maktabida tashqi baholash jarayoni yaqinlashmoqda. Maktab rahbariyati DTS va DTM talablari asosida risk nuqtalarini oldindan aniqlamadi. Ta’lim sifati bo‘yicha dalillar tizimli jamlanmadi. Ushbu vaziyatda jarayonni tizimlashtirish va tashqi baholashni ichki sifat tizimini mustahkamlovchi mexanizm sifatida tashkil etish uchun harakatlarning to‘g‘ri ketma-ketligini aniqlang:\n1) Aniqlangan kamchiliklar asosida ko‘rilgan choralar natijasini indikatorlar orqali qayta o‘rganish\n2) DTS va DTM talablari asosida risk nuqtalarini aniqlash\n3) Aniqlangan muammolar bo‘yicha kamchiliklar reyestrini shakllantirish\n4) Ta’lim sifati bo‘yicha dalillarni tizimli jamlash",
    "options": [
      "2-3-4-1",
      "2-4-3-1",
      "4-3-2-1",
      "4-2-3-1"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: 2-4-3-1. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-100",
    "topicId": "m2t4",
    "level": "hard",
    "format": "matching",
    "question": "Ta’lim sifatini baholash indikatorlari va ularning tarkibiy qismlarini to‘g‘ri moslashtiring:\n1) Natija indikatorlari\n2) Jarayon indikatorlari\n3) Muhit va resurs indikatorlari.\nA) O‘quvchilarning yutuqlari, umumiy ta’limiy jarayon, tarbiyaviy holat\nB) Davomat, xavfsizlik, psixologik iqlim, metodik ta’minot\nC) Yillik sifat reja, metodik kengash, intizom, baholash dinamikasi\nD) Dars sifati, o‘quv dasturlari ijrosi va baholashning mezonliligi",
    "options": [
      "1-A, 2-D, 3-B",
      "1-B, 2-A, 3-C",
      "1-B, 2-C, 3-D",
      "1-D, 2-B, 3-C"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: 1-A, 2-D, 3-B. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-153",
    "topicId": "m2t4",
    "level": "case",
    "format": "case",
    "question": "Qaysi xalqaro tadqiqotda o'quvchilarning akademik bilimlarining amaliyotga bog'lanishi qiyosiy tahlil qilinadi?",
    "options": [
      "TIMSS",
      "TALIS",
      "PIRLS",
      "PISA"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: PISA. Manba: Test_savollari_Menejerlik (4).docx.",
    "source": ""
  },
  {
    "id": "uploaded-127",
    "topicId": "m2t4",
    "level": "case",
    "format": "case",
    "question": "Xalqaro baholash dasturlarining o‘ziga xos xususiyatlaridan kelib chiqib, o‘quvchilarning maktab dasturi doirasida o‘zlashtirgan akademik bilimlarini xalqaro miqyosda qiyosiy tahlil qiluvchi tadqiqotni aniqlang.",
    "options": [
      "PISA tadqiqoti",
      "TALIS tadqiqoti",
      "TIMSS tadqiqoti",
      "PIRLS tadqiqoti"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: TIMSS tadqiqoti. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-178",
    "topicId": "m2t4",
    "level": "case",
    "format": "case",
    "question": "TALIS tadqiqotida pedagoglar va maktab rahbarlarining kasbiy faoliyati haqida ma’lumot qanday yig‘iladi?",
    "options": [
      "Ta'lim oluvchilar o'rtasida o'qitish sifati va maktab muhiti bo'yicha testlar o'tkazish orqali",
      "Yuqori turuvchi tashkilotlar tomonidan berilgan rasmiy hisobotlarni qiyosiy tahlil qilish orqali",
      "Maktab rahbarlari va pedagoglarning dars jarayonlarini bevosita ekspertlar tomonidan kuzatish orqali",
      "O'qituvchilar va direktorlarning kasbiy faoliyati yuzasidan anonim so'rovnomalar o'tkazish orqali"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: O'qituvchilar va direktorlarning kasbiy faoliyati yuzasidan anonim so'rovnomalar o'tkazish orqali. Manba: Test_savollari_Menejerlik (4).docx.",
    "source": ""
  },
  {
    "id": "uploaded-89",
    "topicId": "m2t5",
    "level": "case",
    "format": "case",
    "question": "Maktabning 6-sinfida bullingga o‘xshash holat kuzatildi. Direktor quyidagi “tezkor choralar rejasi”ni shakllantirdi: A) Sinfda hamma ishtirokida jabrlanuvchini gapirtirib, muhokama o‘tkazish B) Xabarni yozma qayd etish, dalillarni maxfiy saqlash C) Jabrlanuvchini xavfsiz muhitga olish, tanaffuslarda nazoratni kuchaytirish D) Ota-onalar Telegram guruhida vaziyatni to‘liq bayon qilib, murojaat qoldirish E) Psixologni jalb qilib, risk belgilarini baholash va profilaktik trening tashkil etish F) Holatni “bir martalik” deb baholab, rasmiy hujjatlashtirmasdan qoldirish. Qaysi bandlar bola xavfsizligi va farovonligini ta’minlash tamoyillariga mos?",
    "options": [
      "B, C, E",
      "A, D, F",
      "A, B, C",
      "A, C, D"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: B, C, E. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-176",
    "topicId": "m3t1",
    "level": "case",
    "format": "case",
    "question": "Maktab innovatsion dars metodlarini sinovi boshlanmoqda. Direktor jamoani bir maqsad atrofida birlashtirib, yangilikni qabul qilish muhitini yaratmoqchi. Ushbu holat qaysi tamoyilga mos keladi?",
    "options": [
      "Maktab vizyonini jamoaga tushuntirib, yangiliklarni sinovdan o'tkazish uchun sharoit yaratish",
      "Darslarga aralashmasdan, o'quvchilarga mustaqil rivojlanish va erkinlik berish",
      "Jamoaga yangilikni qabul qilish maktabning jamiyat oldidagi asosiy vazifasi ekanligini tushuntirish",
      "Barcha o'quvchilarga qulay dars uslubini belgilab, yagona andozani joriy etish"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: Maktab vizyonini jamoaga tushuntirib, yangiliklarni sinovdan o'tkazish uchun sharoit yaratish. Manba: Test_savollari_Menejerlik (4).docx.",
    "source": ""
  },
  {
    "id": "uploaded-23",
    "topicId": "m3t2",
    "level": "case",
    "format": "case",
    "question": "Maktab direktori yangi o‘quv yiliga tayyorgarlik ko‘rish uchun vaqtni boshqarish jarayonini tashkil qilishda qaysi ketma-ketlik to‘g‘ri hisoblanadi?",
    "options": [
      "Rejalashtirish, tahlil, nazorat, maqsad qo‘yish, amaliy o‘zlashtirish",
      "Nazorat, tahlil, rejalashtirish, maqsad qo‘yish, amaliy o‘zlashtirish",
      "Maqsad qo‘yish, tahlil, amaliy o‘zlashtirish, rejalashtirish, nazorat",
      "Tahlil, maqsad qo‘yish, rejalashtirish, amaliy o‘zlashtirish, nazorat"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: Tahlil, maqsad qo‘yish, rejalashtirish, amaliy o‘zlashtirish, nazorat. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-24",
    "topicId": "m3t2",
    "level": "case",
    "format": "case",
    "question": "Qaysi holatda “5 nega?” usuli eng samarador hisoblanadi?",
    "options": [
      "Qarorlar tezkor ravishda qabul qilinayotganida",
      "Muammo takrorlanib kelayotganida",
      "Vazifa ijrosi muddatidan oldin bajarilganda",
      "Muammo bir martalik holatda yuz berganida"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: Muammo takrorlanib kelayotganida. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-52",
    "topicId": "m3t2",
    "level": "case",
    "format": "case",
    "question": "Direktor o‘z ish kunining birinchi 90 daqiqasini strategik rejalashtirish va o‘qituvchilarni murabbiylik qilishga ajratdi, kutilmagan telefon qo‘ng‘iroqlari va majlislardan uzoq turdi. Ushbu faoliyat qaysi samaradorlik tamoyiliga mos keladi?",
    "options": [
      "Operativ boshqaruv tamoyili",
      "Chuqur ishlash tamoyili",
      "Teskari aloqa tamoyili",
      "Delegatsiya tamoyili"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: Chuqur ishlash tamoyili. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-69",
    "topicId": "m3t3",
    "level": "case",
    "format": "case",
    "question": "Ingliz tili o‘qituvchisi xalqaro ta’limiy tadqiqotda ishtirok etdi. Tadqiqot davomida o‘rgangan zamonaviy yondashuv va metodik tavsiyalarni keyinchalik o‘z dars faoliyatida qo‘llay boshladi. Ushbu holat o‘qituvchining qaysi faoliyat yo‘nalishiga mos keladi?",
    "options": [
      "O‘quv natijalari indikatori",
      "Reflektiv tahlil bloki",
      "Ilmiy-metodik faoliyat",
      "Boshqaruv faoliyati"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: Ilmiy-metodik faoliyat. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-106",
    "topicId": "m3t3",
    "level": "case",
    "format": "case",
    "question": "Ingliz tili o‘qituvchisi zamonaviy pedagogik texnologiyalar bo‘yicha uzoq muddatli malaka oshirish kursini tamomladi. Kursdan qaytgach, u o‘rgangan Project-based learning metodini o‘z darslariga tatbiq etdi. Maktab ma’muriyati o‘qituvchi faoliyatini KPI tizimi asosida baholashda ushbu kursning qaysi komponentiga e’tibor qaratishi lozim?",
    "options": [
      "Ilmiy-metodik faoliyat",
      "Reflektiv tahlil bloki",
      "O‘quv natijalari indikatori",
      "Professional rivojlanish"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: Professional rivojlanish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-6",
    "topicId": "m4t1",
    "level": "case",
    "format": "case",
    "question": "Ma’muriy IIR boshqaruvi ustun bo‘lgan maktabda qanday xavf yuzaga kelishi mumkin?",
    "options": [
      "Vazifalarning tezroq bajarilishi",
      "Nazorat mexanizmlarining kuchayishi",
      "Rivojlanishning sekinlashuvi",
      "Hujjat aylanishining ortib borishi"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: Rivojlanishning sekinlashuvi. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-13",
    "topicId": "m4t1",
    "level": "case",
    "format": "case",
    "question": "Maktab direktori o‘qituvchilar uchun uzluksiz malaka oshirish dasturini joriy etish va yetakchi o‘qituvchilarni kelajakdagi boshqaruv lavozimlariga tayyorlashni rejalashtirmoqda. Ushbu faoliyat qaysi yondashuvga mos keladi?",
    "options": [
      "Strategik inson resurslarini boshqarish",
      "Ma’muriy nazoratga asoslangan boshqaruv",
      "Operativ vazifalarni taqsimlash yondashuvi",
      "Moliyaviy rag‘batlantirishga ustuvorlik berish"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: Strategik inson resurslarini boshqarish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-29",
    "topicId": "m4t1",
    "level": "case",
    "format": "case",
    "question": "Maktabda faqat hujjat yuritish va ichki qoidalarga amal qilishga urg‘u berilib, o‘qituvchilarning rivojlanishiga e’tibor chetda qolmoqda. Bu holat qaysi muammoni ko‘rsatadi?",
    "options": [
      "Ichki nazorat mexanizmlarining sustligini",
      "Hujjatlar bilan ishlash madaniyatining pasayganini",
      "Tashkiliy intizomning ortib borayotganini",
      "Strategik yondashuvning yetishmasligini"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: Strategik yondashuvning yetishmasligini. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-63",
    "topicId": "m4t1",
    "level": "case",
    "format": "case",
    "question": "Maktab direktorining ishga qabul jarayonida ochiq darslar va mentorlar ishtiroki mavjud. Bu yondashuv qaysi HR strategiyasini belgilaydi?",
    "options": [
      "Strategik HR boshqaruvi",
      "Operativ nazorat boshqaruvi",
      "Moliyaviy rag‘batlantirish strategiyasi",
      "Ma’muriy hujjatlashtirish yondashuvi"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: Strategik HR boshqaruvi. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-96",
    "topicId": "m4t1",
    "level": "case",
    "format": "case",
    "question": "Maktabda o‘qituvchilar almashinuvi (turnover) darajasi oshib bormoqda: so‘nggi bir yil davomida bir nechta o‘qituvchi ish joyini o‘zgartirdi; yangi ish boshlagan pedagoglar birinchi yilni murakkab deb baholamoqda; ayrim bo‘limlarda kasbiy charchoq belgilari sezilmoqda; dars kuzatuvlari ko‘pincha nazoratga yo‘naltirilgan deb qabul qilinmoqda. Direktor vaziyatni strategik HR sikli asosida qayta tashkil etishni rejalashtirmoqda. Qaysi harakatlar kadrlar barqarorligini ta’minlashga qaratilgan eng maqbul strategik boshqaruv paketi hisoblanadi?",
    "options": [
      "A, C, D, E, F",
      "A, C, D, F, G",
      "A, B, C, D, G",
      "B, C, D, E, F"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: A, C, D, F, G. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-220",
    "topicId": "m4t1",
    "level": "case",
    "format": "case",
    "question": "Maktabda yangi ish boshlagan o'qituvchilar birinchi yil ichida yuqori darajada ishni tark etmoqda. Tahlil shuni ko'rsatdiki, ularga yuklama darhol to'liq berilgan va yetarli metodik yordam tashkil etilmagan. Savol: Quyidagi choralardan qaysi biri ushbu muammoni eng samarali bartaraf etadi?",
    "options": [
      "Yuklamani bosqichli oshirish va mentor biriktirish",
      "Yuklamani kamaytirish va nazoratni kuchaytirish",
      "Hisobotni kamaytirish va talabni soddalashtirish",
      "Dars kuzatuvini oshirish va baholashni qat'iylashtirish"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: Yuklamani bosqichli oshirish va mentor biriktirish. Manba: Test_savollari_Menejerlik (4).docx.",
    "source": ""
  },
  {
    "id": "uploaded-72",
    "topicId": "m4t2",
    "level": "hard",
    "format": "matching",
    "question": "Moslashtiring:\n1) Qoida buzarlikni aniqlash\n2) Tushuntirish xatini olish\n3) Holatni tahlil qilish\n4) Intizomiy jazo qo‘llash.\nA) Xodimdan yozma tushuntirish talab qilish, rad etilgan taqdirda dalolatnoma tuziladi\nB) Qoida buzarlik og‘irligini, oldingi holatlarni va xizmat faoliyatini tahlil qilish\nC) Dalolatnoma tuzish va guvohlar ko‘rsatmasini olish\nD) Intizomiy chorani tanlash va me’yoriy asoslarga tayangan holda rasmiylashtirish\nE) Xodim buyruq bilan tanishtiriladi",
    "options": [
      "1-B, 2-A, 3-C, 4-D",
      "1-C, 2-B, 3-A, 4-E",
      "1-C, 2-A, 3-B, 4-E",
      "1-A, 2-C, 3-B, 4-D"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: 1-C, 2-A, 3-B, 4-E. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-4",
    "topicId": "m4t4",
    "level": "hard",
    "format": "matching",
    "question": "Moslashtiring:\n1) Ma’muriy maqsad\n2) Motivatsion maqsad\n3) Rivojlantirish maqsadi.\nA) Xodimning kasbiy ehtiyojlarini aniqlash va individual rivojlanish yo‘nalishini belgilash\nB) Lavozimga tayinlash, boshqa ishga o‘tkazish, shartnomani bekor qilish uchun asos yaratish\nC) Yuqori natijaga erishgan xodimlarni rag‘batlantirish orqali raqobat muhitini shakllantirish\nD) Xodim faoliyati natijalari bo‘yicha obyektiv ma’lumot berish va kamchiliklarni tushuntirish",
    "options": [
      "1-C, 2-A, 3-D",
      "1-A, 2-D, 3-B",
      "1-B, 2-A, 3-D",
      "1-B, 2-C, 3-A"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: 1-B, 2-C, 3-A. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-9",
    "topicId": "m5t1",
    "level": "case",
    "format": "case",
    "question": "Tashkilot rahbari buyruq va farmoyishlarni qonuniy asosda rasmiylashtirishni, hujjatlar bilan ishlash madaniyatini rivojlantirishni maqsad qilmoqda. Amaliy-huquqiy tahlil, hujjatlarni tekshirish va takomillashtirish ishlarini yo‘lga qo‘ymoqda. Bunda qaysi yo‘l uning huquqiy savodxonligini bevosita mustahkamlaydi?",
    "options": [
      "Amaliy huquqiy ko‘nikmalarni shakllantirish",
      "Hujjatlar aylanishi tezligini oshirish",
      "Tashkiliy nazorat mexanizmlarini kuchaytirish",
      "Boshqaruv topshiriqlarining ijro muddatlarini qisqartirish"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: Amaliy huquqiy ko‘nikmalarni shakllantirish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-39",
    "topicId": "m5t1",
    "level": "case",
    "format": "case",
    "question": "Tashkilot direktori huquqiy jarayonlarda xatoliklarga yo‘l qo‘ymaslik, huquqiy qarorlar samaradorligini oshirish maqsadida rahbarlar uchun maxsus huquqiy kurslarda qatnashish, seminar va treninglarda muntazam ishtirok etishni rejalashtirdi. Bunda qaysi yo‘l uning huquqiy savodxonligi oshishiga bevosita xizmat qiladi?",
    "options": [
      "Boshqaruv topshiriqlarining ijro muddatini qisqartirish",
      "Hujjat aylanishi tartibini murakkablashtirish usuli",
      "Ichki nazorat hujjatlarini ko‘paytirish chorasi",
      "Malaka oshirish va qayta tayyorlash kurslari"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: Malaka oshirish va qayta tayyorlash kurslari. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-68",
    "topicId": "m5t1",
    "level": "case",
    "format": "case",
    "question": "Direktor yangi qonun qabul qilinganidan keyin tashkilot faoliyatida xatoliklarga yo‘l qo‘ymaslikni xohlaydi. U qonun va qarorlarni muntazam o‘rganish hamda amaldagi tahrirlarni kuzatishni rejalashtirmoqda. Bunda qaysi yo‘l uning huquqiy savodxonligini oshirishga eng mos keladi?",
    "options": [
      "Joriy davrning huquqiy bilimlarini yangilab borish",
      "Ichki hujjatlar sonini muntazam ravishda ko‘paytirib borish",
      "Barcha qarorlarni faqat yuqori organlarga yuborib tasdiqlatish",
      "Tashkilotda nazorat tadbirlarini keskin kuchaytirib borish"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: Joriy davrning huquqiy bilimlarini yangilab borish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-182",
    "topicId": "m5t1",
    "level": "case",
    "format": "case",
    "question": "Direktor buyruq chiqardi, ammo unda huquqiy asos aniq ko‘rsatilmagan. Xodimlar buyruqqa e’tiroz bildirdi. Birinchi navbatda nimani tekshirish kerak?",
    "options": [
      "Buyruqni xodimlarga yuborish usulini",
      "Buyruqning ichki ijro monitoringini",
      "Buyruqning qonuniy asosi va vakolatni",
      "Buyruq bo‘yicha hisobot berish tartibini"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: Buyruqning qonuniy asosi va vakolatni. Manba: Test_savollari_Menejerlik (4).docx.",
    "source": ""
  },
  {
    "id": "uploaded-180",
    "topicId": "m5t2",
    "level": "case",
    "format": "case",
    "question": "Maktab direktori o'quv-tarbiya jarayonini yaxshilash maqsadida ichki nazorat va monitoringni yo'lga qo'ydi, o'zining barcha ma'muriy qarorlarini amaldagi qonunchilik talablariga asosli ravishda muvofiqlashtirdi. Buning natijasida hodimlarning mas'uliyati keskin yuksaldi, tartibsiz xatti-harakatlar cheklandi va rahbarlik faoliyati tizimli qilindi. Ushbu vaziyat maktab hayotida qaysi omillarning amaliy ta'sirini yaxshilashni ifodalaydi?",
    "options": [
      "Maktab rahbarining normativ-huquqiy hujjatlar bilan ishlashdagi vazifalari",
      "Maktab boshqaruvini tartibga soluvchi asosiy normativ-huquqiy hujjatlar",
      "Normativ-huquqiy hujjatlarning nazariy tushunchasi va ahamiyati",
      "Boshqaruv samaradorligini oshirishda normativ-huquqiy hujjatlarning roli"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: Boshqaruv samaradorligini oshirishda normativ-huquqiy hujjatlarning roli. Manba: Test_savollari_Menejerlik (4).docx.",
    "source": ""
  },
  {
    "id": "uploaded-21",
    "topicId": "m6t1",
    "level": "case",
    "format": "case",
    "question": "Kuzatuv kengashining asosiy vazifasi nimadan iborat?",
    "options": [
      "Maktabdagi barcha buyruqlarni mustaqil tasdiqlash",
      "Maktab faoliyatining shaffofligini ta’minlash",
      "O‘qituvchilarning kundalik dars jarayonini nazorat qilish",
      "O‘quvchilarning davomatini yuritish"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: Maktab faoliyatining shaffofligini ta’minlash. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-44",
    "topicId": "m6t1",
    "level": "case",
    "format": "case",
    "question": "Ota-onalarning ta’lim jarayonida faol ishtirok etishi kerak bo‘lgan asosiy yondashuv qaysi?",
    "options": [
      "O‘quvchilarning ta’lim-tarbiyasini nazorat qilish",
      "Ta’lim mazmunini mustaqil ravishda belgilash",
      "Pedagoglarning ish yuklamasini taqsimlashga ta’sir ko‘rsatish",
      "Maktabning moliyaviy hujjatlarini yuritishda ishtirok etish"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: O‘quvchilarning ta’lim-tarbiyasini nazorat qilish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-16",
    "topicId": "m6t2",
    "level": "hard",
    "format": "matching",
    "question": "Moslashtiring:\n1) Xususiy sektor va tadbirkorlar\n2) Xalqaro tashkilotlar\n3) Nodavlat tashkilotlar va ijtimoiy fondlar.\nA) Kasbiy ta’lim, amaliyot va ishga joylashuv imkoniyatlarini yaratish\nB) Zamonaviy ta’lim tajribasini joriy qilish\nC) Resurslar jalb qilish, grantlar va bolalarning ijodiy rivojlanishini qo‘llab-quvvatlash\nD) O‘quvchilar tarbiyasiga e’tiborni oshirish",
    "options": [
      "1-C, 2-A, 3-D",
      "1-A, 2-D, 3-B",
      "1-A, 2-B, 3-C",
      "1-B, 2-C, 3-D"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: 1-A, 2-B, 3-C. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-20",
    "topicId": "m6t2",
    "level": "hard",
    "format": "sequence",
    "question": "OTM bilan memorandum imzolandi, turli kafedralar maktabda tadbirlar o‘tkazdi, ammo yil oxirida ta’lim sifati ko‘rsatkichlari pasaydi. Samaradorlikni oshirish uchun qaysi ketma-ketlik to‘g‘ri?\n1) Har bir hamkorlik uchun mas’ul shaxslar va muddatlarni belgilash\n2) Maqsad va samaradorlik ko‘rsatkichlarini qaytadan ko‘rib chiqish\n3) Hamkorlik natijalarini baholashni yo‘lga qo‘yish\n4) Jarayonni muvofiqlashtiruvchi uchrashuvlarni tizimli o‘tkazish\n5) Harakatni tadbirga emas, natijaga yo‘naltirish",
    "options": [
      "1-5-2-4-3",
      "1-2-4-5-3",
      "2-1-5-4-3",
      "2-5-1-4-3"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: 2-5-1-4-3. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-143",
    "topicId": "m6t3",
    "level": "hard",
    "format": "matching",
    "question": "Media savodxonlikning asosiy ko‘nikmalari va ularning tub mazmuniga xos bo‘lgan ta’riflarni to‘g‘ri moslashtiring:\n1) Estetik va kreativ ko‘nikma\n2) Interfaollik ko‘nikmasi\n3) Tanqidiy tahlil ko‘nikmasi.\nA) Ota-onalar va jamoatchilik bilan elektron tizimlar orqali avtomatik tarzda xabar hamda ma’lumot almashish\nB) Media kontentlarini va axborot oqimini tahliliy vositalar orqali mazmunli, mantiqiy va xolis talqin qilish\nC) Media muhiti orqali faol muloqotga kirishish, o‘zaro hamkorlik qilish hamda turli media rollarini bajarish\nD) Media mahsulotlarini ijodiy jihatdan idrok etish, ularni mustaqil yaratish va badiiy-vizual shaklda talqin etish",
    "options": [
      "1-D, 2-C, 3-B",
      "1-C, 2-D, 3-A",
      "1-A, 2-B, 3-C",
      "1-B, 2-D, 3-C"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: 1-D, 2-C, 3-B. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-175",
    "topicId": "m6t3",
    "level": "case",
    "format": "case",
    "question": "Maktab direktori dars jarayonlarida o'qituvchi va o'quvchilarning darslikdagi mavzularni vizual media shakliga o'tkazish, ularni qiziqarli uslubda talqin etish va yangi raqamli mahsulotlar yaratish faoliyatini tahlil qildi. Ushbu yondashuv o'qituvchilarda o'quv materiallarini ijodiy anglash darajasini ko'rsatuvchi eng samarali mezon sifatida baholandi. Shu metodik tahlilda o'qituvchilarning axborotni o'ziga xos tarzda qayta ishlashi va taqdim etishi orqali namoyon bo'ladigan qaysi ko'nikmaning ta'limiy qiymati asoslab berilgan?",
    "options": [
      "Intellektual ko'nikmalar",
      "Pedagogik tahlil va prognoz",
      "Estetik va kreativ ko'nikmalar",
      "Innovatsion pedagogik monitoring"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: Estetik va kreativ ko'nikmalar. Manba: Test_savollari_Menejerlik (4).docx.",
    "source": ""
  },
  {
    "id": "uploaded-219",
    "topicId": "m6t3",
    "level": "case",
    "format": "case",
    "question": "Ijtimoiy tarmoqlarda maktab reytingini tanqid qiluvchi va vizual xabar tarqaldi. Direktor ehtirosga berilmasdan, axborot manbasini, ushbu ma'lumotning vizual haqiqiyligini va uning ortidagi maqsadni tahlil qilib, asossiz qaror qabul qilishdan saqlandi. Ushbu vaziyatda rahbar samarali boshqaruv qaroriga kelishda qaysi ko'nikmasini namoyon etdi?",
    "options": [
      "Pedagogik tahlil",
      "Axborot gigiyenasi",
      "Kiberxavfsizlik",
      "Mediasavodxonlik"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: Mediasavodxonlik. Manba: Test_savollari_Menejerlik (4).docx.",
    "source": ""
  },
  {
    "id": "uploaded-135",
    "topicId": "m7t1",
    "level": "case",
    "format": "case",
    "question": "Google akkauntdagi dasturlar: 1) Google Slides 2) Google Keep 3) Google Sheets. Vazifalar: A) Rasm, diagramma, chizmalar va sxemalar yaratish uchun onlayn grafik vosita B) Jadval va ma’lumotlar bilan ishlash uchun elektron jadval (spreadsheet) dasturi C) Tezkor eslatmalar, ro‘yxatlar va g‘oyalarni saqlash uchun ilova D) Taqdimotlarni yaratish va ko‘rsatish uchun dastur",
    "options": [
      "1-D, 2-C, 3-B",
      "1-D, 2-C, 3-A",
      "1-C, 2-A, 3-B",
      "1-C, 2-D, 3-A"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: 1-D, 2-C, 3-B. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-148",
    "topicId": "m7t1",
    "level": "hard",
    "format": "sequence",
    "question": "Google Forms orqali so‘rovnoma yaratish tartibini belgilang.\n1. Savollarni kiritish\n2. Formani yaratish\n3. Sarlavha va tavsifni yozish\n4. Sozlamalarni tekshirish\n5. Ulashish",
    "options": [
      "2–3–1–4–5",
      "3–2–4–1–5",
      "2–1–3–5–4",
      "2–4–3–5–1"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: 2–3–1–4–5. Manba: Test_savollari_Menejerlik (4).docx.",
    "source": ""
  },
  {
    "id": "uploaded-81",
    "topicId": "m7t2",
    "level": "hard",
    "format": "matching",
    "question": "Moslashtiring: Sun’iy intellekt dasturlari:\n1) Grok\n2) Gemini\n3) DeepSeek.\nA) Google tomonidan yaratilgan kuchli SI modeli\nB) Musk kompaniyasi tomonidan ishlab chiqarilgan SI chat-boti\nC) DeepSeek kompaniyasining SI modeli\nD) Anthropic kompaniyasining SI modeli",
    "options": [
      "1-C, 2-A, 3-B",
      "1-B, 2-D, 3-A",
      "1-B, 2-A, 3-C",
      "1-A, 2-C, 3-D"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: 1-B, 2-A, 3-C. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-131",
    "topicId": "m7t2",
    "level": "case",
    "format": "case",
    "question": "Texnologik evolutsiyaning gipotetik bosqichida sun’iy tizimlar o‘z-o‘zini avtonom tarzda qayta loyihalash va siklik ravishda takomillashtirish qobiliyatiga ega bo‘ladi. Bu jarayon global miqyosda kognitiv portlashni keltirib chiqarishi hamda insoniyat boshqaruvi va nazorat mexanizmlarining butkul yo‘qolishi xavfini yuzaga keltiradi. Ushbu prognozlarda qayd etilgan, inson nazoratidan tashqaridagi avtonom evolutsion tizim konsepsiyasi qaysi atama bilan ifodalanadi?",
    "options": [
      "Tor SI (Narrow AI)",
      "Super SI (Super AI)",
      "Neyro SI (Neuro AI)",
      "Umumiy SI (AGI)"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: Super SI (Super AI). Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-146",
    "topicId": "m7t2",
    "level": "hard",
    "format": "matching",
    "question": "Sun’iy intellektga asoslangan vizualizatsiya va grafik yaratish vositalari hamda ularning o‘ziga xos xususiyatlarini to‘g‘ri moslashtiring:\n1) Midjourney\n2) Napkin AI.\nA) San-Fransisko (AQSh) — yuqori sifatli fotorealistik va badiiy tasvirlar, murakkab rang-barang dizaynlar taqdim etuvchi, pullik obuna talab qiluvchi platforma\nB) Kaliforniya (AQSh) — avtomatik ravishda diagramma, sxema va infografikalar yaratib, matnli g‘oyalarni vizual shaklga o‘tkazuvchi platforma\nC) Nyu-York (AQSh) — matnlarni avtomatik ravishda ko‘p tilli audio va videolarga o‘giruvchi platforma",
    "options": [
      "1-A, 2-C",
      "1-A, 2-B",
      "1-B, 2-A",
      "1-C, 2-B"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: 1-A, 2-B. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-11",
    "topicId": "m8t1",
    "level": "case",
    "format": "case",
    "question": "Direktor o‘zgarishni tez amalga oshirish uchun barcha topshiriqlarni bir vaqtning o‘zida jamoaga yuklaydi. Natijada charchoq va qarshilik kuchayadi. Bunda qaysi tamoyil buzilgan?",
    "options": [
      "Ishtirokchilik tamoyili",
      "Ketma-ketlik tamoyili",
      "Shaffoflik tamoyili",
      "Moslashuvchanlik tamoyili"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: Ketma-ketlik tamoyili. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-22",
    "topicId": "m8t1",
    "level": "case",
    "format": "case",
    "question": "Maktabda yangi baholash tizimi joriy etildi. O‘qituvchilar “nima o‘zgaradi?” degan savollarga javob ololmayapti. Mish-mishlar ko‘paydi va norozilik kuchaydi. Direktor qaysi muammoni birinchi navbatda bartaraf etishi kerak?",
    "options": [
      "Tashkiliy intizomning pasayishini",
      "Kommunikatsiya bo‘shlig‘ini",
      "Nazorat mexanizmlarining sustligini",
      "Me’yoriy hujjatlar yetishmasligini"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: Kommunikatsiya bo‘shlig‘ini. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-25",
    "topicId": "m8t1",
    "level": "case",
    "format": "case",
    "question": "O‘zgarishga qarshilik qilayotgan xodimni “muammo” manbai emas, signal deb ko‘rish direktor uchun nimani anglatadi?",
    "options": [
      "Jamoa ichidagi vaqtinchalik kelishmovchilikni yumshatishni",
      "Xodim faoliyatidagi ayrim kamchiliklarni alohida nazoratga olishni",
      "Tizim darajasidagi muammoni chuqurroq ko‘ra bilishni",
      "O‘zgarish jarayonida shaxsiy manfaatlarni ustun qo‘yishni"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: Tizim darajasidagi muammoni chuqurroq ko‘ra bilishni. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-82",
    "topicId": "m8t1",
    "level": "case",
    "format": "case",
    "question": "Maktabda o‘quv dasturlariga yangi metodik yondashuv joriy etilishi rejalashtirildi. Direktor buyruq chiqardi, lekin jamoa bilan muhokama o‘tkazilmadi. Ba’zi tajribali pedagoglar o‘zini qadrsiz his qila boshladi. Trening va metodik yordam yetarli tashkil etilmadi, jamoada “yana bir o‘zgartirishga tashabbus” degan kayfiyat shakllandi. Natijada yangilik qog‘ozda qoldi. Rahbar qaysi tamoyilni yetarli darajada amalga oshirmagan?",
    "options": [
      "Vazifalarni tezkor taqsimlash va ijro intizomini ta’minlash tamoyilini",
      "Nazorat va hisobotlilikni kuchaytirish tamoyilini",
      "Resurslarni markazlashgan tartibda boshqarish tamoyilini",
      "Ochiq muloqot va jamoani jarayonga jalb etish tamoyilini"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: Ochiq muloqot va jamoani jarayonga jalb etish tamoyilini. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-116",
    "topicId": "m8t1",
    "level": "hard",
    "format": "matching",
    "question": "Tushunchalarni ta’riflari bilan moslashtiring:\n1) Moslashuvchanlik\n2) O‘zgarish.\nA) Jarayon, u tadbir yoki hodisa emas; innovatsiya o‘z-o‘zidan yakunlanmaydi va inqirozga uchragan tashabbusning aksi sifatida qaraladi\nB) Tashkiliy tuzilmani tubdan isloh qilish, lavozim yo‘riqnomalarini majburiy yangilash va krizis davrida qat’iy ma’muriy nazorat o‘rnatish choralari majmuasi\nC) O‘zgarish jarayoniga va uni joriy etish harakatiga munosabat; moslashuvchanlik holati yagona emas",
    "options": [
      "1-A, 2-C",
      "1-B, 2-C",
      "1-C, 2-A",
      "1-A, 2-B"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: 1-C, 2-A. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-28",
    "topicId": "m8t2",
    "level": "case",
    "format": "case",
    "question": "Sinfda muammoli o‘quvchi darsni buzmoqda, o‘qituvchi g‘azabini nazorat qilib, uni tinchlantirishga harakat qiladi va uning kichik ijobiy harakatlarini maqtaydi. Direktorga bunday o‘qituvchini tanlashda qaysi sifat eng muhim hisoblanadi?",
    "options": [
      "Ijtimoiy intellekt",
      "Kreativ intellekt",
      "Analitik intellekt",
      "Hissiy intellekt"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: Hissiy intellekt. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-141",
    "topicId": "m8t2",
    "level": "hard",
    "format": "sequence",
    "question": "Maktabda yangi elektron jurnal tizimini joriy etish jarayonida ikki nafar tajribali o‘qituvchi o‘rtasida kelishmovchilik yuzaga keldi. Maktab direktori vaziyatni chuqur o‘rganmasdan turib, yig‘ilishda har ikki tomonni bir vaqtning o‘zida muhokamaga chaqirdi va zudlik bilan murosaga kelishni talab qildi. Natijada tomonlar o‘z pozitsiyalarida qoldi, konflikt yanada kuchaydi. Mazkur vaziyatda konfliktni samarali hal etish uchun maktab rahbari harakatlarni qaysi ketma-ketlikda amalga oshirishi lozim edi?\n1) Muqobil yechimlarni belgilash\n2) Holat bo‘yicha faktlarni aniqlash\n3) Tomonlarni tinglash\n4) Kelishuvga erishish va monitoring",
    "options": [
      "3-2-1-4",
      "2-1-3-4",
      "2-3-1-4",
      "3-1-2-4"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: 2-3-1-4. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-87",
    "topicId": "m8t3",
    "level": "hard",
    "format": "matching",
    "question": "Moslashtiring:\n1) Mehnat bozorida raqobatbardosh kadrlar yetishmasligi\n2) Innovatsion rivojlanishning sekinlashuvi\n3) Davlat iqtisodiy barqarorligiga tahdid.\nA) Ishlab chiqarish samaradorligi kamayadi, kambag‘allik oshadi, budjet tushumi qisqaradi\nB) Ilm-fan va texnologiyada yangilik yaratishga qodir kadrlar yetishmaydi\nC) Yoshlarning kasbiy yo‘nalishga bo‘lgan qiziqishi pasayib, o‘qishga munosabati susayadi\nD) Zamonaviy bilim va ko‘nikmalarga ega bo‘lmagan bitiruvchilar mehnat bozorida talabga javob bera olmaydi",
    "options": [
      "1-C, 2-B, 3-D",
      "1-B, 2-D, 3-C",
      "1-D, 2-A, 3-B",
      "1-D, 2-B, 3-A"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: 1-D, 2-B, 3-A. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-97",
    "topicId": "m8t3",
    "level": "case",
    "format": "case",
    "question": "Maktab hisob raqamida yetarli mablag‘ bo‘lishiga qaramay, direktor tomonidan imzolangan to‘lov topshiriqnomasi yuqori turuvchi moliya organi tomonidan rad etildi. Sababi, amalga oshirilgan xarajat tasdiqlangan smeta bandida ko‘rsatilmagan va tegishli dalolatnomalar bilan asoslanmaganligi edi. Ushbu holatda rahbar qaysi tizimli xavf nuqtasiga e’tibor bermagan?",
    "options": [
      "Korrupsiyaviy risk",
      "Moddiy aktivlar riski",
      "Me’yoriy-muvofiqlik riski",
      "Grantlar va homiylik riski"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: Me’yoriy-muvofiqlik riski. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-27",
    "topicId": "m9t1",
    "level": "case",
    "format": "case",
    "question": "Til to‘sig‘i mavjud va ijtimoiy sharoiti murakkab bo‘lgan o‘quvchilar uchun maktab qo‘shimcha pedagogik yordam, moslashtirilgan topshiriqlar va tengdoshlar yordamini yo‘lga qo‘ydi. Ushbu choralar eng avvalo nimaga xizmat qiladi?",
    "options": [
      "Ta’limdan chetlashishning oldini olishga",
      "Dars jarayonida tartib-intizomni kuchaytirishga",
      "O‘quvchilarni alohida guruhlarga ajratishga",
      "Baholash natijalarini tezkor oshirishga"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: Ta’limdan chetlashishning oldini olishga. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-31",
    "topicId": "m9t1",
    "level": "case",
    "format": "case",
    "question": "Maktab barcha o‘quvchilarga bir xil topshiriq va bir xil baholash mezonini qo‘llash o‘rniga, individual ehtiyojlari va rivojlanish sur’atlarini hisobga olgan holda moslashtirilgan baholash tizimini joriy etdi. Bu inklyuziv ta’limning qaysi tamoyiliga mos keladi?",
    "options": [
      "Nazorat va saralashning kuchaytirilishi",
      "Ta’limdagi adolat va moslashuvchanlik",
      "Yagona standart va qat’iy tenglik",
      "Ta’lim jarayonini markazlashtirish"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: Ta’limdagi adolat va moslashuvchanlik. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-78",
    "topicId": "m9t1",
    "level": "hard",
    "format": "matching",
    "question": "Moslashtiring:\n1) Ijtimoiy tafakkur barqarorligi\n2) Insonparvar tafakkurning shakllanishi\n3) Inklyuziv madaniyatni qaror toptirish.\nA) Ta’limdagi xilma-xillikni tabiiy va ijobiy hodisa sifatida qabul qilish\nB) Farqlilikni inkor etuvchi radikal va totalitar qarashlarga nisbatan ijtimoiy immunitetni shakllantirish\nC) Ishonch, xavfsizlik va o‘zaro hurmatga asoslangan muhitni rivojlantirish\nD) O‘quvchilarda jamiyatga moslashuv va ijtimoiy hamkorlik ko‘nikmalarini rivojlantirish",
    "options": [
      "1-C, 2-B, 3-D",
      "1-B, 2-A, 3-C",
      "1-B, 2-D, 3-A",
      "1-A, 2-C, 3-B"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: 1-B, 2-A, 3-C. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-124",
    "topicId": "m9t1",
    "level": "case",
    "format": "case",
    "question": "Maktab direktori iqtidorli, ammo moddiy imkoniyati cheklangan oila farzandiga nufuzli oliygohga kirishi uchun maxsus tayyorgarlik kurslariga qatnashishiga ko‘maklashdi. Natijada o‘quvchi talaba bo‘lib, o‘zining ijtimoiy mavqeini yaxshilash imkoniyatiga ega bo‘ldi. Ushbu jarayonda ta’limning qaysi funksiyasi namoyon bo‘lmoqda?",
    "options": [
      "Ta’limdagi adolat va moslashuvchanlik",
      "Ijtimoiy moslashuv funksiyasi",
      "Ijtimoiy inklyuziya funksiyasi",
      "Ijtimoiy lift funksiyasi"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: Ijtimoiy lift funksiyasi. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-204",
    "topicId": "m9t1",
    "level": "case",
    "format": "case",
    "question": "Direktor o'quvchining o'zlashtirishdagi qiyinchiligini faqat \"bola sust\" degan fikr bilan izohlash o'rniga dars metodikasi, sinf muhiti va ta'lim sharoitlarini ham tahlil qilishni topshirdi. Bu yondashuv inklyuziv ta'limning qaysi jihatini aks ettiradi?",
    "options": [
      "O'quvchilarni qobiliyatiga qarab guruhlash samaradorligini",
      "Dars natijalarini baholash mezonlarini qayta ko'rib chiqishni",
      "Ta'lim jarayonida individual yondashuvni kuchaytirish zarurligini",
      "Ta'limdagi cheklovlar talqinining o'zgarishini"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: Ta'limdagi cheklovlar talqinining o'zgarishini. Manba: Test_savollari_Menejerlik (4).docx.",
    "source": ""
  },
  {
    "id": "uploaded-70",
    "topicId": "m9t2",
    "level": "hard",
    "format": "matching",
    "question": "Moslashtiring:\n1) Emotsional beqaror bolalar\n2) Deviant xulqli bolalar\n3) Iqtidorli bolalar.\nA) Barqaror psixologik muhit yaratish\nB) Mustaqil va tanqidiy fikrlashni rivojlantirish\nC) Individual ta’lim yo‘nalishlarini bosqichma-bosqich kuchaytirish\nD) Psixologik va ijtimoiy profilaktika",
    "options": [
      "1-B, 2-D, 3-A",
      "1-D, 2-A, 3-B",
      "1-A, 2-B, 3-C",
      "1-A, 2-D, 3-B"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: 1-A, 2-D, 3-B. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-88",
    "topicId": "m9t2",
    "level": "hard",
    "format": "matching",
    "question": "Moslashtiring:\n1) Emotsional-irodaviy sohasida qiyinchiliklari bo‘lgan bolalar\n2) Ijtimoiy kelib chiqishi sabab ta’limda qiyinchilikka duch kelayotgan bolalar\n3) Deviant xulqli bolalar.\nA) Individual qo‘llab-quvvatlash, tashqi omillarga moslashgan yondashuv\nB) Xavfsiz psixologik muhit va barqaror pedagogik yondashuv\nC) Profilaktika, ijtimoiy-pedagogik va psixologik qo‘llab-quvvatlash\nD) Nazorat, tartib va umumiy intizom choralarini kuchaytirish",
    "options": [
      "1-B, 2-C, 3-D",
      "1-C, 2-B, 3-A",
      "1-A, 2-B, 3-C",
      "1-B, 2-A, 3-C"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: 1-B, 2-A, 3-C. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-130",
    "topicId": "m9t2",
    "level": "hard",
    "format": "matching",
    "question": "O‘quvchilarning alohida toifalari va ularga xos bo‘lgan pedagogik-psixologik xususiyatlarni to‘g‘ri moslashtiring:\n1) Til to‘sig‘i mavjud bolalar\n2) Iqtidorli va intellektual salohiyatli bolalar\n3) Deviant xulqli bolalar.\nA) Davlat tilini yetarli darajada bilmaslik, soddalashtirilgan tushuntirish va qo‘shimcha til ko‘maklariga muhtojlik\nB) Mustaqil va tanqidiy fikrlash ko‘nikmasi yuqori, tez o‘zlashtiruvchi, ammo moslashuvchanlikda alohida yondashuv talab etilishi\nC) Ijtimoiy-axloqiy va huquqiy me’yorlardan chetga chiqish, profilaktik hamda psixologik qo‘llab-quvvatlashga ehtiyojdorlik",
    "options": [
      "1-B, 2-A, 3-C",
      "1-A, 2-B, 3-C",
      "1-C, 2-B, 3-A",
      "1-A, 2-C, 3-B"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: 1-A, 2-B, 3-C. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-126",
    "topicId": "m9t3",
    "level": "case",
    "format": "case",
    "question": "Reintegratsiya tushunchasiga berilgan eng to‘g‘ri ta’rifni aniqlang.",
    "options": [
      "Alohida ehtiyojli o‘quvchining umumta’lim maktabi muhitiga va sinf jamoasiga qo‘shilishi",
      "Muayyan sabablarga ko‘ra ta’limdan uzilib qolgan o‘quvchining akademik bilimlardagi bo‘shliqlarini to‘ldirish va qayta attestatsiyadan o‘tkazish jarayoni",
      "Sog‘lig‘ida nuqsoni bor o‘quvchini vaqtinchalik masofaviy ta’lim shakldan uyda ta’lim olish tizimiga o‘tkazish va moslashtirish",
      "Uzoq muddatli davolanishdan so‘ng o‘quvchining asosiy ta’lim muhitiga, ijtimoiy hayotga va tengdoshlar jamoasiga bosqichma-bosqich qaytishi"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: Uzoq muddatli davolanishdan so‘ng o‘quvchining asosiy ta’lim muhitiga, ijtimoiy hayotga va tengdoshlar jamoasiga bosqichma-bosqich qaytishi. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-3",
    "topicId": "m10t1",
    "level": "hard",
    "format": "sequence",
    "question": "Moliyaviy xarajatni samarali tashkil etishda direktor resurslar oqimini qarorlar zanjiri asosida boshqaradi. Jarayonlarni to‘g‘ri ketma-ketlikda joylashtiring:\n1) Mablag‘ ajratish\n2) Ehtiyojni aniqlash\n3) Nazorat\n4) Reja tuzish\n5) Tahlil va takomillashtirish\n6) Xarid ijrosi",
    "options": [
      "2-4-1-6-3-5",
      "4-2-1-6-5-3",
      "2-1-4-6-3-5",
      "2-4-6-1-3-5"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: 2-4-1-6-3-5. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-15",
    "topicId": "m10t1",
    "level": "case",
    "format": "case",
    "question": "Maktab sport zali ta’miri uchun ajratilgan mablag‘ smetaga muvofiq sarflandi, shartnomalar rasmiylashtirildi, uzoq muddatli foydali taklif tanlandi va manfaatlar to‘qnashuvi oldindan bartaraf etildi. Ushbu holatda moliyaviy boshqaruvga qo‘yilgan qaysi yondashuv eng to‘liq aks etgan?",
    "options": [
      "Moliyaviy nazoratning joriy hujjatlar bilan cheklangan yondashuvi",
      "Moliyaviy boshqaruvning asosiy tamoyillariga asoslangan yondashuv",
      "Xarajatlarni kamaytirishga ustuvor ahamiyat berilgan amaliy yondashuv",
      "Mablag‘lardan foydalanishda qisqa muddatli natijaga qaratilgan yondashuv"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: Moliyaviy boshqaruvning asosiy tamoyillariga asoslangan yondashuv. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-17",
    "topicId": "m10t1",
    "level": "case",
    "format": "case",
    "question": "Moliyaviy qarorlar va xarajatlar bo‘yicha ma’lumotlar tizimli ravishda yuritilib, tekshiruv uchun ochiq holda saqlanadi. Bu qaysi tamoyilni ifodalaydi?",
    "options": [
      "Shaffoflik va hisobdorlik",
      "Operativ nazorat tizimi",
      "Tejamkorlik va samaradorlik",
      "Markazlashgan boshqaruv"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: Shaffoflik va hisobdorlik. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-10",
    "topicId": "m10t2",
    "level": "hard",
    "format": "sequence",
    "question": "Tarifikatsiya ro‘yxatlarini shakllantirish tartibi bosqichlarini to‘g‘ri ketma-ketlikda joylashtiring:\n1) Pedagogik kengash tomonidan dars soatlari setkasini ko‘rib chiqish\n2) Umumta’lim muassasalari uchun tayanch o‘quv rejasini ishlab chiqish\n3) Muassasada dars soatlari setkasini shakllantirish\n4) Ma’lumotlarni elektron dasturga kiritish\n5) Dars soatlarini qayta taqsimlashni belgilash",
    "options": [
      "2-3-1-5-4",
      "3-2-1-4-5",
      "2-1-3-5-4",
      "2-3-5-1-4"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: 2-3-1-5-4. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-114",
    "topicId": "m10t3",
    "level": "case",
    "format": "case",
    "question": "Homiylik mablag‘larini jalb qilish jarayonida qaysi bosqich moliyaviy shaffoflik va javobgarlikni mustahkamlashga xizmat qiladi?",
    "options": [
      "Homiy bilan muzokara va uchrashuvlar tashkil etish majburiyatlarini belgilash",
      "Shartnoma tuzish hamda hisobot berish majburiyatlarini belgilash",
      "Maktab ehtiyojlari va muammolarini tahlil qilish majburiyatlarini belgilash",
      "Loyiha taklifini mazmunan asoslab ishlab chiqish majburiyatlarini belgilash"
    ],
    "answer": 1,
    "explanation": "Manba faylidagi javob kaliti: Shartnoma tuzish hamda hisobot berish majburiyatlarini belgilash. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-91",
    "topicId": "m10t4",
    "level": "case",
    "format": "case",
    "question": "Quyidagilardan qaysilari ta’lim xizmatlari sifatini ta’minlash yo‘llari sifatida ko‘rsatilgan? A) Baholash natijalarini yakuniy nazorat bilan umumlashtirib tahlil qilish B) O‘qituvchilarning kasbiy rivojlanishi va metodik hamkorligini yo‘lga qo‘yish C) O‘quv dasturi, dars ishlanmalari va baholash mezonlarining uyg‘unligini ta’minlash D) Xavfsiz va sog‘lom psixologik muhitni shakllantirish E) O‘quvchi va ota-onalar bilan muntazam teskari aloqa o‘rnatish",
    "options": [
      "B, C, D, E",
      "A, B, D, E",
      "A, C, D, E",
      "A, B, C, D"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: B, C, D, E. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-137",
    "topicId": "m10t4",
    "level": "hard",
    "format": "sequence",
    "question": "Pulli ta’lim xizmatlarini tashkil etish tartibida quyidagi bosqichlar mavjud. Ularni to‘g‘ri ketma-ketlikda joylashtiring:\n1) Narxni asoslash\n2) Buyruq va nizom tayyorlash\n3) Alohida hisob raqam yuritish\n4) Shartnoma va kvitansiya joriy etish",
    "options": [
      "2-3-1-4",
      "1-2-4-3",
      "1-2-3-4",
      "2-1-4-3"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: 2-1-4-3. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-pdf-1",
    "topicId": "m1t3",
    "level": "hard",
    "format": "matching",
    "question": "Rahbarning temperamentiga oid klassik tasnifni moslashtiring.\n1. Ehtiyotkor, o‘zini ko‘p tahlil qiluvchi\n2. Sabrli, vazmin, shoshilmaydigan\n3. Faol, muloqotga tez kirishuvchi\nA. Flegmatik\nB. Sangvinik\nC. Melanxolik\nD. Xolerik",
    "options": [
      "1–B, 2–C, 3–A",
      "1–C, 2–A, 3–B",
      "1–D, 2–A, 3–C",
      "1–A, 2–D, 3–C"
    ],
    "answer": 1,
    "explanation": "Klassik tasnifda 1 — melanxolik, 2 — flegmatik, 3 — sangvinik. Manba: test_baza_13_tozalangan (4).pdf.",
    "source": ""
  },
  {
    "id": "uploaded-pdf-2",
    "topicId": "m8t1",
    "level": "case",
    "format": "case",
    "question": "Maktabda yangi raqamli platforma, baholash mezonlari va metodik talablar bir vaqtda joriy etildi. Mas’ullar vazifasi noaniq, xabarlar noto‘g‘ri tarqalgan, pedagoglarda yuklama bo‘yicha xavotir mavjud. To‘g‘ri xulosalarni tanlang.\n1. Tashkiliy qiyinchilik mavjud.\n2. Ota-onalar savollari ichki muammolarga bog‘liq emas.\n3. Axborot yetishmasligi qarshilikni kuchaytiradi.\n4. Yuklama xavotiri kadrlar omiliga taalluqli emas.\n5. Xodimlar moslashuvi bilan ishlash kerak.\n6. Omillar bir-birini kuchaytirishi mumkin.",
    "options": [
      "1, 2, 3, 6",
      "2, 3, 4, 5",
      "1, 4, 5, 6",
      "1, 3, 5, 6"
    ],
    "answer": 3,
    "explanation": "Tashkiliy, axborot va kadrlar qiyinchiliklari o‘zaro bog‘liq. Manba: test_baza_13_tozalangan (4).pdf.",
    "source": ""
  },
  {
    "id": "uploaded-pdf-3",
    "topicId": "m4t3",
    "level": "hard",
    "format": "matching",
    "question": "Kadrlarga oid amallarni mazmuni bilan moslashtiring.\n1. Ishga qabulni rasmiylashtirish\n2. Xodim ma’lumotlarini mehnat tizimiga kiritish\n3. Mehnat shartnomasini imzolash\nA. Mehnat faoliyatini rasmiy hisobga olish\nB. Tomonlar kelishuvi va majburiyatlarini belgilash\nC. Ishga qabul buyruqlarini rasmiylashtirish\nD. Kasbiy rivojlanish ehtiyojini baholash",
    "options": [
      "1–A, 2–B, 3–C",
      "1–B, 2–D, 3–A",
      "1–C, 2–D, 3–B",
      "1–C, 2–A, 3–B"
    ],
    "answer": 3,
    "explanation": "Buyruq, mehnat hisobi va ikki tomon kelishuvi alohida vazifalardir. Manba: test_baza_13_tozalangan (4).pdf.",
    "source": ""
  },
  {
    "id": "uploaded-pdf-4",
    "topicId": "m4t4",
    "level": "hard",
    "format": "matching",
    "question": "Baholash turlarini subyektivlikni kamaytirish mexanizmlari bilan moslashtiring.\n1. 360 darajali baholash\n2. Vaziyatli baholash\n3. O‘zini baholash\nA. Faoliyatni refleksiya orqali tahlil qilish\nB. Amaliy vazifa natijasiga tayanish\nC. Turli manbalardan fikr olish\nD. Faqat bitta rahbar fikridan foydalanish",
    "options": [
      "1–A, 2–B, 3–D",
      "1–C, 2–B, 3–A",
      "1–D, 2–A, 3–C",
      "1–D, 2–C, 3–B"
    ],
    "answer": 1,
    "explanation": "360 daraja — ko‘p manba; vaziyatli — amaliy vazifa; o‘zini baholash — refleksiya. Manba: test_baza_13_tozalangan (4).pdf.",
    "source": ""
  },
  {
    "id": "uploaded-pdf-5",
    "topicId": "m9t3",
    "level": "hard",
    "format": "matching",
    "question": "Gospital maktabidagi ta’lim mexanizmlarini moslashtiring.\n1. O‘quv dasturini moslashtirish\n2. Individual yondashuv\n3. Baholashni moslashtirish\nA. Portfolio va rivojlanish dinamikasiga tayanish\nB. Materialni qisqa modullarga bo‘lish\nC. Bolaning holatiga mos yuklama tanlash\nD. Barcha o‘quvchilarga bir xil jadval belgilash",
    "options": [
      "1–D, 2–B, 3–C",
      "1–C, 2–D, 3–A",
      "1–A, 2–C, 3–D",
      "1–B, 2–C, 3–A"
    ],
    "answer": 3,
    "explanation": "Gospital pedagogikada dastur, yuklama va baholash tibbiy holatga moslashtiriladi. Manba: test_baza_13_tozalangan (4).pdf.",
    "source": ""
  },
  {
    "id": "uploaded-pdf-6",
    "topicId": "m2t5",
    "level": "case",
    "format": "case",
    "question": "O‘quvchi xavfsizligi va huquqbuzarliklar profilaktikasining strategik maqsadi qaysi?",
    "options": [
      "Xavfni erta aniqlash va uning oldini olish",
      "O‘quvchilarning bo‘sh vaqtini samarali tashkil qilish",
      "Maktabdagi tarbiyaviy tadbirlar sonini ko‘paytirish",
      "Intizomiy choralarni o‘z vaqtida rasmiylashtirish"
    ],
    "answer": 0,
    "explanation": "Profilaktika xavflarni erta aniqlash va ularni kamaytirishga qaratiladi. Manba: test_baza_13_tozalangan (4).pdf.",
    "source": ""
  },
  {
    "id": "uploaded-pdf-7",
    "topicId": "m1t1",
    "level": "hard",
    "format": "matching",
    "question": "Ta’lim islohotlari yo‘nalishlarini asosiy natijalariga moslashtiring.\n1. Kompetensiyaviy yondashuv\n2. Raqamli ta’lim\n3. Boshqaruvni takomillashtirish\n4. Har tomonlama rivojlanish\nA. Jarayon shaffofligi va samaradorligi\nB. Mustaqil fikrlash va amaliy ko‘nikma\nC. Monitoring va boshqaruv samaradorligi\nD. Ma’naviy, jismoniy va madaniy tarbiya",
    "options": [
      "1–A, 2–B, 3–C, 4–D",
      "1–B, 2–C, 3–A, 4–D",
      "1–C, 2–A, 3–B, 4–D",
      "1–B, 2–A, 3–C, 4–D"
    ],
    "answer": 3,
    "explanation": "Har bir islohot o‘ziga xos maqsadli natijaga qaratilgan. Manba: test_baza_13_tozalangan (4).pdf.",
    "source": ""
  },
  {
    "id": "uploaded-218",
    "topicId": "m4t4",
    "level": "case",
    "format": "case",
    "question": "Maktab rahbari har bir pedagogni KPI asosida baholashni xohlaydi. Agar maqsad o'quvchilarning ta'lim darajasini oshirish va sifat ko'rsatkichlarini monitoring qilish bo'lsa, qaysi ko'rsatkich asosiy hisoblanadi?",
    "options": [
      "Boshqaruv faoliyati",
      "Professional rivojlanish",
      "O'quv natijalari indikatori",
      "Ilmiy-metodik faollik"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: O'quv natijalari indikatori. Manba: Test_savollari_Menejerlik (4).docx.",
    "source": ""
  },
  {
    "id": "uploaded-104",
    "topicId": "m10t1",
    "level": "case",
    "format": "case",
    "question": "Maktabda moliyaviy ehtiyojlar ko‘p, ammo rejalashtirishda barcha xarajatlar bir qatorda ko‘rildi. Natijada zarur to‘lovlar bilan ta’lim sifatiga ta’sir qiluvchi sarflar o‘rtasidagi ustuvorlik chalkashdi. Bu holatda qaysi yondashuv yetarli ishlamagan?",
    "options": [
      "Xarajatlarni majburiylik va natijadorlik bo‘yicha ajratish yondashuvi",
      "Xarajatlarni hujjat va to‘lov asosiga qarab guruhlash yondashuvi",
      "Xarajatlarni smeta va shtat birligiga qarab biriktirish yondashuvi",
      "Xarajatlarni reja va ijro muddatiga qarab taqsimlash yondashuvi"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: Xarajatlarni majburiylik va natijadorlik bo‘yicha ajratish yondashuvi. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-8",
    "topicId": "m1t6",
    "level": "case",
    "format": "case",
    "question": "Maktabda o‘quvchilar olimpiadalarda muntazam yuqori natijalarga erishmoqda, pedagoglar malakali, biroq ota-onalar va mahalla o‘rtasida maktab faoliyati yetarlicha ochiq emas. Rasmiy axborot tez-tez berilmaydi, ijtimoiy tarmoqlardagi sahifalar faolsiz. Natijada maktabning tashqi imiji ichki imkoniyatlariga mos kelmayapti. Maktab imijini yaxshilash uchun eng to‘g‘ri boshqaruv qarori qaysi?",
    "options": [
      "Faoliyatni strategik asosda yo‘lga qo‘yib, yutuqlar va jarayonlar haqida tezkor, tizimli va shaffof axborot berish orqali jamoatchilik bilan ishonchli muloqot o‘rnatish",
      "Asosiy e’tiborni ichki nazorat va hujjatlashtirishga qaratib, jamoatchilik bilan aloqani keyingi bosqichga qoldirish",
      "Olimpiada natijalarini ichki hisobotlarda saqlab, tashqi axborot berishni faqat rasmiy tadbirlar bilan cheklash",
      "Maktabning ijtimoiy tarmoqdagi sahifalarini vaqtincha yopib, faqat ota-onalar yig‘ilishlari orqali axborot berishni yo‘lga qo‘yish"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: Faoliyatni strategik asosda yo‘lga qo‘yib, yutuqlar va jarayonlar haqida tezkor, tizimli va shaffof axborot berish orqali jamoatchilik bilan ishonchli muloqot o‘rnatish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-45",
    "topicId": "m2t2",
    "level": "case",
    "format": "case",
    "question": "Direktor ona tili darsini tahlil qilayotganda o‘qituvchining o‘quvchilardan rasmiy ariza yozishni talab qilib, uni real hayotiy vaziyatlar bilan bog‘lab tushuntirayotganini kuzatdi. Mazkur dars qaysi ta’lim yo‘nalishiga asoslangan?",
    "options": [
      "Kompetensiyaga yo‘naltirilganlikka",
      "Nazariy bilimni takrorlashga",
      "Ma’ruza asosidagi ta’limga",
      "Reproduktiv yondashuvga"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: Kompetensiyaga yo‘naltirilganlikka. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-103",
    "topicId": "m2t3",
    "level": "case",
    "format": "case",
    "question": "Kasb tushunchasining mazmuniy chegaralariga eng mos keluvchi faoliyat tavsifi qaysi variantda ifodalangan?",
    "options": [
      "Ijtimoiy ehtiyojlardan mustaqil holda amalga oshiriladigan erkin mashg‘ulot faoliyati",
      "Muayyan tayyorgarlik talab qilmaydigan va vaqtinchalik daromadga yo‘naltiruvchi faoliyat",
      "Me’yoriy asosga ega bo‘lgan, maxsus tayyorgarlikni talab etuvchi va barqaror natija beruvchi faoliyat",
      "Shaxsning individual xohishlariga tayangan holda ixtiyoriy tarzda bajariluvchi faoliyat"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: Me’yoriy asosga ega bo‘lgan, maxsus tayyorgarlikni talab etuvchi va barqaror natija beruvchi faoliyat. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-43",
    "topicId": "m2t4",
    "level": "case",
    "format": "case",
    "question": "Akkreditatsiyaning asosiy mazmuni nimadan iborat?",
    "options": [
      "Moliyaviy hisobotlarning to‘g‘riligini tasdiqlashdan",
      "Ta’lim tashkilotining ichki hujjatlarini yangilashdan",
      "Davlat ta’lim talablariga mos kelishining e’tirof etilishidan",
      "Pedagoglarning malaka toifasini belgilashdan"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: Davlat ta’lim talablariga mos kelishining e’tirof etilishidan. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-93",
    "topicId": "m3t1",
    "level": "case",
    "format": "case",
    "question": "Maktabda tashqi talablar va ichki ehtiyojlar tez o‘zgarayotgan bir paytda rahbar ilgari belgilangan ish usullarini qayta ko‘rib chiqib, yangi sharoitga mos qarorlar qabul qildi. Bu holat nimani anglatadi?",
    "options": [
      "Nazoratlilik",
      "Rejalilik",
      "Barqarorlik",
      "Moslashuvchanlik"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: Moslashuvchanlik. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-60",
    "topicId": "m3t3",
    "level": "case",
    "format": "case",
    "question": "Zamonaviy ta’lim tizimida CPD kasbiy rivojlanishning o‘rni to‘g‘ri ifodalangan javob variantini aniqlang.",
    "options": [
      "O‘qituvchiga o‘quvchilarning individual ehtiyojlariga mos metodlarni tanlash, muammolarni hal qilish va yangi yondashuvlarni amaliyotga joriy etish imkonini beradi",
      "O‘qituvchiga ko‘proq tashkiliy topshiriqlarni bajarish va pedagogik faoliyatni ma’muriy boshqarishga yo‘naltiradi",
      "O‘qituvchiga asosan hisobotlarni to‘ldirish va ichki nazorat talablariga moslashish bo‘yicha tajribani kuchaytiradi",
      "O‘qituvchiga dars jarayonida belgilangan mavzularni qayta tushuntirish va baholash natijalarini umumlashtirishga yordam beradi"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: O‘qituvchiga o‘quvchilarning individual ehtiyojlariga mos metodlarni tanlash, muammolarni hal qilish va yangi yondashuvlarni amaliyotga joriy etish imkonini beradi. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-77",
    "topicId": "m6t1",
    "level": "case",
    "format": "case",
    "question": "Maktabning yuqori sinf o‘quvchilari o‘rtasida dars qoldirish, baholarning pasayishi va ijtimoiy tadbirlarda ishtirokning kamaygani kuzatilmoqda. Ota-onalarning ko‘pchiligi maktabdagi tadbirlarga befarq qaraydi, ba’zilari esa maktab faoliyatini tanqid qiladi. Direktor ushbu holatga tizimli va strategik yondashmoqchi. Ota-onalar bilan samarali hamkorlikni tiklashi va o‘quvchilarning ijtimoiy faolligini oshirish bo‘yicha eng maqbul yechimni aniqlang.",
    "options": [
      "Ota-onalar uchun ochiq eshiklar va ochiq muloqot kunlari, seminar va treninglar tashkil qilish, ularning qiziqishini oshirish, media sohasini faollashtirish va ijtimoiy hamkorlikni kuchaytirish",
      "O‘quvchilar faolligini oshirish maqsadida sinf rahbarlariga qo‘shimcha topshiriqlar berish, ota-onalar bilan yozma aloqa olib borish va maktab saytida e’lonlar sonini ko‘paytirish",
      "Ota-onalarni faqat rasmiy yig‘ilishlarga chaqirib, intizom buzilgan holatlar bo‘yicha ogohlantirishlar sonini oshirish, chatlardagi norozilikni cheklash",
      "Maktabdagi tartibni kuchaytirish, ota-onalardan yozma majburiyatnomalar olish, o‘quvchilarning bo‘sh vaqtini to‘liq nazorat qilish"
    ],
    "answer": 0,
    "explanation": "Manba faylidagi javob kaliti: Ota-onalar uchun ochiq eshiklar va ochiq muloqot kunlari, seminar va treninglar tashkil qilish, ularning qiziqishini oshirish, media sohasini faollashtirish va ijtimoiy hamkorlikni kuchaytirish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-51",
    "topicId": "m7t1",
    "level": "case",
    "format": "case",
    "question": "Ta’lim muassasasining mavjud Telegram kanali uchun QR kod yaratish ketma-ketligi qaysi javobda to‘g‘ri?",
    "options": [
      "QR kod generator saytiga kirish, rasm yuklash, kanal nomini yozish, rang tanlash, kodni saqlash",
      "Kanal havolasini matn ko‘rinishida yuborish, generator saytida fayl tanlash, QR kodni skanerlab tekshirish, keyin yuklab olish",
      "Telegram kanalining nomini kiritish, rasm tanlash, QR kodni qo‘lda chizish, faylni saqlash, havolani keyin qo‘shish",
      "Kanal havolasini nusxalash, QR kod generator saytiga kirish, URL bo‘limiga havolani kiritish, hosil bo‘lgan QR kod dizaynini sozlash, tayyor QR kodni yuklab olish"
    ],
    "answer": 3,
    "explanation": "Manba faylidagi javob kaliti: Kanal havolasini nusxalash, QR kod generator saytiga kirish, URL bo‘limiga havolani kiritish, hosil bo‘lgan QR kod dizaynini sozlash, tayyor QR kodni yuklab olish. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  },
  {
    "id": "uploaded-26",
    "topicId": "m8t1",
    "level": "case",
    "format": "case",
    "question": "O‘zgarishlar borasida odamlar eng ko‘p qaysi omildan qo‘rqadi?",
    "options": [
      "Jamoa ichidagi raqobatning ortishidan",
      "Vazifalarning qayta taqsimlanishidan",
      "Noaniqlikdan va kelajakka ishonchsizlikdan",
      "Nazoratning vaqtincha kuchayishidan"
    ],
    "answer": 2,
    "explanation": "Manba faylidagi javob kaliti: Noaniqlikdan va kelajakka ishonchsizlikdan. Manba: deepseek_html_20261019_ffe15d (4).html.",
    "source": ""
  }
]

export function getStructuredQuestions(topicId?: string, format?: PracticeFormat): StructuredQuestion[] {
  return STRUCTURED_PRACTICE.filter(q => (!topicId || q.topicId === topicId) && (!format || q.format === format))
}
