# OmniRoute ulanishi — Menejerlik

OmniRoute — OpenAI-mos API shlyuzi; model yoki bepul AI hisobining o‘rnini bosmaydi. Uni alohida, doimiy ishlaydigan HTTPS serverga rasmiy loyiha yo‘riqnomasi bo‘yicha o‘rnating. Gateway'ning boshqaruv panelini ommaga ochmang.

## Cloudflare Worker konfiguratsiyasi

Worker sozlamalarida quyidagi o‘zgaruvchilarni kiriting (kalitlarni GitHub'ga yozmang):

| Nomi | Maqsadi |
|---|---|
| OMNIROUTE_BASE_URL | Ishonchli HTTPS API manzili, oxiri /v1 |
| OMNIROUTE_MODEL | OmniRoute'da sozlangan model identifikatori (provider/model) |
| AI_PERSONAL_KEYS_READY | Faqat har bir foydalanuvchi uchun alohida upstream hisob/budget izolatsiyasi tekshirilgach true |
| OMNIROUTE_SYSTEM_KEY | Avtomatik mashqlar uchun alohida, chegaralangan kalit; secret sifatida kiriting |
| AI_DAILY_BATCHES | Kunlik avtomatik to‘plamlar soni: 1–24, default 1. Faqat budjet tekshirilgach oshiring. |
| AI_AUTOGENERATE | Avtomatik generatsiyani faollashtirish uchun true; default o‘chiq |
| AI_ADMIN_TELEGRAM_ID | Tavsiyalarni ko‘radigan platforma egasining raqamli Telegram ID'si |

OmniRoute kalitining o‘zi foydalanuvchining provayder xarajatlari alohida bo‘lishini kafolatlamaydi. Umumiy upstream kalitga bog‘langan gateway kalitlari egasining hisobidan foydalanishi mumkin. Shaxsiy provayder hisoblarini yoki mustaqil budjetlarni ajrating. ChatGPT Plus obunasi API kvotasi emas. Avtomatik generatsiya uchun alohida model hisobi va aniq xarajat cheklovi kerak.

## Ishlashi

- Telegram orqali telefon tasdiqlangan foydalanuvchi AI yordamchi yoki fan/sinf asosida 10, 20 yoki 30 savollik, mavzu va qiyinlik darajasi bo‘yicha mashq yarata oladi. Har foydalanuvchiga kuniga 10 so‘rov; kalit brauzer xotirasida vaqtincha turadi.
- Soat 04:00 (Toshkent) dan boshlab har soatda, operator belgilagan kunlik chegaragacha, 10 ta savol va uchta tavsiya yaratiladi. Fanlar, mos sinflar va kasbiy yo‘nalishlar navbat bilan almashadi. Har bir soat sloti uchun bitta urinish, takroriy ishga tushish D1 primary key bilan bloklanadi. Standartda kuniga bitta; barcha fanlar bir kunda kerak bo‘lsa budjetdan kelib chiqib 24 slotgacha sozlanadi.
- Savollar shakli, variantlar, javob indeksi va yaqindagi takrorlar tekshiriladi; to‘g‘riligi mustaqil tasdiqlanmaydi. AI mashqlari rasmiy imtihon va Telegram guruh musobaqalariga avtomatik aralashtirilmaydi.
- O‘quvchilar akademiyasi va AI yordamchi ichidan mashqlarni ochish mumkin. Boshqaruv tavsiyalari faqat admin uchun va anonim agregat statistikadan tuziladi.
- D1 jadvallari kerak bo‘lganda yaratiladi. Mavjud reyting hamda Telegram timer kodi saqlangan. Standart Next API eski umumiy Gemini kalitiga qaytmaydi; legacy yordamchi faqat AI_ALLOW_LEGACY_SHARED_KEY=true bilan qayta yoqiladi (tavsiya etilmaydi).
- AI saytning production kodini avtomatik tahrirlamaydi, deploy qilmaydi: takliflar tekshirilgan PR orqali joriy qilinishi kerak.

## Sinov

Node 24: `node --test tests/omniroute.test.mjs`. Gateway real sinovi uchun yuqoridagi sozlamalar va test hisob kerak. Next build va Cloudflare build tekshiruvlari mavjud. Ishlab turgan gateway bilan test uchun haqiqiy maxfiy kalit talab qilinadi.
