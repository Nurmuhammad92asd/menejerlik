import type { Question, TopicLevels } from './quiz-data'
import { preschoolPracticeLevels } from './preschool-practice'

// Original practice items. These are learning exercises, not official exam questions.
type Seed = [string, string, string, string, string, string]
const topics: Record<string, Seed> = {
  'm3-spiritual': ['Rahbar ma’naviy qiyofasi','Axloqiy namuna, adolat, halollik va jamoa oldidagi mas’uliyatni uyg‘unlashtirish','Faqat tashqi imijga e’tibor berish','Xodimlarning fikrini cheklash','Qarorlarning sabablarini yashirish','Rahbarning ma’naviy qiyofasi kundalik xulq va qarorlarida namoyon bo‘ladi.'],
  m5t1: ['Normativ hujjatlar','Qaror oldidan amaldagi hujjatning vakolati, tahriri va qo‘llanish doirasini tekshirish','Norasmiy xabarga tayanish','Eskirgan nusxadan foydalanish','Faqat og‘zaki ko‘rsatma asosida qaror chiqarish','Normativ hujjatning amaldagi holatini tekshirish huquqiy xatolarni kamaytiradi.'],
  m5t2: ['Ish yuritish','Hujjatni ro‘yxatga olish, ijro mas’uli va muddatni belgilash, saqlash tartibiga rioya qilish','Murojaatni qaydsiz topshirish','Faqat og‘zaki topshiriq berish','Hujjatlarni nazoratsiz yo‘qotish','Hisobdorlik hujjatning qabul qilinishi, ijrosi va saqlanishini kuzatishga asoslanadi.'],
  m6t1: ['Oila va jamoatchilik','Ehtiyojlar asosida ota-onalar bilan hamkorlik rejasi, vazifa va natijalarni kelishish','Faqat tanbeh berish','Hamma oiladan bir xil mablag‘ talab qilish','Barcha muammoni mahallaga yuklash','Hamkorlik o‘zaro hurmat, reja va mas’uliyatga tayanadi.'],
  m6t2: ['Davlat va jamoat tashkilotlari','Maktab ehtiyoji va hamkorlar imkoniyatini muvofiqlashtirib aniq vazifa belgilash','Faqat rasmiy uchrashuv o‘tkazish','Hamkorlar taklifini hisobga olmaslik','Natijalarni tekshirmaslik','Hamkorlik aniq vazifalar orqali ta’lim sifati va farovonlikka xizmat qiladi.'],
  m6t3: ['Mediasavodxonlik','Axborot manbasi, sanasi, dalili va maqsadini tekshirib keyin tarqatish','Xabarni sarlavhasiga qarab ulashish','Ommabop xabarni doim to‘g‘ri deb bilish','Faqat bitta manbaga ishonish','Mas’uliyatli axborot iste’moli manipulyatsiya xavfini kamaytiradi.'],
  m7t1: ['Raqamli kompetentlik','Ma’lumotlarni sifatli yuritish, maxfiylik va raqamli vositadan maqsadli foydalanish','Barcha shaxsiy ma’lumotni ochiq tarqatish','Dasturlar sonini natija deb olish','Xodimni o‘rgatmasdan tizimni almashtirish','Raqamli boshqaruv samaradorlik bilan axborot xavfsizligini birlashtiradi.'],
  m7t2: ['Sun’iy intellekt','SI javobini tekshirish, maxfiy ma’lumotni himoyalash va yakuniy qarorni inson qabul qilishi','SI javobini tekshirmay rasmiylashtirish','Barcha shaxsiy ma’lumotni yuborish','Mas’uliyatni to‘liq algoritmga yuklash','SI yordamchi vosita, uning natijasi inson tomonidan tekshirilishi zarur.'],
  m8t1: ['O‘zgarishlarni boshqarish','Qarshilik sabablarini tinglash, maqsadni tushuntirish va kichik bosqichlarda sinash','Barcha yangilikni birdan majburlash','Xodimlarning fikrini eshitmaslik','Natijani kuzatmaslik','O‘zgarish bosqichma-bosqich, muloqot va dalil asosida boshqariladi.'],
  m8t2: ['Jamoaviy muhit','Ishonch, ochiq muloqot, adolatli vazifa va konstruktiv fikr almashishni rivojlantirish','Ommaviy kamsitish','Muammolarni yashirish','Faqat raqobatni kuchaytirish','Sog‘lom muhit hamkorlik va psixologik xavfsizlikni qo‘llaydi.'],
  m8t3: ['Risklarni boshqarish','Xavflarni aniqlash, ehtimol va ta’sirni baholash, oldini olish choralarini rejalash','Xavfni faqat yuz bergandan keyin ko‘rish','Barcha xavfni teng deb hisoblash','Mas’ul va nazoratni belgilamaslik','Risk boshqaruvi oldindan aniqlash, ustuvorlashtirish va monitoringga tayanadi.'],
  m9t1: ['Inklyuziv ta’lim','O‘quvchilarning turli ehtiyojlariga mos ishtirok va o‘rganish imkonini yaratish','O‘quvchilarni imkoniyatidan qat’i nazar ajratish','Barchadan bir xil tezlik talab qilish','Moslashtirishni faqat oilaga topshirish','Inklyuziya turli ehtiyojlarni hisobga olgan holda teng ishtirokni ta’minlaydi.'],
  m9t2: ['Inklyuziv ta’limni tashkil etish','Ehtiyojni baholash, mutaxassis va oila bilan individual reja tuzish','Yordamni rejasiz berish','Muntazam baholamaslik','Bola fikrini hisobga olmaslik','Individual reja, hamkorlik va monitoring ta’limni moslashtirishga yordam beradi.'],
  m9t3: ['Gospital pedagogika','Davolanayotgan bolaning holati va shifokor tavsiyasiga mos ta’limni tashkil etish','Sog‘lig‘idan qat’i nazar bir xil jadval talab qilish','Ta’lim jarayonini butunlay to‘xtatish','Tibbiyot xodimlari bilan muvofiqlashtirmaslik','Gospital pedagogikada moslashuvchanlik va tibbiy-pedagogik hamkorlik muhim.'],
  m10t1: ['Moliyaviy boshqaruv','Resurslarni ehtiyoj, maqsad, shaffof hisob va qonuniy tartib asosida rejalash','Xarajatni rejasiz amalga oshirish','Nazoratdan voz kechish','Faqat mablag‘ sarflanishini muvaffaqiyat deb bilish','Moliyaviy boshqaruv resursni belgilangan maqsadga samarali yo‘naltiradi.'],
  m10t2: ['Tarifikatsiya','O‘quv yuklamasi va hujjatlar muvofiqligini tekshirib, belgilangan tartibda tasdiqlash','Yuklamani izohsiz o‘zgartirish','Faktik dars soatini hisobga olmaslik','Hisobni norasmiy yuritish','Tarifikatsiyada yuklama, hujjat va tasdiqlash tartibi uyg‘un bo‘lishi kerak.'],
  m10t3: ['Budjetdan tashqari mablag‘lar','Qonuniy manbalarni aniqlash, maqsadli reja va shaffof hisobot yuritish','Majburiy yig‘im belgilash','Mablag‘ni hisobsiz ishlatish','Hamkorlikni yozma kelishuvsiz yuritish','Resurslar qonuniy, shaffof va maqsadli boshqarilishi zarur.'],
  m10t4: ['Ta’lim xizmatlari','Ehtiyojga mos xizmatni rejalash, sifatni ta’minlash va natijani baholash','Faqat xizmat sonini ko‘paytirish','Natijani baholamaslik','Foydalanuvchi ehtiyojini o‘rganmaslik','Ta’lim xizmati rivojlanish natijasi va sifatiga yo‘naltiriladi.'],
  p1: ['Bola rivojlanishi', 'Yoshiga mos o‘yin va faoliyat orqali individual rivojlanishni kuzatish', 'Barchaga bir xil tezlik belgilash', 'Faqat yozma nazoratga tayanish', 'Bola tanlovini cheklash', 'Maktabgacha ta’limda o‘yin va individual rivojlanish markaziy o‘rin tutadi.'],
  p2: ['Xavfsiz muhit', 'Xavfni bartaraf qilish va bolalarni muntazam nazorat qilish', 'Xavfni faqat hujjatda qayd etish', 'Xavfsizlikni faqat ota-onaga yuklash', 'Nosoz jihozdan foydalanishda davom etish', 'Xavfsizlik oldindan profilaktika va uzluksiz nazoratni talab qiladi.'],
  p3: ['Oilalar bilan hamkorlik', 'Bolaning rivojlanishi haqida ikki tomonlama muloqot olib borish', 'Boshqa bolalar bilan ommaviy solishtirish', 'Shaxsiy ma’lumotni ruxsatsiz e’lon qilish', 'Ota-onaga faqat salbiy holatni aytish', 'Muloqot hurmatli va maxfiylikka rioya qilgan holda bo‘lishi zarur.'],
  p4: ['Tarbiyachi rivoji', 'Kuzatuv asosida amaliy maslahat va metodik yordam berish', 'Faqat jazolovchi nazorat qilish', 'Tajribani almashishni taqiqlash', 'Barcha tarbiyachiga bir xil ehtiyoj belgilash', 'Kasbiy rivojlanish individual ehtiyoj va refleksiyaga tayanadi.'],
  p5: ['Inklyuziv ta’lim', 'Faoliyatni bola ehtiyojiga moslashtirish va zarur yordamni tashkil etish', 'Bolani barcha faoliyatdan ajratish', 'Barchadan bir xil natija talab qilish', 'Moslashtirishni kechiktirish', 'Inklyuziya hamma bolaga faol ishtirok etish imkonini beradi.'],
  p6: ['Kun tartibi', 'Faoliyat, dam olish, ovqatlanish va o‘yinni muvozanatli tashkil etish', 'Dam olish vaqtini bekor qilish', 'Faqat o‘tirib o‘rganishni tashkil etish', 'Kun tartibini har kuni izohsiz almashtirish', 'Bolaning farovonligi barqaror va yoshga mos kun tartibiga bog‘liq.'],
  t1: ['Kasbiy kompetensiya', 'Amaliy vazifalar orqali ko‘nikmani mezonlar asosida baholash', 'Faqat nazariy savollar berish', 'Baholash mezonlarini yashirish', 'Faqat davomatni natija deb hisoblash', 'Kasbiy ta’limda amaliy kompetensiya aniq mezon bilan o‘lchanadi.'],
  t2: ['Ish beruvchi bilan hamkorlik', 'Mehnat bozori ehtiyoji asosida amaliyot rejasini birgalikda ishlab chiqish', 'Amaliyot shartlarini kelishmaslik', 'Faqat rasmiy tadbir bilan cheklanish', 'O‘quv dasturini hech qachon yangilamaslik', 'Ish beruvchilar bilan hamkorlik ta’limni amaliy talabga yaqinlashtiradi.'],
  t3: ['Ustaxona xavfsizligi', 'Yo‘riqnoma, himoya vositalari va jihozlarni tekshirishni tashkil etish', 'Tajribasiz o‘quvchini nazoratsiz qoldirish', 'Nosoz asbobni ishlatishni davom ettirish', 'Xavfsizlikni faqat imzo bilan cheklash', 'Amaliy ta’limda xavfsizlik muntazam va amaliy nazoratga asoslanadi.'],
  t4: ['Dual ta’lim', 'Muassasa va ish joyidagi o‘rganish maqsadlarini muvofiqlashtirish', 'Amaliyotni baholamaslik', 'Barcha nazariy mashg‘ulotni bekor qilish', 'Ish joyiga barcha pedagogik mas’uliyatni topshirish', 'Dual ta’lim nazariya va ish joyidagi amaliy o‘rganishni bog‘laydi.'],
  t5: ['Bitiruvchilar monitoringi', 'Bandlik va kasbiy rivojlanish haqidagi dalillardan dastur sifatini yaxshilashda foydalanish', 'Barcha bitiruvchini bir xil natijali deb hisoblash', 'Faqat sertifikatlar sonini sanash', 'Ma’lumotni tekshirmasdan tarqatish', 'Bitiruvchi natijalari dasturlarni takomillashtirish uchun muhim dalildir.'],
  t6: ['Amaliy baholash', 'Aniq rubrika va kuzatuv asosida o‘quvchiga konstruktiv fikr bildirish', 'Faqat yakuniy ballni e’lon qilish', 'Mezonni sinovdan keyin o‘zgartirish', 'Natijani tanishlik asosida belgilash', 'Shaffof mezonlar baholash ishonchliligini oshiradi.'],
}
const prompts = ['bo‘yicha samarali boshqaruv qarorini tanlang.', 'bo‘yicha reja ishlab chiqilmoqda. Qaysi chora ustuvor?', 'bo‘yicha natija pasaydi. Rahbar qanday yondashishi kerak?', 'bo‘yicha jamoa muammoni muhokama qilmoqda. Qaysi qaror barqaror yechim beradi?']
export function originalLevels(id: string): TopicLevels {
  const seed = topics[id]
  const levels: TopicLevels = preschoolPracticeLevels(id)
  if (!seed) return levels
  const [title,good,...rest] = seed
  const [a,b,c,explanation] = rest
  const keys = ['easy','medium','hard','case'] as const
  keys.forEach((level,i)=>{
    const options=[good,a,b,c]
    const shift=(id.length+i)%4
    const rotated=options.slice(shift).concat(options.slice(0,shift))
    levels[level].push({id:'original-'+id+'-'+level,topicId:id,level,question:title+' '+prompts[i],options:rotated,answer:(4-shift)%4,explanation})
  })
  return levels
}
export const EXTRA_TOPICS = {
  preschool:['p1','p2','p3','p4','p5','p6','p7','p8'],
  technical:['t1','t2','t3','t4','t5','t6']
}
export function originalTopic(id:string) {
  const additional:Record<string,[string,string]>={p7:['Strategik rahbarlik va monitoring','Rejalash, ijro nazorati, delegatsiya va sifat monitoringi.'],p8:['Moliyaviy va resurs boshqaruvi','Ehtiyoj, shaffof hisob, xarid, inventarizatsiya va samaradorlik.']}
  return {id,title:topics[id]?.[0]??additional[id]?.[0]??id,description:topics[id]?.[5]??additional[id]?.[1]??'',levels:originalLevels(id)}
}
