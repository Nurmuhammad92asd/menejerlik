import { ATTESTATION_SCENARIOS } from './attestation-scenarios'
import { expandBank } from './bank-expansion'
import { MTT_PDF_GROUPS } from './mtt-pdf-bank'
import { MTT_UPLOADED_BANK, MTT_UPLOADED_KEY } from './mtt-uploaded-bank'
import type { Question } from './quiz-data'
import { GROUP_MATH_BANK } from './group-math-bank'
import { MATH_ATTESTATION_LEVELS } from './data/math-attestation'
import { GROUP_ENGLISH_BANK } from './group-english-bank'

export const ATTESTATION_SOURCES={
 school:'https://api-portal.gov.uz/uploads/9/2025/09/11/5946f956-826f-feee-feb9-b3cc8daa7d12_media_.pdf',
 preschool:'https://api-portal.gov.uz/uploads/9/2026/03/10/588673d3-86b5-42d0-389d-791aed135b9c_media_.pdf',
 preschoolSkill:'https://api-portal.gov.uz/uploads/9/2025/09/11/42094bd1-514a-ef4c-698d-9867439af33e_media_.pdf',
 regulation:'https://lex.uz/uz/acts/-5641270'
}
export const ATTESTATION_TRACKS=[
 ['matematika','Matematika','school',22],['boshlangich','Boshlang‘ich ta’lim','school',51],['ona-tili-adabiyot','Ona tili va adabiyot','school',52],['ingliz-tili','Ingliz tili','school',53],['rus-tili','Rus tili','school',54],['kimyo','Kimyo','school',55],['fizika','Fizika','school',56],['biologiya','Biologiya','school',57],['geografiya','Geografiya','school',58],['tarix','Tarix','school',59],['informatika','Informatika','school',60],['musiqa','Musiqa madaniyati','school',61],['tasviriy-sanat','Tasviriy san’at','school',62],['texnologiya','Texnologiya','school',63],['jismoniy-tarbiya','Jismoniy tarbiya','school',64],['tarbiya','Tarbiya','school',65],
 ['mtt-tarbiyachi','Tarbiyachi','preschool',71],['mtt-musiqa','Musiqa rahbari','preschool',72],['mtt-logoped','Logoped','preschool',73],['mtt-psixolog','Psixolog','preschool',74],['mtt-jismoniy','Jismoniy tarbiya yo‘riqchisi','preschool',75]
].map(([id,title,area,code])=>({id:String(id),title:String(title),area:area as 'school'|'preschool',code:Number(code)}))
export function attestationTrack(id:string|number){return ATTESTATION_TRACKS.find(t=>typeof id==='number'?t.code===id:t.id===id)}
// Original concept-recall bank. Two prompt forms per concept, not official exam questions.
const FACTS:Record<string,string>={
'boshlangich':`Fonematik anglash|So‘zdagi tovushlarni ajratish va boshqarish qobiliyati
Dekodlash|Yozuv belgilaridan tovush va so‘zga o‘tish ko‘nikmasi
Ravon o‘qish|Aniq, mos tezlik va ifodali o‘qish
Inferensiya|Matnda bevosita aytilmagan ma’noni dalildan chiqarish
Asosiy g‘oya|Matnning markaziy fikri
Segmentatsiya|So‘zni tarkibiy tovushlarga ajratish
O‘rin qiymati|Raqamning son ichidagi pozitsiyasiga bog‘liq qiymat
Konkret model|Matematik tushunchani buyumlar orqali ifodalash
Kommutativlik|Qo‘shiluvchilar yoki ko‘paytuvchilar o‘rnini almashtirganda natija o‘zgarmasligi
Assotsiativlik|Bir xil amalda guruhlash natijani o‘zgartirmasligi
Distributivlik|Ko‘paytirishning yig‘indiga taqsimlanish xossasi
Kasr maxraji|Butun nechta teng qismga bo‘linganini bildiruvchi son
Perimetr|Yassi shakl chegarasining uzunligi
Yuza|Yassi shakl egallagan tekislik miqdori
Median|Tartiblangan ma’lumotlarning o‘rtadagi qiymati
Kuzatish|Hodisani sezgi yoki asbob orqali tizimli qayd qilish
Gipoteza|Tekshirish mumkin bo‘lgan taxmin
Manipulyativ vosita|Abstrakt tushunchani o‘rgatadigan qo‘l bilan boshqariluvchi model`,
'ona-tili-adabiyot':`Metafora|O‘xshashlik asosidagi ma’no ko‘chishi
Metonimiya|Aloqadorlik asosidagi ma’no ko‘chishi
Sinekdoxa|Butun va qism munosabatiga asoslangan ma’no ko‘chishi
Tazod|Qarama-qarshi tushunchalarni badiiy yonma-yon qo‘yish
Talmeh|Mashhur tarixiy yoki adabiy hodisaga ishora qilish
Tashbeh|Bir narsani boshqasiga o‘xshatish
Radif|Qofiyadan keyin aynan takrorlanadigan birlik
Qofiya|Misralar oxiridagi ohangdosh birliklar
Arxaizm|Hozir eskirgan, muqobili mavjud til birligi
Istorizm|Tarixda qolgan predmet yoki hodisani bildiruvchi so‘z
Morfema|Ma’noli eng kichik grammatik birlik
Allomorf|Bir morfemaning turli fonetik ko‘rinishlari
Valentlik|So‘zning boshqa birliklarni biriktirish imkoniyati
Presuppozitsiya|Nutqda oldindan nazarda tutilgan mazmun
Paronim|Talaffuzi yaqin, ma’nosi turlicha so‘z
Ellipsis|Nutqda anglashiladigan bo‘lakning tushirilishi
Inversiya|Odatdagi so‘z tartibining uslubiy o‘zgarishi
Kompozitsiya|Badiiy asar qismlarining tashkil etilishi`,
'rus-tili':`Причастие|Особая форма глагола, обозначающая признак предмета по действию
Деепричастие|Форма глагола, обозначающая добавочное действие
Вид глагола|Категория, выражающая характер протекания действия
Спряжение|Изменение глагола по лицам и числам
Склонение|Изменение именных частей речи по падежам
Паронимы|Сходные по звучанию, но разные по значению слова
Омонимы|Одинаково звучащие слова с разными значениями
Антонимы|Слова с противоположным значением
Синонимы|Слова с близким значением
Фразеологизм|Устойчивое сочетание слов с целостным значением
Метафора|Перенос значения по сходству
Метонимия|Перенос значения по смежности
Согласование|Связь, при которой зависимое слово уподобляется главному в грамматической форме
Управление|Связь, при которой главное слово требует определённого падежа
Примыкание|Связь по смыслу и интонации без изменения формы зависимого слова
Эллипсис|Пропуск структурно необходимого, но понятного элемента
Гипербола|Художественное преувеличение
Аллитерация|Повторение сходных согласных звуков`,
'kimyo':`Le-Shatelye prinsipi|Muvozanatdagi tizim tashqi o‘zgarish ta’sirini kamaytirish tomon siljishi
Gess qonuni|Reaksiya entalpiyasi yo‘lga emas, boshlang‘ich va oxirgi holatlarga bog‘liqligi
Arrenius kislotasi|Suvli eritmada vodorod ionlari konsentratsiyasini orttiruvchi modda
Bronsted-Louri asosi|Proton qabul qiluvchi zarracha
Lyuis kislotasi|Elektron juftini qabul qiluvchi zarracha
Bufer eritma|Oz miqdor kislota yoki asos qo‘shilganda pH o‘zgarishiga qarshilik ko‘rsatuvchi eritma
Oksidlanish|Elektron yo‘qotish jarayoni
Qaytarilish|Elektron qabul qilish jarayoni
Katalizator|Muqobil yo‘l orqali aktivlanish energiyasini kamaytiruvchi modda
Izomer|Molekulyar formulasi bir xil, tuzilishi yoki fazoviy joylashuvi boshqa birikma
Elektrofil|Elektron juftiga moyil zarracha
Nukleofil|Elektron juftini beruvchi zarracha
Sigma bog‘|Orbitallarning yadrolar chizig‘i bo‘ylab qoplanishidan hosil bo‘lgan bog‘
Pi bog‘|Orbitallarning yonlama qoplanishidan hosil bo‘lgan bog‘
Molyarlik|Bir litr eritmadagi modda miqdori
Molallik|Bir kilogramm erituvchiga to‘g‘ri keladigan modda miqdori
Adsorbsiya|Moddaning sirt qatlamida to‘planishi
Elektroliz|Elektr energiyasi bilan majburlangan oksidlanish-qaytarilish jarayoni`,
'fizika':`Impuls momenti|Radius-vektor va impulsning vektor ko‘paytmasi
Kuch momenti|Radius-vektor va kuchning vektor ko‘paytmasi
Inersiya momenti|Jismning aylanish tezlanishiga qarshiligini belgilovchi kattalik
Garmonik tebranish|Siljishga proporsional va qarama-qarshi yo‘nalgan qaytaruvchi kuch ostidagi tebranish
Rezonans|Majburlovchi chastota xususiy chastotaga yaqinlashganda amplitudaning ortishi
Dopler effekti|Manba va kuzatuvchi nisbiy harakati tufayli qabul qilingan chastotaning o‘zgarishi
Difraksiya|To‘lqinlarning to‘siq yoki tirqish atrofida tarqalishi
Interferensiya|To‘lqinlar qo‘shilishidan intensivlikning qayta taqsimlanishi
Polarizatsiya|Ko‘ndalang to‘lqin tebranish yo‘nalishining tartiblanishi
Entropiya|Termodinamik mikroholatlar soni bilan bog‘liq holat funksiyasi
Adiabatik jarayon|Tizim va muhit orasida issiqlik almashinuvisiz jarayon
Izotermik jarayon|Harorat o‘zgarmaydigan termodinamik jarayon
Elektr sig‘imi|Zaryadning potensiallar farqiga nisbati
Magnit induksiya|Magnit maydonning tok va harakatlanuvchi zaryadga ta’sirini ifodalovchi vektor
Elektromagnit induksiya|Magnit oqim o‘zgarganda elektr yurituvchi kuch paydo bo‘lishi
Fotoeffekt|Yorug‘lik ta’sirida moddaning elektron chiqarishi
De Broyl to‘lqin uzunligi|Plank doimiysining zarracha impulsiga nisbati
Fokus masofasi|Yupqa linza markazidan fokusigacha bo‘lgan masofa`,
'biologiya':`Transkripsiya|DNK asosida RNK sintezlanishi
Translyatsiya|iRNK axboroti asosida polipeptid sintezlanishi
Replikatsiya|DNK molekulasining nusxalanishi
Krossingover|Gomologik xromatidalar orasidagi genetik material almashinuvi
Epistaz|Bir genning boshqa gen fenotipik ifodasiga ta’siri
Kodominantlik|Geterozigotada ikki allelning birday ifodalanishi
Genetik drift|Allel chastotasining tasodifiy o‘zgarishi
Tabiiy tanlanish|Irsiy xususiyatlar bo‘yicha reproduktiv muvaffaqiyat farqlanishi
Osmos|Yarim o‘tkazuvchi membrana orqali suvning potensial gradienti bo‘ylab harakati
Faol transport|Energiya sarfi bilan moddaning gradientga qarshi ko‘chishi
Apoptoz|Dasturlangan hujayra o‘limi
Glikoliz|Glyukozaning sitoplazmada piruvatgacha parchalanishi
Krebs sikli|Asetil-KoA oksidlanishi bilan bog‘liq siklik reaksiyalar
Xemosintez|Noorganik modda oksidlanishidan olingan energiya bilan organik modda sintezi
Suksessiya|Ekologik jamoaning vaqt bo‘yicha almashinishi
Mutualizm|Ikki tur uchun ham foydali munosabat
Bottleneck effekti|Populyatsiya keskin kamayishi tufayli genetik xilma-xillik yo‘qolishi
Homeostaz|Ichki muhitning nisbiy barqarorligini saqlash`,
'geografiya':`Kontinental iqlim|Dengiz ta’siri zaif, yillik harorat amplitudasi katta iqlim
Musson|Fasllarga qarab yo‘nalishini o‘zgartiradigan keng ko‘lamli shamol
Passat|Subtropik yuqori bosimdan ekvator tomonga esuvchi barqaror shamol
Koriolis effekti|Yer aylanishi sabab harakat trayektoriyasining og‘ishi
Orografik yog‘in|Havo tog‘ yonbag‘ridan ko‘tarilib sovishi natijasidagi yog‘in
Karst|Eruvchan tog‘ jinslarida suv ta’sirida hosil bo‘ladigan relyef
Morena|Muzlik tashigan va yotqizgan jinslar to‘plami
Drenaj havzasi|Bir daryo tizimiga suv yig‘iladigan hudud
Demografik o‘tish|Tug‘ilish va o‘limning yuqori darajadan past darajaga o‘tishi
Urbanizatsiya|Shahar aholisi ulushi va shahar turmush tarzining ortishi
Aglomeratsiya|O‘zaro bog‘langan shahar va atrof aholi punktlari majmuasi
Suburbanizatsiya|Shahar faoliyati va aholining shahar chetiga ko‘chishi
Kartografik proyeksiya|Yer sirtini tekislikda matematik aks ettirish usuli
GAT|Fazoviy ma’lumotlarni saqlash, tahlil va tasvirlash tizimi
Izogipsa|Xaritada balandligi bir xil nuqtalarni tutashtiruvchi chiziq
Izobara|Atmosfera bosimi bir xil nuqtalarni tutashtiruvchi chiziq
Albedo|Sirt qaytargan nurlanishning tushgan nurlanishga nisbati
Desertifikatsiya|Qurg‘oqchil hududlarning yer degradatsiyasi`,
'tarix':`Manbashunoslik|Tarixiy manbalarning kelib chiqishi va ishonchliligini o‘rganish
Tarixshunoslik|Tarixiy tadqiqot va talqinlarning rivojini o‘rganish
Xronologiya|Tarixiy hodisalarning vaqtini tartiblash va o‘rganish
Epigrafika|Qattiq materiallardagi qadimiy bitiklarni o‘rganish
Paleografiya|Qadimgi yozuv shakllari va qo‘lyozmalarni o‘rganish
Numizmatika|Tangalar va pul muomalasi tarixini o‘rganish
Arxeologiya|Moddiy yodgorlik orqali o‘tmishni o‘rganish
Birlamchi manba|O‘rganilayotgan hodisa davrida yoki ishtirokchi tomonidan yaratilgan manba
Ikkilamchi manba|Birlamchi dalillarni keyinroq tahlil qilgan asar
Vestfaliya sulhi|1648-yilda O‘ttiz yillik urushni yakunlagan bitimlar
Magna Carta|1215-yilda ingliz qirolining hokimiyatini cheklashga oid hujjat
Industrial inqilob|Qo‘l mehnatidan mexanizatsiyalashgan ishlab chiqarishga tarixiy o‘tish
Reformatsiya|XVI asrda G‘arbiy Yevropa xristianligidagi islohotlar harakati
Renessans|Yevropada antik merosga qiziqish qayta kuchaygan madaniy davr
Jadidchilik|Markaziy Osiyoda yangi usul ta’limi va jamiyatni yangilash harakati
Tanzimat|XIX asr Usmonli imperiyasidagi islohotlar davri
Dekolonizatsiya|Mustamlakalarning siyosiy mustaqillikka erishish jarayoni
Merkantilizm|Davlat boyligini savdo va qimmatbaho metall zaxirasi bilan bog‘lovchi tarixiy iqtisodiy qarash`,
'informatika':`Vaqt murakkabligi|Kirish o‘lchamiga qarab algoritm amallar sonining o‘sishi
Binar qidiruv|Tartiblangan qidiruv sohasi har qadamda ikkiga bo‘linadigan usul
Rekursiya|Funksiyaning o‘ziga murojaat qilishi
Stek|Oxirgi kirgan element birinchi chiqadigan tuzilma
Navbat|Birinchi kirgan element birinchi chiqadigan tuzilma
Xesh jadval|Kalitni xesh funksiya orqali indekslovchi tuzilma
Birlamchi kalit|Jadval yozuvini yagona aniqlovchi atribut
Tashqi kalit|Boshqa jadval kalitiga murojaat qiluvchi atribut
Normalizatsiya|Ma’lumotlar bazasida takror va anomaliyalarni kamaytirish usuli
Tranzaksiya|Bir butun sifatida bajarilishi lozim bo‘lgan amallar ketma-ketligi
DNS|Domen nomlarini tarmoq manzillariga bog‘lovchi tizim
TLS|Tarmoq aloqasini shifrlangan va autentifikatsiyalangan qilish protokoli
Xeshlash|Kirishdan belgilangan uzunlikdagi bir yo‘nalishli qiymat hosil qilish
Asimmetrik shifrlash|Ochiq va yopiq kalit juftiga asoslangan kriptografiya
Boolean algebra|Mantiqiy qiymatlar ustidagi amallar algebrasi
Virtualizatsiya|Fizik resurslarni virtual muhitlarda taqdim etish
Versiya nazorati|Fayllar o‘zgarishlarining tarixini boshqarish
Sinov qamrovi|Testlar bajaradigan kod qismlarining ulushi`,
'musiqa':`Interval|Ikki tovush balandligi orasidagi masofa
Tonika|Ladning asosiy barqaror pog‘onasi
Dominanta|Tonikadan beshinchi pog‘ona va unga bog‘liq garmonik funksiya
Subdominanta|Tonikadan to‘rtinchi pog‘ona va unga bog‘liq garmonik funksiya
Modulyatsiya|Bir tonallikdan boshqasiga o‘tish
Sinkopa|Urg‘uning kuchsiz hissaga ko‘chishi
Poliritmiya|Bir vaqtda turli ritmik bo‘linishlarning qo‘llanishi
Ostinato|Qayta-qayta takrorlanadigan musiqiy shakl
Kanon|Bir ovoz kuyining boshqa ovozda vaqt siljishi bilan takrorlanishi
Fuga|Mavzuning ovozlar bo‘ylab kontrapunktik rivojlantirilishiga asoslangan shakl
Legato|Tovushlarni uzluksiz bog‘lab ijro qilish
Stakkato|Tovushlarni qisqa va ajratib ijro qilish
Kreshendo|Ovoz kuchining asta-sekin ortishi
Diminuendo|Ovoz kuchining asta-sekin kamayishi
Tembr|Tovushning o‘ziga xos rang-barang sifati
Repriza|Avvalgi musiqiy materialning shaklda qaytishi
Maqom|An’anaviy musiqa tizimida lad va kuy yo‘llari majmuasi
Shashmaqom|Olti maqomdan iborat mumtoz musiqiy majmua`,
'tasviriy-sanat':`Chiziqli perspektiva|Fazoviy chuqurlikni parallel chiziqlarning yo‘qolish nuqtasi orqali ko‘rsatish
Havo perspektivasi|Masofa ortishi bilan rang va kontrastning o‘zgarishi
Kompozitsiya|Tasvir unsurlarining maqsadli joylashuvi
Kontrast|Tasviriy elementlar o‘rtasidagi keskin farq
Nyuans|O‘xshash elementlar orasidagi nozik farq
Kolorit|Asarning umumiy rang munosabatlari tizimi
Ton|Rang yoki tasvirning yorug‘-qorong‘ilik darajasi
Siluet|Jismning kontur orqali umumlashtirilgan tasviri
Shtrix|Tus yoki hajm beruvchi ketma-ket chiziq
Grizayl|Asosan bitta rangning tuslari bilan tasvirlash
Akvarel|Suvda eriydigan shaffof bo‘yoq texnikasi
Guash|Qoplovchan suvli bo‘yoq
Freska|Nam suvoq ustiga rasm ishlash texnikasi
Litografiya|Tekis bosma yuzasida yog‘ va suvning o‘zaro itarilishiga asoslangan grafika
Relyef|Tekis fon yuzasidan bo‘rtib turgan haykaltaroshlik shakli
Natyurmort|Jonsiz buyumlar tasvirlangan janr
Portret|Inson qiyofasi va individual xususiyati tasviri
Plener|Ochiq havoda tabiatni bevosita kuzatib ishlash`,
'texnologiya':`Texnologik xarita|Mahsulot tayyorlash amallari, vositalari va nazoratini tartiblaydigan hujjat
Eskiz|Buyumning erkin qo‘l bilan bajarilgan dastlabki tasviri
Chizma masshtabi|Chizmadagi o‘lchamning haqiqiy o‘lchamga nisbati
Tolerans|O‘lchamning ruxsat etilgan chetlanish oralig‘i
Ergonomika|Ish joyi va vositalarni inson imkoniyatiga moslashtirish
Prototip|Mahsulotning sinov uchun dastlabki modeli
Iteratsiya|Natijani tahlil qilib loyihani ketma-ket takomillashtirish
Konstruksiya|Buyum qismlarining funksional tuzilishi
Kinematik zanjir|Harakat uzatuvchi o‘zaro bog‘liq bo‘g‘inlar tizimi
Ishqalanish|Kontakt sirtlarining nisbiy harakatiga qarshilik
Izolyator|Elektr tokini juda yomon o‘tkazadigan material
Kompozit|Turli xususiyatli komponentlar birlashgan material
Korroziya|Materialning muhit ta’sirida yemirilishi
Termoplast|Qizdirilganda yumshab, soviganda qotadigan polimer
Tikuv choklari|Mato detallarini ip bilan biriktirish shakllari
Resurs tejamkorlik|Bir xil natijaga kamroq material va energiya bilan erishish
Xatarni baholash|Ishdagi xavf ehtimoli va oqibatlarini aniqlash
Sifat nazorati|Natijaning belgilangan talabga muvofiqligini tekshirish`,
'jismoniy-tarbiya':`Aerob chidamlilik|Uzoq faoliyatda kisloroddan foydalanib energiya ta’minlash qobiliyati
Anaerob quvvat|Qisqa yuqori intensiv ishda kislorodsiz energiya tizimlari quvvati
Moslashuvchanlik|Bo‘g‘imning ruxsat etilgan harakat diapazoni
Koordinatsiya|Harakatlarni fazo va vaqt bo‘yicha muvofiqlashtirish
Muvozanat|Tana og‘irlik markazini tayanchga nisbatan nazorat qilish
Reaksiya vaqti|Signal va harakat boshlanishi orasidagi vaqt
Progressiv yuklama|Moslashuvga qarab mashq yukini asta oshirish
Individualizatsiya|Yuklamani ishtirokchi imkoniyatiga moslashtirish
Qizish|Asosiy faoliyatga fiziologik va ruhiy tayyorgarlik
Sovush|Yuqori yuklamadan keyin faollikni bosqichma-bosqich pasaytirish
Statik cho‘zilish|Mushakni bir holatda muayyan vaqt cho‘zib turish
Dinamik cho‘zilish|Nazoratli harakatlar bilan harakat amplitudasini tayyorlash
FITT|Chastota, intensivlik, vaqt va mashq turidan tuzilgan rejalash tamoyili
Motor ko‘nikma|Mashq orqali barqarorlashgan harakat bajarish qobiliyati
Sensor qayta aloqa|Harakatni sezgi ma’lumotlari asosida tuzatish
Harakat texnikasi|Vazifani samarali bajarishning muvofiqlashgan usuli
Fair play|Sportda halollik va raqibga hurmat tamoyili
Inkluziv mashg‘ulot|Har xil imkoniyatli o‘quvchilar uchun mos ishtirok sharoiti`,
'tarbiya':`Empatiya|Boshqa insonning his-tuyg‘u va holatini tushunishga intilish
Faol tinglash|Suhbatdosh fikrini diqqat bilan tinglab aniqlashtirish
Refleksiya|O‘z qarori va harakati sabablarini tahlil qilish
Axloqiy dilemma|Bir-biriga zid qadriyatlar orasida asosli tanlov vaziyati
Mediasavodxonlik|Axborotni tanqidiy tahlil qilish va tekshirish qobiliyati
Raqamli iz|Internetdagi faoliyat natijasida qoladigan ma’lumotlar
Fuqarolik mas’uliyati|Jamiyatdagi huquq va majburiyatlarga ongli yondashish
Bag‘rikenglik|Farqli qarash va madaniyat vakillariga hurmat
Assertiv muloqot|O‘z fikrini boshqalarni kamsitmasdan ifodalash
Mediatsiya|Neytral vositachi orqali nizoni hal etish
Ijtimoiy mas’uliyat|Harakatlarning jamiyatga ta’sirini hisobga olish
Qadriyat|Inson uchun ahamiyatli bo‘lgan e’tiqod yoki tamoyil
Ichki motivatsiya|Faoliyatning o‘zidan keladigan qiziqish
Hamkorlik|Umumiy maqsad uchun birgalikda ishlash
Metakognitsiya|O‘z fikrlash va o‘rganish jarayonini anglash
Tanqidiy fikrlash|Dalillar asosida xulosani tekshirish va baholash
Stereotip|Guruh haqida haddan tashqari umumlashgan tasavvur
Restorativ yondashuv|Zararni tan olish va munosabatni tiklashga yo‘naltirilgan nizo yechimi`,
'mtt-tarbiyachi':`Erkin o‘yin|Bola tashabbusi va tanlovi asosida kechadigan faoliyat
Syujetli-rolli o‘yin|Bola ijtimoiy rollarni tasavvuriy vaziyatda sinab ko‘radigan o‘yin
Konstruktiv o‘yin|Buyum va materiallardan shakl yoki tuzilma yaratish
Sensor rivojlanish|Sezgilar orqali farqlash va idrokni rivojlantirish
Mayda motorika|Qo‘l va barmoq kichik mushaklarining muvofiqlashgan harakati
Yirik motorika|Tana yirik mushaklari yordamida bajariladigan harakatlar
Fonematik idrok|Nutq tovushlarini farqlash qobiliyati
Dialogik nutq|Navbatma-navbat fikr almashishga asoslangan nutq
Monologik nutq|Bir kishining izchil mustaqil nutqi
Miqdoriy tasavvur|Predmet soni va miqdori munosabatlarini tushunish
Fazoviy tasavvur|Joylashuv va yo‘nalish munosabatlarini anglash
Ijtimoiy-emotsional rivojlanish|Hislarni anglash va boshqalar bilan munosabat qurish
Kuzatuv protokoli|Bolaning faoliyati haqidagi tizimli dalillar qaydi
Individual yondashuv|Faoliyatni bolaning ehtiyoj va rivojlanishiga moslashtirish
Inkluziv muhit|Turli ehtiyojli bolalarning teng ishtirokini ta’minlovchi sharoit
Rivojlantiruvchi markaz|Mustaqil tanlash va faol o‘rganishga xizmat qiladigan tashkil etilgan makon
O‘tish rutinalari|Bir faoliyatdan boshqasiga xavfsiz va tushunarli o‘tish odatlari
Oila bilan hamkorlik|Bola rivoji uchun pedagog va ota-ona muntazam axborot almashinuvi`,
'mtt-logoped':`Artikulyatsiya|Nutq tovushlarini hosil qilishda nutq a’zolari harakati
Fonematik eshitish|Til tovush birliklarini farqlash qobiliyati
Dislaliya|Eshitish va nutq apparati innervatsiyasi saqlanganda tovush talaffuzining buzilishi
Dizartriya|Nutq mushaklari boshqaruvi buzilishi bilan bog‘liq talaffuz muammosi
Alaliya|Erta rivojlanishda nutq shakllanishining jiddiy buzilishi
Afaziya|Oldin shakllangan til funksiyasining miya shikastidan keyin buzilishi
Duduqlanish|Nutq ravonligi va ritmining buzilishi
Rinolaliya|Rezonans va artikulyatsiyaning burun-og‘iz tuzilishi bilan bog‘liq buzilishi
Disleksiya|So‘zlarni aniq va ravon o‘qishning barqaror qiyinchiligi
Disgrafiya|Yozuv ko‘nikmasining o‘ziga xos barqaror qiyinchiligi
Ekspressiv nutq|Fikrni so‘z va gap bilan ifodalash qobiliyati
Retseptiv nutq|Eshitilgan til mazmunini tushunish qobiliyati
Minimal juftlik|Faqat bir fonema bilan farqlanadigan so‘zlar jufti
Artikulyatsion gimnastika|Nutq a’zolarining muvofiqlashgan harakatiga yo‘naltirilgan mashqlar
Avtomatlashtirish|O‘rganilgan tovushni turli nutq vaziyatlarida barqaror qo‘llash
Differensiallash|O‘xshash tovushlarni eshitish va talaffuzda ajratish
Augmentativ kommunikatsiya|Mavjud nutqni qo‘llab-quvvatlovchi qo‘shimcha muloqot vositalari
Anamnez|Rivojlanish va muammo tarixiga oid yig‘ilgan ma’lumot`,
'mtt-psixolog':`Bog‘lanish|Bola va g‘amxo‘r shaxs o‘rtasidagi emotsional aloqa
Birgalikdagi e’tibor|Ikki insonning bitta obyektga umumiy e’tibor qaratishi
O‘zini boshqarish|His, diqqat va xatti-harakatni moslashtirish qobiliyati
Ijro funksiyalari|Maqsadga yo‘naltirilgan rejalash, nazorat va moslashuv jarayonlari
Ishchi xotira|Ma’lumotni vaqtincha saqlab, qayta ishlash imkoniyati
Inhibitsiya|Impulsiv javobni to‘xtatish yoki kechiktirish qobiliyati
Kognitiv moslashuvchanlik|Vazifa va qoidalar o‘zgarganda fikrlash usulini almashtirish
Yaqin rivojlanish zonasi|Mustaqil va yordam bilan bajariladigan vazifalar orasidagi tafovut
Skaffolding|O‘rganish davomida yordamni bosqichma-bosqich kamaytirish
O‘yin terapiyasi|Malakali mutaxassis tomonidan o‘yin orqali psixologik yordam ko‘rsatish
Proyektiv usul|Noaniq vazifalarga javob orqali psixologik faraz shakllantirish usuli
Skrining|Ehtimoliy rivojlanish ehtiyojini dastlabki aniqlash
Standartlashtirish|Baholashni bir xil tartib va sharoitda o‘tkazish
Validlik|Usul o‘lchashi lozim bo‘lgan xususiyatni o‘lchash darajasi
Reliabellik|O‘lchov natijalarining barqarorligi
Konfidentsiallik|Shaxsiy ma’lumotni ruxsatsiz oshkor qilmaslik
Ijobiy mustahkamlash|Kerakli xatti-harakatdan keyin uni kuchaytiruvchi oqibat berish
Sensor ortiqcha yuklanish|Sezgi qo‘zg‘atuvchilari bolaning ishlov berish imkonidan oshib ketishi`
}

export type AttestationPart='specialty'|'standard'|'skill'
type Part=AttestationPart
export const ATTESTATION_PART_LABELS:Record<AttestationPart,string>={specialty:'Mutaxassislik',standard:'Kasb standarti',skill:'Pedagogik mahorat'}
export function isAttestationPart(value:unknown):value is AttestationPart{return value==='specialty'||value==='standard'||value==='skill'}
type AttQuestion=Question & {part:Part}
function q(id:string,text:string,options:string[],answer:number,explanation:string,part:Part='specialty'):AttQuestion{
 return {id,question:text,options,answer,explanation,level:part==='skill'?'case':'medium',topicId:'attestation-'+part,part}
}
const extraMath=[
 q('math-extra-1','f(x)=x³−3x funksiyaning lokal maksimum nuqtasi qaysi x qiymatda?', ['−1','1','0','3'],0,'f′(x)=3x²−3. x=−1 da hosila musbatdan manfiyga o‘tadi.'),
 q('math-extra-2','Tasodifiy hodisalarning P(A)=0,4, P(B)=0,5 va ular mustaqil. P(A∩B) nechaga teng?', ['0,20','0,90','0,10','0,45'],0,'Mustaqil hodisalarda ehtimollar ko‘paytiriladi.'),
 q('math-extra-3','Matritsaning determinantini toping: birinchi qator 2, 5; ikkinchi qator 3, 4.', ['−7','7','23','−23'],0,'2·4−5·3=−7.'),
 q('math-extra-4','∫₀² (3x²+1) dx qiymati?', ['10','8','12','14'],0,'Boshlang‘ich funksiya x³+x; 2³+2=10.'),
 q('math-extra-5','Geometrik progressiyaning birinchi hadi 12, maxraji 1/3. Cheksiz yig‘indi?', ['18','16','9','24'],0,'|r|<1 bo‘lganda S=a₁/(1−r)=18.')
]
const mttMusicExtras=`Ritmik aks-sado|Pedagog bergan ritmni bola qayta ijro etadigan mashq
Musiqiy harakat|Tovush, temp va kayfiyatni tana harakati bilan ifodalash
Tinglash o‘yini|Tovushlar yoki cholg‘ularni quloq orqali farqlash mashqi
Bolalar improvizatsiyasi|Bolaning o‘z ritm yoki kuy g‘oyasini erkin sinashi
Temp|Musiqaning ijro tezligi
Tovush balandligi|Tovush tebranish chastotasi bilan bog‘liq eshitish xususiyati`
const mttSportExtras=`Harakatli o‘yin|Qoidali yoki erkin jismoniy harakat orqali o‘rganish
Tayanch maydoni|Tananing muvozanatini ushlab turuvchi tayanch yuzasi
Lokomotor harakat|Tananing fazoda bir joydan boshqasiga ko‘chishi
Predmet bilan harakat|To‘p yoki boshqa vositani boshqarishga oid harakat
Muvofiqlashtiruvchi yo‘lak|Muvozanat va yo‘nalishni sinab ko‘rishga mo‘ljallangan xavfsiz yo‘l
Faol dam olish|Yengil harakat bilan tiklanish va kun tartibini boyitish`
function termBank(id:string,data:string):AttQuestion[]{
 const pairs=data.split('\n').filter(Boolean).map(s=>s.split('|'))
 return [false,true].flatMap(reverse=>pairs.map(([term,def],i)=>{
  const other=[1,5,9].map(n=>pairs[(i+n)%pairs.length])
  const options=[reverse?def:term,...other.map(x=>x[reverse?1:0])]
  return q(id+'-term-'+i+'-'+Number(reverse),reverse?'“'+term+'” tushunchasiga mos izohni tanlang.':def+' — qaysi tushuncha?',options,0,term+' — '+def+'.')
 }))
}
function normalizeMath():AttQuestion[]{
 return Object.values(MATH_ATTESTATION_LEVELS).flat().map((item,i)=>{
  const raw=item as Question & {text?:string}
  return q('att-math-'+i,raw.question??raw.text??'',raw.options,raw.answer,raw.explanation)
 }).filter(x=>x.question&&x.options.length===4)
}
function specialty(id:string):AttQuestion[]{
 if(id==='matematika')return [...normalizeMath(),...extraMath,...GROUP_MATH_BANK[11].map(x=>({...x,id:'att-upper-'+x.id,part:'specialty' as const}))]
 if(id==='ingliz-tili')return [18,19].flatMap(k=>(GROUP_ENGLISH_BANK[k]??[]).map(x=>({...x,id:'att-'+x.id,part:'specialty' as const})))
 if(id==='mtt-musiqa')return termBank(id,mttMusicExtras+'\n'+FACTS.musiqa)
 if(id==='mtt-jismoniy')return termBank(id,mttSportExtras+'\n'+FACTS['jismoniy-tarbiya'])
 return FACTS[id]?termBank(id,FACTS[id]):[]
}
// Original professional-standard and pedagogical case questions, not copied from a test.
const SCHOOL_STANDARD=[
 ['O‘qituvchi dars maqsadini belgilashda nimani asos qilib oladi?','O‘quv dasturi va kutilayotgan o‘lchanadigan natijani','Faqat mavjud darslik sahifalarini','Faqat nazorat ishi sanasini','Faqat eng faol o‘quvchilarning taklifini'],
 ['O‘quvchining baholash natijasini ota-onaga qanday yetkazish maqsadga muvofiq?','Shaxsiy muloqotda dalil va rivojlanish tavsiyasi bilan','Sinf chatida barcha bolalar natijasini taqqoslab','Faqat umumiy reytingni yuborib','Faqat past natijani qayd qilib'],
 ['O‘qituvchining kasbiy rivojlanish rejasi nimaga asoslanishi kerak?','O‘z faoliyatini tahlil qilish va aniqlangan ehtiyojlarga','Faqat sertifikatlar soniga','Faqat boshqa ustoz rejasini ko‘chirishga','Faqat bir martalik tashriflarga'],
 ['Maxsus ta’lim ehtiyoji bo‘lgan o‘quvchi uchun qanday yondashuv to‘g‘ri?','Maqsadga mos kirish imkoniyati va topshiriq shaklini moslashtirish','Uni barcha murakkab vazifalardan chetlatish','Faqat alohida joyga o‘tkazish','Baholash mezonini tushuntirmaslik'],
 ['Elektron resursdan foydalanganda o‘qituvchi avvalo nimani tekshiradi?','Manbaning ishonchliligi, foydalanish huquqi va mazmun mosligini','Faqat rangli dizaynni','Faqat fayl hajmini','Faqat reklama ko‘rinishini'],
 ['O‘quvchilar bilimida tizimli bo‘shliq kuzatilsa, qanday ish qilinadi?','Dalillarni tahlil qilib dars metodini o‘zgartirish va qayta tekshirish','Natijalarni qayd etib shu metodni o‘zgartirmaslik','O‘quvchilarni sinf bo‘yicha ajratib qo‘yish','Faqat yakuniy bahoni pasaytirish'],
 ['Sinfdagi kelishmovchilikda pedagogning birinchi vazifasi nima?','Xavfsizlikni ta’minlash va tomonlarni xolis tinglash','Darhol omma oldida aybdorni belgilash','Barcha o‘quvchilarni jamoaviy jazolash','Muammoni javobsiz qoldirish'],
 ['Baholashda manfaatlar to‘qnashuvi bo‘lsa, nima qilinadi?','Xolis mezon va shaffof tartibga rioya qilish, zarur bo‘lsa masalani bildirish','Shaxsiy tanish bo‘lgan o‘quvchini ustun qo‘yish','Mezonni natijadan keyin o‘zgartirish','Dalilsiz qaror chiqarish']
]
const MTT_STANDARD=[
 ['Tarbiyachi mashg‘ulotni rejalayotganda asosiy nimaga tayanadi?','Bolaning yosh xususiyati, rivojlanish ehtiyoji va maqsadga','Faqat ish daftari sahifalariga','Faqat ota-onalar kutgan tez natijaga','Faqat ko‘rgazma soniga'],
 ['Rivojlanish kuzatuvi qanday qayd etilishi kerak?','Aniq xatti-harakat va vaziyatga asoslangan xolis qayd bilan','Bola haqida umumiy yorliq bilan','Boshqa bolalar bilan doimiy taqqoslash bilan','Faqat bitta kunda olingan taassurot bilan'],
 ['Guruhdagi shaxsiy ma’lumotlar qanday himoyalanadi?','Faqat vakolatli shaxslar bilan zarur hajmda almashiladi','Ochiq chatda barcha fayllar tarqatiladi','Har bir bolaning tashxisi devorga yoziladi','Ma’lumotni cheklovsiz ulashish mumkin'],
 ['O‘yin maydonida xavf paydo bo‘lsa pedagog nima qiladi?','Xavfli faoliyatni to‘xtatib bolalarni xavfsiz joyga yo‘naltiradi','Mashg‘ulot yakunini kutadi','Faqat bolalarga ehtiyot bo‘lishni aytadi','Masalani bolalarning o‘ziga qoldiradi'],
 ['Bolaning individual ehtiyoji bo‘lsa qanday ish olib boriladi?','Oila va tegishli mutaxassis bilan kelishilgan mos faoliyat tashkil etiladi','Bolani barcha umumiy o‘yinlardan chiqariladi','Har bir faoliyatga bir xil shart qo‘yiladi','Faqat kamchilik haqida gapiriladi'],
 ['Rivojlantiruvchi material tanlashda nima ustuvor?','Xavfsizlik, yoshga moslik, bolaga tanlash va tadqiq imkoniyati','Faqat qimmat narx','Faqat bezakning ko‘pligi','Faqat murakkabligi'],
 ['Ota-ona bilan fikr almashishda nima asosiy?','Bola rivojiga oid aniq kuzatuv, yutuq va keyingi tavsiya','Boshqa oila bilan solishtirish','Mutaxassis bo‘lmasdan tashxis qo‘yish','Faqat salbiy holatlarni sanash'],
 ['Pedagogning kasbiy chegarasi nimani talab qiladi?','O‘z vakolatida ishlash va zarur masalada malakali mutaxassisga yo‘naltirish','Har qanday tashxisni mustaqil qo‘yish','Bola uchun maxfiy ma’lumotni ommaga chiqarish','Ota-onani muhokamasiz qaror qabul qilishga majburlash']
]
const SCHOOL_SKILL=[
 ['Dars boshida 5 savollik tekshiruv ko‘pchilikda oldingi tushuncha noto‘g‘ri ekanini ko‘rsatdi. Eng samarali qadam?','Xatoni tahlil qilib qisqa qayta tushuntirish va yangi mashq bilan tekshirish','Rejadagi yangi mavzuga darhol o‘tish','Faqat eng yaxshi natijani e’lon qilish','Tekshiruvni bahosiz bekor qilish'],
 ['O‘quvchilar formulani yodlayapti, ammo masalaga tatbiq eta olmayapti. Qaysi metod foydaliroq?','Turli vaziyatlarda masala yechish va yechimni asoslash','Formulani yana o‘n marta ko‘chirish','Faqat javob kalitini ko‘rsatish','Masala ishlashni uyga butunlay qoldirish'],
 ['Guruh ishida bir o‘quvchi barcha vazifani bajarmoqda. O‘qituvchi nima qiladi?','A’zolarga aniq rollar va individual javobgarlik beradi','Faol o‘quvchini guruhdan chiqaradi','Guruh ishlarini doim bir kishiga topshiradi','Faqat yakuniy mahsulotga baho qo‘yadi'],
 ['Differensial topshiriqni tanlang.','Bir maqsad uchun murakkablik va yordam darajasi turlicha vazifalar','Har bir o‘quvchiga aynan bir xil yordam','Faqat kuchli o‘quvchiga yangi mavzu','Sust o‘quvchilarga faqat ko‘chirish'],
 ['O‘quvchi noto‘g‘ri javob berdi. Rivojlantiruvchi fikr-mulohaza qanday bo‘ladi?','Qaysi qadam to‘g‘ri, qaysi qadamni tuzatish kerakligini ko‘rsatish','Faqat xato deb yozish','Natijani boshqa o‘quvchi bilan solishtirish','Xatoni e’tiborsiz qoldirish'],
 ['Loyiha asosida o‘qitishdagi muhim belgi qaysi?','Haqiqiy muammo, izlanish va dalilga asoslangan mahsulot','O‘qituvchi tayyor mahsulotni hamma uchun beradi','Faqat bir xil ko‘chirma tayyorlanadi','Faqat bezak sifati baholanadi'],
 ['Rubrika nimani yaxshilaydi?','Natijani mezon va darajalar orqali shaffof baholashni','O‘quvchilarni tasodifiy guruhlashni','Bahoni tushuntirmasdan berishni','Faqat test vaqtini uzaytirishni'],
 ['Internetdagi da’vo tekshirilmagan. O‘quvchilarning tanqidiy fikrlashi qanday rivojlantiriladi?','Bir nechta mustaqil manba va dalilni solishtirishni so‘rash','Da’voni takrorlashga buyruq berish','Faqat birinchi qidiruv natijasini qabul qilish','Muhokamani taqiqlash'],
 ['Darsdan chiqish bileti (exit ticket) qanday vazifani bajaradi?','Dars yakunida tushunishni aniqlab keyingi darsni rejalash','Yakunda o‘quvchilarni faqat baho bo‘yicha saralash','Butun chorak bilimini bitta topshiriqda aniqlash','Uy vazifasini almashtirmasdan nusxalash'],
 ['O‘quvchilar yangi ko‘nikmada qiynalayapti. Skaffolding qanday ishlaydi?','Namuna va tayanch berib, yordamni o‘zlashtirishga qarab kamaytirish','Barcha javobni doim yozib berish','Yordamni butunlay rad etish','Maqsadni tushuntirmasdan topshiriqni murakkablashtirish'],
 ['Mustaqil o‘rganishni rivojlantiruvchi savol qaysi?','Qaysi usul yordam berdi va keyingi safar nimani o‘zgartirasan?','Nega boshqalar kabi tez emassan?','Faqat qaysi bahoni olding?','Javobni nega aynan ko‘chirmading?'],
 ['Bir topshiriq turli madaniy tajribaga ega sinfda qiyin tushunildi. Nima qilinadi?','Mazmun maqsadini saqlab, kontekst va misollarni tushunarli moslashtirish','Barcha farqlarni e’tiborsiz qoldirish','Faqat bitta oilaviy tajribani mezon qilish','Qiyinchilikni iste’dod yetishmasligi deb baholash']
]
const MTT_SKILL=[
 ['Bola qurilish markazida minorasi yiqilgach xafa bo‘ldi. Tarbiyachi qanday yordam beradi?','Hisini tan olib, mustaqil qayta sinash uchun savol va material taklif qiladi','Minorani uning o‘rniga qurib beradi','O‘yinni to‘xtatib jazolaydi','Boshqa bolalar bilan solishtiradi'],
 ['Ikki bola bir o‘yinchoq uchun tortishmoqda. Eng maqbul usul?','Hislarini nomlashga, navbat va muqobil yechim topishga ko‘maklashish','O‘yinchoqni darhol biriga berish','Ikkalasini ham hamma o‘yindan chiqarish','Muammoni ko‘rmagandek bo‘lish'],
 ['Bola yangi so‘zni ishlata olmayapti. Nutqni rivojlantiruvchi harakat?','So‘zni mazmunli o‘yin va dialoglarda namuna qilib takrorlash','So‘zni yuz marta majburan qaytarish','Boshqalarning oldida xato deb ta’kidlash','U bilan gaplashishni kamaytirish'],
 ['Bolalar barglarni turli belgiga ko‘ra ajratmoqda. Pedagog qaysi savolni beradi?','Nega shunday guruhladingiz, boshqacha qanday ajratish mumkin?','Faqat mening bilimimga mos taxlang','Eng kichik bargni faqat ajrating','Javobni eslab qoling, izohlash shart emas'],
 ['Qo‘l harakatlari qiyin bo‘lgan bola rasm markaziga qo‘shilmoqchi. Nima qilinadi?','Qulay ushlanadigan asbob va muqobil material taklif qilinadi','Undan mashg‘ulotni kuzatishgina so‘raladi','Hammaga bir xil nozik qalam majburlanadi','Bolaning rasmini tarbiyachi tayyorlaydi'],
 ['Kun tartibi almashganda bolalar bezovtalanadi. Qanday yordam beriladi?','Oldindan qisqa ogohlantirish va ko‘rgazmali ketma-ketlik berish','To‘satdan o‘yinlarni yig‘ib olish','Barchadan darhol jim turishni talab qilish','Hamma o‘tishlarni bekor qilish'],
 ['Bola sonlarni ayta oladi, ammo narsalarni sanaganda chalkashadi. Qaysi mashq mos?','Har bir buyumga bir son so‘zini moslab sanash','Faqat raqamlarni yodlash','Ko‘p raqamlarni ko‘chirish','Faqat son nomlarini tez aytish'],
 ['Ritm o‘yinida ba’zi bolalar tez ritmga ergasha olmayapti. Nima qilish kerak?','Ritmni sekinlashtirib, ko‘rgazmali zarba va takror orqali yordam berish','Ularni o‘yindan chiqarish','Ritm tezligini yanada oshirish','Faqat bitta bolaga ijro berish'],
 ['Bola yangi guruhga moslashishda qiynalmoqda. Nima foydaliroq?','Barqaror kundalik tartib, tanish kattalar va oila bilan kelishilgan o‘tish','Majburiy ajratish va hislarni e’tiborsiz qoldirish','Bolaning xavotirini boshqa bolalar oldida muhokama qilish','Birdan barcha yangi faoliyatga majburlash'],
 ['Tarbiyachi haftalik kuzatuvda bola ishtiroki ortayotganini ko‘rdi. Keyingi qadam?','Dalillarni saqlab yangi mos rivojlanish maqsadini belgilash','Kuzatuvni butunlay to‘xtatish','Faqat yutuq yorlig‘ini berish','Boshqa bolalar natijasi bilan tartiblash'],
 ['Harakatli o‘yinda bolalar qobiliyati har xil. Pedagog qanday rejalaydi?','Xavfsiz bir necha murakkablik darajasi va tanlash imkonini beradi','Barcha boladan bir xil tezlik talab qiladi','Eng tezlarni tanlab boshqalarni kutdiradi','Natijaga ko‘ra omma oldida tanqid qiladi'],
 ['Ertak o‘qilgach bola voqeani boshqa yakun bilan aytadi. Pedagog nima qiladi?','Asl matn bilan farqni muhokama qilib ijodiy fikrini rag‘batlantiradi','Ijodiy javobni noto‘g‘ri deb to‘xtatadi','Faqat yodlangan jumlani talab qiladi','Bola javobini boshqa bola nomidan aytadi']
]
function caseBank(area:'school'|'preschool',part:'standard'|'skill'){
 const list=area==='school'?(part==='standard'?SCHOOL_STANDARD:SCHOOL_SKILL):(part==='standard'?MTT_STANDARD:MTT_SKILL)
 return list.map(([stem,correct,...wrong],i)=>q(area+'-'+part+'-'+i,stem,[correct,...wrong],0,'Maqbul yondashuv: '+correct+'.',part))
}
function shuffle<T>(list:readonly T[]):T[]{const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const attestationCache=new Map<string,AttQuestion[]>()
export function attestationBank(id:string):AttQuestion[]{
 const t=attestationTrack(id);if(!t)return []
 const existing=attestationCache.get(id);if(existing)return existing
 const parts:[Part,Question[],number][]=[['specialty',specialty(id),210],['standard',caseBank(t.area,'standard'),30],['skill',caseBank(t.area,'skill'),60]]
 const bank=parts.flatMap(([part,items,target])=>expandBank(items,id+'-'+part,target).map(x=>({...x,id:id+'-'+part+'-'+x.id,part})))
 for(const part of ['standard','skill'] as const){const cases=ATTESTATION_SCENARIOS[t.area][part];cases.forEach(([stem,correct,...wrong],i)=>bank.push(q(id+'-'+part+'-scenario-v1-'+i,stem,[correct,...wrong],0,'Maqbul yondashuv: '+correct+'.',part)))}
 if(id==='mtt-tarbiyachi'){
  const norm=(s:string)=>s.toLowerCase().replace(/[’‘ʻʼ']/g,"'").replace(/\s+/g,' ').trim()
  const seen=new Set(bank.map(item=>norm(item.question)))
  MTT_PDF_GROUPS.forEach(group=>group.rows.forEach(([n,stem,...rest])=>{
   const options=rest.slice(0,4) as string[],answer=Number(rest[4])
   if(answer<0||answer>3||options.length!==4||new Set(options).size!==4||seen.has(norm(stem)))return
   seen.add(norm(stem));bank.push(q('mtt-tarbiyachi-pdf-'+group.id+'-'+n,stem,options,answer,'Taqdim etilgan qo‘llanma kaliti: '+options[answer]+'. Manba: '+group.source+'. Rasmiy imtihon kaliti emas.',group.part))
  }))
  MTT_UPLOADED_BANK.forEach(([stem,...options],i)=>{
   const answer='ABCD'.indexOf(MTT_UPLOADED_KEY[i]??'-')
   if(answer<0||options.length!==4||new Set(options).size!==4||seen.has(norm(stem)))return
   seen.add(norm(stem));bank.push(q('mtt-tarbiyachi-uploaded-'+(i+1),stem,options,answer,'Mashq uchun AI yordamida tuzilgan javob kaliti: '+options[answer]+'. Rasmiy javob kaliti emas.'))
  })
 }
 attestationCache.set(id,bank);return bank
}
export function createAttestationQuestions(id:string,size:30|50=30,part?:AttestationPart|null):AttQuestion[]{
 const t=attestationTrack(id);if(!t)return []
 const bank=attestationBank(id),spec=shuffle(bank.filter(q=>q.part==='specialty')),standard=shuffle(bank.filter(q=>q.part==='standard')),skill=shuffle(bank.filter(q=>q.part==='skill'))
 if(part&&(!isAttestationPart(part)||size!==30))return []
 const [a,b,c]=part?part==='specialty'?[30,0,0]:part==='standard'?[0,30,0]:[0,0,30]:size===50?[35,5,10]:[21,3,6]
 if(spec.length<a||standard.length<b||skill.length<c)return []
 // keep stages explicit; shuffle the variant options for every attempt
 const uploaded=spec.filter(q=>(q.id.startsWith('mtt-tarbiyachi-uploaded-')||q.id.startsWith('mtt-tarbiyachi-pdf-'))),original=spec.filter(q=>!(q.id.startsWith('mtt-tarbiyachi-uploaded-')||q.id.startsWith('mtt-tarbiyachi-pdf-')))
 const take=id==='mtt-tarbiyachi'&&uploaded.length&&original.length?Math.min(uploaded.length,Math.floor(a/2)):0
 const specialtySelection=take?shuffle([...uploaded.slice(0,take),...original.slice(0,a-take)]):spec.slice(0,a)
 return [...specialtySelection,...standard.slice(0,b),...skill.slice(0,c)].map(item=>{
  const options=shuffle(item.options.map((text,index)=>({text,index})))
  return {...item,options:options.map(o=>o.text),answer:options.findIndex(o=>o.index===item.answer)}
 })
}
