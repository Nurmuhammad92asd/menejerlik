import type { Question, Domain, Difficulty } from './types'

// Original practice situations, not official OECD items.
type Seed = [string,string,string,string[],string,string]
const reading:Seed[]=[
 ['Kutubxona e’loni','Kutubxona yakshanba kuni yopiq. Shanba kuni 09:00 dan 13:00 gacha ishlaydi.','Qaysi vaqtda kitob olish mumkin?',['Shanba 11:00','Yakshanba 11:00','Shanba 15:00','Yakshanba 09:00'],'Shanba 11:00','E’londagi ish kunlari va vaqt oralig‘ini tekshiring.'],
 ['Yo‘l belgisi','Muzeyda suratga olish mumkin, lekin chaqnoq chiroqdan foydalanish taqiqlangan.','Qaysi harakat qoidaga mos?',['Chaqnoqsiz suratga olish','Chaqnoq bilan suratga olish','Eksponatni olib ketish','Qoidani e’tiborsiz qoldirish'],'Chaqnoqsiz suratga olish','Ruxsat va taqiq bir-biriga zid emas.'],
 ['Maktab xabari','Sinf sardori yig‘ilish dushanba kuni soat 14:00 da boshlanishini yozdi. Ona tili o‘qituvchisi xona o‘zgarganini, vaqt o‘zgarmaganini bildirdi.','Yig‘ilish haqida qaysi xulosa to‘g‘ri?',['Vaqti 14:00, xonani aniqlash kerak','Yig‘ilish bekor qilindi','Vaqti 15:00 ga ko‘chirildi','Hech qanday o‘zgarish yo‘q'],'Vaqti 14:00, xonani aniqlash kerak','Ikki xabarni birgalikda o‘qing.'],
 ['Ma’lumotni tekshirish','Bir post yangi jamoat bog‘i ertaga ochilishini aytadi. Shahar hokimligi rasmiy e’lonida ochilish keyingi haftaga belgilangan.','Xabarni ulashishdan oldin nima qilish kerak?',['Rasmiy e’lon sanasini tekshirish','Postni darhol tarqatish','Izohlar soniga qarash','Faqat suratga ishonish'],'Rasmiy e’lon sanasini tekshirish','Birlamchi manba va sanani solishtirish zarur.'],
 ['Fikr va dalil','Maqolada “Bu eng yaxshi sport maydonchasi” deyiladi. Keyin maydoncha 2025-yilda ta’mirlangani va 200 o‘rinli ekani yozilgan.','Qaysi jumla tekshiriladigan dalil?',['Maydoncha 200 o‘rinli','Bu eng yaxshi maydoncha','Hamma uni yoqtiradi','Undan yaxshi joy yo‘q'],'Maydoncha 200 o‘rinli','O‘rinlar sonini mustaqil tekshirish mumkin.'],
 ['Matndagi cheklov','Tadqiqotda bir maktabning 40 o‘quvchisi so‘ralgan. 30 nafari kutubxonadan foydalangan.','Qaysi xulosa asosli?',['So‘ralgan 40 o‘quvchining 75 foizi foydalangan','Barcha mamlakat o‘quvchilarining 75 foizi foydalangan','Barcha o‘quvchilar kitob o‘qiydi','Kutubxona natijani sababli yaxshilaydi'],'So‘ralgan 40 o‘quvchining 75 foizi foydalangan','Namuna faqat shu guruhga tegishli; sababiyat aniqlanmagan.'],
 ['Dalillarning mosligi','A matnida velosiped yo‘lagi foydalanuvchilar soni oshgani aytilgan. B matnida yo‘lak qurilgan oyda ob-havo ham qulaylashgani ko‘rsatilgan.','Qaysi fikr ehtiyotkor xulosa?',['O‘sishga yo‘lak ham, ob-havo ham ta’sir qilgan bo‘lishi mumkin','Faqat yo‘lak sabab bo‘lgan','Ob-havo hech qachon ta’sir qilmaydi','A matni albatta yolg‘on'],'O‘sishga yo‘lak ham, ob-havo ham ta’sir qilgan bo‘lishi mumkin','Bir nechta omil bir vaqtda o‘zgargan.'],
 ['Manba ishonchliligi','Ikki hisobot suv sarfini solishtiradi. Birinchisi faqat bir kunlik o‘lchov, ikkinchisi esa bir yil davomida har oy bir xil usulda o‘lchangan.','Mavsumiy o‘zgarishni baholashda qaysi manba qulayroq?',['Ikkinchi hisobot','Birinchi hisobot','Ikkalasi mutlaqo bir xil','Hech biri, faqat reklama kerak'],'Ikkinchi hisobot','Bir yillik muntazam o‘lchov mavsumlar farqini ko‘rsatadi.'],
]
const science:Seed[]=[
 ['Suv holatlari','Tajriba xonasida muz xona haroratida qoldirildi.','Muz suyuqlikka aylanishi qanday jarayon?',['Erish','Bug‘lanish','Qotish','Kondensatsiya'],'Erish','Qattiq modda suyuq holatga o‘tmoqda.'],
 ['O‘simlik','Ikki bir xil niholdan biri yorug‘ joyga, ikkinchisi qorong‘i joyga qo‘yildi. Ikkalasiga teng suv berildi.','Qaysi omil o‘zgartirildi?',['Yorug‘lik','Suv miqdori','Nihol turi','Idish hajmi'],'Yorug‘lik','Faqat yorug‘lik sharoiti farqli.'],
 ['Elektr','Lampochka batareyaga simlar bilan ulandi. Bitta sim uzildi va chiroq o‘chdi.','Tajriba nimani ko‘rsatadi?',['Tok uchun yopiq zanjir kerak','Tok uchun sim kerak emas','Batareya rangini o‘zgartirish kerak','Lampochka har doim yonadi'],'Tok uchun yopiq zanjir kerak','Zanjir uzilganda tok o‘tmaydi.'],
 ['Harorat','Bir xil hajmdagi iliq suv ikki idishga quyildi. Bir idish qopqoqli, ikkinchisi ochiq.','Qaysi o‘lchov sovish tezligini solishtirishga yordam beradi?',['Haroratni bir xil vaqt oralig‘ida o‘lchash','Idish rangini yozish','Idish narxini taqqoslash','Faqat bir idishni o‘lchash'],'Haroratni bir xil vaqt oralig‘ida o‘lchash','Vaqt va harorat bo‘yicha bir xil kuzatish zarur.'],
 ['Tajriba nazorati','Nihollarda o‘g‘it ta’siri o‘rganilmoqda. Guruhlar turli miqdorda o‘g‘it oladi.','Natija o‘g‘itga bog‘liqligini tekshirish uchun nima kerak?',['Boshqa sharoitlarni bir xil saqlash','Bir guruhga ko‘proq suv berish','Har xil turdagi o‘simlik ishlatish','Har kuni idishni almashtirish'],'Boshqa sharoitlarni bir xil saqlash','Faqat o‘g‘it miqdori o‘zgarishi kerak.'],
 ['O‘lchov xatosi','Bir jismning massasi 3 marta o‘lchandi: 49 g, 50 g va 51 g.','Qaysi qiymat takroriy o‘lchovlarning o‘rtachasi?',['50 g','49 g','51 g','150 g'],'50 g','(49 + 50 + 51) / 3 = 50 g.'],
 ['Kuzatuv va sabab','Ko‘ldagi baliqlar soni kamaygan yilda suv harorati ham, ifloslanish ham oshgan.','Qaysi keyingi tekshiruv sabablarni ajratishga yordam beradi?',['Harorat va ifloslanishni alohida o‘zgartirib kuzatish','Faqat baliq rangini kuzatish','Bir marta suvni o‘lchash','Harorat sabab deb e’lon qilish'],'Harorat va ifloslanishni alohida o‘zgartirib kuzatish','Nazoratli tajriba omillarni ajratadi.'],
 ['Ilmiy model','Model bir hududdagi yog‘in miqdorini yaxshi bashorat qildi, ammo tog‘li hududda xato qildi.','Modelni boshqa hududga qo‘llashdan oldin nima zarur?',['Mahalliy kuzatuv bilan tekshirish va moslashtirish','Modelni tekshirmay qo‘llash','Barcha o‘lchovlarni o‘chirib tashlash','Natija doim bir xil deya faraz qilish'],'Mahalliy kuzatuv bilan tekshirish va moslashtirish','Modelning qo‘llanish chegaralarini tekshirish muhim.'],
]
const problem:Seed[]=[
 ['Jadval','Mashg‘ulot 14:00 da boshlanadi, yo‘l 20 daqiqa.','Kechikmaslik uchun eng kech qachon chiqish kerak?',['13:40','13:50','14:00','14:20'],'13:40','14:00 dan 20 daqiqani ayiring.'],
 ['Tanlov','Uchta vazifa bor: 10 daqiqa, 15 daqiqa va 25 daqiqa. 30 daqiqa vaqtingiz bor.','Qaysi ikkita vazifani bajarish mumkin?',['10 va 15 daqiqalik','10 va 25 daqiqalik','15 va 25 daqiqalik','Uchalasini'],'10 va 15 daqiqalik','10+15=25, qolgan juftliklar 30 dan katta.'],
 ['Shartlar','Jamoa zalni faqat seshanba yoki payshanba band qilishi mumkin. Seshanba murabbiy yo‘q.','Qaysi kun barcha shartga mos?',['Payshanba','Seshanba','Dushanba','Shanba'],'Payshanba','Mumkin kunlardan murabbiy bor kunni tanlang.'],
 ['Yo‘nalish','A dan B ga 12 daqiqa, B dan C ga 9 daqiqa, A dan bevosita C ga 26 daqiqa.','A dan C ga eng tez yo‘l qaysi?',['B orqali','Bevosita','Ikkalasi bir xil','Aniqlab bo‘lmaydi'],'B orqali','12+9=21, 26 dan kichik.'],
 ['Resurs','Uch printer bor: birinchisi 10 bet/min, ikkinchisi 15 bet/min, uchinchisi 5 bet/min. Ishni bo‘lish mumkin.','60 betni uchalasi birga necha daqiqada chiqaradi?',['2','3','4','6'],'2','Jami 30 bet/min; 60/30=2.'],
 ['Rejalash','Loyiha uchun ro‘yxat tuzish 2 kun, buyurtma 3 kun va sinov 1 kun. Buyurtma ro‘yxatdan keyin, sinov buyurtmadan keyin boshlanadi.','Ketma-ket ishlar kamida necha kun oladi?',['6','4','3','5'],'6','Bog‘liqliklar sabab 2+3+1=6 kun.'],
 ['Narx va cheklov','A rejada 120 ming so‘m va 8 soat, B rejada 140 ming va 5 soat, C rejada 100 ming va 10 soat kerak. Budjet 150 ming, muddat 6 soat.','Qaysi reja ikkala talabga mos?',['B','A','C','Hech biri'],'B','B reja budjet va muddatdan oshmaydi.'],
 ['Noaniqlik','Yetkazib berish A yo‘lida 20–30 daqiqa, B yo‘lida 15–45 daqiqa. Uchrashuvgacha 35 daqiqa bor.','Qaysi yo‘l eng yomon holatda ham muddatga mos?',['A','B','Ikkalasi','Hech biri'],'A','A yo‘lning maksimal vaqti 30 daqiqa.'],
]
const math:Seed[]=[
 ['Jami xarajat','Bozorda 4 dona daftar 6 000 so‘mdan sotiladi.','Jami to‘lov qancha?',['24 000','18 000','30 000','12 000'],'24 000','4 × 6 000 = 24 000.'],
 ['Miqdor','Bir qutida 12 ta chiroq bor. 5 ta quti keltirildi.','Jami nechta chiroq?',['60','48','50','72'],'60','12 × 5 = 60.'],
 ['O‘rtacha','To‘rt kunda 20, 24, 28 va 32 kitob olingan.','Bir kunga o‘rtacha nechta kitob?',['26','24','28','25'],'26','(20+24+28+32)/4=26.'],
 ['Nisbat','Ichimlik 2 qism sharbat va 3 qism suvdan tayyorlanadi.','15 litr aralashma uchun necha litr sharbat kerak?',['6','9','5','10'],'6','15 × 2/5 = 6.'],
 ['Chegirma','Kurtka 240 000 so‘m. 25% chegirma e’lon qilindi.','Yangi narx qancha?',['180 000','200 000','60 000','215 000'],'180 000','240 000 × 0,75 = 180 000.'],
 ['Tezlik','Avtobus 150 km yo‘lni 2,5 soatda bosib o‘tdi.','O‘rtacha tezligi qancha?',['60 km/soat','75 km/soat','50 km/soat','90 km/soat'],'60 km/soat','150/2,5=60 km/soat.'],
 ['Foizli o‘zgarish','Narx avval 20% oshdi, keyin yangi narx 20% arzonlashdi. Boshlang‘ich narx 100 000 so‘m.','Yakuniy narx qancha?',['96 000','100 000','104 000','80 000'],'96 000','100 000 × 1,2 × 0,8 = 96 000.'],
 ['Taqqoslash','A xizmati oyiga 30 000 va har safar 4 000 so‘m. B xizmati oyiga 10 000 va har safar 6 000 so‘m.','Oyda nechta foydalanishda xarajat tenglashadi?',['10','5','20','15'],'10','30 000+4 000x=10 000+6 000x, x=10.'],
]
const sets:Record<Domain,Seed[]>={mathematics:math,reading,science,'problem-solving':problem}
export const EXTRA_QUESTIONS:Question[]=Object.entries(sets).flatMap(([domain,seeds])=>seeds.map(([category,stimulus,question,choices,answer,explanation],i)=>{
 const offset=(i+domain.length)%4;const options=[...choices.slice(offset),...choices.slice(0,offset)]
 return {id:'pisa-extra-'+domain+'-'+i,domain:domain as Domain,difficulty:(i+1) as Difficulty,category,context:'Kundalik hayot',stimulus,question,options,correct:options.indexOf(answer),explanation,xp:10+i*5}
}))
