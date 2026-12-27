import type { Question } from './quiz-data'
import { expandBank } from './bank-expansion'
// Original professional-education cases, aligned to skills rather than official exam items.
const seeds=[
 ['Kasbiy dastur','Ish beruvchi o‘quvchilarning amaliy kompetensiyasi ish talabiga mos emasligini bildirdi.','Ish vazifalarini tahlil qilib, kutilgan kompetensiyalar va amaliy baholashni yangilash','Faqat sertifikatlar sonini ko‘paytirish','Dars soatini dalilsiz oshirish','Ish beruvchi fikrini hisobga olmaslik'],
 ['Dual ta’lim','Amaliyot korxonasida o‘quvchi vazifalari ta’lim maqsadlariga mos kelmayapti.','Korxona murabbiyi bilan amaliy vazifalar va baholash mezonlarini kelishish','Barcha amaliyotni nazariy darsga almashtirish','Faqat davomatni baholash','O‘quvchilarga vazifani tushuntirmaslik'],
 ['Ustaxona','Uskunadan foydalanishdan oldin ayrim o‘quvchilar xavfsizlik qoidalarini tushunmagan.','Yo‘riqnomani amaliy ko‘rsatib, tushunish va tayyorgarlikni tekshirish','Uskunani nazoratsiz topshirish','Faqat imzo yig‘ish','Xavf haqida gapirmaslik'],
 ['Baholash','Bir xil amaliy topshiriq turli ustozlar tomonidan turlicha baholandi.','Umumiy rubrika, namuna va baholashni muvofiqlashtirish','Har ustozga yashirin mezon berish','Mezonni natijadan keyin belgilash','Faqat bajarish tezligini hisoblash'],
 ['Kasbga yo‘naltirish','O‘quvchilar tanlagan kasb haqida yetarli tasavvurga ega emas.','Kasbiy vazifalarni kuzatish, qiziqish va imkoniyatni tahlil qilish','Hammaga bir xil kasbni majburlash','Faqat reklama materialini berish','Tanlovni bahosiga bog‘lab qo‘yish'],
 ['Bitiruvchi monitoringi','Bitiruvchilar ishga joylashish natijasi haqida yetarli dalil yo‘q.','Maxfiylikni saqlab, kuzatuv so‘rovi va ish beruvchi fikridan foydalanish','Taxminiy raqamni e’lon qilish','Faqat eng yaxshi natijalarni qayd qilish','Ma’lumotlarni hamma joyga tarqatish'],
 ['Malaka oshirish','Yangi texnologiya kiritildi, lekin pedagoglar undan foydalana olmayapti.','Ehtiyoj tahlili, amaliy o‘qitish va keyingi kuzatuvni tashkil qilish','Faqat buyruq chiqarish','Qo‘llanmani bermaslik','Eskirgan usulni majburan saqlash'],
 ['Inklyuzivlik','Amaliy mashg‘ulotda ayrim o‘quvchilarga vositalardan foydalanish qiyin.','Maqsadni saqlagan holda mos vositalar va oqilona yordam berish','Ularni mashg‘ulotdan butunlay chiqarish','Hamma uchun bitta usulni majburlash','Faqat kuzatuvchi qilish'],
 ['Resurslar','Ustaxona buyumlari rejasiz xarid qilinmoqda.','Ehtiyoj va mavjud inventar asosida shaffof xarid rejasini tuzish','Tasodifiy xarid qilish','Inventarni ro‘yxatga olmaslik','Faqat eng qimmatini olish'],
 ['Dars sifati','O‘quvchilar nazariy tushunchani biladi, lekin vazifada qo‘llay olmaydi.','Nazariya va real amaliy topshiriqlarni bog‘lab, fikr-mulohaza berish','Faqat yodlash topshiriqlarini oshirish','Amaliy ishlarni bekor qilish','Natijani faqat davomat bilan o‘lchash'],
 ['Hamkorlik','Hamkor korxona vazifalar va muddatlar bo‘yicha turlicha tushunchaga ega.','Yozma kelishuvda natija, mas’uliyat, aloqa va monitoringni belgilash','Faqat og‘zaki taxminga tayanish','Vazifalarni aniqlashtirmaslik','Nizoni yashirish'],
 ['Sifat kafolati','O‘tgan chorakda natijalar pasaydi, ammo sabab noma’lum.','Ma’lumot, kuzatuv va suhbatni birlashtirib, sababga mos chora tanlash','Darhol aybdor qidirish','Natijani o‘zgartirib ko‘rsatish','Hammaga bir xil jazo berish']
] as const
export function technicalCompetitionBank(base:readonly Question[]):Question[]{
 const cases=seeds.map(([title,stem,correct,...wrong],i):Question=>({id:'tech-case-'+i,topicId:'t'+(i%6+1),level:'case',question:title+' · '+stem+' Qaysi yondashuv maqbul?',options:[correct,...wrong],answer:0,explanation:correct+'.'}))
 return expandBank([...base,...cases],'technical')
}
