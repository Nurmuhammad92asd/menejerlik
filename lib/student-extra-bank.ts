// Original age-band practice, not official Olympiad or PISA questions.
export type ExtraQuestion={id:string;question:string;options:string[];correct:number;explanation:string}
export type ExtraTrack='science'|'olympiad'
export const STUDENT_EXTRA_BANK: Record<ExtraTrack,Record<string,ExtraQuestion[]>>={
  "science": {
    "1–4": [
      {
        "id": "science-1–4-1",
        "question": "O‘simlikning qaysi qismi tuproqdan suv oladi?",
        "options": [
          "Ildiz",
          "Gul",
          "Barg",
          "Meva"
        ],
        "correct": 0,
        "explanation": "Ildiz suv va mineral moddalarni shimadi."
      },
      {
        "id": "science-1–4-2",
        "question": "Qaysi hayvon sutemizuvchi?",
        "options": [
          "Baliq",
          "Mushuk",
          "Kapalak",
          "Chumoli"
        ],
        "correct": 1,
        "explanation": "Mushuk bolalarini sut bilan boqadi."
      },
      {
        "id": "science-1–4-3",
        "question": "Suv muzlasa nima hosil bo‘ladi?",
        "options": [
          "Bug‘",
          "Tuz",
          "Muz",
          "Qum"
        ],
        "correct": 2,
        "explanation": "Suv soviganda qattiq holatga o‘tadi."
      },
      {
        "id": "science-1–4-4",
        "question": "Quyosh Yerga nima beradi?",
        "options": [
          "Faqat shamol",
          "Faqat yomg‘ir",
          "Tuproq",
          "Yorug‘lik va issiqlik"
        ],
        "correct": 3,
        "explanation": "Quyosh yorug‘lik va issiqlik manbai."
      },
      {
        "id": "science-1–4-5",
        "question": "Qaysi a’zo nafas olishda asosiy rol o‘ynaydi?",
        "options": [
          "O‘pka",
          "Oshqozon",
          "Quloq",
          "Tish"
        ],
        "correct": 0,
        "explanation": "O‘pka orqali kislorod almashinuvi sodir bo‘ladi."
      },
      {
        "id": "science-1–4-6",
        "question": "Odam qaysi a’zo bilan tovushni eshitadi?",
        "options": [
          "Burun",
          "Quloq",
          "Ko‘z",
          "Til"
        ],
        "correct": 1,
        "explanation": "Quloq tovush tebranishini sezadi."
      },
      {
        "id": "science-1–4-7",
        "question": "Magnit qaysi buyumni odatda tortadi?",
        "options": [
          "Yog‘och tayoq",
          "Qog‘oz",
          "Temir mix",
          "Shisha"
        ],
        "correct": 2,
        "explanation": "Temir ferromagnit modda."
      },
      {
        "id": "science-1–4-8",
        "question": "Yomg‘ir suvi qayerdan keladi?",
        "options": [
          "Tog‘ning ichidan",
          "Quyoshdan",
          "Oy yuzasidan",
          "Bulutdan"
        ],
        "correct": 3,
        "explanation": "Bulutdagi suv tomchilari kattalashib yerga tushadi."
      },
      {
        "id": "science-1–4-9",
        "question": "Qaysi odat suvni tejaydi?",
        "options": [
          "Tishni yuvayotganda jo‘mrakni yopish",
          "Jo‘mrakni ochiq qoldirish",
          "Suvni bekorga oqizish",
          "Har kuni hovlini suv bosguncha yuvish"
        ],
        "correct": 0,
        "explanation": "Kerak bo‘lmaganda suvni yopish isrofni kamaytiradi."
      },
      {
        "id": "science-1–4-10",
        "question": "Soyaning paydo bo‘lishiga nima sabab?",
        "options": [
          "Buyum tovush chiqaradi",
          "Buyum yorug‘likni to‘sadi",
          "Havo soviydi",
          "Suv muzlaydi"
        ],
        "correct": 1,
        "explanation": "Yorug‘lik to‘silganda ortida soya hosil bo‘ladi."
      }
    ],
    "5–7": [
      {
        "id": "science-5–7-1",
        "question": "Fotosintezda o‘simlik havodan qaysi gazni oladi?",
        "options": [
          "Karbonat angidrid",
          "Azot",
          "Vodorod",
          "Geliy"
        ],
        "correct": 0,
        "explanation": "Fotosintezda CO₂ va suvdan organik modda hosil bo‘ladi."
      },
      {
        "id": "science-5–7-2",
        "question": "Jismning massasi 120 g, hajmi 40 sm³. Zichligi?",
        "options": [
          "4 g/sm³",
          "3 g/sm³",
          "80 g/sm³",
          "160 g/sm³"
        ],
        "correct": 1,
        "explanation": "Zichlik massa/hajm = 120/40 = 3."
      },
      {
        "id": "science-5–7-3",
        "question": "Qaysi hodisa kimyoviy o‘zgarish?",
        "options": [
          "Muz erishi",
          "Qog‘oz buklanishi",
          "Temir zanglashi",
          "Suv bug‘lanishi"
        ],
        "correct": 2,
        "explanation": "Zanglashda yangi modda hosil bo‘ladi."
      },
      {
        "id": "science-5–7-4",
        "question": "Elektr zanjirida kalit ochilsa lampochka nima qiladi?",
        "options": [
          "Yorqinlashadi",
          "Rangi o‘zgaradi",
          "Qizib portlaydi",
          "O‘chadi"
        ],
        "correct": 3,
        "explanation": "Ochiq zanjirda tok oqmaydi."
      },
      {
        "id": "science-5–7-5",
        "question": "Oziq zanjirida o‘simlik qanday rol o‘ynaydi?",
        "options": [
          "Ishlab chiqaruvchi",
          "Birlamchi iste’molchi",
          "Yirtqich",
          "Parchalovchi"
        ],
        "correct": 0,
        "explanation": "O‘simlik fotosintez orqali oziqa ishlab chiqaradi."
      },
      {
        "id": "science-5–7-6",
        "question": "Yerning o‘z o‘qi atrofida aylanishi nimani yuzaga keltiradi?",
        "options": [
          "Fasllarning yagona sababi",
          "Kun va tun",
          "Oy tutilishi doimiy ravishda",
          "Yil uzunligi"
        ],
        "correct": 1,
        "explanation": "Yerning aylanishi tufayli turli hududlar yoritiladi."
      },
      {
        "id": "science-5–7-7",
        "question": "Bir xil massadagi ikki metall bo‘lagi turli hajmga ega. Qaysi biri zichroq?",
        "options": [
          "Hajmi kattarog‘i",
          "Ikkisi doim bir xil",
          "Hajmi kichikrog‘i",
          "Zichlikni hajmdan topib bo‘lmaydi"
        ],
        "correct": 2,
        "explanation": "Bir xil massada kichik hajm katta zichlikni bildiradi."
      },
      {
        "id": "science-5–7-8",
        "question": "Haroratni o‘lchaydigan asbob?",
        "options": [
          "Barometr",
          "Dinamometr",
          "Kompas",
          "Termometr"
        ],
        "correct": 3,
        "explanation": "Termometr haroratni o‘lchaydi."
      },
      {
        "id": "science-5–7-9",
        "question": "Suvda tuz eriganda tuzni qayta ajratishning usuli?",
        "options": [
          "Suvni bug‘latish",
          "Faqat suzish",
          "Magnit ishlatish",
          "Sovuq shamol berish"
        ],
        "correct": 0,
        "explanation": "Suv bug‘lanadi, tuz esa qoladi."
      },
      {
        "id": "science-5–7-10",
        "question": "Tajriba natijasini ishonchli qilish uchun nima kerak?",
        "options": [
          "Faqat bir marta o‘lchash",
          "Tajriba sharoitini nazorat qilish va takrorlash",
          "Natijani taxmin qilish",
          "Noqulay natijani o‘chirish"
        ],
        "correct": 1,
        "explanation": "Nazorat va takrorlash tasodifiy xatoni kamaytiradi."
      }
    ],
    "8–11": [
      {
        "id": "science-8–11-1",
        "question": "Ohm qonuni bo‘yicha U=12 V, R=4 Ω. Tok kuchi?",
        "options": [
          "3 A",
          "48 A",
          "8 A",
          "0,33 A"
        ],
        "correct": 0,
        "explanation": "I=U/R=3 A."
      },
      {
        "id": "science-8–11-2",
        "question": "250 ml eritmada 0,5 mol modda bor. Molyar konsentratsiya?",
        "options": [
          "0,125 mol/l",
          "2 mol/l",
          "0,5 mol/l",
          "4 mol/l"
        ],
        "correct": 1,
        "explanation": "C=0,5/0,25=2 mol/l."
      },
      {
        "id": "science-8–11-3",
        "question": "Aa × Aa chatishtirilganda aa genotipi ehtimoli?",
        "options": [
          "50%",
          "75%",
          "25%",
          "100%"
        ],
        "correct": 2,
        "explanation": "Punnett jadvalida AA, Aa, Aa, aa hosil bo‘ladi."
      },
      {
        "id": "science-8–11-4",
        "question": "Jism 5 m/s dan 15 m/s gacha 2 s da tezlashdi. Tezlanish?",
        "options": [
          "10 m/s²",
          "20 m/s²",
          "2 m/s²",
          "5 m/s²"
        ],
        "correct": 3,
        "explanation": "a=(15−5)/2=5 m/s²."
      },
      {
        "id": "science-8–11-5",
        "question": "pH=3 eritma qanday muhit?",
        "options": [
          "Kislotali",
          "Neytral",
          "Ishqoriy",
          "Har doim tuzli"
        ],
        "correct": 0,
        "explanation": "pH 7 dan kichik bo‘lsa kislotali."
      },
      {
        "id": "science-8–11-6",
        "question": "Mitoxondriyaning asosiy vazifasi?",
        "options": [
          "DNKni yadrodan chiqarish",
          "ATP ishlab chiqarish",
          "Oqsilni tashqariga chiqarish",
          "Fotosintez qilish"
        ],
        "correct": 1,
        "explanation": "Mitoxondriya hujayra nafas olishida energiya hosil qiladi."
      },
      {
        "id": "science-8–11-7",
        "question": "Bir jinsli eritmadan suv bug‘lansa, erigan modda miqdori o‘zgarmasa konsentratsiya?",
        "options": [
          "Kamayadi",
          "Nol bo‘ladi",
          "Ortadi",
          "O‘zgarmaydi"
        ],
        "correct": 2,
        "explanation": "Erituvchi kamayadi, modda miqdori o‘zgarmaydi."
      },
      {
        "id": "science-8–11-8",
        "question": "10 N kuch jismni kuch yo‘nalishida 3 m siljitdi. Ish?",
        "options": [
          "13 J",
          "7 J",
          "3,3 J",
          "30 J"
        ],
        "correct": 3,
        "explanation": "A=Fs=30 J."
      },
      {
        "id": "science-8–11-9",
        "question": "Tadqiqotda ikki ko‘rsatkich birga o‘zgarsa, qanday xulosa ehtiyotkor?",
        "options": [
          "Bog‘liqlik aniqlangan, sabab uchun qo‘shimcha dalil kerak",
          "Biri ikkinchisiga sabab ekani isbotlangan",
          "Ikkalasi albatta bir xil",
          "Natija avtomatik noto‘g‘ri"
        ],
        "correct": 0,
        "explanation": "Korrelyatsiya sababiylikka teng emas."
      },
      {
        "id": "science-8–11-10",
        "question": "Ekotizimda biologik xilma-xillik kamayishi qanday xavf tug‘diradi?",
        "options": [
          "Har doim mahsuldorlik ortadi",
          "Barqarorlik pasayishi mumkin",
          "Barcha turlar darhol ko‘payadi",
          "Tabiiy muvozanatga ta’sir yo‘q"
        ],
        "correct": 1,
        "explanation": "Xilma-xillik ekotizimning o‘zgarishga chidamliligini oshirishi mumkin."
      }
    ]
  },
  "olympiad": {
    "1–4": [
      {
        "id": "olympiad-1–4-1",
        "question": "Savatdagi olmalardan 4 tasi olindi, 7 tasi qoldi. Dastlab nechta edi?",
        "options": [
          "11",
          "3",
          "10",
          "12"
        ],
        "correct": 0,
        "explanation": "4+7=11."
      },
      {
        "id": "olympiad-1–4-2",
        "question": "2, 5, 8, 11, ... keyingi son?",
        "options": [
          "13",
          "14",
          "15",
          "16"
        ],
        "correct": 1,
        "explanation": "Har safar 3 qo‘shiladi."
      },
      {
        "id": "olympiad-1–4-3",
        "question": "Uch bolaning har birida ikki juft qo‘lqop bor. Jami nechta qo‘lqop?",
        "options": [
          "6",
          "8",
          "12",
          "10"
        ],
        "correct": 2,
        "explanation": "3×2×2=12."
      },
      {
        "id": "olympiad-1–4-4",
        "question": "Bir oilada 2 aka-uka va ularning bitta umumiy singlisi bor. Jami nechta farzand?",
        "options": [
          "4",
          "5",
          "2",
          "3"
        ],
        "correct": 3,
        "explanation": "2 o‘g‘il va 1 qiz."
      },
      {
        "id": "olympiad-1–4-5",
        "question": "Soat 8:45. 30 daqiqadan keyin?",
        "options": [
          "9:15",
          "8:75",
          "9:05",
          "9:30"
        ],
        "correct": 0,
        "explanation": "15 daqiqa 9:00 gacha, yana 15 daqiqa."
      },
      {
        "id": "olympiad-1–4-6",
        "question": "Kvadratning perimetri 28 sm. Bir tomoni?",
        "options": [
          "14 sm",
          "7 sm",
          "4 sm",
          "8 sm"
        ],
        "correct": 1,
        "explanation": "28÷4=7."
      },
      {
        "id": "olympiad-1–4-7",
        "question": "5 ta katakka 1 dan 5 gacha sonlar bir martadan yozildi. Yig‘indisi?",
        "options": [
          "10",
          "20",
          "15",
          "25"
        ],
        "correct": 2,
        "explanation": "1+2+3+4+5=15."
      },
      {
        "id": "olympiad-1–4-8",
        "question": "Daraxtda 6 qush bor edi. 2 tasi uchdi, yana 3 ta keldi. Nechta bo‘ldi?",
        "options": [
          "5",
          "9",
          "11",
          "7"
        ],
        "correct": 3,
        "explanation": "6−2+3=7."
      },
      {
        "id": "olympiad-1–4-9",
        "question": "Bir sonni 2 ga ko‘paytirib 3 qo‘shsak 17 chiqdi. Son?",
        "options": [
          "7",
          "8",
          "6",
          "10"
        ],
        "correct": 0,
        "explanation": "(17−3)÷2=7."
      },
      {
        "id": "olympiad-1–4-10",
        "question": "Nozima navbatda oldidan 3, orqasidan 5 kishi bilan turibdi. Jami?",
        "options": [
          "8",
          "9",
          "7",
          "10"
        ],
        "correct": 1,
        "explanation": "3+1+5=9."
      }
    ],
    "5–7": [
      {
        "id": "olympiad-5–7-1",
        "question": "1 dan 30 gacha nechta son 3 va 5 ga bir vaqtda bo‘linadi?",
        "options": [
          "2",
          "3",
          "5",
          "6"
        ],
        "correct": 0,
        "explanation": "15 va 30 sonlari EKUK(3,5)=15 ga bo‘linadi."
      },
      {
        "id": "olympiad-5–7-2",
        "question": "5 ta turli kitobdan 2 tasini necha usulda tanlash mumkin?",
        "options": [
          "20",
          "10",
          "5",
          "25"
        ],
        "correct": 1,
        "explanation": "5×4/2=10."
      },
      {
        "id": "olympiad-5–7-3",
        "question": "Raqamlari yig‘indisi 9 bo‘lgan eng kichik ikki xonali son?",
        "options": [
          "27",
          "90",
          "18",
          "19"
        ],
        "correct": 2,
        "explanation": "O‘nlik 1 bo‘lsa birlik 8 bo‘ladi."
      },
      {
        "id": "olympiad-5–7-4",
        "question": "Bir sonning 40% i 28. Son?",
        "options": [
          "14",
          "56",
          "112",
          "70"
        ],
        "correct": 3,
        "explanation": "28/0,4=70."
      },
      {
        "id": "olympiad-5–7-5",
        "question": "5 do‘st bir-birlari bilan bir martadan qo‘l siqishsa, nechta salomlashuv?",
        "options": [
          "10",
          "20",
          "5",
          "15"
        ],
        "correct": 0,
        "explanation": "5×4/2=10."
      },
      {
        "id": "olympiad-5–7-6",
        "question": "To‘rtburchak yuzi 48, tomonlari butun va perimetri 28. Tomonlari?",
        "options": [
          "4 va 12",
          "6 va 8",
          "3 va 16",
          "2 va 24"
        ],
        "correct": 1,
        "explanation": "6×8=48 va 2(6+8)=28."
      },
      {
        "id": "olympiad-5–7-7",
        "question": "3 ta ketma-ket toq son yig‘indisi 39. O‘rtadagisi?",
        "options": [
          "11",
          "15",
          "13",
          "17"
        ],
        "correct": 2,
        "explanation": "O‘rtacha qiymat 39/3=13."
      },
      {
        "id": "olympiad-5–7-8",
        "question": "2 qizil, 3 ko‘k va 4 yashil shar bor. Har qanday holatda bir xil rangdan ikkita shar olish uchun eng kam nechta olish kerak?",
        "options": [
          "3",
          "5",
          "6",
          "4"
        ],
        "correct": 3,
        "explanation": "Uch xil rangdan bittadan chiqishi mumkin; to‘rtinchisi takrorlanadi."
      },
      {
        "id": "olympiad-5–7-9",
        "question": "To‘g‘ri burchakli uchburchakning ikki o‘tkir burchagi nisbati 2:3. Kichigi?",
        "options": [
          "36°",
          "30°",
          "45°",
          "54°"
        ],
        "correct": 0,
        "explanation": "90°×2/5=36°."
      },
      {
        "id": "olympiad-5–7-10",
        "question": "Ikki sonning yig‘indisi 36, farqi 8. Kattasi?",
        "options": [
          "18",
          "22",
          "20",
          "28"
        ],
        "correct": 1,
        "explanation": "(36+8)/2=22."
      }
    ],
    "8–11": [
      {
        "id": "olympiad-8–11-1",
        "question": "x+y=10 va xy=21 bo‘lsa x²+y² nechaga teng?",
        "options": [
          "58",
          "79",
          "100",
          "42"
        ],
        "correct": 0,
        "explanation": "(x+y)²−2xy=100−42=58."
      },
      {
        "id": "olympiad-8–11-2",
        "question": "1 dan 100 gacha 3 yoki 5 ga bo‘linadigan sonlar nechta?",
        "options": [
          "53",
          "47",
          "46",
          "40"
        ],
        "correct": 1,
        "explanation": "33+20−6=47."
      },
      {
        "id": "olympiad-8–11-3",
        "question": "n(n+1)=132 bo‘lsa musbat butun n?",
        "options": [
          "12",
          "10",
          "11",
          "13"
        ],
        "correct": 2,
        "explanation": "11×12=132."
      },
      {
        "id": "olympiad-8–11-4",
        "question": "a+b=7, a²+b²=29. ab?",
        "options": [
          "20",
          "7",
          "15",
          "10"
        ],
        "correct": 3,
        "explanation": "(49−29)/2=10."
      },
      {
        "id": "olympiad-8–11-5",
        "question": "Ikki tanga tashlandi. Kamida bittasi gerb tushish ehtimoli?",
        "options": [
          "3/4",
          "1/2",
          "1/4",
          "1"
        ],
        "correct": 0,
        "explanation": "Faqat ikkisi ham raqam chiqishi 1/4, qolganlari 3/4."
      },
      {
        "id": "olympiad-8–11-6",
        "question": "2ⁱ ning qiymatlari ketma-ketligi 2,4,8,... 2¹⁰ ni 3 ga bo‘lgandagi qoldiq?",
        "options": [
          "0",
          "1",
          "2",
          "3"
        ],
        "correct": 1,
        "explanation": "2≡−1 mod 3; juft daraja 1 qoldiq beradi."
      },
      {
        "id": "olympiad-8–11-7",
        "question": "Radiusi 5 bo‘lgan doiraga ichki chizilgan kvadratning yuzi?",
        "options": [
          "25",
          "100",
          "50",
          "75"
        ],
        "correct": 2,
        "explanation": "Diagonal 10, yuza d²/2=50."
      },
      {
        "id": "olympiad-8–11-8",
        "question": "8 kishidan rais va kotib necha usulda tanlanadi?",
        "options": [
          "28",
          "64",
          "16",
          "56"
        ],
        "correct": 3,
        "explanation": "Rais uchun 8, kotib uchun 7 tanlov."
      },
      {
        "id": "olympiad-8–11-9",
        "question": "a₁=3, d=4 arifmetik progressiyaning dastlabki 10 hadi yig‘indisi?",
        "options": [
          "210",
          "180",
          "390",
          "205"
        ],
        "correct": 0,
        "explanation": "S=10(3+39)/2=210."
      },
      {
        "id": "olympiad-8–11-10",
        "question": "Bir xil tezlikda ishlovchi A ishni 6 soatda, B 3 soatda tugatadi. Ikkalasi birga?",
        "options": [
          "3 soat",
          "2 soat",
          "4,5 soat",
          "9 soat"
        ],
        "correct": 1,
        "explanation": "Soatlik ish 1/6+1/3=1/2; jami 2 soat."
      }
    ]
  }
}
