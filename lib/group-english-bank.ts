import { expandBank, englishExpansion } from './bank-expansion'
import type { Question } from './quiz-data'

// Shared original practice bank; CEFR-oriented, not a formal level certification.
export const ENGLISH_LEVELS = [
  {
    "code": 12,
    "id": "foundation",
    "title": "Foundation",
    "audience": "Boshlang‘ich",
    "units": [
      {
        "title": "So‘zlar va sonlar",
        "guide": "Talaffuz va kundalik lug‘at: rang, son, oila, maktab. Masalan: red, three, mother."
      },
      {
        "title": "Birinchi gaplar",
        "guide": "I am, she is, they are; birlik va ko‘plik, a/an, in/on."
      },
      {
        "title": "Salomlashish va tushunish",
        "guide": "Ism, yosh, oddiy savol-javob: What's your name? My name is Ali."
      }
    ]
  },
  {
    "code": 13,
    "id": "pre-a1",
    "title": "Pre-A1",
    "audience": "Yosh o‘rganuvchilar",
    "units": [
      {
        "title": "Atrofimizdagi dunyo",
        "guide": "Tana a’zolari, kiyim, oziq-ovqat, fasllar va maktab."
      },
      {
        "title": "Oddiy tuzilmalar",
        "guide": "There is/are, can, my/her, this/these, present continuous."
      },
      {
        "title": "Kundalik muloqot",
        "guide": "Yordam so‘rash, ob-havo, vaqt, joy va oddiy e’lonlarni tushunish."
      }
    ]
  },
  {
    "code": 14,
    "id": "elementary",
    "title": "A1 Elementary",
    "audience": "Maktab va kundalik hayot",
    "units": [
      {
        "title": "Present simple va continuous",
        "guide": "He/she uchun -s; do/does; am/is/are + -ing; at/on/in."
      },
      {
        "title": "Kundalik lug‘at",
        "guide": "Kasblar, joylar, kiyimlar, buyumlar va kundalik odatlar."
      },
      {
        "title": "Oddiy suhbat va o‘qish",
        "guide": "Narx, yo‘l so‘rash, vaqt, oddiy matn va belgilar."
      }
    ]
  },
  {
    "code": 15,
    "id": "pre-intermediate",
    "title": "A2 Pre-Intermediate",
    "audience": "Kundalik vaziyatlar",
    "units": [
      {
        "title": "O‘tgan zamon va kelajak",
        "guide": "Past simple, past continuous, going to, comparatives, must va present perfect."
      },
      {
        "title": "Sayohat va kundalik so‘zlar",
        "guide": "Borrow/lend, book a room, recover, return ticket, phrasal verbs."
      },
      {
        "title": "Amaliy muloqot",
        "guide": "E’lon, taklif, uchrashuv, yo‘l va qisqa hikoyalarni tushunish."
      }
    ]
  },
  {
    "code": 16,
    "id": "intermediate",
    "title": "B1 Intermediate",
    "audience": "O‘smirlar va katta o‘rganuvchilar",
    "units": [
      {
        "title": "Mustaqil grammatika",
        "guide": "First/second conditionals, since/for, passive, reported speech, past perfect."
      },
      {
        "title": "Mustaqil lug‘at",
        "guide": "Phrasal verbs, collocations, bog‘lovchilar: make a decision, put off, due to."
      },
      {
        "title": "Matn va fikrni tushunish",
        "guide": "Sabab, shart, qarama-qarshilik va qisqa matndan xulosa chiqarish."
      }
    ]
  },
  {
    "code": 17,
    "id": "upper-intermediate",
    "title": "B2 Upper-Intermediate",
    "audience": "O‘smirlar va kattalar",
    "units": [
      {
        "title": "Murakkab grammatika",
        "guide": "Third conditional, inversion, passive reporting, wish, gerund va infinitive."
      },
      {
        "title": "Aniq fikr bildirish",
        "guide": "Collocations, phrasal verbs, akademik va kundalik so‘zlarning konteksti."
      },
      {
        "title": "Tahliliy o‘qish",
        "guide": "Contrast, qualification, implication, cheklov va muallif munosabati."
      }
    ]
  },
  {
    "code": 18,
    "id": "advanced",
    "title": "C1 Advanced",
    "audience": "Ilg‘or o‘rganuvchilar",
    "units": [
      {
        "title": "Ilg‘or grammatika",
        "guide": "Inverted conditionals, subjunctive, negative inversion, murakkab gaplar."
      },
      {
        "title": "Akademik va kasbiy lug‘at",
        "guide": "Tentative, implicit, exacerbate, consensus, discrepancy va ularning konteksti."
      },
      {
        "title": "Tanqidiy o‘qish",
        "guide": "Dalil, ehtiyotkor xulosa, shart va muallifning pozitsiyasini ajratish."
      }
    ]
  },
  {
    "code": 19,
    "id": "mastery",
    "title": "C2 Mastery",
    "audience": "Yuqori darajali o‘rganuvchilar",
    "units": [
      {
        "title": "Nozik grammatik tuzilmalar",
        "guide": "Scarcely...when, far from + -ing, not so much...as, concessive clauses."
      },
      {
        "title": "Ma’no va uslub nozikliklari",
        "guide": "Equivocal, specious, salient, stopgap, qualify; kontekst va registr."
      },
      {
        "title": "Murakkab talqin",
        "guide": "Yashirin qarama-qarshilik, mantiqiy xulosa, dalilning chegarasi va implikatsiya."
      }
    ]
  }
] as const
export function getEnglishLevel(code:number|null|undefined){return ENGLISH_LEVELS.find(level=>level.code===code)}
export const GROUP_ENGLISH_BANK: Record<number, Question[]> = {
  "12": [
    {
      "id": "english-12-01",
      "question": "'Olma' ingliz tilida nima?",
      "options": [
        "apple",
        "book",
        "chair",
        "milk"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: apple",
      "level": "easy",
      "topicId": "english-12-1"
    },
    {
      "id": "english-12-02",
      "question": "'Qizil' qaysi so‘z?",
      "options": [
        "blue",
        "green",
        "white",
        "red"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: red",
      "level": "easy",
      "topicId": "english-12-1"
    },
    {
      "id": "english-12-03",
      "question": "'Three' nechta?",
      "options": [
        "5",
        "2",
        "3",
        "8"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: 3",
      "level": "easy",
      "topicId": "english-12-1"
    },
    {
      "id": "english-12-04",
      "question": "Qaysi so‘z hayvon nomi?",
      "options": [
        "pen",
        "cat",
        "door",
        "table"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: cat",
      "level": "easy",
      "topicId": "english-12-1"
    },
    {
      "id": "english-12-05",
      "question": "'Good morning' qachon aytiladi?",
      "options": [
        "ertalab",
        "kechasi",
        "xayrlashganda",
        "tug‘ilgan kunda"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: ertalab",
      "level": "easy",
      "topicId": "english-12-1"
    },
    {
      "id": "english-12-06",
      "question": "'Thank you' nimani anglatadi?",
      "options": [
        "Salom",
        "Kechirasiz",
        "Xayr",
        "Rahmat"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: Rahmat",
      "level": "easy",
      "topicId": "english-12-1"
    },
    {
      "id": "english-12-07",
      "question": "'Mother' kim?",
      "options": [
        "ota",
        "aka",
        "ona",
        "opa"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: ona",
      "level": "easy",
      "topicId": "english-12-1"
    },
    {
      "id": "english-12-08",
      "question": "'Monday' qaysi kun?",
      "options": [
        "seshanba",
        "dushanba",
        "juma",
        "yakshanba"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: dushanba",
      "level": "easy",
      "topicId": "english-12-1"
    },
    {
      "id": "english-12-09",
      "question": "Qaysi so‘z ichimlik?",
      "options": [
        "water",
        "shoe",
        "desk",
        "bag"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: water",
      "level": "easy",
      "topicId": "english-12-1"
    },
    {
      "id": "english-12-10",
      "question": "'Big' so‘zining antonimi?",
      "options": [
        "long",
        "fast",
        "new",
        "small"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: small",
      "level": "easy",
      "topicId": "english-12-1"
    },
    {
      "id": "english-12-11",
      "question": "I ___ a pupil.",
      "options": [
        "is",
        "are",
        "am",
        "be"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: am",
      "level": "easy",
      "topicId": "english-12-2"
    },
    {
      "id": "english-12-12",
      "question": "She ___ my sister.",
      "options": [
        "am",
        "is",
        "are",
        "be"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: is",
      "level": "easy",
      "topicId": "english-12-2"
    },
    {
      "id": "english-12-13",
      "question": "They ___ friends.",
      "options": [
        "are",
        "am",
        "is",
        "be"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: are",
      "level": "easy",
      "topicId": "english-12-2"
    },
    {
      "id": "english-12-14",
      "question": "___ is my pencil. (Yaqindagi bitta qalam)",
      "options": [
        "These",
        "Those",
        "They",
        "This"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: This",
      "level": "easy",
      "topicId": "english-12-2"
    },
    {
      "id": "english-12-15",
      "question": "One book, two ___.",
      "options": [
        "book",
        "bookes",
        "books",
        "booking"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: books",
      "level": "easy",
      "topicId": "english-12-2"
    },
    {
      "id": "english-12-16",
      "question": "___ orange",
      "options": [
        "a",
        "an",
        "two",
        "many"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: an",
      "level": "easy",
      "topicId": "english-12-2"
    },
    {
      "id": "english-12-17",
      "question": "He ___ a ball.",
      "options": [
        "has",
        "have",
        "are",
        "am"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: has",
      "level": "easy",
      "topicId": "english-12-2"
    },
    {
      "id": "english-12-18",
      "question": "I ___ like milk. (Inkor)",
      "options": [
        "am not",
        "does not",
        "is not",
        "do not"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: do not",
      "level": "easy",
      "topicId": "english-12-2"
    },
    {
      "id": "english-12-19",
      "question": "Our teacher ___ English.",
      "options": [
        "speak",
        "speaking",
        "speaks",
        "spoken"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: speaks",
      "level": "easy",
      "topicId": "english-12-2"
    },
    {
      "id": "english-12-20",
      "question": "The cat is ___ the box. (Ichida)",
      "options": [
        "on",
        "in",
        "under",
        "behind"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: in",
      "level": "easy",
      "topicId": "english-12-2"
    },
    {
      "id": "english-12-21",
      "question": "“Hello! My name is Lily.” What is her name?",
      "options": [
        "Lily",
        "Tom",
        "Anna",
        "Ben"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: Lily",
      "level": "easy",
      "topicId": "english-12-3"
    },
    {
      "id": "english-12-22",
      "question": "“I am seven.” How old am I?",
      "options": [
        "6",
        "8",
        "9",
        "7"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: 7",
      "level": "easy",
      "topicId": "english-12-3"
    },
    {
      "id": "english-12-23",
      "question": "“Here is your book.” Eng mos javob?",
      "options": [
        "Good night.",
        "I am ten.",
        "Thank you.",
        "It's Monday."
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: Thank you.",
      "level": "easy",
      "topicId": "english-12-3"
    },
    {
      "id": "english-12-24",
      "question": "“What's your name?”",
      "options": [
        "I am fine.",
        "My name is Ali.",
        "Yes, it is.",
        "I like red."
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: My name is Ali.",
      "level": "easy",
      "topicId": "english-12-3"
    },
    {
      "id": "english-12-25",
      "question": "“Goodbye!”",
      "options": [
        "See you!",
        "Good morning!",
        "I am a pupil.",
        "It's a dog."
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: See you!",
      "level": "easy",
      "topicId": "english-12-3"
    },
    {
      "id": "english-12-26",
      "question": "“I have two pencils.” How many pencils?",
      "options": [
        "one",
        "three",
        "four",
        "two"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: two",
      "level": "easy",
      "topicId": "english-12-3"
    },
    {
      "id": "english-12-27",
      "question": "“Sam is at school.” Where is Sam?",
      "options": [
        "at home",
        "at the park",
        "at school",
        "at the shop"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: at school",
      "level": "easy",
      "topicId": "english-12-3"
    },
    {
      "id": "english-12-28",
      "question": "“Open your book.” Nima qilish kerak?",
      "options": [
        "kitobni yopish",
        "kitobni ochish",
        "qalamni olish",
        "eshikni ochish"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: kitobni ochish",
      "level": "easy",
      "topicId": "english-12-3"
    },
    {
      "id": "english-12-29",
      "question": "“The ball is blue.” What colour is the ball?",
      "options": [
        "blue",
        "red",
        "yellow",
        "black"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: blue",
      "level": "easy",
      "topicId": "english-12-3"
    },
    {
      "id": "english-12-30",
      "question": "“Do you like apples?”",
      "options": [
        "Yes, I am.",
        "Yes, it is.",
        "Yes, he does.",
        "Yes, I do."
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: Yes, I do.",
      "level": "easy",
      "topicId": "english-12-3"
    }
  ],
  "13": [
    {
      "id": "english-13-01",
      "question": "Which word is a body part?",
      "options": [
        "window",
        "hand",
        "bread",
        "bus"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: hand",
      "level": "easy",
      "topicId": "english-13-1"
    },
    {
      "id": "english-13-02",
      "question": "Which word is a classroom object?",
      "options": [
        "ruler",
        "rain",
        "dog",
        "apple"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: ruler",
      "level": "easy",
      "topicId": "english-13-1"
    },
    {
      "id": "english-13-03",
      "question": "What comes after fourteen?",
      "options": [
        "thirteen",
        "forty",
        "four",
        "fifteen"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: fifteen",
      "level": "easy",
      "topicId": "english-13-1"
    },
    {
      "id": "english-13-04",
      "question": "Which is a fruit?",
      "options": [
        "carrot",
        "potato",
        "banana",
        "onion"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: banana",
      "level": "easy",
      "topicId": "english-13-1"
    },
    {
      "id": "english-13-05",
      "question": "Which is a day of the week?",
      "options": [
        "April",
        "Friday",
        "winter",
        "morning"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: Friday",
      "level": "easy",
      "topicId": "english-13-1"
    },
    {
      "id": "english-13-06",
      "question": "Which is a season?",
      "options": [
        "spring",
        "June",
        "Tuesday",
        "noon"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: spring",
      "level": "easy",
      "topicId": "english-13-1"
    },
    {
      "id": "english-13-07",
      "question": "I wear ___ on my feet.",
      "options": [
        "gloves",
        "a hat",
        "a scarf",
        "shoes"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: shoes",
      "level": "easy",
      "topicId": "english-13-1"
    },
    {
      "id": "english-13-08",
      "question": "A bird can ___.",
      "options": [
        "read",
        "write",
        "fly",
        "drive"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: fly",
      "level": "easy",
      "topicId": "english-13-1"
    },
    {
      "id": "english-13-09",
      "question": "The opposite of hot is ___.",
      "options": [
        "tall",
        "cold",
        "old",
        "wet"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: cold",
      "level": "easy",
      "topicId": "english-13-1"
    },
    {
      "id": "english-13-10",
      "question": "Which meal is usually in the morning?",
      "options": [
        "breakfast",
        "dinner",
        "supper",
        "dessert"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: breakfast",
      "level": "easy",
      "topicId": "english-13-1"
    },
    {
      "id": "english-13-11",
      "question": "This is ___ umbrella.",
      "options": [
        "a",
        "some",
        "two",
        "an"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: an",
      "level": "easy",
      "topicId": "english-13-2"
    },
    {
      "id": "english-13-12",
      "question": "We ___ happy.",
      "options": [
        "am",
        "is",
        "are",
        "be"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: are",
      "level": "easy",
      "topicId": "english-13-2"
    },
    {
      "id": "english-13-13",
      "question": "___ name is Aziza. (She)",
      "options": [
        "His",
        "Her",
        "Their",
        "Our"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: Her",
      "level": "easy",
      "topicId": "english-13-2"
    },
    {
      "id": "english-13-14",
      "question": "I have two ___.",
      "options": [
        "feet",
        "foots",
        "foot",
        "feetes"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: feet",
      "level": "easy",
      "topicId": "english-13-2"
    },
    {
      "id": "english-13-15",
      "question": "There ___ one dog.",
      "options": [
        "are",
        "am",
        "be",
        "is"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: is",
      "level": "easy",
      "topicId": "english-13-2"
    },
    {
      "id": "english-13-16",
      "question": "There ___ three books.",
      "options": [
        "is",
        "am",
        "are",
        "be"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: are",
      "level": "easy",
      "topicId": "english-13-2"
    },
    {
      "id": "english-13-17",
      "question": "He can ___.",
      "options": [
        "swims",
        "swim",
        "swimming",
        "swam"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: swim",
      "level": "easy",
      "topicId": "english-13-2"
    },
    {
      "id": "english-13-18",
      "question": "Look! The baby is ___.",
      "options": [
        "sleeping",
        "sleep",
        "sleeps",
        "slept"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: sleeping",
      "level": "easy",
      "topicId": "english-13-2"
    },
    {
      "id": "english-13-19",
      "question": "___ you a student?",
      "options": [
        "Is",
        "Am",
        "Be",
        "Are"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: Are",
      "level": "easy",
      "topicId": "english-13-2"
    },
    {
      "id": "english-13-20",
      "question": "___ are my socks. (Yaqindagi ko‘plik)",
      "options": [
        "This",
        "That",
        "These",
        "It"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: These",
      "level": "easy",
      "topicId": "english-13-2"
    },
    {
      "id": "english-13-21",
      "question": "“Can you help me?”",
      "options": [
        "I'm nine.",
        "Yes, of course.",
        "It is blue.",
        "Good evening."
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: Yes, of course.",
      "level": "easy",
      "topicId": "english-13-3"
    },
    {
      "id": "english-13-22",
      "question": "“I live in Namangan.” Where do I live?",
      "options": [
        "Namangan",
        "London",
        "Tashkent",
        "Paris"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: Namangan",
      "level": "easy",
      "topicId": "english-13-3"
    },
    {
      "id": "english-13-23",
      "question": "“It's sunny today.” What's the weather like?",
      "options": [
        "rainy",
        "snowy",
        "windy",
        "sunny"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: sunny",
      "level": "easy",
      "topicId": "english-13-3"
    },
    {
      "id": "english-13-24",
      "question": "“Where is your bag?”",
      "options": [
        "It's Tuesday.",
        "I'm fine.",
        "Under the chair.",
        "Two bags."
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: Under the chair.",
      "level": "easy",
      "topicId": "english-13-3"
    },
    {
      "id": "english-13-25",
      "question": "“Tom is hungry.” What does he need?",
      "options": [
        "a pencil",
        "food",
        "a coat",
        "a ball"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: food",
      "level": "easy",
      "topicId": "english-13-3"
    },
    {
      "id": "english-13-26",
      "question": "“Please sit down.”",
      "options": [
        "O‘tiring.",
        "Turing.",
        "Yuguring.",
        "Oching."
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: O‘tiring.",
      "level": "easy",
      "topicId": "english-13-3"
    },
    {
      "id": "english-13-27",
      "question": "“The shop opens at nine.” When does it open?",
      "options": [
        "8:00",
        "10:00",
        "12:00",
        "9:00"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: 9:00",
      "level": "easy",
      "topicId": "english-13-3"
    },
    {
      "id": "english-13-28",
      "question": "“Is this your pen?”",
      "options": [
        "Yes, I do.",
        "Yes, they are.",
        "Yes, it is.",
        "Yes, she can."
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: Yes, it is.",
      "level": "easy",
      "topicId": "english-13-3"
    },
    {
      "id": "english-13-29",
      "question": "“Happy birthday!”",
      "options": [
        "Goodbye!",
        "Thank you!",
        "I'm eleven.",
        "It's cold."
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: Thank you!",
      "level": "easy",
      "topicId": "english-13-3"
    },
    {
      "id": "english-13-30",
      "question": "“Anna likes drawing, not football.” What does Anna like?",
      "options": [
        "drawing",
        "football",
        "singing",
        "swimming"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: drawing",
      "level": "easy",
      "topicId": "english-13-3"
    }
  ],
  "14": [
    {
      "id": "english-14-01",
      "question": "My brother ___ to school every day.",
      "options": [
        "walk",
        "walking",
        "walks",
        "walked"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: walks",
      "level": "easy",
      "topicId": "english-14-1"
    },
    {
      "id": "english-14-02",
      "question": "___ your parents live here?",
      "options": [
        "Does",
        "Do",
        "Is",
        "Are"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: Do",
      "level": "easy",
      "topicId": "english-14-1"
    },
    {
      "id": "english-14-03",
      "question": "She doesn't ___ coffee.",
      "options": [
        "drink",
        "drinks",
        "drinking",
        "drank"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: drink",
      "level": "easy",
      "topicId": "english-14-1"
    },
    {
      "id": "english-14-04",
      "question": "We usually play football ___ Saturday.",
      "options": [
        "in",
        "at",
        "to",
        "on"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: on",
      "level": "easy",
      "topicId": "english-14-1"
    },
    {
      "id": "english-14-05",
      "question": "The lesson starts ___ eight o'clock.",
      "options": [
        "on",
        "in",
        "at",
        "for"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: at",
      "level": "easy",
      "topicId": "english-14-1"
    },
    {
      "id": "english-14-06",
      "question": "There isn't ___ milk in the fridge.",
      "options": [
        "many",
        "any",
        "a",
        "an"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: any",
      "level": "easy",
      "topicId": "english-14-1"
    },
    {
      "id": "english-14-07",
      "question": "How ___ apples do you want?",
      "options": [
        "many",
        "much",
        "often",
        "long"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: many",
      "level": "easy",
      "topicId": "english-14-1"
    },
    {
      "id": "english-14-08",
      "question": "I ___ a shower now.",
      "options": [
        "take",
        "takes",
        "took",
        "am taking"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: am taking",
      "level": "easy",
      "topicId": "english-14-1"
    },
    {
      "id": "english-14-09",
      "question": "This bicycle belongs to me. It is ___.",
      "options": [
        "my",
        "me",
        "mine",
        "I"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: mine",
      "level": "easy",
      "topicId": "english-14-1"
    },
    {
      "id": "english-14-10",
      "question": "___ there a library near here?",
      "options": [
        "Are",
        "Is",
        "Do",
        "Does"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: Is",
      "level": "easy",
      "topicId": "english-14-1"
    },
    {
      "id": "english-14-11",
      "question": "A person who teaches is a ___.",
      "options": [
        "teacher",
        "driver",
        "doctor",
        "cook"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: teacher",
      "level": "easy",
      "topicId": "english-14-2"
    },
    {
      "id": "english-14-12",
      "question": "You borrow books from a ___.",
      "options": [
        "cinema",
        "hospital",
        "bank",
        "library"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: library",
      "level": "easy",
      "topicId": "english-14-2"
    },
    {
      "id": "english-14-13",
      "question": "A bus driver ___ a bus.",
      "options": [
        "paints",
        "cooks",
        "drives",
        "swims"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: drives",
      "level": "easy",
      "topicId": "english-14-2"
    },
    {
      "id": "english-14-14",
      "question": "I need to buy bread at the ___.",
      "options": [
        "museum",
        "bakery",
        "station",
        "park"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: bakery",
      "level": "easy",
      "topicId": "english-14-2"
    },
    {
      "id": "english-14-15",
      "question": "A person who is tired needs ___.",
      "options": [
        "rest",
        "noise",
        "homework",
        "traffic"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: rest",
      "level": "easy",
      "topicId": "english-14-2"
    },
    {
      "id": "english-14-16",
      "question": "What is the opposite of cheap?",
      "options": [
        "easy",
        "clean",
        "quiet",
        "expensive"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: expensive",
      "level": "easy",
      "topicId": "english-14-2"
    },
    {
      "id": "english-14-17",
      "question": "We use a ___ to tell the time.",
      "options": [
        "plate",
        "shoe",
        "clock",
        "brush"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: clock",
      "level": "easy",
      "topicId": "english-14-2"
    },
    {
      "id": "english-14-18",
      "question": "Which is something you can wear?",
      "options": [
        "spoon",
        "jacket",
        "pillow",
        "pencil"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: jacket",
      "level": "easy",
      "topicId": "english-14-2"
    },
    {
      "id": "english-14-19",
      "question": "I brush my ___ every morning.",
      "options": [
        "teeth",
        "hands",
        "hairbrush",
        "shoes"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: teeth",
      "level": "easy",
      "topicId": "english-14-2"
    },
    {
      "id": "english-14-20",
      "question": "We have dinner in the ___.",
      "options": [
        "early morning",
        "midnight only",
        "afternoon only",
        "evening"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: evening",
      "level": "easy",
      "topicId": "english-14-2"
    },
    {
      "id": "english-14-21",
      "question": "“Would you like some juice?”",
      "options": [
        "Yes, I am.",
        "No, I haven't.",
        "Yes, please.",
        "It is mine."
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: Yes, please.",
      "level": "easy",
      "topicId": "english-14-3"
    },
    {
      "id": "english-14-22",
      "question": "“How much is this notebook?”",
      "options": [
        "Two notebooks.",
        "Two dollars.",
        "At two.",
        "Two days."
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: Two dollars.",
      "level": "easy",
      "topicId": "english-14-3"
    },
    {
      "id": "english-14-23",
      "question": "“Excuse me, where is the station?”",
      "options": [
        "Next to the bank.",
        "At six.",
        "It's red.",
        "I like trains."
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: Next to the bank.",
      "level": "easy",
      "topicId": "english-14-3"
    },
    {
      "id": "english-14-24",
      "question": "“Eva gets up at seven and leaves home at eight.” When does she leave?",
      "options": [
        "at seven",
        "at nine",
        "at six",
        "at eight"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: at eight",
      "level": "easy",
      "topicId": "english-14-3"
    },
    {
      "id": "english-14-25",
      "question": "“Mark has no lessons on Friday.” When is Mark free?",
      "options": [
        "Monday",
        "Tuesday",
        "Friday",
        "Thursday"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: Friday",
      "level": "easy",
      "topicId": "english-14-3"
    },
    {
      "id": "english-14-26",
      "question": "“Please turn left at the corner.” What should you do?",
      "options": [
        "turn right",
        "turn left",
        "stop at home",
        "go back"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: turn left",
      "level": "easy",
      "topicId": "english-14-3"
    },
    {
      "id": "english-14-27",
      "question": "“Is your sister studying now?”",
      "options": [
        "Yes, she is.",
        "Yes, she does.",
        "Yes, she has.",
        "Yes, she will."
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: Yes, she is.",
      "level": "easy",
      "topicId": "english-14-3"
    },
    {
      "id": "english-14-28",
      "question": "“I'm sorry I'm late.”",
      "options": [
        "Good night.",
        "I'm twelve.",
        "It's on the desk.",
        "That's OK."
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: That's OK.",
      "level": "easy",
      "topicId": "english-14-3"
    },
    {
      "id": "english-14-29",
      "question": "“Mia buys a hat for £6 and a scarf for £4.” Total?",
      "options": [
        "£2",
        "£6",
        "£10",
        "£12"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: £10",
      "level": "easy",
      "topicId": "english-14-3"
    },
    {
      "id": "english-14-30",
      "question": "“No bicycles inside.” What does the sign mean?",
      "options": [
        "Buy a bicycle.",
        "Leave bicycles outside.",
        "Ride faster.",
        "Repair bicycles here."
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: Leave bicycles outside.",
      "level": "easy",
      "topicId": "english-14-3"
    }
  ],
  "15": [
    {
      "id": "english-15-01",
      "question": "We ___ a film yesterday.",
      "options": [
        "watch",
        "watching",
        "watches",
        "watched"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: watched",
      "level": "medium",
      "topicId": "english-15-1"
    },
    {
      "id": "english-15-02",
      "question": "Did you ___ your homework?",
      "options": [
        "finished",
        "finishing",
        "finish",
        "finishes"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: finish",
      "level": "medium",
      "topicId": "english-15-1"
    },
    {
      "id": "english-15-03",
      "question": "I ___ to the park last Sunday.",
      "options": [
        "go",
        "went",
        "gone",
        "going"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: went",
      "level": "medium",
      "topicId": "english-15-1"
    },
    {
      "id": "english-15-04",
      "question": "My bag is ___ than yours.",
      "options": [
        "heavier",
        "heavy",
        "heaviest",
        "more heavy"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: heavier",
      "level": "medium",
      "topicId": "english-15-1"
    },
    {
      "id": "english-15-05",
      "question": "This is the ___ building in town.",
      "options": [
        "taller",
        "tall",
        "most tallest",
        "tallest"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: tallest",
      "level": "medium",
      "topicId": "english-15-1"
    },
    {
      "id": "english-15-06",
      "question": "Look at those clouds! It ___ rain.",
      "options": [
        "did",
        "has",
        "is going to",
        "was"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: is going to",
      "level": "medium",
      "topicId": "english-15-1"
    },
    {
      "id": "english-15-07",
      "question": "You ___ wear a helmet when cycling; it's a safety rule.",
      "options": [
        "mustn't",
        "must",
        "can't",
        "might not"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: must",
      "level": "medium",
      "topicId": "english-15-1"
    },
    {
      "id": "english-15-08",
      "question": "We haven't got ___ time left.",
      "options": [
        "much",
        "many",
        "a few",
        "several"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: much",
      "level": "medium",
      "topicId": "english-15-1"
    },
    {
      "id": "english-15-09",
      "question": "While I was cooking, the phone ___.",
      "options": [
        "ring",
        "rings",
        "has ring",
        "rang"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: rang",
      "level": "medium",
      "topicId": "english-15-1"
    },
    {
      "id": "english-15-10",
      "question": "I've never ___ sushi.",
      "options": [
        "try",
        "trying",
        "tried",
        "tries"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: tried",
      "level": "medium",
      "topicId": "english-15-1"
    },
    {
      "id": "english-15-11",
      "question": "A train was late, so we missed our ___.",
      "options": [
        "recipe",
        "connection",
        "appointment book",
        "uniform"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: connection",
      "level": "medium",
      "topicId": "english-15-2"
    },
    {
      "id": "english-15-12",
      "question": "To get well after an illness means to ___.",
      "options": [
        "recover",
        "deliver",
        "borrow",
        "arrive"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: recover",
      "level": "medium",
      "topicId": "english-15-2"
    },
    {
      "id": "english-15-13",
      "question": "Could I ___ your dictionary for a minute?",
      "options": [
        "lend",
        "sell",
        "owe",
        "borrow"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: borrow",
      "level": "medium",
      "topicId": "english-15-2"
    },
    {
      "id": "english-15-14",
      "question": "If something costs nothing, it is ___.",
      "options": [
        "full",
        "famous",
        "free",
        "fresh"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: free",
      "level": "medium",
      "topicId": "english-15-2"
    },
    {
      "id": "english-15-15",
      "question": "The opposite of noisy is ___.",
      "options": [
        "crowded",
        "quiet",
        "empty",
        "bright"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: quiet",
      "level": "medium",
      "topicId": "english-15-2"
    },
    {
      "id": "english-15-16",
      "question": "You can ___ a room at a hotel.",
      "options": [
        "book",
        "build up",
        "borrow out",
        "take off"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: book",
      "level": "medium",
      "topicId": "english-15-2"
    },
    {
      "id": "english-15-17",
      "question": "A person visiting a museum is a ___.",
      "options": [
        "mechanic",
        "farmer",
        "pilot",
        "visitor"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: visitor",
      "level": "medium",
      "topicId": "english-15-2"
    },
    {
      "id": "english-15-18",
      "question": "Please ___ the lights when you leave.",
      "options": [
        "turn into",
        "turn over",
        "turn off",
        "turn up"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: turn off",
      "level": "medium",
      "topicId": "english-15-2"
    },
    {
      "id": "english-15-19",
      "question": "I need to ___ for my test tomorrow.",
      "options": [
        "replace",
        "revise",
        "repair",
        "recycle"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: revise",
      "level": "medium",
      "topicId": "english-15-2"
    },
    {
      "id": "english-15-20",
      "question": "A ticket for a journey there and back is a ___ ticket.",
      "options": [
        "return",
        "single",
        "seasonal",
        "parking"
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: return",
      "level": "medium",
      "topicId": "english-15-2"
    },
    {
      "id": "english-15-21",
      "question": "“I'm looking for a cheaper one.” What does the speaker want?",
      "options": [
        "a bigger size",
        "a different colour",
        "a longer trip",
        "a lower price"
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: a lower price",
      "level": "medium",
      "topicId": "english-15-3"
    },
    {
      "id": "english-15-22",
      "question": "“Library closes at 5 today instead of 7.” How much earlier?",
      "options": [
        "one hour",
        "three hours",
        "two hours",
        "four hours"
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: two hours",
      "level": "medium",
      "topicId": "english-15-3"
    },
    {
      "id": "english-15-23",
      "question": "“Could you speak more slowly?”",
      "options": [
        "I'm not hungry.",
        "Of course.",
        "It's next week.",
        "Here is your ticket."
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: Of course.",
      "level": "medium",
      "topicId": "english-15-3"
    },
    {
      "id": "english-15-24",
      "question": "“Ben forgot his umbrella and got wet.” Why did he get wet?",
      "options": [
        "He had no umbrella.",
        "He lost his shoes.",
        "He was swimming.",
        "He stayed indoors."
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: He had no umbrella.",
      "level": "medium",
      "topicId": "english-15-3"
    },
    {
      "id": "english-15-25",
      "question": "“Would you mind opening the window?”",
      "options": [
        "Yes, I have.",
        "No, I didn't.",
        "It opens at nine.",
        "Not at all."
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: Not at all.",
      "level": "medium",
      "topicId": "english-15-3"
    },
    {
      "id": "english-15-26",
      "question": "“Tickets sold out.” What does this mean?",
      "options": [
        "Tickets are cheaper.",
        "The event has moved.",
        "No tickets are left.",
        "Tickets are free."
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: No tickets are left.",
      "level": "medium",
      "topicId": "english-15-3"
    },
    {
      "id": "english-15-27",
      "question": "“Let's meet at half past three.”",
      "options": [
        "3:15",
        "3:30",
        "4:30",
        "3:00"
      ],
      "answer": 1,
      "explanation": "To‘g‘ri javob: 3:30",
      "level": "medium",
      "topicId": "english-15-3"
    },
    {
      "id": "english-15-28",
      "question": "“Please keep off the grass.”",
      "options": [
        "Do not walk on the grass.",
        "Water the grass.",
        "Sit on the grass.",
        "Pick the grass."
      ],
      "answer": 0,
      "explanation": "To‘g‘ri javob: Do not walk on the grass.",
      "level": "medium",
      "topicId": "english-15-3"
    },
    {
      "id": "english-15-29",
      "question": "“Lea couldn't attend because she was ill.” Why was she absent?",
      "options": [
        "She forgot.",
        "She travelled.",
        "She was working.",
        "She was ill."
      ],
      "answer": 3,
      "explanation": "To‘g‘ri javob: She was ill.",
      "level": "medium",
      "topicId": "english-15-3"
    },
    {
      "id": "english-15-30",
      "question": "“Can we change our appointment to Monday?”",
      "options": [
        "I am an appointment.",
        "It's very cheap.",
        "Monday works for me.",
        "Yes, I changed my clothes."
      ],
      "answer": 2,
      "explanation": "To‘g‘ri javob: Monday works for me.",
      "level": "medium",
      "topicId": "english-15-3"
    }
  ],
  "16": [
    {
      "id": "english-16-01",
      "question": "If it rains tomorrow, we ___ indoors.",
      "options": [
        "will stay",
        "stayed",
        "would stayed",
        "had stayed"
      ],
      "answer": 0,
      "explanation": "Correct answer: will stay",
      "level": "medium",
      "topicId": "english-16-1"
    },
    {
      "id": "english-16-02",
      "question": "If I had more time, I ___ a language.",
      "options": [
        "will learn",
        "learned",
        "had learn",
        "would learn"
      ],
      "answer": 3,
      "explanation": "Correct answer: would learn",
      "level": "medium",
      "topicId": "english-16-1"
    },
    {
      "id": "english-16-03",
      "question": "She has lived here ___ 2020.",
      "options": [
        "for",
        "during",
        "since",
        "until"
      ],
      "answer": 2,
      "explanation": "Correct answer: since",
      "level": "medium",
      "topicId": "english-16-1"
    },
    {
      "id": "english-16-04",
      "question": "I have known him ___ five years.",
      "options": [
        "since",
        "for",
        "by",
        "at"
      ],
      "answer": 1,
      "explanation": "Correct answer: for",
      "level": "medium",
      "topicId": "english-16-1"
    },
    {
      "id": "english-16-05",
      "question": "The book ___ I borrowed is excellent.",
      "options": [
        "that",
        "who",
        "where",
        "whose"
      ],
      "answer": 0,
      "explanation": "Correct answer: that",
      "level": "medium",
      "topicId": "english-16-1"
    },
    {
      "id": "english-16-06",
      "question": "My bike ___ yesterday.",
      "options": [
        "is repair",
        "repaired",
        "has repair",
        "was repaired"
      ],
      "answer": 3,
      "explanation": "Correct answer: was repaired",
      "level": "medium",
      "topicId": "english-16-1"
    },
    {
      "id": "english-16-07",
      "question": "He said he ___ tired. (Reported speech)",
      "options": [
        "is being",
        "were",
        "was",
        "be"
      ],
      "answer": 2,
      "explanation": "Correct answer: was",
      "level": "medium",
      "topicId": "english-16-1"
    },
    {
      "id": "english-16-08",
      "question": "I used to ___ early when I was younger.",
      "options": [
        "waking up",
        "wake up",
        "woke up",
        "woken up"
      ],
      "answer": 1,
      "explanation": "Correct answer: wake up",
      "level": "medium",
      "topicId": "english-16-1"
    },
    {
      "id": "english-16-09",
      "question": "You should avoid ___ too much sugar.",
      "options": [
        "eating",
        "eat",
        "to eating",
        "ate"
      ],
      "answer": 0,
      "explanation": "Correct answer: eating",
      "level": "medium",
      "topicId": "english-16-1"
    },
    {
      "id": "english-16-10",
      "question": "When we arrived, the film ___ already started.",
      "options": [
        "has",
        "was",
        "is",
        "had"
      ],
      "answer": 3,
      "explanation": "Correct answer: had",
      "level": "medium",
      "topicId": "english-16-1"
    },
    {
      "id": "english-16-11",
      "question": "To postpone a meeting means to ___.",
      "options": [
        "call it up",
        "look it over",
        "put it off",
        "take it in"
      ],
      "answer": 2,
      "explanation": "Correct answer: put it off",
      "level": "medium",
      "topicId": "english-16-2"
    },
    {
      "id": "english-16-12",
      "question": "A reliable person is someone you can ___.",
      "options": [
        "ignore",
        "trust",
        "avoid",
        "replace"
      ],
      "answer": 1,
      "explanation": "Correct answer: trust",
      "level": "medium",
      "topicId": "english-16-2"
    },
    {
      "id": "english-16-13",
      "question": "The word “affordable” means ___.",
      "options": [
        "reasonably priced",
        "very rare",
        "impossible to find",
        "out of date"
      ],
      "answer": 0,
      "explanation": "Correct answer: reasonably priced",
      "level": "medium",
      "topicId": "english-16-2"
    },
    {
      "id": "english-16-14",
      "question": "We need to ___ a decision soon.",
      "options": [
        "do",
        "take up",
        "perform",
        "make"
      ],
      "answer": 3,
      "explanation": "Correct answer: make",
      "level": "medium",
      "topicId": "english-16-2"
    },
    {
      "id": "english-16-15",
      "question": "She is responsible ___ organising the event.",
      "options": [
        "to",
        "on",
        "for",
        "from"
      ],
      "answer": 2,
      "explanation": "Correct answer: for",
      "level": "medium",
      "topicId": "english-16-2"
    },
    {
      "id": "english-16-16",
      "question": "The opposite of “increase” is ___.",
      "options": [
        "improve",
        "decrease",
        "expand",
        "extend"
      ],
      "answer": 1,
      "explanation": "Correct answer: decrease",
      "level": "medium",
      "topicId": "english-16-2"
    },
    {
      "id": "english-16-17",
      "question": "He ran out of money. This means he ___.",
      "options": [
        "had none left",
        "earned more",
        "lost his wallet only",
        "spent nothing"
      ],
      "answer": 0,
      "explanation": "Correct answer: had none left",
      "level": "medium",
      "topicId": "english-16-2"
    },
    {
      "id": "english-16-18",
      "question": "A solution to a problem is a way to ___ it.",
      "options": [
        "cause",
        "describe only",
        "ignore",
        "solve"
      ],
      "answer": 3,
      "explanation": "Correct answer: solve",
      "level": "medium",
      "topicId": "english-16-2"
    },
    {
      "id": "english-16-19",
      "question": "The event was cancelled ___ bad weather.",
      "options": [
        "in spite of",
        "although",
        "due to",
        "unless"
      ],
      "answer": 2,
      "explanation": "Correct answer: due to",
      "level": "medium",
      "topicId": "english-16-2"
    },
    {
      "id": "english-16-20",
      "question": "A person who volunteers works ___.",
      "options": [
        "only under orders",
        "without being required to",
        "for a fixed salary necessarily",
        "against their wishes"
      ],
      "answer": 1,
      "explanation": "Correct answer: without being required to",
      "level": "medium",
      "topicId": "english-16-2"
    },
    {
      "id": "english-16-21",
      "question": "“Despite the rain, the match continued.” What happened?",
      "options": [
        "The match was played.",
        "The match was cancelled.",
        "Rain stopped before the match.",
        "No players arrived."
      ],
      "answer": 0,
      "explanation": "Correct answer: The match was played.",
      "level": "medium",
      "topicId": "english-16-3"
    },
    {
      "id": "english-16-22",
      "question": "“Although the train was crowded, I found a seat.” What surprised the speaker?",
      "options": [
        "The train was empty.",
        "The train was delayed.",
        "The seat was expensive.",
        "Finding a seat despite the crowd."
      ],
      "answer": 3,
      "explanation": "Correct answer: Finding a seat despite the crowd.",
      "level": "medium",
      "topicId": "english-16-3"
    },
    {
      "id": "english-16-23",
      "question": "“I'm afraid I can't make it.” In an invitation, this means ___.",
      "options": [
        "I am frightened of making something.",
        "I will arrive early.",
        "I cannot attend.",
        "I accept."
      ],
      "answer": 2,
      "explanation": "Correct answer: I cannot attend.",
      "level": "medium",
      "topicId": "english-16-3"
    },
    {
      "id": "english-16-24",
      "question": "“Had we left earlier, we wouldn't have missed the bus.” What happened?",
      "options": [
        "They caught it early.",
        "They missed the bus.",
        "They drove instead.",
        "The bus never ran."
      ],
      "answer": 1,
      "explanation": "Correct answer: They missed the bus.",
      "level": "medium",
      "topicId": "english-16-3"
    },
    {
      "id": "english-16-25",
      "question": "“Applications must arrive by Friday.” Latest day?",
      "options": [
        "Friday",
        "Saturday",
        "Monday",
        "Sunday"
      ],
      "answer": 0,
      "explanation": "Correct answer: Friday",
      "level": "medium",
      "topicId": "english-16-3"
    },
    {
      "id": "english-16-26",
      "question": "“She suggested taking the bus rather than driving.” What does she prefer?",
      "options": [
        "Driving.",
        "Walking.",
        "Cancelling the trip.",
        "Taking the bus."
      ],
      "answer": 3,
      "explanation": "Correct answer: Taking the bus.",
      "level": "medium",
      "topicId": "english-16-3"
    },
    {
      "id": "english-16-27",
      "question": "“Students may use the room provided they keep it tidy.” What is the condition?",
      "options": [
        "Pay for the room.",
        "Bring furniture.",
        "Keep the room tidy.",
        "Use it alone."
      ],
      "answer": 2,
      "explanation": "Correct answer: Keep the room tidy.",
      "level": "medium",
      "topicId": "english-16-3"
    },
    {
      "id": "english-16-28",
      "question": "“I didn't expect the task to be so demanding.” What was the task like?",
      "options": [
        "Easier than expected.",
        "More difficult than expected.",
        "Unnecessary.",
        "Cancelled."
      ],
      "answer": 1,
      "explanation": "Correct answer: More difficult than expected.",
      "level": "medium",
      "topicId": "english-16-3"
    },
    {
      "id": "english-16-29",
      "question": "“The new timetable has been introduced to reduce waiting.” Purpose?",
      "options": [
        "Shorter waiting times.",
        "More homework.",
        "Higher prices.",
        "Fewer lessons necessarily."
      ],
      "answer": 0,
      "explanation": "Correct answer: Shorter waiting times.",
      "level": "medium",
      "topicId": "english-16-3"
    },
    {
      "id": "english-16-30",
      "question": "“Both routes take about the same time, but this one is safer.” Which is the advantage?",
      "options": [
        "Speed.",
        "Price.",
        "Distance.",
        "Safety."
      ],
      "answer": 3,
      "explanation": "Correct answer: Safety.",
      "level": "medium",
      "topicId": "english-16-3"
    }
  ],
  "17": [
    {
      "id": "english-17-01",
      "question": "If I had studied harder, I ___ the exam.",
      "options": [
        "would pass yesterday",
        "would have passed",
        "had passed",
        "will have passed"
      ],
      "answer": 1,
      "explanation": "Correct answer: would have passed",
      "level": "hard",
      "topicId": "english-17-1"
    },
    {
      "id": "english-17-02",
      "question": "By next May, she ___ the course.",
      "options": [
        "will have completed",
        "completes",
        "had complete",
        "is completing yesterday"
      ],
      "answer": 0,
      "explanation": "Correct answer: will have completed",
      "level": "hard",
      "topicId": "english-17-1"
    },
    {
      "id": "english-17-03",
      "question": "The report is believed ___ accurate.",
      "options": [
        "being",
        "be",
        "been",
        "to be"
      ],
      "answer": 3,
      "explanation": "Correct answer: to be",
      "level": "hard",
      "topicId": "english-17-1"
    },
    {
      "id": "english-17-04",
      "question": "Not until midnight ___ home.",
      "options": [
        "they returned",
        "returned they",
        "did they return",
        "they did returned"
      ],
      "answer": 2,
      "explanation": "Correct answer: did they return",
      "level": "hard",
      "topicId": "english-17-1"
    },
    {
      "id": "english-17-05",
      "question": "I'd rather you ___ me before making plans.",
      "options": [
        "ask yesterday",
        "asked",
        "have ask",
        "will ask"
      ],
      "answer": 1,
      "explanation": "Correct answer: asked",
      "level": "hard",
      "topicId": "english-17-1"
    },
    {
      "id": "english-17-06",
      "question": "She denied ___ the confidential file.",
      "options": [
        "sharing",
        "to share",
        "share",
        "shared"
      ],
      "answer": 0,
      "explanation": "Correct answer: sharing",
      "level": "hard",
      "topicId": "english-17-1"
    },
    {
      "id": "english-17-07",
      "question": "The problem needs ___ before Friday.",
      "options": [
        "to resolve itself yesterday",
        "resolve",
        "being resolve",
        "to be resolved"
      ],
      "answer": 3,
      "explanation": "Correct answer: to be resolved",
      "level": "hard",
      "topicId": "english-17-1"
    },
    {
      "id": "english-17-08",
      "question": "Despite ___ prepared, he felt nervous.",
      "options": [
        "was well",
        "he is well",
        "being well",
        "been well"
      ],
      "answer": 2,
      "explanation": "Correct answer: being well",
      "level": "hard",
      "topicId": "english-17-1"
    },
    {
      "id": "english-17-09",
      "question": "I wish I ___ more attention during the lesson.",
      "options": [
        "have paid",
        "had paid",
        "would paid",
        "pay yesterday"
      ],
      "answer": 1,
      "explanation": "Correct answer: had paid",
      "level": "hard",
      "topicId": "english-17-1"
    },
    {
      "id": "english-17-10",
      "question": "The more you practise, the ___ you become.",
      "options": [
        "more confident",
        "most confident",
        "confidence",
        "more confidently"
      ],
      "answer": 0,
      "explanation": "Correct answer: more confident",
      "level": "hard",
      "topicId": "english-17-1"
    },
    {
      "id": "english-17-11",
      "question": "The proposal was met with considerable ___.",
      "options": [
        "resist",
        "resistant",
        "resisting",
        "resistance"
      ],
      "answer": 3,
      "explanation": "Correct answer: resistance",
      "level": "hard",
      "topicId": "english-17-2"
    },
    {
      "id": "english-17-12",
      "question": "We need to ___ the risks before investing.",
      "options": [
        "assure",
        "assign",
        "assess",
        "assume away"
      ],
      "answer": 2,
      "explanation": "Correct answer: assess",
      "level": "hard",
      "topicId": "english-17-2"
    },
    {
      "id": "english-17-13",
      "question": "Her explanation was entirely ___.",
      "options": [
        "convinced",
        "convincing",
        "convince",
        "convincingly"
      ],
      "answer": 1,
      "explanation": "Correct answer: convincing",
      "level": "hard",
      "topicId": "english-17-2"
    },
    {
      "id": "english-17-14",
      "question": "To meet a deadline is to finish ___.",
      "options": [
        "on time",
        "after the due date",
        "without planning",
        "at any time"
      ],
      "answer": 0,
      "explanation": "Correct answer: on time",
      "level": "hard",
      "topicId": "english-17-2"
    },
    {
      "id": "english-17-15",
      "question": "He is reluctant to speak: he is ___.",
      "options": [
        "eager",
        "unable to hear",
        "delighted",
        "unwilling"
      ],
      "answer": 3,
      "explanation": "Correct answer: unwilling",
      "level": "hard",
      "topicId": "english-17-2"
    },
    {
      "id": "english-17-16",
      "question": "The charity aims to raise ___ of climate change.",
      "options": [
        "conscious",
        "awake",
        "awareness",
        "recognise"
      ],
      "answer": 2,
      "explanation": "Correct answer: awareness",
      "level": "hard",
      "topicId": "english-17-2"
    },
    {
      "id": "english-17-17",
      "question": "I couldn't ___ what he was saying over the noise.",
      "options": [
        "make up for",
        "make out",
        "make off",
        "make over"
      ],
      "answer": 1,
      "explanation": "Correct answer: make out",
      "level": "hard",
      "topicId": "english-17-2"
    },
    {
      "id": "english-17-18",
      "question": "The company decided to phase out outdated equipment. Meaning?",
      "options": [
        "Remove it gradually.",
        "Buy more of it.",
        "Repair all at once.",
        "Hide it temporarily."
      ],
      "answer": 0,
      "explanation": "Correct answer: Remove it gradually.",
      "level": "hard",
      "topicId": "english-17-2"
    },
    {
      "id": "english-17-19",
      "question": "Their accounts of the incident were inconsistent. Meaning?",
      "options": [
        "They were identical.",
        "They were short.",
        "They were confidential.",
        "They did not agree."
      ],
      "answer": 3,
      "explanation": "Correct answer: They did not agree.",
      "level": "hard",
      "topicId": "english-17-2"
    },
    {
      "id": "english-17-20",
      "question": "The evidence is insufficient to ___ a firm conclusion.",
      "options": [
        "paint",
        "pull out",
        "draw",
        "make up"
      ],
      "answer": 2,
      "explanation": "Correct answer: draw",
      "level": "hard",
      "topicId": "english-17-2"
    },
    {
      "id": "english-17-21",
      "question": "“The results were promising, albeit preliminary.” What does albeit signal?",
      "options": [
        "a cause",
        "a qualification",
        "a time sequence",
        "a repetition"
      ],
      "answer": 1,
      "explanation": "Correct answer: a qualification",
      "level": "hard",
      "topicId": "english-17-3"
    },
    {
      "id": "english-17-22",
      "question": "“The policy is intended to benefit beginners without disadvantaging experienced staff.” What is the aim?",
      "options": [
        "Help beginners while protecting experienced staff.",
        "Replace experienced staff.",
        "Benefit only experts.",
        "Reduce all salaries."
      ],
      "answer": 0,
      "explanation": "Correct answer: Help beginners while protecting experienced staff.",
      "level": "hard",
      "topicId": "english-17-3"
    },
    {
      "id": "english-17-23",
      "question": "“Her claim is plausible, but far from proven.” What is implied?",
      "options": [
        "It is definitely false.",
        "It is proven.",
        "It is impossible.",
        "It could be true, but evidence is lacking."
      ],
      "answer": 3,
      "explanation": "Correct answer: It could be true, but evidence is lacking.",
      "level": "hard",
      "topicId": "english-17-3"
    },
    {
      "id": "english-17-24",
      "question": "“Rather than imposing rules, the school encouraged dialogue.” What approach was chosen?",
      "options": [
        "Punishment.",
        "Strict orders.",
        "Discussion.",
        "Silence."
      ],
      "answer": 2,
      "explanation": "Correct answer: Discussion.",
      "level": "hard",
      "topicId": "english-17-3"
    },
    {
      "id": "english-17-25",
      "question": "“Costs rose; nevertheless, demand remained stable.” What relationship?",
      "options": [
        "cause",
        "contrast",
        "sequence",
        "example"
      ],
      "answer": 1,
      "explanation": "Correct answer: contrast",
      "level": "hard",
      "topicId": "english-17-3"
    },
    {
      "id": "english-17-26",
      "question": "“Only applicants with relevant experience will be shortlisted.” Who qualifies?",
      "options": [
        "Applicants with relevant experience.",
        "Everyone.",
        "Only the first applicant.",
        "Nobody."
      ],
      "answer": 0,
      "explanation": "Correct answer: Applicants with relevant experience.",
      "level": "hard",
      "topicId": "english-17-3"
    },
    {
      "id": "english-17-27",
      "question": "“The speaker's tone was cautiously optimistic.” How did they feel?",
      "options": [
        "Completely certain.",
        "Angry.",
        "Indifferent.",
        "Hopeful but aware of risks."
      ],
      "answer": 3,
      "explanation": "Correct answer: Hopeful but aware of risks.",
      "level": "hard",
      "topicId": "english-17-3"
    },
    {
      "id": "english-17-28",
      "question": "“The survey excluded those under 18.” Which group was not included?",
      "options": [
        "People aged 18.",
        "All adults.",
        "People younger than 18.",
        "Anyone over 18."
      ],
      "answer": 2,
      "explanation": "Correct answer: People younger than 18.",
      "level": "hard",
      "topicId": "english-17-3"
    },
    {
      "id": "english-17-29",
      "question": "“The repairs are unlikely to be finished before Monday.” What is likely?",
      "options": [
        "They finished yesterday.",
        "They will finish Monday or later.",
        "They will certainly finish Sunday.",
        "They were never started."
      ],
      "answer": 1,
      "explanation": "Correct answer: They will finish Monday or later.",
      "level": "hard",
      "topicId": "english-17-3"
    },
    {
      "id": "english-17-30",
      "question": "“While the method is inexpensive, it may not be suitable for larger projects.” What is the limitation?",
      "options": [
        "Suitability for larger work.",
        "High cost.",
        "Lack of simplicity necessarily.",
        "No use for small projects."
      ],
      "answer": 0,
      "explanation": "Correct answer: Suitability for larger work.",
      "level": "hard",
      "topicId": "english-17-3"
    }
  ],
  "18": [
    {
      "id": "english-18-01",
      "question": "Had the team been informed sooner, they ___ the delay.",
      "options": [
        "might avoided",
        "will avoid yesterday",
        "might have avoided",
        "have avoid"
      ],
      "answer": 2,
      "explanation": "Correct answer: might have avoided",
      "level": "hard",
      "topicId": "english-18-1"
    },
    {
      "id": "english-18-02",
      "question": "Rarely ___ such a clear explanation.",
      "options": [
        "I have heard",
        "have I heard",
        "I heard have",
        "have heard I"
      ],
      "answer": 1,
      "explanation": "Correct answer: have I heard",
      "level": "hard",
      "topicId": "english-18-1"
    },
    {
      "id": "english-18-03",
      "question": "The committee recommended that the proposal ___ revised.",
      "options": [
        "be",
        "is being",
        "was to",
        "been"
      ],
      "answer": 0,
      "explanation": "Correct answer: be",
      "level": "hard",
      "topicId": "english-18-1"
    },
    {
      "id": "english-18-04",
      "question": "Were the funding to disappear, the project ___ abandoned.",
      "options": [
        "will been",
        "had be",
        "would have being",
        "would be"
      ],
      "answer": 3,
      "explanation": "Correct answer: would be",
      "level": "hard",
      "topicId": "english-18-1"
    },
    {
      "id": "english-18-05",
      "question": "Not only ___ the deadline, but she also improved the design.",
      "options": [
        "she met",
        "did she met",
        "did she meet",
        "she had meet"
      ],
      "answer": 2,
      "explanation": "Correct answer: did she meet",
      "level": "hard",
      "topicId": "english-18-1"
    },
    {
      "id": "english-18-06",
      "question": "What matters most is ___ the evidence supports the claim.",
      "options": [
        "despite",
        "whether",
        "unless",
        "although"
      ],
      "answer": 1,
      "explanation": "Correct answer: whether",
      "level": "hard",
      "topicId": "english-18-1"
    },
    {
      "id": "english-18-07",
      "question": "The findings, ___ preliminary, warrant further investigation.",
      "options": [
        "though",
        "because of",
        "despite of",
        "even so"
      ],
      "answer": 0,
      "explanation": "Correct answer: though",
      "level": "hard",
      "topicId": "english-18-1"
    },
    {
      "id": "english-18-08",
      "question": "No sooner had the meeting ended ___ the phone rang.",
      "options": [
        "when",
        "then",
        "as",
        "than"
      ],
      "answer": 3,
      "explanation": "Correct answer: than",
      "level": "hard",
      "topicId": "english-18-1"
    },
    {
      "id": "english-18-09",
      "question": "It is essential that every applicant ___ the criteria.",
      "options": [
        "meets yesterday",
        "meeting",
        "meet",
        "met tomorrow"
      ],
      "answer": 2,
      "explanation": "Correct answer: meet",
      "level": "hard",
      "topicId": "english-18-1"
    },
    {
      "id": "english-18-10",
      "question": "The more carefully the data are analysed, the ___ the conclusions.",
      "options": [
        "most reliable",
        "more reliable",
        "more reliably",
        "reliability"
      ],
      "answer": 1,
      "explanation": "Correct answer: more reliable",
      "level": "hard",
      "topicId": "english-18-1"
    },
    {
      "id": "english-18-11",
      "question": "A “tentative” conclusion is ___.",
      "options": [
        "provisional",
        "definitive",
        "irrelevant",
        "accidental"
      ],
      "answer": 0,
      "explanation": "Correct answer: provisional",
      "level": "hard",
      "topicId": "english-18-2"
    },
    {
      "id": "english-18-12",
      "question": "A “comprehensive” review is ___.",
      "options": [
        "narrow",
        "superficial",
        "brief by definition",
        "thorough"
      ],
      "answer": 3,
      "explanation": "Correct answer: thorough",
      "level": "hard",
      "topicId": "english-18-2"
    },
    {
      "id": "english-18-13",
      "question": "The criticism was not entirely ___; some concerns were valid.",
      "options": [
        "unanimous",
        "unavoidable",
        "unfounded",
        "unaffected"
      ],
      "answer": 2,
      "explanation": "Correct answer: unfounded",
      "level": "hard",
      "topicId": "english-18-2"
    },
    {
      "id": "english-18-14",
      "question": "The policy may ___ existing inequalities if poorly implemented.",
      "options": [
        "eradicate necessarily",
        "exacerbate",
        "establish agreement",
        "exemplify without effect"
      ],
      "answer": 1,
      "explanation": "Correct answer: exacerbate",
      "level": "hard",
      "topicId": "english-18-2"
    },
    {
      "id": "english-18-15",
      "question": "Her argument hinges on one assumption. Meaning?",
      "options": [
        "It depends on that assumption.",
        "It rejects every assumption.",
        "It has no assumptions.",
        "It repeats the assumption verbatim."
      ],
      "answer": 0,
      "explanation": "Correct answer: It depends on that assumption.",
      "level": "hard",
      "topicId": "english-18-2"
    },
    {
      "id": "english-18-16",
      "question": "The organisation aims to ___ a culture of cooperation.",
      "options": [
        "forfeit",
        "foresee",
        "falter",
        "foster"
      ],
      "answer": 3,
      "explanation": "Correct answer: foster",
      "level": "hard",
      "topicId": "english-18-2"
    },
    {
      "id": "english-18-17",
      "question": "The results should be interpreted with ___.",
      "options": [
        "certainty without evidence",
        "contempt",
        "caution",
        "haste"
      ],
      "answer": 2,
      "explanation": "Correct answer: caution",
      "level": "hard",
      "topicId": "english-18-2"
    },
    {
      "id": "english-18-18",
      "question": "An “implicit” rule is ___.",
      "options": [
        "written in detail",
        "understood without being stated",
        "legally binding by definition",
        "entirely absent"
      ],
      "answer": 1,
      "explanation": "Correct answer: understood without being stated",
      "level": "hard",
      "topicId": "english-18-2"
    },
    {
      "id": "english-18-19",
      "question": "The committee reached a consensus. Meaning?",
      "options": [
        "General agreement was reached.",
        "Every idea was rejected.",
        "A survey was cancelled.",
        "A dispute became permanent."
      ],
      "answer": 0,
      "explanation": "Correct answer: General agreement was reached.",
      "level": "hard",
      "topicId": "english-18-2"
    },
    {
      "id": "english-18-20",
      "question": "The company acknowledged a ___ in its original estimates.",
      "options": [
        "discretion",
        "discovery",
        "description",
        "discrepancy"
      ],
      "answer": 3,
      "explanation": "Correct answer: discrepancy",
      "level": "hard",
      "topicId": "english-18-2"
    },
    {
      "id": "english-18-21",
      "question": "“While promising in principle, the scheme has yet to demonstrate lasting impact.” Best summary?",
      "options": [
        "The scheme has failed permanently.",
        "The impact is fully established.",
        "Potential exists, but enduring results are unproven.",
        "The plan has no potential."
      ],
      "answer": 2,
      "explanation": "Correct answer: Potential exists, but enduring results are unproven.",
      "level": "hard",
      "topicId": "english-18-3"
    },
    {
      "id": "english-18-22",
      "question": "“The findings cannot be extrapolated to the wider population without further research.” What is the warning?",
      "options": [
        "Ignore all the findings.",
        "Do not generalise prematurely.",
        "The sample is representative.",
        "The results contradict themselves."
      ],
      "answer": 1,
      "explanation": "Correct answer: Do not generalise prematurely.",
      "level": "hard",
      "topicId": "english-18-3"
    },
    {
      "id": "english-18-23",
      "question": "“Granted, the reform is costly; its long-term benefits may nonetheless justify the expense.” What is the author's stance?",
      "options": [
        "Acknowledges cost but sees possible justification.",
        "Rejects all reform.",
        "Claims benefits are guaranteed.",
        "Denies the cost."
      ],
      "answer": 0,
      "explanation": "Correct answer: Acknowledges cost but sees possible justification.",
      "level": "hard",
      "topicId": "english-18-3"
    },
    {
      "id": "english-18-24",
      "question": "“His silence should not be construed as agreement.” What is implied?",
      "options": [
        "Silence always means consent.",
        "He has openly agreed.",
        "He is prohibited from speaking.",
        "Silence does not necessarily signal consent."
      ],
      "answer": 3,
      "explanation": "Correct answer: Silence does not necessarily signal consent.",
      "level": "hard",
      "topicId": "english-18-3"
    },
    {
      "id": "english-18-25",
      "question": "“The data offer little support for the assumption that demand will rise.” What follows?",
      "options": [
        "Demand will certainly rise.",
        "Demand has already doubled.",
        "The assumption is weakly supported.",
        "The data are irrelevant by definition."
      ],
      "answer": 2,
      "explanation": "Correct answer: The assumption is weakly supported.",
      "level": "hard",
      "topicId": "english-18-3"
    },
    {
      "id": "english-18-26",
      "question": "“Nevertheless” most often introduces ___.",
      "options": [
        "a synonym",
        "an unexpected contrast",
        "a chronological step",
        "a definition"
      ],
      "answer": 1,
      "explanation": "Correct answer: an unexpected contrast",
      "level": "hard",
      "topicId": "english-18-3"
    },
    {
      "id": "english-18-27",
      "question": "“The review was commissioned independently of the management team.” Why might this matter?",
      "options": [
        "It may reduce managerial influence.",
        "It ensures a positive result.",
        "It rules out all errors.",
        "It makes evidence unnecessary."
      ],
      "answer": 0,
      "explanation": "Correct answer: It may reduce managerial influence.",
      "level": "hard",
      "topicId": "english-18-3"
    },
    {
      "id": "english-18-28",
      "question": "“The approach is feasible, provided adequate safeguards are in place.” What is the condition?",
      "options": [
        "Unlimited spending.",
        "Immediate implementation.",
        "No evaluation.",
        "Adequate safeguards."
      ],
      "answer": 3,
      "explanation": "Correct answer: Adequate safeguards.",
      "level": "hard",
      "topicId": "english-18-3"
    },
    {
      "id": "english-18-29",
      "question": "“The author refrains from drawing causal conclusions.” What does the author avoid?",
      "options": [
        "Reporting observations.",
        "Stating uncertainty.",
        "Claiming one factor caused another.",
        "Describing the sample."
      ],
      "answer": 2,
      "explanation": "Correct answer: Claiming one factor caused another.",
      "level": "hard",
      "topicId": "english-18-3"
    },
    {
      "id": "english-18-30",
      "question": "“The intervention yielded marginal improvements.” How large were the gains?",
      "options": [
        "Dramatic.",
        "Small.",
        "Nonexistent necessarily.",
        "Unmeasurable necessarily."
      ],
      "answer": 1,
      "explanation": "Correct answer: Small.",
      "level": "hard",
      "topicId": "english-18-3"
    }
  ],
  "19": [
    {
      "id": "english-19-01",
      "question": "Much as I admire her work, I ___ the conclusion.",
      "options": [
        "cannot endorsing",
        "would not endorse yesterday necessarily",
        "not to endorse",
        "cannot endorse"
      ],
      "answer": 3,
      "explanation": "Correct answer: cannot endorse",
      "level": "hard",
      "topicId": "english-19-1"
    },
    {
      "id": "english-19-02",
      "question": "Scarcely had the announcement been made ___ objections arose.",
      "options": [
        "than",
        "then",
        "when",
        "that"
      ],
      "answer": 2,
      "explanation": "Correct answer: when",
      "level": "hard",
      "topicId": "english-19-1"
    },
    {
      "id": "english-19-03",
      "question": "So intricate ___ the procedure that few mastered it quickly.",
      "options": [
        "it was",
        "was",
        "were",
        "it were"
      ],
      "answer": 1,
      "explanation": "Correct answer: was",
      "level": "hard",
      "topicId": "english-19-1"
    },
    {
      "id": "english-19-04",
      "question": "The report stops short of ___ the policy ineffective.",
      "options": [
        "declaring",
        "to declare",
        "declared",
        "declare"
      ],
      "answer": 0,
      "explanation": "Correct answer: declaring",
      "level": "hard",
      "topicId": "english-19-1"
    },
    {
      "id": "english-19-05",
      "question": "Whatever the reasons may be, the decision ___ reconsidered.",
      "options": [
        "warrant to be",
        "warrants be",
        "warranted being tomorrow",
        "warrants being"
      ],
      "answer": 3,
      "explanation": "Correct answer: warrants being",
      "level": "hard",
      "topicId": "english-19-1"
    },
    {
      "id": "english-19-06",
      "question": "Far from ___ the issue, the change compounded it.",
      "options": [
        "resolve",
        "to resolve",
        "resolving",
        "resolved"
      ],
      "answer": 2,
      "explanation": "Correct answer: resolving",
      "level": "hard",
      "topicId": "english-19-1"
    },
    {
      "id": "english-19-07",
      "question": "It is not so much a question of cost ___ of priorities.",
      "options": [
        "than",
        "as",
        "but",
        "like"
      ],
      "answer": 1,
      "explanation": "Correct answer: as",
      "level": "hard",
      "topicId": "english-19-1"
    },
    {
      "id": "english-19-08",
      "question": "She spoke as though she ___ the outcome in advance, though she hadn't.",
      "options": [
        "had known",
        "has known",
        "knows",
        "will know"
      ],
      "answer": 0,
      "explanation": "Correct answer: had known",
      "level": "hard",
      "topicId": "english-19-1"
    },
    {
      "id": "english-19-09",
      "question": "Should circumstances change, we ___ our assessment.",
      "options": [
        "would revisited",
        "will have revisit",
        "had revisited",
        "will revisit"
      ],
      "answer": 3,
      "explanation": "Correct answer: will revisit",
      "level": "hard",
      "topicId": "english-19-1"
    },
    {
      "id": "english-19-10",
      "question": "The plan is viable only insofar as it ___ local needs.",
      "options": [
        "addressing",
        "to address",
        "addresses",
        "address yesterday"
      ],
      "answer": 2,
      "explanation": "Correct answer: addresses",
      "level": "hard",
      "topicId": "english-19-1"
    },
    {
      "id": "english-19-11",
      "question": "An “equivocal” response is ___.",
      "options": [
        "unambiguously affirmative",
        "open to more than one interpretation",
        "entirely irrelevant",
        "deliberately brief by definition"
      ],
      "answer": 1,
      "explanation": "Correct answer: open to more than one interpretation",
      "level": "hard",
      "topicId": "english-19-2"
    },
    {
      "id": "english-19-12",
      "question": "To “forestall” a problem is to ___.",
      "options": [
        "prevent it in advance",
        "magnify it",
        "document it retrospectively",
        "ignore it"
      ],
      "answer": 0,
      "explanation": "Correct answer: prevent it in advance",
      "level": "hard",
      "topicId": "english-19-2"
    },
    {
      "id": "english-19-13",
      "question": "A “perfunctory” inspection is ___.",
      "options": [
        "exceptionally thorough",
        "repeated indefinitely",
        "prohibited",
        "done with little care"
      ],
      "answer": 3,
      "explanation": "Correct answer: done with little care",
      "level": "hard",
      "topicId": "english-19-2"
    },
    {
      "id": "english-19-14",
      "question": "A “specious” argument is ___.",
      "options": [
        "sound and demonstrably valid",
        "irrelevant by definition",
        "apparently convincing but misleading",
        "entirely incomprehensible"
      ],
      "answer": 2,
      "explanation": "Correct answer: apparently convincing but misleading",
      "level": "hard",
      "topicId": "english-19-2"
    },
    {
      "id": "english-19-15",
      "question": "To “mitigate” a risk is to ___.",
      "options": [
        "deny its existence",
        "reduce its severity",
        "guarantee its elimination",
        "transfer every cost"
      ],
      "answer": 1,
      "explanation": "Correct answer: reduce its severity",
      "level": "hard",
      "topicId": "english-19-2"
    },
    {
      "id": "english-19-16",
      "question": "The statement was deliberately ___. No firm commitment was made.",
      "options": [
        "noncommittal",
        "unequivocal",
        "categorical",
        "emphatic"
      ],
      "answer": 0,
      "explanation": "Correct answer: noncommittal",
      "level": "hard",
      "topicId": "english-19-2"
    },
    {
      "id": "english-19-17",
      "question": "A “salient” feature is ___.",
      "options": [
        "hidden by definition",
        "obsolete",
        "indistinguishable",
        "particularly noticeable or important"
      ],
      "answer": 3,
      "explanation": "Correct answer: particularly noticeable or important",
      "level": "hard",
      "topicId": "english-19-2"
    },
    {
      "id": "english-19-18",
      "question": "Her interpretation is at odds with the evidence. Meaning?",
      "options": [
        "It confirms it.",
        "It summarises it.",
        "It conflicts with it.",
        "It is identical to it."
      ],
      "answer": 2,
      "explanation": "Correct answer: It conflicts with it.",
      "level": "hard",
      "topicId": "english-19-2"
    },
    {
      "id": "english-19-19",
      "question": "The measure is a stopgap. Meaning?",
      "options": [
        "A lasting constitutional rule.",
        "A temporary solution.",
        "An unrelated obstacle.",
        "An irreversible outcome."
      ],
      "answer": 1,
      "explanation": "Correct answer: A temporary solution.",
      "level": "hard",
      "topicId": "english-19-2"
    },
    {
      "id": "english-19-20",
      "question": "To “qualify” a claim in academic writing is to ___.",
      "options": [
        "limit or refine its scope",
        "guarantee its truth",
        "delete its evidence",
        "make it more extreme"
      ],
      "answer": 0,
      "explanation": "Correct answer: limit or refine its scope",
      "level": "hard",
      "topicId": "english-19-2"
    },
    {
      "id": "english-19-21",
      "question": "“The apparent unanimity belies considerable dissent behind the scenes.” What does this suggest?",
      "options": [
        "All parties agree sincerely.",
        "Disagreement is publicly celebrated.",
        "The dissent is imaginary.",
        "Visible agreement masks disagreement."
      ],
      "answer": 3,
      "explanation": "Correct answer: Visible agreement masks disagreement.",
      "level": "hard",
      "topicId": "english-19-3"
    },
    {
      "id": "english-19-22",
      "question": "“The review is not without merit, though its conclusions overreach the evidence.” Best interpretation?",
      "options": [
        "The review has no strengths.",
        "Every conclusion is fully supported.",
        "Useful elements exist, but claims go too far.",
        "The evidence is unnecessary."
      ],
      "answer": 2,
      "explanation": "Correct answer: Useful elements exist, but claims go too far.",
      "level": "hard",
      "topicId": "english-19-3"
    },
    {
      "id": "english-19-23",
      "question": "“The reforms, ostensibly introduced to simplify procedures, have in practice added layers of approval.” What is contrasted?",
      "options": [
        "Two identical procedures.",
        "Stated aim and actual effect.",
        "Past and future salaries.",
        "Research and teaching."
      ],
      "answer": 1,
      "explanation": "Correct answer: Stated aim and actual effect.",
      "level": "hard",
      "topicId": "english-19-3"
    },
    {
      "id": "english-19-24",
      "question": "“Whether the trend is transient or structural remains an open question.” What is uncertain?",
      "options": [
        "Whether the change is temporary or lasting.",
        "Whether a trend was observed.",
        "Whether data were collected.",
        "Whether change is possible."
      ],
      "answer": 0,
      "explanation": "Correct answer: Whether the change is temporary or lasting.",
      "level": "hard",
      "topicId": "english-19-3"
    },
    {
      "id": "english-19-25",
      "question": "“Even if the premise is conceded, the conclusion does not necessarily follow.” What is challenged?",
      "options": [
        "The language of the premise only.",
        "The existence of the premise.",
        "The author's identity.",
        "The logical inference."
      ],
      "answer": 3,
      "explanation": "Correct answer: The logical inference.",
      "level": "hard",
      "topicId": "english-19-3"
    },
    {
      "id": "english-19-26",
      "question": "“The policy's virtues are more readily asserted than demonstrated.” What is implied?",
      "options": [
        "Benefits have been conclusively proven.",
        "The policy is ethically forbidden.",
        "Claims of benefits exceed the evidence.",
        "The policy has no supporters."
      ],
      "answer": 2,
      "explanation": "Correct answer: Claims of benefits exceed the evidence.",
      "level": "hard",
      "topicId": "english-19-3"
    },
    {
      "id": "english-19-27",
      "question": "“The report eschews sweeping generalisations in favour of case-specific analysis.” What does it prefer?",
      "options": [
        "Broad unsupported claims.",
        "Analysis of individual cases.",
        "No analysis.",
        "Uniform conclusions."
      ],
      "answer": 1,
      "explanation": "Correct answer: Analysis of individual cases.",
      "level": "hard",
      "topicId": "english-19-3"
    },
    {
      "id": "english-19-28",
      "question": "“The recommendation is contingent upon independent verification.” What is required?",
      "options": [
        "Independent confirmation.",
        "Unconditional acceptance.",
        "Immediate publicity.",
        "A unanimous vote."
      ],
      "answer": 0,
      "explanation": "Correct answer: Independent confirmation.",
      "level": "hard",
      "topicId": "english-19-3"
    },
    {
      "id": "english-19-29",
      "question": "“His apology was couched in terms that deflected rather than accepted responsibility.” What did the apology do?",
      "options": [
        "Accept full blame.",
        "Offer compensation.",
        "Resolve every dispute.",
        "Shift responsibility away."
      ],
      "answer": 3,
      "explanation": "Correct answer: Shift responsibility away.",
      "level": "hard",
      "topicId": "english-19-3"
    },
    {
      "id": "english-19-30",
      "question": "“The evidence, fragmentary though it is, does not preclude the hypothesis.” What can be concluded?",
      "options": [
        "The hypothesis is proven.",
        "The hypothesis is ruled out.",
        "The hypothesis remains possible.",
        "The evidence is comprehensive."
      ],
      "answer": 2,
      "explanation": "Correct answer: The hypothesis remains possible.",
      "level": "hard",
      "topicId": "english-19-3"
    }
  ]
}

for(const {code} of ENGLISH_LEVELS) GROUP_ENGLISH_BANK[code]=expandBank([...GROUP_ENGLISH_BANK[code],...englishExpansion(code)],'english-'+code)
