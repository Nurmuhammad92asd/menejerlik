// Original rotating announcements; all statements describe existing features.
export const DAILY_ANNOUNCEMENTS = [
  ['🏆 Bepul jonli test musobaqasi','Sinfingiz yoki jamoangiz bilan bilim bellashuvini boshlang. 30 ta savol, har biriga 60 soniya, yakunda reyting va g‘oliblar.'],
  ['➗ Matematika bilim sinovi','1–11-sinflar uchun sinfga mos matematika va mantiqiy mashqlar. Guruhda kerakli sinfni tanlab musobaqa tashkil qiling.'],
  ['👩‍🏫 Ustozlar uchun attestatsiya','O‘qituvchilar uchun fanlar kesimida toifaga tayyorlov mashqlari. Hamkasblaringiz bilan bepul testlarda qatnashing.'],
  ['🎓 Maktab direktorlari uchun sinov','Maktab boshqaruvi va menejerlik yo‘nalishida bilimlaringizni tekshiring. Guruh admini tegishli yo‘nalishni tanlab jonli sinov boshlashi mumkin.'],
  ['🇬🇧 English Academy','Ingliz tili bo‘yicha o‘z darajangizga mos mashqlarni toping. Guruhda ingliz tili musobaqasini tashkil qiling.'],
  ['🧸 Maktabgacha ta’lim','Bog‘cha rahbarlari va pedagoglari uchun tayyorlov testlari. Hamkasblaringiz bilan bilimlaringizni mustahkamlang.'],
  ['🛠 Texnikum yo‘nalishi','Texnikum rahbarlari uchun mavjud test mashqlarini sinab ko‘ring. Guruhda alohida yo‘nalish bo‘yicha bellashing.'],
  ['📚 Ona tili va adabiyot','Sinfga mos ona tili va adabiyot mashqlarini tanlang. Sinfdoshlaringiz bilan jonli test o‘tkazing.'],
  ['🧪 Tabiiy va aniq fanlar','Fizika, kimyo, biologiya va boshqa mavjud fanlardan sinfga mos testlarni tanlang. Bir nechta fan aralash musobaqa ham tashkil qilish mumkin.'],
  ['🌍 Tarix va geografiya','Tarix va geografiya fanlari bo‘yicha mashqlar orqali bilimlaringizni mustahkamlang. Guruhda tegishli sinf va fanni tanlang.'],
  ['💻 Informatika va texnologiya','O‘quvchilar uchun mavjud sinf va fan yo‘nalishlaridan foydalaning. Guruh admini test tanlab musobaqa boshlashi mumkin.'],
  ['🏅 Reytingda o‘z o‘rningizni biling','Jonli guruh testlarida qatnashing va guruhdagi yo‘nalish reytingini /reyting orqali ko‘ring.'],
  ['👥 Guruhingizni bilim maydoniga aylantiring','Botni sinf yoki pedagoglar guruhiga qo‘shing. Admin /start orqali test yo‘nalishini, sinf va fanlarni tanlaydi.'],
  ['🎯 Yangi bilim sinoviga tayyormisiz?','Mavjud banklardan 30 ta savollik sinovni tanlang. Shaxsiy mashqlar va bepul guruh musobaqalarida bilimlaringizni tekshiring.'],
] as const;
export function dailyAnnouncement(date:string) {
  const day=Math.floor(Date.parse(date+'T00:00:00Z')/86400000);
  const i=Number.isFinite(day)?((day%DAILY_ANNOUNCEMENTS.length)+DAILY_ANNOUNCEMENTS.length)%DAILY_ANNOUNCEMENTS.length:0;
  const [title,body]=DAILY_ANNOUNCEMENTS[i];
  return '<b>'+title+'</b>\n\n'+body+'\n\n✅ Ishtirok bepul.\n➕ Botni guruhga qo‘shing, administrator qiling va /start orqali jonli testni tanlang.';
}
export const ANNOUNCE_START_HOUR=10;
export const ANNOUNCE_END_HOUR=22;
export const ANNOUNCE_BATCH=16;
