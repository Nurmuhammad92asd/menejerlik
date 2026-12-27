// Course topic index and external references. Telegram post references come from the public MTT Menejerlik Kursi index. Direct files are not yet supplied.
export type CourseResource={label:string;url:string;kind:'pdf'|'ppt'|'external'}
export const MTT_MODULES=[
  {
    "title": "Ta’lim menejmenti",
    "post": 221,
    "topics": [
      "MTTni strategik boshqarish",
      "Maktabgacha ta’limda boshqaruv psixologiyasi",
      "Boshqaruv muammolarini hal etish",
      "Vaqtni samarali boshqarish",
      "Kollegial boshqaruv organlari faoliyati"
    ]
  },
  {
    "title": "MTTni rivojlantirish va ta’lim-tarbiya boshqaruvi",
    "post": 227,
    "topics": [
      "STEAM texnologiyalari va rahbar vazifasi",
      "Davlat talablari va davlat dasturi orqali ta’lim sifatini oshirish",
      "Milliy va xalqaro baholash tizimlari",
      "Korrupsiya xavflarini aniqlash va bartaraf qilish",
      "Rahbarning ma’naviyati",
      "Bola xavfsizligi, huquqiy himoya va zo‘ravonlik profilaktikasi"
    ]
  },
  {
    "title": "Pedagoglarning uzluksiz kasbiy rivoji (CPD)",
    "post": 234,
    "topics": [
      "Pedagog xodimlar kasbiy rivojini tashkil qilish",
      "Uzluksiz metodik xizmat",
      "Kasbiy rivojlanish bo‘yicha xorijiy tajriba"
    ]
  },
  {
    "title": "Inson resurslarini boshqarish (HR)",
    "post": 238,
    "topics": [
      "Xodimlardan samarali foydalanish va mehnat unumdorligi",
      "Strategik kadrlar zaxirasi va barqaror rivojlanish",
      "Jamoada sog‘lom psixologik muhit"
    ]
  },
  {
    "title": "MTTda ijro intizomi",
    "post": 242,
    "topics": [
      "Boshqaruvning normativ-huquqiy poydevori",
      "Ish yuritish va topshiriqlar ijrosi",
      "Mehnat munosabatlari va qonunchilik"
    ]
  },
  {
    "title": "Oila va jamoatchilik bilan hamkorlik",
    "post": 246,
    "topics": [
      "Ota-onalar, jamoatchilik va tashkilotlar bilan hamkorlik tartibi",
      "Davlat va jamoat tashkilotlari bilan hamkorlik",
      "MTT va maktab o‘rtasidagi uzviy hamkorlik"
    ]
  },
  {
    "title": "Raqamli boshqaruv va ta’lim texnologiyalari",
    "post": 250,
    "topics": [
      "Ta’lim-tarbiyada raqamli vositalar va sun’iy intellekt",
      "Uzluksiz kasbiy ta’lim platformasi va elektron resurslar",
      "bbit.uz va nodavlat-bog‘cha.uz boshqaruv platformalari",
      "Bolalar va ota-onalar uchun ta’lim platformalari"
    ]
  },
  {
    "title": "Bolalar salomatligi va ovqatlanish",
    "post": 255,
    "topics": [
      "Ovqatlantirishni tashkil etish va monitoring",
      "Oziq-ovqat sifatini organoleptik baholash va HACCP",
      "Sog‘lom muhit va gigiyena madaniyati",
      "Ozuqaviy moddalarning bolalar salomatligidagi o‘rni"
    ]
  },
  {
    "title": "Milliy tarbiya va milliy g‘oya",
    "post": 260,
    "topics": [
      "Milliy va vatanparvarlik tarbiyasi",
      "Bolalarda milliy qadriyatlarni shakllantirish",
      "Rahbar nutqi va muloqot madaniyati"
    ]
  },
  {
    "title": "Moliyaviy menejment",
    "post": 264,
    "topics": [
      "MTT moliyaviy munosabatlarining huquqiy asoslari",
      "Mablag‘ va aktivlar inventarizatsiyasi, shartnomalar",
      "Budjet va budjetdan tashqari resurslardan foydalanish",
      "Moliyaviy hisobotni tuzish va taqdim etish"
    ]
  }
] as const
export const MTT_TOPIC_RESOURCES:Record<string,CourseResource[]>={
  "1.1": [
    {
      "label": "Ma’ruza matni (Scribd)",
      "url": "https://www.scribd.com/document/994339703/1-1-%D0%9C%D0%B0%D1%8A%D1%80%D1%83%D0%B7%D0%B0",
      "kind": "external"
    }
  ],
  "6.3": [
    {
      "label": "Ma’ruza matni (Scribd)",
      "url": "https://www.scribd.com/document/1009286119/6-3-%D0%9C%D0%B0%D1%8A%D1%80%D1%83%D0%B7%D0%B0",
      "kind": "external"
    }
  ],
  "5.1": [
    {
      "label": "531-son qaror (Lex.uz)",
      "url": "https://lex.uz/docs/-7086100",
      "kind": "external"
    }
  ]
}
export const MTT_CATALOG_SOURCE='https://telemetr.io/ru/channels/2317358711-menejerliksertifikatimtt/posts'
