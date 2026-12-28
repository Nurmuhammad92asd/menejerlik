# OmniRoute ulanishi — Menejerlik

OmniRoute — OpenAI-mos API shlyuzi; model yoki bepul AI hisobining o‘rnini bosmaydi. Uni alohida, doimiy ishlaydigan HTTPS serverga rasmiy loyiha yo‘riqnomasi bo‘yicha o‘rnating. Gateway'ning boshqaruv panelini ommaga ochmang.

## Cloudflare Worker konfiguratsiyasi

Worker sozlamalarida quyidagi o‘zgaruvchilarni kiriting (kalitlarni GitHub'ga yozmang):

| Nomi | Maqsadi |
|---|---|
| OMNIROUTE_BASE_URL | Ishonchli HTTPS API manzili, oxiri /v1 |
| OMNIROUTE_MODEL | OmniRoute'da sozlangan model identifikatori (provider/model) |
| OMNIROUTE_USER_KEY | Foydalanuvchi so‘rovlari uchun alohida gateway secret; mijozdan so‘ralmaydi |
| AI_FREE_ROUTE_READY | Faqat OMNIROUTE_MODEL bepul modelga bog‘langani va gateway'da barcha pullik fallback o‘chirilgani tekshirilgach true |
| AI_USER_DAILY_LIMIT | Serverdagi shaxsiy kunlik maksimum, default 10 (0–100) |
| AI_GLOBAL_DAILY_LIMIT | Serverdagi umumiy kunlik maksimum, default 100 (0–10000) |
| OMNIROUTE_SYSTEM_KEY | Avtomatik mashqlar uchun alohida, chegaralangan kalit; secret sifatida kiriting |
| AI_DAILY_BATCHES | Kunlik avtomatik to‘plamlar soni: 1–24, default 1. Faqat budjet tekshirilgach oshiring. |
| AI_AUTOGENERATE | Avtomatik generatsiyani faollashtirish uchun true; default o‘chiq |
| AI_ADMIN_TELEGRAM_ID | Tavsiyalarni ko‘radigan platforma egasining raqamli Telegram ID'si |

Mijozlar AI hisobini yoki API kalitini kiritmaydi. Barcha interaktiv so‘rovlar platformaning OMNIROUTE_USER_KEY kalitidan foydalanadi; bu kalit OMNIROUTE_SYSTEM_KEY dan alohida bo‘lishi shart. OmniRoute ichida OMNIROUTE_MODEL ni aniq bepul modelga bog‘lang, pullik fallback va avtomatik pullik marshrutlarni o‘chiring, gateway budjetini cheklang; AI_FREE_ROUTE_READY shundan keyin true qilinadi. Worker o‘zidan boshqa provayderga o‘tmaydi, biroq gateway ichidagi tarifni mustaqil tekshira olmaydi. ChatGPT Plus API kvotasi emas.

## Ishlashi

- Telegram orqali telefon tasdiqlangan foydalanuvchi AI yordamchi yoki fan/sinf asosida 10, 20 yoki 30 savollik, mavzu va qiyinlik darajasi bo‘yicha mashq yarata oladi. Standartda har foydalanuvchiga 10, platformaga 100 kunlik so‘rov; muvaffaqiyatsiz upstream urinish ham limitdan hisoblanadi. Administrator AI ekranidan server maksimumlarigacha limitlarni o‘zgartira oladi. 0 limit interaktiv AI ni o‘chiradi. Statistikada hech qanday shaxsiy kalit chiqmaydi.
- Soat 04:00 (Toshkent) dan boshlab har soatda, operator belgilagan kunlik chegaragacha, 10 ta savol va uchta tavsiya yaratiladi. Fanlar, mos sinflar va kasbiy yo‘nalishlar navbat bilan almashadi. Har bir soat sloti uchun bitta urinish, takroriy ishga tushish D1 primary key bilan bloklanadi. Standartda kuniga bitta; barcha fanlar bir kunda kerak bo‘lsa budjetdan kelib chiqib 24 slotgacha sozlanadi.
- Savollar shakli, variantlar, javob indeksi va yaqindagi takrorlar tekshiriladi; to‘g‘riligi mustaqil tasdiqlanmaydi. AI mashqlari rasmiy imtihon va Telegram guruh musobaqalariga avtomatik aralashtirilmaydi.
- O‘quvchilar akademiyasi va AI yordamchi ichidan mashqlarni ochish mumkin. Boshqaruv tavsiyalari faqat admin uchun va anonim agregat statistikadan tuziladi.
- D1 jadvallari kerak bo‘lganda yaratiladi. Mavjud reyting hamda Telegram timer kodi saqlangan. Standart Next API eski umumiy Gemini kalitiga qaytmaydi; legacy yordamchi faqat AI_ALLOW_LEGACY_SHARED_KEY=true bilan qayta yoqiladi (tavsiya etilmaydi).
- AI saytning production kodini avtomatik tahrirlamaydi, deploy qilmaydi: takliflar tekshirilgan PR orqali joriy qilinishi kerak.

## Bot statistikasi

/start da ro‘yxatdan o‘tganlar soni, /stats va /statistika da oxirgi 24 soat hamda 30 kun ichida bot yoki Mini App bilan faol aloqa qilgan noyob Telegram foydalanuvchilari soni ko‘rsatiladi. Faollik yangi versiya ishga tushgandan keyin hisoblanadi; eski faollik taxmin qilinmaydi. Telegram profilidagi native oylik foydalanuvchilar ko‘rsatkichi Telegram tomonidan boshqariladi.

## Sinov

Node 24: `node --test tests/omniroute.test.mjs`. Gateway real sinovi uchun yuqoridagi sozlamalar va test hisob kerak. Next build va Cloudflare build tekshiruvlari mavjud. Ishlab turgan gateway bilan test uchun haqiqiy maxfiy kalit talab qilinadi.

## Cloudflare Workers AI (Workers Free)

Owner verified Workers Free; `AI` binding and `AI_WORKERS_FREE_CONFIRMED=true` enable keyless chat. Keep flag off if plan changes. Chat has hard caps of 3 requests/user/day and 20 requests/platform/day, 800 completion tokens each. Free quota is account-wide; when exhausted AI may fail. No automatic paid fallback. Test practice uses the existing bank unless the separately configured OmniRoute free route is available. Daily automatic AI generation remains disabled without OmniRoute system configuration.
