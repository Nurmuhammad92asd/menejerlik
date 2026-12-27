import { expandBank, mathExpansion, randomSample } from './bank-expansion'
import type { Question } from './quiz-data'

// Original practice: 24 math + 6 reasoning tasks per grade, not official exam questions.
export const GROUP_MATH_BANK: Record<number, Question[]> = {
  "1": [
    {
      "id": "math-01-01",
      "question": "3 + 5 nechaga teng?",
      "options": [
        "9",
        "10",
        "7",
        "8"
      ],
      "answer": 3,
      "explanation": "Javob: 8.",
      "level": "easy",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-02",
      "question": "12 − 4 nechaga teng?",
      "options": [
        "8",
        "7",
        "10",
        "9"
      ],
      "answer": 0,
      "explanation": "Javob: 8.",
      "level": "easy",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-03",
      "question": "Savatda 6 ta olma bor. Yana 2 ta olma solindi. Jami nechta bo‘ldi?",
      "options": [
        "9",
        "7",
        "10",
        "8"
      ],
      "answer": 3,
      "explanation": "Javob: 8.",
      "level": "easy",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-04",
      "question": "11 sonidan keyin qaysi son keladi?",
      "options": [
        "12",
        "13",
        "14",
        "11"
      ],
      "answer": 0,
      "explanation": "Javob: 12.",
      "level": "easy",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-05",
      "question": "10 sonida nechta o‘nlik bor?",
      "options": [
        "3",
        "1",
        "0",
        "2"
      ],
      "answer": 1,
      "explanation": "Javob: 1.",
      "level": "easy",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-06",
      "question": "8 ta qalamdan 1 tasi olindi. Nechta qalam qoldi?",
      "options": [
        "7",
        "8",
        "9",
        "6"
      ],
      "answer": 0,
      "explanation": "Javob: 7.",
      "level": "easy",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-07",
      "question": "4 + 6 nechaga teng?",
      "options": [
        "10",
        "11",
        "12",
        "9"
      ],
      "answer": 0,
      "explanation": "Javob: 10.",
      "level": "easy",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-08",
      "question": "13 − 5 nechaga teng?",
      "options": [
        "9",
        "7",
        "8",
        "10"
      ],
      "answer": 2,
      "explanation": "Javob: 8.",
      "level": "easy",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-09",
      "question": "Savatda 7 ta olma bor. Yana 3 ta olma solindi. Jami nechta bo‘ldi?",
      "options": [
        "12",
        "10",
        "9",
        "11"
      ],
      "answer": 1,
      "explanation": "Javob: 10.",
      "level": "medium",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-10",
      "question": "13 sonidan keyin qaysi son keladi?",
      "options": [
        "13",
        "16",
        "15",
        "14"
      ],
      "answer": 3,
      "explanation": "Javob: 14.",
      "level": "medium",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-11",
      "question": "11 sonida nechta o‘nlik bor?",
      "options": [
        "3",
        "2",
        "1",
        "0"
      ],
      "answer": 2,
      "explanation": "Javob: 1.",
      "level": "medium",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-12",
      "question": "9 ta qalamdan 2 tasi olindi. Nechta qalam qoldi?",
      "options": [
        "6",
        "9",
        "8",
        "7"
      ],
      "answer": 3,
      "explanation": "Javob: 7.",
      "level": "medium",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-13",
      "question": "5 + 7 nechaga teng?",
      "options": [
        "14",
        "12",
        "11",
        "13"
      ],
      "answer": 1,
      "explanation": "Javob: 12.",
      "level": "medium",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-14",
      "question": "14 − 6 nechaga teng?",
      "options": [
        "8",
        "7",
        "9",
        "10"
      ],
      "answer": 0,
      "explanation": "Javob: 8.",
      "level": "medium",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-15",
      "question": "Savatda 8 ta olma bor. Yana 4 ta olma solindi. Jami nechta bo‘ldi?",
      "options": [
        "11",
        "14",
        "12",
        "13"
      ],
      "answer": 2,
      "explanation": "Javob: 12.",
      "level": "medium",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-16",
      "question": "15 sonidan keyin qaysi son keladi?",
      "options": [
        "17",
        "16",
        "15",
        "18"
      ],
      "answer": 1,
      "explanation": "Javob: 16.",
      "level": "medium",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-17",
      "question": "12 sonida nechta o‘nlik bor?",
      "options": [
        "2",
        "0",
        "1",
        "3"
      ],
      "answer": 2,
      "explanation": "Javob: 1.",
      "level": "medium",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-18",
      "question": "10 ta qalamdan 3 tasi olindi. Nechta qalam qoldi?",
      "options": [
        "7",
        "9",
        "6",
        "8"
      ],
      "answer": 0,
      "explanation": "Javob: 7.",
      "level": "medium",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-19",
      "question": "6 + 8 nechaga teng?",
      "options": [
        "15",
        "14",
        "13",
        "16"
      ],
      "answer": 1,
      "explanation": "Javob: 14.",
      "level": "medium",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-20",
      "question": "15 − 7 nechaga teng?",
      "options": [
        "10",
        "7",
        "8",
        "9"
      ],
      "answer": 2,
      "explanation": "Javob: 8.",
      "level": "medium",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-21",
      "question": "Savatda 9 ta olma bor. Yana 5 ta olma solindi. Jami nechta bo‘ldi?",
      "options": [
        "13",
        "15",
        "14",
        "16"
      ],
      "answer": 2,
      "explanation": "Javob: 14.",
      "level": "medium",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-22",
      "question": "17 sonidan keyin qaysi son keladi?",
      "options": [
        "17",
        "18",
        "20",
        "19"
      ],
      "answer": 1,
      "explanation": "Javob: 18.",
      "level": "medium",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-23",
      "question": "13 sonida nechta o‘nlik bor?",
      "options": [
        "1",
        "2",
        "0",
        "3"
      ],
      "answer": 0,
      "explanation": "Javob: 1.",
      "level": "medium",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-24",
      "question": "11 ta qalamdan 4 tasi olindi. Nechta qalam qoldi?",
      "options": [
        "9",
        "7",
        "8",
        "6"
      ],
      "answer": 1,
      "explanation": "Javob: 7.",
      "level": "medium",
      "topicId": "math-grade-1"
    },
    {
      "id": "math-01-25",
      "question": "Ketma-ketlikni davom ettiring: 2, 4, 6, 8, ...",
      "options": [
        "11",
        "12",
        "10",
        "9"
      ],
      "answer": 2,
      "explanation": "Javob: 10.",
      "level": "medium",
      "topicId": "math-grade-1-logic"
    },
    {
      "id": "math-01-26",
      "question": "Ali Validan baland, Vali Sardordan baland. Kim eng past?",
      "options": [
        "Ali",
        "Vali",
        "Aniqlab bo‘lmaydi",
        "Sardor"
      ],
      "answer": 3,
      "explanation": "Javob: Sardor.",
      "level": "medium",
      "topicId": "math-grade-1-logic"
    },
    {
      "id": "math-01-27",
      "question": "3 ta qizil, 2 ta ko‘k kub bor. Ikkita ko‘k kubni olsak, nechta kub qoladi?",
      "options": [
        "4",
        "2",
        "5",
        "3"
      ],
      "answer": 3,
      "explanation": "Javob: 3.",
      "level": "medium",
      "topicId": "math-grade-1-logic"
    },
    {
      "id": "math-01-28",
      "question": "Dushanbadan keyingi kun qaysi?",
      "options": [
        "Seshanba",
        "Juma",
        "Yakshanba",
        "Chorshanba"
      ],
      "answer": 0,
      "explanation": "Javob: Seshanba.",
      "level": "medium",
      "topicId": "math-grade-1-logic"
    },
    {
      "id": "math-01-29",
      "question": "Qaysi shaklning burchagi yo‘q?",
      "options": [
        "Uchburchak",
        "Kvadrat",
        "Doira",
        "To‘rtburchak"
      ],
      "answer": 2,
      "explanation": "Javob: Doira.",
      "level": "medium",
      "topicId": "math-grade-1-logic"
    },
    {
      "id": "math-01-30",
      "question": "Qutida 5 ta to‘p bor. Har safar 2 tadan olib, ikki marta olsak, nechta qoladi?",
      "options": [
        "0",
        "2",
        "3",
        "1"
      ],
      "answer": 3,
      "explanation": "Javob: 1.",
      "level": "medium",
      "topicId": "math-grade-1-logic"
    }
  ],
  "2": [
    {
      "id": "math-02-01",
      "question": "24 + 13 ni hisoblang.",
      "options": [
        "37",
        "38",
        "39",
        "36"
      ],
      "answer": 0,
      "explanation": "Javob: 37.",
      "level": "easy",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-02",
      "question": "66 − 23 ni hisoblang.",
      "options": [
        "42",
        "43",
        "45",
        "44"
      ],
      "answer": 1,
      "explanation": "Javob: 43.",
      "level": "easy",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-03",
      "question": "2 × 3 nechaga teng?",
      "options": [
        "5",
        "8",
        "7",
        "6"
      ],
      "answer": 3,
      "explanation": "Javob: 6.",
      "level": "easy",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-04",
      "question": "8 ta konfet 2 bolaga teng taqsimlandi. Har biriga nechtadan?",
      "options": [
        "4",
        "3",
        "5",
        "6"
      ],
      "answer": 0,
      "explanation": "Javob: 4.",
      "level": "easy",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-05",
      "question": "2 soat necha daqiqa?",
      "options": [
        "60",
        "110",
        "120",
        "200"
      ],
      "answer": 2,
      "explanation": "Javob: 120.",
      "level": "easy",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-06",
      "question": "To‘g‘ri to‘rtburchak tomonlari 3 sm va 5 sm. Perimetri necha sm?",
      "options": [
        "18",
        "17",
        "16",
        "15"
      ],
      "answer": 2,
      "explanation": "Javob: 16.",
      "level": "easy",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-07",
      "question": "31 + 15 ni hisoblang.",
      "options": [
        "46",
        "48",
        "45",
        "47"
      ],
      "answer": 0,
      "explanation": "Javob: 46.",
      "level": "easy",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-08",
      "question": "73 − 26 ni hisoblang.",
      "options": [
        "49",
        "47",
        "46",
        "48"
      ],
      "answer": 1,
      "explanation": "Javob: 47.",
      "level": "easy",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-09",
      "question": "3 × 4 nechaga teng?",
      "options": [
        "12",
        "13",
        "11",
        "14"
      ],
      "answer": 0,
      "explanation": "Javob: 12.",
      "level": "medium",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-10",
      "question": "15 ta konfet 3 bolaga teng taqsimlandi. Har biriga nechtadan?",
      "options": [
        "5",
        "4",
        "7",
        "6"
      ],
      "answer": 0,
      "explanation": "Javob: 5.",
      "level": "medium",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-11",
      "question": "3 soat necha daqiqa?",
      "options": [
        "90",
        "170",
        "300",
        "180"
      ],
      "answer": 3,
      "explanation": "Javob: 180.",
      "level": "medium",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-12",
      "question": "To‘g‘ri to‘rtburchak tomonlari 4 sm va 6 sm. Perimetri necha sm?",
      "options": [
        "21",
        "20",
        "22",
        "19"
      ],
      "answer": 1,
      "explanation": "Javob: 20.",
      "level": "medium",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-13",
      "question": "38 + 17 ni hisoblang.",
      "options": [
        "54",
        "55",
        "57",
        "56"
      ],
      "answer": 1,
      "explanation": "Javob: 55.",
      "level": "medium",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-14",
      "question": "80 − 29 ni hisoblang.",
      "options": [
        "51",
        "52",
        "50",
        "53"
      ],
      "answer": 0,
      "explanation": "Javob: 51.",
      "level": "medium",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-15",
      "question": "4 × 5 nechaga teng?",
      "options": [
        "22",
        "21",
        "20",
        "19"
      ],
      "answer": 2,
      "explanation": "Javob: 20.",
      "level": "medium",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-16",
      "question": "24 ta konfet 4 bolaga teng taqsimlandi. Har biriga nechtadan?",
      "options": [
        "7",
        "6",
        "8",
        "5"
      ],
      "answer": 1,
      "explanation": "Javob: 6.",
      "level": "medium",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-17",
      "question": "4 soat necha daqiqa?",
      "options": [
        "240",
        "400",
        "120",
        "230"
      ],
      "answer": 0,
      "explanation": "Javob: 240.",
      "level": "medium",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-18",
      "question": "To‘g‘ri to‘rtburchak tomonlari 5 sm va 7 sm. Perimetri necha sm?",
      "options": [
        "26",
        "23",
        "25",
        "24"
      ],
      "answer": 3,
      "explanation": "Javob: 24.",
      "level": "medium",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-19",
      "question": "45 + 19 ni hisoblang.",
      "options": [
        "63",
        "65",
        "66",
        "64"
      ],
      "answer": 3,
      "explanation": "Javob: 64.",
      "level": "medium",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-20",
      "question": "87 − 32 ni hisoblang.",
      "options": [
        "55",
        "54",
        "56",
        "57"
      ],
      "answer": 0,
      "explanation": "Javob: 55.",
      "level": "medium",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-21",
      "question": "5 × 6 nechaga teng?",
      "options": [
        "31",
        "32",
        "29",
        "30"
      ],
      "answer": 3,
      "explanation": "Javob: 30.",
      "level": "medium",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-22",
      "question": "35 ta konfet 5 bolaga teng taqsimlandi. Har biriga nechtadan?",
      "options": [
        "8",
        "9",
        "7",
        "6"
      ],
      "answer": 2,
      "explanation": "Javob: 7.",
      "level": "medium",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-23",
      "question": "5 soat necha daqiqa?",
      "options": [
        "290",
        "500",
        "150",
        "300"
      ],
      "answer": 3,
      "explanation": "Javob: 300.",
      "level": "medium",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-24",
      "question": "To‘g‘ri to‘rtburchak tomonlari 6 sm va 8 sm. Perimetri necha sm?",
      "options": [
        "30",
        "27",
        "29",
        "28"
      ],
      "answer": 3,
      "explanation": "Javob: 28.",
      "level": "medium",
      "topicId": "math-grade-2"
    },
    {
      "id": "math-02-25",
      "question": "Ketma-ketlikni davom ettiring: 3, 6, 9, 12, ...",
      "options": [
        "14",
        "16",
        "17",
        "15"
      ],
      "answer": 3,
      "explanation": "Javob: 15.",
      "level": "medium",
      "topicId": "math-grade-2-logic"
    },
    {
      "id": "math-02-26",
      "question": "Ali Validan baland, Vali Sardordan baland. Kim eng past?",
      "options": [
        "Aniqlab bo‘lmaydi",
        "Sardor",
        "Ali",
        "Vali"
      ],
      "answer": 1,
      "explanation": "Javob: Sardor.",
      "level": "medium",
      "topicId": "math-grade-2-logic"
    },
    {
      "id": "math-02-27",
      "question": "3 ta qizil, 2 ta ko‘k kub bor. Ikkita ko‘k kubni olsak, nechta kub qoladi?",
      "options": [
        "5",
        "2",
        "4",
        "3"
      ],
      "answer": 3,
      "explanation": "Javob: 3.",
      "level": "medium",
      "topicId": "math-grade-2-logic"
    },
    {
      "id": "math-02-28",
      "question": "Dushanbadan keyingi kun qaysi?",
      "options": [
        "Yakshanba",
        "Chorshanba",
        "Juma",
        "Seshanba"
      ],
      "answer": 3,
      "explanation": "Javob: Seshanba.",
      "level": "medium",
      "topicId": "math-grade-2-logic"
    },
    {
      "id": "math-02-29",
      "question": "Qaysi shaklning burchagi yo‘q?",
      "options": [
        "Kvadrat",
        "Doira",
        "To‘rtburchak",
        "Uchburchak"
      ],
      "answer": 1,
      "explanation": "Javob: Doira.",
      "level": "medium",
      "topicId": "math-grade-2-logic"
    },
    {
      "id": "math-02-30",
      "question": "Qutida 6 ta to‘p bor. Har safar 2 tadan olib, ikki marta olsak, nechta qoladi?",
      "options": [
        "2",
        "4",
        "1",
        "3"
      ],
      "answer": 0,
      "explanation": "Javob: 2.",
      "level": "medium",
      "topicId": "math-grade-2-logic"
    }
  ],
  "3": [
    {
      "id": "math-03-01",
      "question": "126 + 235 ni hisoblang.",
      "options": [
        "362",
        "363",
        "361",
        "360"
      ],
      "answer": 2,
      "explanation": "Javob: 361.",
      "level": "easy",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-02",
      "question": "732 − 215 ni hisoblang.",
      "options": [
        "519",
        "517",
        "516",
        "518"
      ],
      "answer": 1,
      "explanation": "Javob: 517.",
      "level": "easy",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-03",
      "question": "12 × 4 ni hisoblang.",
      "options": [
        "47",
        "48",
        "49",
        "50"
      ],
      "answer": 1,
      "explanation": "Javob: 48.",
      "level": "easy",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-04",
      "question": "84 ÷ 7 ni hisoblang.",
      "options": [
        "11",
        "14",
        "13",
        "12"
      ],
      "answer": 3,
      "explanation": "Javob: 12.",
      "level": "easy",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-05",
      "question": "Uzunligi 5 sm va eni 7 sm bo‘lgan to‘rtburchak yuzi necha sm²?",
      "options": [
        "37",
        "35",
        "36",
        "34"
      ],
      "answer": 1,
      "explanation": "Javob: 35.",
      "level": "easy",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-06",
      "question": "3 metr necha santimetr?",
      "options": [
        "310",
        "30",
        "3000",
        "300"
      ],
      "answer": 3,
      "explanation": "Javob: 300.",
      "level": "easy",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-07",
      "question": "157 + 259 ni hisoblang.",
      "options": [
        "415",
        "418",
        "417",
        "416"
      ],
      "answer": 3,
      "explanation": "Javob: 416.",
      "level": "easy",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-08",
      "question": "756 − 234 ni hisoblang.",
      "options": [
        "521",
        "522",
        "524",
        "523"
      ],
      "answer": 1,
      "explanation": "Javob: 522.",
      "level": "easy",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-09",
      "question": "15 × 5 ni hisoblang.",
      "options": [
        "75",
        "77",
        "74",
        "76"
      ],
      "answer": 0,
      "explanation": "Javob: 75.",
      "level": "medium",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-10",
      "question": "112 ÷ 8 ni hisoblang.",
      "options": [
        "15",
        "16",
        "13",
        "14"
      ],
      "answer": 3,
      "explanation": "Javob: 14.",
      "level": "medium",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-11",
      "question": "Uzunligi 6 sm va eni 8 sm bo‘lgan to‘rtburchak yuzi necha sm²?",
      "options": [
        "47",
        "49",
        "48",
        "50"
      ],
      "answer": 2,
      "explanation": "Javob: 48.",
      "level": "medium",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-12",
      "question": "4 metr necha santimetr?",
      "options": [
        "4000",
        "410",
        "400",
        "40"
      ],
      "answer": 2,
      "explanation": "Javob: 400.",
      "level": "medium",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-13",
      "question": "188 + 283 ni hisoblang.",
      "options": [
        "470",
        "472",
        "471",
        "473"
      ],
      "answer": 2,
      "explanation": "Javob: 471.",
      "level": "medium",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-14",
      "question": "780 − 253 ni hisoblang.",
      "options": [
        "529",
        "527",
        "528",
        "526"
      ],
      "answer": 1,
      "explanation": "Javob: 527.",
      "level": "medium",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-15",
      "question": "18 × 6 ni hisoblang.",
      "options": [
        "109",
        "110",
        "107",
        "108"
      ],
      "answer": 3,
      "explanation": "Javob: 108.",
      "level": "medium",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-16",
      "question": "144 ÷ 9 ni hisoblang.",
      "options": [
        "16",
        "15",
        "18",
        "17"
      ],
      "answer": 0,
      "explanation": "Javob: 16.",
      "level": "medium",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-17",
      "question": "Uzunligi 7 sm va eni 9 sm bo‘lgan to‘rtburchak yuzi necha sm²?",
      "options": [
        "65",
        "62",
        "64",
        "63"
      ],
      "answer": 3,
      "explanation": "Javob: 63.",
      "level": "medium",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-18",
      "question": "5 metr necha santimetr?",
      "options": [
        "50",
        "5000",
        "500",
        "510"
      ],
      "answer": 2,
      "explanation": "Javob: 500.",
      "level": "medium",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-19",
      "question": "219 + 307 ni hisoblang.",
      "options": [
        "525",
        "528",
        "526",
        "527"
      ],
      "answer": 2,
      "explanation": "Javob: 526.",
      "level": "medium",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-20",
      "question": "804 − 272 ni hisoblang.",
      "options": [
        "534",
        "531",
        "532",
        "533"
      ],
      "answer": 2,
      "explanation": "Javob: 532.",
      "level": "medium",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-21",
      "question": "21 × 7 ni hisoblang.",
      "options": [
        "149",
        "148",
        "146",
        "147"
      ],
      "answer": 3,
      "explanation": "Javob: 147.",
      "level": "medium",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-22",
      "question": "180 ÷ 10 ni hisoblang.",
      "options": [
        "19",
        "18",
        "20",
        "17"
      ],
      "answer": 1,
      "explanation": "Javob: 18.",
      "level": "medium",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-23",
      "question": "Uzunligi 8 sm va eni 10 sm bo‘lgan to‘rtburchak yuzi necha sm²?",
      "options": [
        "79",
        "82",
        "80",
        "81"
      ],
      "answer": 2,
      "explanation": "Javob: 80.",
      "level": "medium",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-24",
      "question": "6 metr necha santimetr?",
      "options": [
        "610",
        "60",
        "6000",
        "600"
      ],
      "answer": 3,
      "explanation": "Javob: 600.",
      "level": "medium",
      "topicId": "math-grade-3"
    },
    {
      "id": "math-03-25",
      "question": "Ketma-ketlikni davom ettiring: 5, 8, 11, 14, ...",
      "options": [
        "16",
        "18",
        "17",
        "19"
      ],
      "answer": 2,
      "explanation": "Javob: 17.",
      "level": "medium",
      "topicId": "math-grade-3-logic"
    },
    {
      "id": "math-03-26",
      "question": "Malika Azimdan oldinda, Azim esa Umiddan oldinda. Uchalasidan kim o‘rtada?",
      "options": [
        "Umid",
        "Azim",
        "Malika",
        "Aniqlab bo‘lmaydi"
      ],
      "answer": 1,
      "explanation": "Javob: Azim.",
      "level": "medium",
      "topicId": "math-grade-3-logic"
    },
    {
      "id": "math-03-27",
      "question": "6 ta quyonning jami nechta qulog‘i bor?",
      "options": [
        "14",
        "11",
        "13",
        "12"
      ],
      "answer": 3,
      "explanation": "Javob: 12.",
      "level": "medium",
      "topicId": "math-grade-3-logic"
    },
    {
      "id": "math-03-28",
      "question": "Qaysi son boshqalaridan farq qiladi: 12, 18, 21, 24?",
      "options": [
        "12",
        "18",
        "21",
        "24"
      ],
      "answer": 2,
      "explanation": "21 — yagona toq son.",
      "level": "medium",
      "topicId": "math-grade-3-logic"
    },
    {
      "id": "math-03-29",
      "question": "Bugun chorshanba. Ikki kundan keyin qaysi kun?",
      "options": [
        "Shanba",
        "Payshanba",
        "Juma",
        "Yakshanba"
      ],
      "answer": 2,
      "explanation": "Javob: Juma.",
      "level": "medium",
      "topicId": "math-grade-3-logic"
    },
    {
      "id": "math-03-30",
      "question": "Safda Anvar oldidan 4 kishi, orqasidan 3 kishi turibdi. Safda jami nechta kishi bor?",
      "options": [
        "10",
        "9",
        "8",
        "7"
      ],
      "answer": 2,
      "explanation": "Javob: 8.",
      "level": "medium",
      "topicId": "math-grade-3-logic"
    }
  ],
  "4": [
    {
      "id": "math-04-01",
      "question": "1245 + 368 ni hisoblang.",
      "options": [
        "1615",
        "1614",
        "1613",
        "1612"
      ],
      "answer": 2,
      "explanation": "Javob: 1613.",
      "level": "easy",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-02",
      "question": "43 × 12 ni hisoblang.",
      "options": [
        "516",
        "515",
        "517",
        "518"
      ],
      "answer": 0,
      "explanation": "Javob: 516.",
      "level": "easy",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-03",
      "question": "376 ÷ 8 ni hisoblang.",
      "options": [
        "47",
        "48",
        "46",
        "49"
      ],
      "answer": 0,
      "explanation": "Javob: 47.",
      "level": "easy",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-04",
      "question": "4 kg 300 g necha gramm?",
      "options": [
        "4300",
        "700",
        "7000",
        "4030"
      ],
      "answer": 0,
      "explanation": "Javob: 4300.",
      "level": "easy",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-05",
      "question": "24 ning 1/3 qismini toping.",
      "options": [
        "10",
        "9",
        "7",
        "8"
      ],
      "answer": 3,
      "explanation": "Javob: 8.",
      "level": "easy",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-06",
      "question": "To‘g‘ri to‘rtburchakning yuzi 54 sm², eni 6 sm. Uzunligi necha sm?",
      "options": [
        "10",
        "8",
        "11",
        "9"
      ],
      "answer": 3,
      "explanation": "Javob: 9.",
      "level": "easy",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-07",
      "question": "1356 + 495 ni hisoblang.",
      "options": [
        "1850",
        "1851",
        "1853",
        "1852"
      ],
      "answer": 1,
      "explanation": "Javob: 1851.",
      "level": "easy",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-08",
      "question": "50 × 15 ni hisoblang.",
      "options": [
        "750",
        "752",
        "749",
        "751"
      ],
      "answer": 0,
      "explanation": "Javob: 750.",
      "level": "easy",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-09",
      "question": "450 ÷ 9 ni hisoblang.",
      "options": [
        "49",
        "52",
        "51",
        "50"
      ],
      "answer": 3,
      "explanation": "Javob: 50.",
      "level": "medium",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-10",
      "question": "5 kg 400 g necha gramm?",
      "options": [
        "5040",
        "5400",
        "900",
        "9000"
      ],
      "answer": 1,
      "explanation": "Javob: 5400.",
      "level": "medium",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-11",
      "question": "36 ning 1/4 qismini toping.",
      "options": [
        "9",
        "11",
        "8",
        "10"
      ],
      "answer": 0,
      "explanation": "Javob: 9.",
      "level": "medium",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-12",
      "question": "To‘g‘ri to‘rtburchakning yuzi 70 sm², eni 7 sm. Uzunligi necha sm?",
      "options": [
        "12",
        "10",
        "11",
        "9"
      ],
      "answer": 1,
      "explanation": "Javob: 10.",
      "level": "medium",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-13",
      "question": "1467 + 622 ni hisoblang.",
      "options": [
        "2088",
        "2091",
        "2090",
        "2089"
      ],
      "answer": 3,
      "explanation": "Javob: 2089.",
      "level": "medium",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-14",
      "question": "57 × 18 ni hisoblang.",
      "options": [
        "1027",
        "1028",
        "1025",
        "1026"
      ],
      "answer": 3,
      "explanation": "Javob: 1026.",
      "level": "medium",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-15",
      "question": "530 ÷ 10 ni hisoblang.",
      "options": [
        "53",
        "55",
        "52",
        "54"
      ],
      "answer": 0,
      "explanation": "Javob: 53.",
      "level": "medium",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-16",
      "question": "6 kg 500 g necha gramm?",
      "options": [
        "6500",
        "1100",
        "11000",
        "6050"
      ],
      "answer": 0,
      "explanation": "Javob: 6500.",
      "level": "medium",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-17",
      "question": "45 ning 1/5 qismini toping.",
      "options": [
        "9",
        "8",
        "10",
        "11"
      ],
      "answer": 0,
      "explanation": "Javob: 9.",
      "level": "medium",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-18",
      "question": "To‘g‘ri to‘rtburchakning yuzi 88 sm², eni 8 sm. Uzunligi necha sm?",
      "options": [
        "12",
        "11",
        "10",
        "13"
      ],
      "answer": 1,
      "explanation": "Javob: 11.",
      "level": "medium",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-19",
      "question": "1578 + 749 ni hisoblang.",
      "options": [
        "2326",
        "2329",
        "2328",
        "2327"
      ],
      "answer": 3,
      "explanation": "Javob: 2327.",
      "level": "medium",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-20",
      "question": "64 × 21 ni hisoblang.",
      "options": [
        "1343",
        "1345",
        "1344",
        "1346"
      ],
      "answer": 2,
      "explanation": "Javob: 1344.",
      "level": "medium",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-21",
      "question": "616 ÷ 11 ni hisoblang.",
      "options": [
        "56",
        "58",
        "57",
        "55"
      ],
      "answer": 0,
      "explanation": "Javob: 56.",
      "level": "medium",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-22",
      "question": "7 kg 600 g necha gramm?",
      "options": [
        "7060",
        "13000",
        "1300",
        "7600"
      ],
      "answer": 3,
      "explanation": "Javob: 7600.",
      "level": "medium",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-23",
      "question": "60 ning 1/6 qismini toping.",
      "options": [
        "10",
        "12",
        "11",
        "9"
      ],
      "answer": 0,
      "explanation": "Javob: 10.",
      "level": "medium",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-24",
      "question": "To‘g‘ri to‘rtburchakning yuzi 108 sm², eni 9 sm. Uzunligi necha sm?",
      "options": [
        "12",
        "14",
        "13",
        "11"
      ],
      "answer": 0,
      "explanation": "Javob: 12.",
      "level": "medium",
      "topicId": "math-grade-4"
    },
    {
      "id": "math-04-25",
      "question": "Ketma-ketlikni davom ettiring: 6, 9, 12, 15, ...",
      "options": [
        "19",
        "20",
        "17",
        "18"
      ],
      "answer": 3,
      "explanation": "Javob: 18.",
      "level": "medium",
      "topicId": "math-grade-4-logic"
    },
    {
      "id": "math-04-26",
      "question": "Malika Azimdan oldinda, Azim esa Umiddan oldinda. Uchalasidan kim o‘rtada?",
      "options": [
        "Azim",
        "Aniqlab bo‘lmaydi",
        "Malika",
        "Umid"
      ],
      "answer": 0,
      "explanation": "Javob: Azim.",
      "level": "medium",
      "topicId": "math-grade-4-logic"
    },
    {
      "id": "math-04-27",
      "question": "7 ta quyonning jami nechta qulog‘i bor?",
      "options": [
        "14",
        "15",
        "16",
        "13"
      ],
      "answer": 0,
      "explanation": "Javob: 14.",
      "level": "medium",
      "topicId": "math-grade-4-logic"
    },
    {
      "id": "math-04-28",
      "question": "Qaysi son boshqalaridan farq qiladi: 12, 18, 21, 24?",
      "options": [
        "24",
        "18",
        "12",
        "21"
      ],
      "answer": 3,
      "explanation": "21 — yagona toq son.",
      "level": "medium",
      "topicId": "math-grade-4-logic"
    },
    {
      "id": "math-04-29",
      "question": "Bugun chorshanba. Ikki kundan keyin qaysi kun?",
      "options": [
        "Shanba",
        "Juma",
        "Yakshanba",
        "Payshanba"
      ],
      "answer": 1,
      "explanation": "Javob: Juma.",
      "level": "medium",
      "topicId": "math-grade-4-logic"
    },
    {
      "id": "math-04-30",
      "question": "Safda Anvar oldidan 5 kishi, orqasidan 3 kishi turibdi. Safda jami nechta kishi bor?",
      "options": [
        "9",
        "10",
        "8",
        "11"
      ],
      "answer": 0,
      "explanation": "Javob: 9.",
      "level": "medium",
      "topicId": "math-grade-4-logic"
    }
  ],
  "5": [
    {
      "id": "math-05-01",
      "question": "1/3 + 1/4 ni hisoblang.",
      "options": [
        "7/12",
        "2/7",
        "1/12",
        "5/6"
      ],
      "answer": 0,
      "explanation": "Javob: 7/12.",
      "level": "easy",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-02",
      "question": "13² − 4² ni hisoblang.",
      "options": [
        "153",
        "154",
        "152",
        "155"
      ],
      "answer": 0,
      "explanation": "Javob: 153.",
      "level": "easy",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-03",
      "question": "80 ning 25 foizini toping.",
      "options": [
        "20",
        "21",
        "19",
        "22"
      ],
      "answer": 0,
      "explanation": "Javob: 20.",
      "level": "easy",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-04",
      "question": "Tenglama: 3x + 7 = 34. x ni toping.",
      "options": [
        "10",
        "11",
        "9",
        "8"
      ],
      "answer": 2,
      "explanation": "Javob: 9.",
      "level": "easy",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-05",
      "question": "To‘g‘ri to‘rtburchakning perimetri 30 sm, uzunligi 9 sm. Eni necha sm?",
      "options": [
        "8",
        "7",
        "5",
        "6"
      ],
      "answer": 3,
      "explanation": "Javob: 6.",
      "level": "easy",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-06",
      "question": "2 so‘mdan 3 ta buyum va 5 so‘mlik bitta buyum olindi. Jami necha so‘m?",
      "options": [
        "10",
        "12",
        "13",
        "11"
      ],
      "answer": 3,
      "explanation": "Javob: 11.",
      "level": "easy",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-07",
      "question": "1/4 + 1/5 ni hisoblang.",
      "options": [
        "13/20",
        "1/20",
        "2/9",
        "9/20"
      ],
      "answer": 3,
      "explanation": "Javob: 9/20.",
      "level": "easy",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-08",
      "question": "14² − 5² ni hisoblang.",
      "options": [
        "170",
        "173",
        "171",
        "172"
      ],
      "answer": 2,
      "explanation": "Javob: 171.",
      "level": "easy",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-09",
      "question": "100 ning 25 foizini toping.",
      "options": [
        "25",
        "26",
        "27",
        "24"
      ],
      "answer": 0,
      "explanation": "Javob: 25.",
      "level": "medium",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-10",
      "question": "Tenglama: 3x + 8 = 38. x ni toping.",
      "options": [
        "12",
        "11",
        "9",
        "10"
      ],
      "answer": 3,
      "explanation": "Javob: 10.",
      "level": "medium",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-11",
      "question": "To‘g‘ri to‘rtburchakning perimetri 34 sm, uzunligi 10 sm. Eni necha sm?",
      "options": [
        "9",
        "7",
        "6",
        "8"
      ],
      "answer": 1,
      "explanation": "Javob: 7.",
      "level": "medium",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-12",
      "question": "3 so‘mdan 4 ta buyum va 5 so‘mlik bitta buyum olindi. Jami necha so‘m?",
      "options": [
        "16",
        "18",
        "19",
        "17"
      ],
      "answer": 3,
      "explanation": "Javob: 17.",
      "level": "medium",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-13",
      "question": "1/5 + 1/6 ni hisoblang.",
      "options": [
        "11/30",
        "2/11",
        "8/15",
        "1/30"
      ],
      "answer": 0,
      "explanation": "Javob: 11/30.",
      "level": "medium",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-14",
      "question": "15² − 6² ni hisoblang.",
      "options": [
        "188",
        "189",
        "191",
        "190"
      ],
      "answer": 1,
      "explanation": "Javob: 189.",
      "level": "medium",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-15",
      "question": "120 ning 25 foizini toping.",
      "options": [
        "29",
        "31",
        "32",
        "30"
      ],
      "answer": 3,
      "explanation": "Javob: 30.",
      "level": "medium",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-16",
      "question": "Tenglama: 3x + 9 = 42. x ni toping.",
      "options": [
        "13",
        "10",
        "12",
        "11"
      ],
      "answer": 3,
      "explanation": "Javob: 11.",
      "level": "medium",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-17",
      "question": "To‘g‘ri to‘rtburchakning perimetri 38 sm, uzunligi 11 sm. Eni necha sm?",
      "options": [
        "10",
        "7",
        "8",
        "9"
      ],
      "answer": 2,
      "explanation": "Javob: 8.",
      "level": "medium",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-18",
      "question": "4 so‘mdan 5 ta buyum va 5 so‘mlik bitta buyum olindi. Jami necha so‘m?",
      "options": [
        "26",
        "27",
        "25",
        "24"
      ],
      "answer": 2,
      "explanation": "Javob: 25.",
      "level": "medium",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-19",
      "question": "1/6 + 1/7 ni hisoblang.",
      "options": [
        "2/13",
        "1/42",
        "13/42",
        "19/42"
      ],
      "answer": 2,
      "explanation": "Javob: 13/42.",
      "level": "medium",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-20",
      "question": "16² − 7² ni hisoblang.",
      "options": [
        "209",
        "206",
        "208",
        "207"
      ],
      "answer": 3,
      "explanation": "Javob: 207.",
      "level": "medium",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-21",
      "question": "140 ning 25 foizini toping.",
      "options": [
        "37",
        "34",
        "36",
        "35"
      ],
      "answer": 3,
      "explanation": "Javob: 35.",
      "level": "medium",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-22",
      "question": "Tenglama: 3x + 10 = 46. x ni toping.",
      "options": [
        "14",
        "13",
        "11",
        "12"
      ],
      "answer": 3,
      "explanation": "Javob: 12.",
      "level": "medium",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-23",
      "question": "To‘g‘ri to‘rtburchakning perimetri 42 sm, uzunligi 12 sm. Eni necha sm?",
      "options": [
        "8",
        "9",
        "11",
        "10"
      ],
      "answer": 1,
      "explanation": "Javob: 9.",
      "level": "medium",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-24",
      "question": "5 so‘mdan 6 ta buyum va 5 so‘mlik bitta buyum olindi. Jami necha so‘m?",
      "options": [
        "34",
        "37",
        "35",
        "36"
      ],
      "answer": 2,
      "explanation": "Javob: 35.",
      "level": "medium",
      "topicId": "math-grade-5"
    },
    {
      "id": "math-05-25",
      "question": "Ketma-ketlik: 6, 12, 24, 48, ... Keyingi son?",
      "options": [
        "96",
        "97",
        "95",
        "98"
      ],
      "answer": 0,
      "explanation": "Javob: 96.",
      "level": "medium",
      "topicId": "math-grade-5-logic"
    },
    {
      "id": "math-05-26",
      "question": "Hammasi 3 ga bo‘linadigan sonlar qatorida ortiqcha sonni toping.",
      "options": [
        "25",
        "21",
        "18",
        "27"
      ],
      "answer": 0,
      "explanation": "Javob: 25.",
      "level": "medium",
      "topicId": "math-grade-5-logic"
    },
    {
      "id": "math-05-27",
      "question": "5 kishi bir-biri bilan bir martadan qo‘l berib ko‘rishsa, jami nechta qo‘l siqish bo‘ladi?",
      "options": [
        "12",
        "11",
        "9",
        "10"
      ],
      "answer": 3,
      "explanation": "Javob: 10.",
      "level": "medium",
      "topicId": "math-grade-5-logic"
    },
    {
      "id": "math-05-28",
      "question": "Uchta qutining bittasida sovg‘a bor. Har qutini tekshirish bilan eng ko‘pi nechta qutini ochish kerak (sovg‘ani olish uchun)?",
      "options": [
        "5",
        "2",
        "4",
        "3"
      ],
      "answer": 3,
      "explanation": "Javob: 3.",
      "level": "medium",
      "topicId": "math-grade-5-logic"
    },
    {
      "id": "math-05-29",
      "question": "Akmal ukasidan 4 yosh katta. Ukasi 7 yoshda. 3 yildan so‘ng yoshlar farqi necha yil bo‘ladi?",
      "options": [
        "4",
        "3",
        "5",
        "6"
      ],
      "answer": 0,
      "explanation": "Javob: 4.",
      "level": "medium",
      "topicId": "math-grade-5-logic"
    },
    {
      "id": "math-05-30",
      "question": "Barcha kvadratlar to‘rtburchak. Hamma to‘rtburchaklar kvadratmi?",
      "options": [
        "Faqat bog‘liq",
        "Har doim",
        "Ha",
        "Yo‘q"
      ],
      "answer": 3,
      "explanation": "Javob: Yo‘q.",
      "level": "medium",
      "topicId": "math-grade-5-logic"
    }
  ],
  "6": [
    {
      "id": "math-06-01",
      "question": "−7 + 5 − 3 ni hisoblang.",
      "options": [
        "-3",
        "-5",
        "-6",
        "-4"
      ],
      "answer": 1,
      "explanation": "Javob: -5.",
      "level": "easy",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-02",
      "question": "2/5 ÷ 2/5 ni hisoblang.",
      "options": [
        "1/5",
        "4/5",
        "3/2",
        "1"
      ],
      "answer": 3,
      "explanation": "Javob: 1.",
      "level": "easy",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-03",
      "question": "12 va 18 sonlarining EKUBini toping.",
      "options": [
        "5",
        "8",
        "6",
        "7"
      ],
      "answer": 2,
      "explanation": "Javob: 6.",
      "level": "easy",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-04",
      "question": "150 ning 12 foizini toping.",
      "options": [
        "17",
        "18",
        "19",
        "20"
      ],
      "answer": 1,
      "explanation": "Javob: 18.",
      "level": "easy",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-05",
      "question": "Ikki sonning nisbati 3:5, yig‘indisi 32. Kichik sonni toping.",
      "options": [
        "11",
        "13",
        "14",
        "12"
      ],
      "answer": 3,
      "explanation": "Javob: 12.",
      "level": "easy",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-06",
      "question": "Kubning qirrasi 4 sm. Hajmi necha sm³?",
      "options": [
        "65",
        "66",
        "63",
        "64"
      ],
      "answer": 3,
      "explanation": "Javob: 64.",
      "level": "easy",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-07",
      "question": "−8 + 6 − 3 ni hisoblang.",
      "options": [
        "-4",
        "-5",
        "-6",
        "-3"
      ],
      "answer": 1,
      "explanation": "Javob: -5.",
      "level": "easy",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-08",
      "question": "3/6 ÷ 2/6 ni hisoblang.",
      "options": [
        "2/3",
        "3/2",
        "5/6",
        "1/4"
      ],
      "answer": 1,
      "explanation": "Javob: 3/2.",
      "level": "easy",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-09",
      "question": "14 va 21 sonlarining EKUBini toping.",
      "options": [
        "8",
        "9",
        "7",
        "6"
      ],
      "answer": 2,
      "explanation": "Javob: 7.",
      "level": "medium",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-10",
      "question": "200 ning 12 foizini toping.",
      "options": [
        "23",
        "26",
        "25",
        "24"
      ],
      "answer": 3,
      "explanation": "Javob: 24.",
      "level": "medium",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-11",
      "question": "Ikki sonning nisbati 4:6, yig‘indisi 40. Kichik sonni toping.",
      "options": [
        "17",
        "15",
        "18",
        "16"
      ],
      "answer": 3,
      "explanation": "Javob: 16.",
      "level": "medium",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-12",
      "question": "Kubning qirrasi 5 sm. Hajmi necha sm³?",
      "options": [
        "126",
        "124",
        "125",
        "127"
      ],
      "answer": 2,
      "explanation": "Javob: 125.",
      "level": "medium",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-13",
      "question": "−9 + 7 − 3 ni hisoblang.",
      "options": [
        "-6",
        "-4",
        "-3",
        "-5"
      ],
      "answer": 3,
      "explanation": "Javob: -5.",
      "level": "medium",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-14",
      "question": "4/7 ÷ 2/7 ni hisoblang.",
      "options": [
        "2",
        "6/7",
        "2/7",
        "1/2"
      ],
      "answer": 0,
      "explanation": "Javob: 2.",
      "level": "medium",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-15",
      "question": "16 va 24 sonlarining EKUBini toping.",
      "options": [
        "10",
        "7",
        "8",
        "9"
      ],
      "answer": 2,
      "explanation": "Javob: 8.",
      "level": "medium",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-16",
      "question": "250 ning 12 foizini toping.",
      "options": [
        "32",
        "29",
        "30",
        "31"
      ],
      "answer": 2,
      "explanation": "Javob: 30.",
      "level": "medium",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-17",
      "question": "Ikki sonning nisbati 5:7, yig‘indisi 48. Kichik sonni toping.",
      "options": [
        "22",
        "20",
        "21",
        "19"
      ],
      "answer": 1,
      "explanation": "Javob: 20.",
      "level": "medium",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-18",
      "question": "Kubning qirrasi 6 sm. Hajmi necha sm³?",
      "options": [
        "215",
        "218",
        "216",
        "217"
      ],
      "answer": 2,
      "explanation": "Javob: 216.",
      "level": "medium",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-19",
      "question": "−10 + 8 − 3 ni hisoblang.",
      "options": [
        "-3",
        "-4",
        "-5",
        "-6"
      ],
      "answer": 2,
      "explanation": "Javob: -5.",
      "level": "medium",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-20",
      "question": "5/8 ÷ 2/8 ni hisoblang.",
      "options": [
        "7/8",
        "2/5",
        "5/2",
        "5/16"
      ],
      "answer": 2,
      "explanation": "Javob: 5/2.",
      "level": "medium",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-21",
      "question": "18 va 27 sonlarining EKUBini toping.",
      "options": [
        "9",
        "8",
        "10",
        "11"
      ],
      "answer": 0,
      "explanation": "Javob: 9.",
      "level": "medium",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-22",
      "question": "300 ning 12 foizini toping.",
      "options": [
        "36",
        "35",
        "38",
        "37"
      ],
      "answer": 0,
      "explanation": "Javob: 36.",
      "level": "medium",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-23",
      "question": "Ikki sonning nisbati 6:8, yig‘indisi 56. Kichik sonni toping.",
      "options": [
        "23",
        "26",
        "25",
        "24"
      ],
      "answer": 3,
      "explanation": "Javob: 24.",
      "level": "medium",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-24",
      "question": "Kubning qirrasi 7 sm. Hajmi necha sm³?",
      "options": [
        "342",
        "345",
        "344",
        "343"
      ],
      "answer": 3,
      "explanation": "Javob: 343.",
      "level": "medium",
      "topicId": "math-grade-6"
    },
    {
      "id": "math-06-25",
      "question": "Ketma-ketlik: 7, 14, 28, 56, ... Keyingi son?",
      "options": [
        "112",
        "111",
        "113",
        "114"
      ],
      "answer": 0,
      "explanation": "Javob: 112.",
      "level": "medium",
      "topicId": "math-grade-6-logic"
    },
    {
      "id": "math-06-26",
      "question": "Hammasi 3 ga bo‘linadigan sonlar qatorida ortiqcha sonni toping.",
      "options": [
        "21",
        "27",
        "25",
        "18"
      ],
      "answer": 2,
      "explanation": "Javob: 25.",
      "level": "medium",
      "topicId": "math-grade-6-logic"
    },
    {
      "id": "math-06-27",
      "question": "6 kishi bir-biri bilan bir martadan qo‘l berib ko‘rishsa, jami nechta qo‘l siqish bo‘ladi?",
      "options": [
        "14",
        "16",
        "17",
        "15"
      ],
      "answer": 3,
      "explanation": "Javob: 15.",
      "level": "medium",
      "topicId": "math-grade-6-logic"
    },
    {
      "id": "math-06-28",
      "question": "Uchta qutining bittasida sovg‘a bor. Har qutini tekshirish bilan eng ko‘pi nechta qutini ochish kerak (sovg‘ani olish uchun)?",
      "options": [
        "5",
        "3",
        "2",
        "4"
      ],
      "answer": 1,
      "explanation": "Javob: 3.",
      "level": "medium",
      "topicId": "math-grade-6-logic"
    },
    {
      "id": "math-06-29",
      "question": "Akmal ukasidan 4 yosh katta. Ukasi 8 yoshda. 3 yildan so‘ng yoshlar farqi necha yil bo‘ladi?",
      "options": [
        "3",
        "6",
        "4",
        "5"
      ],
      "answer": 2,
      "explanation": "Javob: 4.",
      "level": "medium",
      "topicId": "math-grade-6-logic"
    },
    {
      "id": "math-06-30",
      "question": "Barcha kvadratlar to‘rtburchak. Hamma to‘rtburchaklar kvadratmi?",
      "options": [
        "Yo‘q",
        "Ha",
        "Har doim",
        "Faqat bog‘liq"
      ],
      "answer": 0,
      "explanation": "Javob: Yo‘q.",
      "level": "medium",
      "topicId": "math-grade-6-logic"
    }
  ],
  "7": [
    {
      "id": "math-07-01",
      "question": "4x − 5 = 7. x ni toping.",
      "options": [
        "2",
        "5",
        "3",
        "4"
      ],
      "answer": 2,
      "explanation": "Javob: 3.",
      "level": "easy",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-02",
      "question": "(2x + 3)² ifodasida x² oldidagi koeffitsiyent nechaga teng?",
      "options": [
        "6",
        "3",
        "4",
        "5"
      ],
      "answer": 2,
      "explanation": "Javob: 4.",
      "level": "easy",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-03",
      "question": "2x + y = 11, x − y = -2. x ni toping.",
      "options": [
        "3",
        "5",
        "2",
        "4"
      ],
      "answer": 0,
      "explanation": "Javob: 3.",
      "level": "easy",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-04",
      "question": "Uchburchakning ikki burchagi 40° va 60°. Uchinchi burchak necha gradus?",
      "options": [
        "82",
        "81",
        "79",
        "80"
      ],
      "answer": 3,
      "explanation": "Javob: 80.",
      "level": "easy",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-05",
      "question": "y = 3x − 4. x = 4 bo‘lsa, y nechaga teng?",
      "options": [
        "9",
        "8",
        "7",
        "10"
      ],
      "answer": 1,
      "explanation": "Javob: 8.",
      "level": "easy",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-06",
      "question": "2/4 + 1/2 ni hisoblang.",
      "options": [
        "1/3",
        "1/2",
        "3/4",
        "1"
      ],
      "answer": 3,
      "explanation": "Javob: 1.",
      "level": "easy",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-07",
      "question": "5x − 6 = 14. x ni toping.",
      "options": [
        "6",
        "3",
        "4",
        "5"
      ],
      "answer": 2,
      "explanation": "Javob: 4.",
      "level": "easy",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-08",
      "question": "(3x + 4)² ifodasida x² oldidagi koeffitsiyent nechaga teng?",
      "options": [
        "9",
        "10",
        "8",
        "11"
      ],
      "answer": 0,
      "explanation": "Javob: 9.",
      "level": "easy",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-09",
      "question": "2x + y = 14, x − y = -2. x ni toping.",
      "options": [
        "6",
        "3",
        "4",
        "5"
      ],
      "answer": 2,
      "explanation": "Javob: 4.",
      "level": "medium",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-10",
      "question": "Uchburchakning ikki burchagi 45° va 57°. Uchinchi burchak necha gradus?",
      "options": [
        "77",
        "80",
        "78",
        "79"
      ],
      "answer": 2,
      "explanation": "Javob: 78.",
      "level": "medium",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-11",
      "question": "y = 4x − 5. x = 4 bo‘lsa, y nechaga teng?",
      "options": [
        "13",
        "12",
        "10",
        "11"
      ],
      "answer": 3,
      "explanation": "Javob: 11.",
      "level": "medium",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-12",
      "question": "3/5 + 1/2 ni hisoblang.",
      "options": [
        "4/5",
        "11/10",
        "1",
        "4/7"
      ],
      "answer": 1,
      "explanation": "Javob: 11/10.",
      "level": "medium",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-13",
      "question": "6x − 7 = 23. x ni toping.",
      "options": [
        "4",
        "5",
        "7",
        "6"
      ],
      "answer": 1,
      "explanation": "Javob: 5.",
      "level": "medium",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-14",
      "question": "(4x + 5)² ifodasida x² oldidagi koeffitsiyent nechaga teng?",
      "options": [
        "15",
        "17",
        "18",
        "16"
      ],
      "answer": 3,
      "explanation": "Javob: 16.",
      "level": "medium",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-15",
      "question": "2x + y = 17, x − y = -2. x ni toping.",
      "options": [
        "7",
        "4",
        "5",
        "6"
      ],
      "answer": 2,
      "explanation": "Javob: 5.",
      "level": "medium",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-16",
      "question": "Uchburchakning ikki burchagi 50° va 54°. Uchinchi burchak necha gradus?",
      "options": [
        "75",
        "78",
        "76",
        "77"
      ],
      "answer": 2,
      "explanation": "Javob: 76.",
      "level": "medium",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-17",
      "question": "y = 5x − 6. x = 4 bo‘lsa, y nechaga teng?",
      "options": [
        "13",
        "15",
        "14",
        "16"
      ],
      "answer": 2,
      "explanation": "Javob: 14.",
      "level": "medium",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-18",
      "question": "4/6 + 1/2 ni hisoblang.",
      "options": [
        "1",
        "7/6",
        "5/6",
        "5/8"
      ],
      "answer": 1,
      "explanation": "Javob: 7/6.",
      "level": "medium",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-19",
      "question": "7x − 8 = 34. x ni toping.",
      "options": [
        "7",
        "5",
        "8",
        "6"
      ],
      "answer": 3,
      "explanation": "Javob: 6.",
      "level": "medium",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-20",
      "question": "(5x + 6)² ifodasida x² oldidagi koeffitsiyent nechaga teng?",
      "options": [
        "24",
        "27",
        "25",
        "26"
      ],
      "answer": 2,
      "explanation": "Javob: 25.",
      "level": "medium",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-21",
      "question": "2x + y = 20, x − y = -2. x ni toping.",
      "options": [
        "7",
        "5",
        "8",
        "6"
      ],
      "answer": 3,
      "explanation": "Javob: 6.",
      "level": "medium",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-22",
      "question": "Uchburchakning ikki burchagi 55° va 51°. Uchinchi burchak necha gradus?",
      "options": [
        "74",
        "75",
        "73",
        "76"
      ],
      "answer": 0,
      "explanation": "Javob: 74.",
      "level": "medium",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-23",
      "question": "y = 6x − 7. x = 4 bo‘lsa, y nechaga teng?",
      "options": [
        "16",
        "17",
        "18",
        "19"
      ],
      "answer": 1,
      "explanation": "Javob: 17.",
      "level": "medium",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-24",
      "question": "5/7 + 1/2 ni hisoblang.",
      "options": [
        "17/14",
        "1",
        "2/3",
        "6/7"
      ],
      "answer": 0,
      "explanation": "Javob: 17/14.",
      "level": "medium",
      "topicId": "math-grade-7"
    },
    {
      "id": "math-07-25",
      "question": "Ketma-ketlik: 25, 36, 49, 64, ...",
      "options": [
        "81",
        "82",
        "80",
        "83"
      ],
      "answer": 0,
      "explanation": "Javob: 81.",
      "level": "medium",
      "topicId": "math-grade-7-logic"
    },
    {
      "id": "math-07-26",
      "question": "Agar barcha A lar B bo‘lsa va hech bir B C bo‘lmasa, A ning C bo‘lishi mumkinmi?",
      "options": [
        "Har doim",
        "Mumkin emas",
        "Aniqlab bo‘lmaydi",
        "Ba’zida"
      ],
      "answer": 1,
      "explanation": "Javob: Mumkin emas.",
      "level": "medium",
      "topicId": "math-grade-7-logic"
    },
    {
      "id": "math-07-27",
      "question": "4 xil futbolka va 4 xil shimdan bitta futbolka va bitta shimni necha usulda tanlash mumkin?",
      "options": [
        "18",
        "17",
        "15",
        "16"
      ],
      "answer": 3,
      "explanation": "Javob: 16.",
      "level": "medium",
      "topicId": "math-grade-7-logic"
    },
    {
      "id": "math-07-28",
      "question": "1, 1, 2, 3, 5, 8, ... ketma-ketlikdagi keyingi sonni toping.",
      "options": [
        "12",
        "14",
        "13",
        "11"
      ],
      "answer": 2,
      "explanation": "Javob: 13.",
      "level": "medium",
      "topicId": "math-grade-7-logic"
    },
    {
      "id": "math-07-29",
      "question": "Bir xonada 7 kishi bor. Har biri qolganlarning barchasi bilan bir martadan o‘yin o‘ynasa, jami nechta juftlik bo‘ladi?",
      "options": [
        "22",
        "23",
        "21",
        "20"
      ],
      "answer": 2,
      "explanation": "Javob: 21.",
      "level": "medium",
      "topicId": "math-grade-7-logic"
    },
    {
      "id": "math-07-30",
      "question": "Bir soat 9 daqiqaga oldinda yuradi. Haqiqiy vaqt 12:00 bo‘lsa, u qaysi vaqtni ko‘rsatadi?",
      "options": [
        "12:07",
        "12:09",
        "11:51",
        "12:11"
      ],
      "answer": 1,
      "explanation": "Javob: 12:09.",
      "level": "medium",
      "topicId": "math-grade-7-logic"
    }
  ],
  "8": [
    {
      "id": "math-08-01",
      "question": "x² − 10x + 21 = 0 tenglamaning katta ildizini toping.",
      "options": [
        "7",
        "8",
        "9",
        "6"
      ],
      "answer": 0,
      "explanation": "Javob: 7.",
      "level": "easy",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-02",
      "question": "√64 ning qiymati nechaga teng?",
      "options": [
        "10",
        "8",
        "9",
        "7"
      ],
      "answer": 1,
      "explanation": "Javob: 8.",
      "level": "easy",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-03",
      "question": "(3² − 5) ifodani hisoblang.",
      "options": [
        "3",
        "6",
        "5",
        "4"
      ],
      "answer": 3,
      "explanation": "Javob: 4.",
      "level": "easy",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-04",
      "question": "Parallelogrammning asosi 6 sm va balandligi 4 sm. Yuzi necha sm²?",
      "options": [
        "24",
        "25",
        "26",
        "23"
      ],
      "answer": 0,
      "explanation": "Javob: 24.",
      "level": "easy",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-05",
      "question": "To‘g‘ri burchakli uchburchak katetlari 3 va 4 sm. Gipotenuza necha sm?",
      "options": [
        "5",
        "4",
        "7",
        "6"
      ],
      "answer": 0,
      "explanation": "Javob: 5.",
      "level": "easy",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-06",
      "question": "x² = 9 tenglamaning manfiy ildizini toping.",
      "options": [
        "-1",
        "-3",
        "-2",
        "-4"
      ],
      "answer": 1,
      "explanation": "Javob: -3.",
      "level": "easy",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-07",
      "question": "x² − 12x + 32 = 0 tenglamaning katta ildizini toping.",
      "options": [
        "10",
        "7",
        "9",
        "8"
      ],
      "answer": 3,
      "explanation": "Javob: 8.",
      "level": "easy",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-08",
      "question": "√81 ning qiymati nechaga teng?",
      "options": [
        "10",
        "9",
        "11",
        "8"
      ],
      "answer": 1,
      "explanation": "Javob: 9.",
      "level": "easy",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-09",
      "question": "(4² − 6) ifodani hisoblang.",
      "options": [
        "10",
        "12",
        "11",
        "9"
      ],
      "answer": 0,
      "explanation": "Javob: 10.",
      "level": "medium",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-10",
      "question": "Parallelogrammning asosi 8 sm va balandligi 5 sm. Yuzi necha sm²?",
      "options": [
        "39",
        "41",
        "40",
        "42"
      ],
      "answer": 2,
      "explanation": "Javob: 40.",
      "level": "medium",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-11",
      "question": "To‘g‘ri burchakli uchburchak katetlari 6 va 8 sm. Gipotenuza necha sm?",
      "options": [
        "9",
        "11",
        "12",
        "10"
      ],
      "answer": 3,
      "explanation": "Javob: 10.",
      "level": "medium",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-12",
      "question": "x² = 16 tenglamaning manfiy ildizini toping.",
      "options": [
        "-5",
        "-3",
        "-4",
        "-2"
      ],
      "answer": 2,
      "explanation": "Javob: -4.",
      "level": "medium",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-13",
      "question": "x² − 14x + 45 = 0 tenglamaning katta ildizini toping.",
      "options": [
        "9",
        "10",
        "11",
        "8"
      ],
      "answer": 0,
      "explanation": "Javob: 9.",
      "level": "medium",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-14",
      "question": "√100 ning qiymati nechaga teng?",
      "options": [
        "11",
        "12",
        "10",
        "9"
      ],
      "answer": 2,
      "explanation": "Javob: 10.",
      "level": "medium",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-15",
      "question": "(5² − 7) ifodani hisoblang.",
      "options": [
        "18",
        "19",
        "20",
        "17"
      ],
      "answer": 0,
      "explanation": "Javob: 18.",
      "level": "medium",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-16",
      "question": "Parallelogrammning asosi 10 sm va balandligi 6 sm. Yuzi necha sm²?",
      "options": [
        "59",
        "61",
        "62",
        "60"
      ],
      "answer": 3,
      "explanation": "Javob: 60.",
      "level": "medium",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-17",
      "question": "To‘g‘ri burchakli uchburchak katetlari 9 va 12 sm. Gipotenuza necha sm?",
      "options": [
        "16",
        "17",
        "14",
        "15"
      ],
      "answer": 3,
      "explanation": "Javob: 15.",
      "level": "medium",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-18",
      "question": "x² = 25 tenglamaning manfiy ildizini toping.",
      "options": [
        "-5",
        "-4",
        "-3",
        "-6"
      ],
      "answer": 0,
      "explanation": "Javob: -5.",
      "level": "medium",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-19",
      "question": "x² − 16x + 60 = 0 tenglamaning katta ildizini toping.",
      "options": [
        "9",
        "11",
        "10",
        "12"
      ],
      "answer": 2,
      "explanation": "Javob: 10.",
      "level": "medium",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-20",
      "question": "√121 ning qiymati nechaga teng?",
      "options": [
        "10",
        "12",
        "13",
        "11"
      ],
      "answer": 3,
      "explanation": "Javob: 11.",
      "level": "medium",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-21",
      "question": "(6² − 8) ifodani hisoblang.",
      "options": [
        "27",
        "29",
        "30",
        "28"
      ],
      "answer": 3,
      "explanation": "Javob: 28.",
      "level": "medium",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-22",
      "question": "Parallelogrammning asosi 12 sm va balandligi 7 sm. Yuzi necha sm²?",
      "options": [
        "86",
        "84",
        "85",
        "83"
      ],
      "answer": 1,
      "explanation": "Javob: 84.",
      "level": "medium",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-23",
      "question": "To‘g‘ri burchakli uchburchak katetlari 12 va 16 sm. Gipotenuza necha sm?",
      "options": [
        "22",
        "21",
        "19",
        "20"
      ],
      "answer": 3,
      "explanation": "Javob: 20.",
      "level": "medium",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-24",
      "question": "x² = 36 tenglamaning manfiy ildizini toping.",
      "options": [
        "-5",
        "-4",
        "-6",
        "-7"
      ],
      "answer": 2,
      "explanation": "Javob: -6.",
      "level": "medium",
      "topicId": "math-grade-8"
    },
    {
      "id": "math-08-25",
      "question": "Ketma-ketlik: 36, 49, 64, 81, ...",
      "options": [
        "102",
        "101",
        "100",
        "99"
      ],
      "answer": 2,
      "explanation": "Javob: 100.",
      "level": "medium",
      "topicId": "math-grade-8-logic"
    },
    {
      "id": "math-08-26",
      "question": "Agar barcha A lar B bo‘lsa va hech bir B C bo‘lmasa, A ning C bo‘lishi mumkinmi?",
      "options": [
        "Ba’zida",
        "Mumkin emas",
        "Har doim",
        "Aniqlab bo‘lmaydi"
      ],
      "answer": 1,
      "explanation": "Javob: Mumkin emas.",
      "level": "medium",
      "topicId": "math-grade-8-logic"
    },
    {
      "id": "math-08-27",
      "question": "5 xil futbolka va 4 xil shimdan bitta futbolka va bitta shimni necha usulda tanlash mumkin?",
      "options": [
        "20",
        "19",
        "21",
        "22"
      ],
      "answer": 0,
      "explanation": "Javob: 20.",
      "level": "medium",
      "topicId": "math-grade-8-logic"
    },
    {
      "id": "math-08-28",
      "question": "1, 1, 2, 3, 5, 8, ... ketma-ketlikdagi keyingi sonni toping.",
      "options": [
        "12",
        "14",
        "13",
        "11"
      ],
      "answer": 2,
      "explanation": "Javob: 13.",
      "level": "medium",
      "topicId": "math-grade-8-logic"
    },
    {
      "id": "math-08-29",
      "question": "Bir xonada 8 kishi bor. Har biri qolganlarning barchasi bilan bir martadan o‘yin o‘ynasa, jami nechta juftlik bo‘ladi?",
      "options": [
        "30",
        "28",
        "29",
        "27"
      ],
      "answer": 1,
      "explanation": "Javob: 28.",
      "level": "medium",
      "topicId": "math-grade-8-logic"
    },
    {
      "id": "math-08-30",
      "question": "Bir soat 10 daqiqaga oldinda yuradi. Haqiqiy vaqt 12:00 bo‘lsa, u qaysi vaqtni ko‘rsatadi?",
      "options": [
        "11:50",
        "12:12",
        "12:08",
        "12:10"
      ],
      "answer": 3,
      "explanation": "Javob: 12:10.",
      "level": "medium",
      "topicId": "math-grade-8-logic"
    }
  ],
  "9": [
    {
      "id": "math-09-01",
      "question": "Arifmetik progressiyada a₁ = 2, d = 3. a₆ ni toping.",
      "options": [
        "17",
        "16",
        "19",
        "18"
      ],
      "answer": 0,
      "explanation": "Javob: 17.",
      "level": "easy",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-02",
      "question": "Geometrik progressiyada b₁ = 2, q = 2. b₄ ni toping.",
      "options": [
        "15",
        "16",
        "17",
        "18"
      ],
      "answer": 1,
      "explanation": "Javob: 16.",
      "level": "easy",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-03",
      "question": "y = x² − 11x + 24 funksiyasining nol nuqtalaridan kichigini toping.",
      "options": [
        "4",
        "5",
        "3",
        "2"
      ],
      "answer": 2,
      "explanation": "Javob: 3.",
      "level": "easy",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-04",
      "question": "Radiusi 6 sm bo‘lgan aylana uzunligi kπ ga teng. k ni toping.",
      "options": [
        "12",
        "13",
        "14",
        "11"
      ],
      "answer": 0,
      "explanation": "Javob: 12.",
      "level": "easy",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-05",
      "question": "Koordinata tekisligida A(3; 2) va B(8; 2) nuqtalar orasidagi masofani toping.",
      "options": [
        "7",
        "4",
        "5",
        "6"
      ],
      "answer": 2,
      "explanation": "Javob: 5.",
      "level": "easy",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-06",
      "question": "(x − 4)² = 0 tenglamaning ildizini toping.",
      "options": [
        "5",
        "3",
        "4",
        "6"
      ],
      "answer": 2,
      "explanation": "Javob: 4.",
      "level": "easy",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-07",
      "question": "Arifmetik progressiyada a₁ = 3, d = 4. a₆ ni toping.",
      "options": [
        "25",
        "24",
        "22",
        "23"
      ],
      "answer": 3,
      "explanation": "Javob: 23.",
      "level": "easy",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-08",
      "question": "Geometrik progressiyada b₁ = 3, q = 3. b₄ ni toping.",
      "options": [
        "82",
        "81",
        "80",
        "83"
      ],
      "answer": 1,
      "explanation": "Javob: 81.",
      "level": "easy",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-09",
      "question": "y = x² − 13x + 36 funksiyasining nol nuqtalaridan kichigini toping.",
      "options": [
        "3",
        "4",
        "5",
        "6"
      ],
      "answer": 1,
      "explanation": "Javob: 4.",
      "level": "medium",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-10",
      "question": "Radiusi 7 sm bo‘lgan aylana uzunligi kπ ga teng. k ni toping.",
      "options": [
        "15",
        "16",
        "14",
        "13"
      ],
      "answer": 2,
      "explanation": "Javob: 14.",
      "level": "medium",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-11",
      "question": "Koordinata tekisligida A(4; 2) va B(10; 2) nuqtalar orasidagi masofani toping.",
      "options": [
        "6",
        "8",
        "5",
        "7"
      ],
      "answer": 0,
      "explanation": "Javob: 6.",
      "level": "medium",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-12",
      "question": "(x − 5)² = 0 tenglamaning ildizini toping.",
      "options": [
        "6",
        "7",
        "4",
        "5"
      ],
      "answer": 3,
      "explanation": "Javob: 5.",
      "level": "medium",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-13",
      "question": "Arifmetik progressiyada a₁ = 4, d = 5. a₆ ni toping.",
      "options": [
        "29",
        "28",
        "31",
        "30"
      ],
      "answer": 0,
      "explanation": "Javob: 29.",
      "level": "medium",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-14",
      "question": "Geometrik progressiyada b₁ = 4, q = 4. b₄ ni toping.",
      "options": [
        "257",
        "255",
        "256",
        "258"
      ],
      "answer": 2,
      "explanation": "Javob: 256.",
      "level": "medium",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-15",
      "question": "y = x² − 15x + 50 funksiyasining nol nuqtalaridan kichigini toping.",
      "options": [
        "5",
        "4",
        "6",
        "7"
      ],
      "answer": 0,
      "explanation": "Javob: 5.",
      "level": "medium",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-16",
      "question": "Radiusi 8 sm bo‘lgan aylana uzunligi kπ ga teng. k ni toping.",
      "options": [
        "15",
        "16",
        "17",
        "18"
      ],
      "answer": 1,
      "explanation": "Javob: 16.",
      "level": "medium",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-17",
      "question": "Koordinata tekisligida A(5; 2) va B(12; 2) nuqtalar orasidagi masofani toping.",
      "options": [
        "7",
        "6",
        "9",
        "8"
      ],
      "answer": 0,
      "explanation": "Javob: 7.",
      "level": "medium",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-18",
      "question": "(x − 6)² = 0 tenglamaning ildizini toping.",
      "options": [
        "8",
        "6",
        "7",
        "5"
      ],
      "answer": 1,
      "explanation": "Javob: 6.",
      "level": "medium",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-19",
      "question": "Arifmetik progressiyada a₁ = 5, d = 6. a₆ ni toping.",
      "options": [
        "34",
        "35",
        "36",
        "37"
      ],
      "answer": 1,
      "explanation": "Javob: 35.",
      "level": "medium",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-20",
      "question": "Geometrik progressiyada b₁ = 5, q = 5. b₄ ni toping.",
      "options": [
        "626",
        "625",
        "627",
        "624"
      ],
      "answer": 1,
      "explanation": "Javob: 625.",
      "level": "medium",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-21",
      "question": "y = x² − 17x + 66 funksiyasining nol nuqtalaridan kichigini toping.",
      "options": [
        "5",
        "6",
        "7",
        "8"
      ],
      "answer": 1,
      "explanation": "Javob: 6.",
      "level": "medium",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-22",
      "question": "Radiusi 9 sm bo‘lgan aylana uzunligi kπ ga teng. k ni toping.",
      "options": [
        "18",
        "20",
        "17",
        "19"
      ],
      "answer": 0,
      "explanation": "Javob: 18.",
      "level": "medium",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-23",
      "question": "Koordinata tekisligida A(6; 2) va B(14; 2) nuqtalar orasidagi masofani toping.",
      "options": [
        "9",
        "8",
        "7",
        "10"
      ],
      "answer": 1,
      "explanation": "Javob: 8.",
      "level": "medium",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-24",
      "question": "(x − 7)² = 0 tenglamaning ildizini toping.",
      "options": [
        "6",
        "9",
        "8",
        "7"
      ],
      "answer": 3,
      "explanation": "Javob: 7.",
      "level": "medium",
      "topicId": "math-grade-9"
    },
    {
      "id": "math-09-25",
      "question": "Ketma-ketlik: 49, 64, 81, 100, ...",
      "options": [
        "123",
        "120",
        "121",
        "122"
      ],
      "answer": 2,
      "explanation": "Javob: 121.",
      "level": "medium",
      "topicId": "math-grade-9-logic"
    },
    {
      "id": "math-09-26",
      "question": "Agar barcha A lar B bo‘lsa va hech bir B C bo‘lmasa, A ning C bo‘lishi mumkinmi?",
      "options": [
        "Ba’zida",
        "Har doim",
        "Aniqlab bo‘lmaydi",
        "Mumkin emas"
      ],
      "answer": 3,
      "explanation": "Javob: Mumkin emas.",
      "level": "medium",
      "topicId": "math-grade-9-logic"
    },
    {
      "id": "math-09-27",
      "question": "6 xil futbolka va 4 xil shimdan bitta futbolka va bitta shimni necha usulda tanlash mumkin?",
      "options": [
        "24",
        "25",
        "23",
        "26"
      ],
      "answer": 0,
      "explanation": "Javob: 24.",
      "level": "medium",
      "topicId": "math-grade-9-logic"
    },
    {
      "id": "math-09-28",
      "question": "1, 1, 2, 3, 5, 8, ... ketma-ketlikdagi keyingi sonni toping.",
      "options": [
        "12",
        "13",
        "14",
        "11"
      ],
      "answer": 1,
      "explanation": "Javob: 13.",
      "level": "medium",
      "topicId": "math-grade-9-logic"
    },
    {
      "id": "math-09-29",
      "question": "Bir xonada 9 kishi bor. Har biri qolganlarning barchasi bilan bir martadan o‘yin o‘ynasa, jami nechta juftlik bo‘ladi?",
      "options": [
        "35",
        "37",
        "36",
        "38"
      ],
      "answer": 2,
      "explanation": "Javob: 36.",
      "level": "medium",
      "topicId": "math-grade-9-logic"
    },
    {
      "id": "math-09-30",
      "question": "Bir soat 11 daqiqaga oldinda yuradi. Haqiqiy vaqt 12:00 bo‘lsa, u qaysi vaqtni ko‘rsatadi?",
      "options": [
        "12:09",
        "12:13",
        "11:49",
        "12:11"
      ],
      "answer": 3,
      "explanation": "Javob: 12:11.",
      "level": "medium",
      "topicId": "math-grade-9-logic"
    }
  ],
  "10": [
    {
      "id": "math-10-01",
      "question": "log₂ 4 ni hisoblang.",
      "options": [
        "3",
        "1",
        "4",
        "2"
      ],
      "answer": 3,
      "explanation": "Javob: 2.",
      "level": "easy",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-02",
      "question": "3ˣ = 9. x ni toping.",
      "options": [
        "2",
        "4",
        "3",
        "1"
      ],
      "answer": 0,
      "explanation": "Javob: 2.",
      "level": "easy",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-03",
      "question": "f(x) = 3x² + 4x. f′(2) ni toping.",
      "options": [
        "17",
        "15",
        "18",
        "16"
      ],
      "answer": 3,
      "explanation": "Javob: 16.",
      "level": "easy",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-04",
      "question": "To‘g‘ri prizmaning asos yuzi 12 sm², balandligi 4 sm. Hajmi necha sm³?",
      "options": [
        "47",
        "48",
        "50",
        "49"
      ],
      "answer": 1,
      "explanation": "Javob: 48.",
      "level": "easy",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-05",
      "question": "sin 30° qiymatini toping.",
      "options": [
        "√2/2",
        "1/2",
        "√3/2",
        "(√6+√2)/4"
      ],
      "answer": 1,
      "explanation": "Javob: 1/2.",
      "level": "easy",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-06",
      "question": "Qirrasi 3 sm bo‘lgan kubning to‘la sirt yuzi necha sm²?",
      "options": [
        "53",
        "55",
        "56",
        "54"
      ],
      "answer": 3,
      "explanation": "Javob: 54.",
      "level": "easy",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-07",
      "question": "log₂ 8 ni hisoblang.",
      "options": [
        "3",
        "4",
        "5",
        "2"
      ],
      "answer": 0,
      "explanation": "Javob: 3.",
      "level": "easy",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-08",
      "question": "4ˣ = 64. x ni toping.",
      "options": [
        "5",
        "2",
        "4",
        "3"
      ],
      "answer": 3,
      "explanation": "Javob: 3.",
      "level": "easy",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-09",
      "question": "f(x) = 4x² + 5x. f′(2) ni toping.",
      "options": [
        "23",
        "20",
        "21",
        "22"
      ],
      "answer": 2,
      "explanation": "Javob: 21.",
      "level": "medium",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-10",
      "question": "To‘g‘ri prizmaning asos yuzi 20 sm², balandligi 5 sm. Hajmi necha sm³?",
      "options": [
        "102",
        "100",
        "101",
        "99"
      ],
      "answer": 1,
      "explanation": "Javob: 100.",
      "level": "medium",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-11",
      "question": "sin 45° qiymatini toping.",
      "options": [
        "(√6+√2)/4",
        "1/2",
        "√3/2",
        "√2/2"
      ],
      "answer": 3,
      "explanation": "Javob: √2/2.",
      "level": "medium",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-12",
      "question": "Qirrasi 4 sm bo‘lgan kubning to‘la sirt yuzi necha sm²?",
      "options": [
        "97",
        "95",
        "98",
        "96"
      ],
      "answer": 3,
      "explanation": "Javob: 96.",
      "level": "medium",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-13",
      "question": "log₂ 16 ni hisoblang.",
      "options": [
        "5",
        "4",
        "6",
        "3"
      ],
      "answer": 1,
      "explanation": "Javob: 4.",
      "level": "medium",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-14",
      "question": "5ˣ = 625. x ni toping.",
      "options": [
        "3",
        "6",
        "5",
        "4"
      ],
      "answer": 3,
      "explanation": "Javob: 4.",
      "level": "medium",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-15",
      "question": "f(x) = 5x² + 6x. f′(2) ni toping.",
      "options": [
        "27",
        "25",
        "28",
        "26"
      ],
      "answer": 3,
      "explanation": "Javob: 26.",
      "level": "medium",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-16",
      "question": "To‘g‘ri prizmaning asos yuzi 30 sm², balandligi 6 sm. Hajmi necha sm³?",
      "options": [
        "181",
        "179",
        "180",
        "182"
      ],
      "answer": 2,
      "explanation": "Javob: 180.",
      "level": "medium",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-17",
      "question": "sin 60° qiymatini toping.",
      "options": [
        "√2/2",
        "(√6+√2)/4",
        "1/2",
        "√3/2"
      ],
      "answer": 3,
      "explanation": "Javob: √3/2.",
      "level": "medium",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-18",
      "question": "Qirrasi 5 sm bo‘lgan kubning to‘la sirt yuzi necha sm²?",
      "options": [
        "150",
        "152",
        "151",
        "149"
      ],
      "answer": 0,
      "explanation": "Javob: 150.",
      "level": "medium",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-19",
      "question": "log₂ 32 ni hisoblang.",
      "options": [
        "4",
        "5",
        "6",
        "7"
      ],
      "answer": 1,
      "explanation": "Javob: 5.",
      "level": "medium",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-20",
      "question": "6ˣ = 7776. x ni toping.",
      "options": [
        "6",
        "4",
        "7",
        "5"
      ],
      "answer": 3,
      "explanation": "Javob: 5.",
      "level": "medium",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-21",
      "question": "f(x) = 6x² + 7x. f′(2) ni toping.",
      "options": [
        "32",
        "31",
        "30",
        "33"
      ],
      "answer": 1,
      "explanation": "Javob: 31.",
      "level": "medium",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-22",
      "question": "To‘g‘ri prizmaning asos yuzi 42 sm², balandligi 7 sm. Hajmi necha sm³?",
      "options": [
        "296",
        "293",
        "294",
        "295"
      ],
      "answer": 2,
      "explanation": "Javob: 294.",
      "level": "medium",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-23",
      "question": "sin 75° qiymatini toping.",
      "options": [
        "(√6+√2)/4",
        "√3/2",
        "√2/2",
        "1/2"
      ],
      "answer": 0,
      "explanation": "Javob: (√6+√2)/4.",
      "level": "medium",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-24",
      "question": "Qirrasi 6 sm bo‘lgan kubning to‘la sirt yuzi necha sm²?",
      "options": [
        "217",
        "215",
        "216",
        "218"
      ],
      "answer": 2,
      "explanation": "Javob: 216.",
      "level": "medium",
      "topicId": "math-grade-10"
    },
    {
      "id": "math-10-25",
      "question": "Ketma-ketlik: 64, 81, 100, 121, ...",
      "options": [
        "145",
        "146",
        "144",
        "143"
      ],
      "answer": 2,
      "explanation": "Javob: 144.",
      "level": "medium",
      "topicId": "math-grade-10-logic"
    },
    {
      "id": "math-10-26",
      "question": "Agar barcha A lar B bo‘lsa va hech bir B C bo‘lmasa, A ning C bo‘lishi mumkinmi?",
      "options": [
        "Mumkin emas",
        "Har doim",
        "Aniqlab bo‘lmaydi",
        "Ba’zida"
      ],
      "answer": 0,
      "explanation": "Javob: Mumkin emas.",
      "level": "medium",
      "topicId": "math-grade-10-logic"
    },
    {
      "id": "math-10-27",
      "question": "7 xil futbolka va 4 xil shimdan bitta futbolka va bitta shimni necha usulda tanlash mumkin?",
      "options": [
        "29",
        "27",
        "30",
        "28"
      ],
      "answer": 3,
      "explanation": "Javob: 28.",
      "level": "medium",
      "topicId": "math-grade-10-logic"
    },
    {
      "id": "math-10-28",
      "question": "1, 1, 2, 3, 5, 8, ... ketma-ketlikdagi keyingi sonni toping.",
      "options": [
        "12",
        "13",
        "11",
        "14"
      ],
      "answer": 1,
      "explanation": "Javob: 13.",
      "level": "medium",
      "topicId": "math-grade-10-logic"
    },
    {
      "id": "math-10-29",
      "question": "Bir xonada 10 kishi bor. Har biri qolganlarning barchasi bilan bir martadan o‘yin o‘ynasa, jami nechta juftlik bo‘ladi?",
      "options": [
        "47",
        "44",
        "45",
        "46"
      ],
      "answer": 2,
      "explanation": "Javob: 45.",
      "level": "medium",
      "topicId": "math-grade-10-logic"
    },
    {
      "id": "math-10-30",
      "question": "Bir soat 12 daqiqaga oldinda yuradi. Haqiqiy vaqt 12:00 bo‘lsa, u qaysi vaqtni ko‘rsatadi?",
      "options": [
        "11:48",
        "12:14",
        "12:12",
        "12:10"
      ],
      "answer": 2,
      "explanation": "Javob: 12:12.",
      "level": "medium",
      "topicId": "math-grade-10-logic"
    }
  ],
  "11": [
    {
      "id": "math-11-01",
      "question": "f(x) = 3x³ − 4x. f′(2) ni hisoblang.",
      "options": [
        "34",
        "31",
        "33",
        "32"
      ],
      "answer": 3,
      "explanation": "Javob: 32.",
      "level": "easy",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-02",
      "question": "∫₀² 2x dx ni hisoblang.",
      "options": [
        "5",
        "6",
        "4",
        "3"
      ],
      "answer": 2,
      "explanation": "Javob: 4.",
      "level": "easy",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-03",
      "question": "Radiusi 3 sm, balandligi 5 sm bo‘lgan silindr hajmi kπ ga teng. k ni toping.",
      "options": [
        "46",
        "45",
        "44",
        "47"
      ],
      "answer": 1,
      "explanation": "Javob: 45.",
      "level": "easy",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-04",
      "question": "Qutida 3 ta oq va 4 ta qora shar bor. Tasodifan oq shar chiqish ehtimoli?",
      "options": [
        "3/4",
        "3/7",
        "1/7",
        "4/7"
      ],
      "answer": 1,
      "explanation": "Javob: 3/7.",
      "level": "easy",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-05",
      "question": "5 kishidan 2 kishilik juftlikni necha usulda tanlash mumkin?",
      "options": [
        "11",
        "10",
        "9",
        "12"
      ],
      "answer": 1,
      "explanation": "Javob: 10.",
      "level": "easy",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-06",
      "question": "x² − 7x + 10 ≤ 0 tengsizlik yechimlarining chegaralari orasidagi masofa qancha?",
      "options": [
        "2",
        "4",
        "5",
        "3"
      ],
      "answer": 3,
      "explanation": "Javob: 3.",
      "level": "easy",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-07",
      "question": "f(x) = 4x³ − 5x. f′(2) ni hisoblang.",
      "options": [
        "44",
        "43",
        "42",
        "45"
      ],
      "answer": 1,
      "explanation": "Javob: 43.",
      "level": "easy",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-08",
      "question": "∫₀² 3x dx ni hisoblang.",
      "options": [
        "7",
        "5",
        "6",
        "8"
      ],
      "answer": 2,
      "explanation": "Javob: 6.",
      "level": "easy",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-09",
      "question": "Radiusi 4 sm, balandligi 5 sm bo‘lgan silindr hajmi kπ ga teng. k ni toping.",
      "options": [
        "82",
        "81",
        "80",
        "79"
      ],
      "answer": 2,
      "explanation": "Javob: 80.",
      "level": "medium",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-10",
      "question": "Qutida 4 ta oq va 5 ta qora shar bor. Tasodifan oq shar chiqish ehtimoli?",
      "options": [
        "4/5",
        "5/9",
        "4/9",
        "1/9"
      ],
      "answer": 2,
      "explanation": "Javob: 4/9.",
      "level": "medium",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-11",
      "question": "6 kishidan 2 kishilik juftlikni necha usulda tanlash mumkin?",
      "options": [
        "14",
        "17",
        "15",
        "16"
      ],
      "answer": 2,
      "explanation": "Javob: 15.",
      "level": "medium",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-12",
      "question": "x² − 9x + 18 ≤ 0 tengsizlik yechimlarining chegaralari orasidagi masofa qancha?",
      "options": [
        "3",
        "4",
        "2",
        "5"
      ],
      "answer": 0,
      "explanation": "Javob: 3.",
      "level": "medium",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-13",
      "question": "f(x) = 5x³ − 6x. f′(2) ni hisoblang.",
      "options": [
        "56",
        "54",
        "53",
        "55"
      ],
      "answer": 1,
      "explanation": "Javob: 54.",
      "level": "medium",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-14",
      "question": "∫₀² 4x dx ni hisoblang.",
      "options": [
        "7",
        "10",
        "8",
        "9"
      ],
      "answer": 2,
      "explanation": "Javob: 8.",
      "level": "medium",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-15",
      "question": "Radiusi 5 sm, balandligi 5 sm bo‘lgan silindr hajmi kπ ga teng. k ni toping.",
      "options": [
        "127",
        "124",
        "126",
        "125"
      ],
      "answer": 3,
      "explanation": "Javob: 125.",
      "level": "medium",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-16",
      "question": "Qutida 5 ta oq va 6 ta qora shar bor. Tasodifan oq shar chiqish ehtimoli?",
      "options": [
        "6/11",
        "1/11",
        "5/11",
        "5/6"
      ],
      "answer": 2,
      "explanation": "Javob: 5/11.",
      "level": "medium",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-17",
      "question": "7 kishidan 2 kishilik juftlikni necha usulda tanlash mumkin?",
      "options": [
        "22",
        "21",
        "20",
        "23"
      ],
      "answer": 1,
      "explanation": "Javob: 21.",
      "level": "medium",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-18",
      "question": "x² − 11x + 28 ≤ 0 tengsizlik yechimlarining chegaralari orasidagi masofa qancha?",
      "options": [
        "5",
        "3",
        "4",
        "2"
      ],
      "answer": 1,
      "explanation": "Javob: 3.",
      "level": "medium",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-19",
      "question": "f(x) = 6x³ − 7x. f′(2) ni hisoblang.",
      "options": [
        "65",
        "64",
        "67",
        "66"
      ],
      "answer": 0,
      "explanation": "Javob: 65.",
      "level": "medium",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-20",
      "question": "∫₀² 5x dx ni hisoblang.",
      "options": [
        "12",
        "10",
        "11",
        "9"
      ],
      "answer": 1,
      "explanation": "Javob: 10.",
      "level": "medium",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-21",
      "question": "Radiusi 6 sm, balandligi 5 sm bo‘lgan silindr hajmi kπ ga teng. k ni toping.",
      "options": [
        "182",
        "179",
        "181",
        "180"
      ],
      "answer": 3,
      "explanation": "Javob: 180.",
      "level": "medium",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-22",
      "question": "Qutida 6 ta oq va 7 ta qora shar bor. Tasodifan oq shar chiqish ehtimoli?",
      "options": [
        "6/13",
        "1/13",
        "6/7",
        "7/13"
      ],
      "answer": 0,
      "explanation": "Javob: 6/13.",
      "level": "medium",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-23",
      "question": "8 kishidan 2 kishilik juftlikni necha usulda tanlash mumkin?",
      "options": [
        "30",
        "27",
        "29",
        "28"
      ],
      "answer": 3,
      "explanation": "Javob: 28.",
      "level": "medium",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-24",
      "question": "x² − 13x + 40 ≤ 0 tengsizlik yechimlarining chegaralari orasidagi masofa qancha?",
      "options": [
        "5",
        "3",
        "4",
        "2"
      ],
      "answer": 1,
      "explanation": "Javob: 3.",
      "level": "medium",
      "topicId": "math-grade-11"
    },
    {
      "id": "math-11-25",
      "question": "Ketma-ketlik: 81, 100, 121, 144, ...",
      "options": [
        "171",
        "168",
        "169",
        "170"
      ],
      "answer": 2,
      "explanation": "Javob: 169.",
      "level": "medium",
      "topicId": "math-grade-11-logic"
    },
    {
      "id": "math-11-26",
      "question": "Agar barcha A lar B bo‘lsa va hech bir B C bo‘lmasa, A ning C bo‘lishi mumkinmi?",
      "options": [
        "Har doim",
        "Aniqlab bo‘lmaydi",
        "Ba’zida",
        "Mumkin emas"
      ],
      "answer": 3,
      "explanation": "Javob: Mumkin emas.",
      "level": "medium",
      "topicId": "math-grade-11-logic"
    },
    {
      "id": "math-11-27",
      "question": "8 xil futbolka va 4 xil shimdan bitta futbolka va bitta shimni necha usulda tanlash mumkin?",
      "options": [
        "32",
        "31",
        "34",
        "33"
      ],
      "answer": 0,
      "explanation": "Javob: 32.",
      "level": "medium",
      "topicId": "math-grade-11-logic"
    },
    {
      "id": "math-11-28",
      "question": "1, 1, 2, 3, 5, 8, ... ketma-ketlikdagi keyingi sonni toping.",
      "options": [
        "11",
        "12",
        "14",
        "13"
      ],
      "answer": 3,
      "explanation": "Javob: 13.",
      "level": "medium",
      "topicId": "math-grade-11-logic"
    },
    {
      "id": "math-11-29",
      "question": "Bir xonada 11 kishi bor. Har biri qolganlarning barchasi bilan bir martadan o‘yin o‘ynasa, jami nechta juftlik bo‘ladi?",
      "options": [
        "54",
        "57",
        "56",
        "55"
      ],
      "answer": 3,
      "explanation": "Javob: 55.",
      "level": "medium",
      "topicId": "math-grade-11-logic"
    },
    {
      "id": "math-11-30",
      "question": "Bir soat 13 daqiqaga oldinda yuradi. Haqiqiy vaqt 12:00 bo‘lsa, u qaysi vaqtni ko‘rsatadi?",
      "options": [
        "11:47",
        "12:15",
        "12:11",
        "12:13"
      ],
      "answer": 3,
      "explanation": "Javob: 12:13.",
      "level": "medium",
      "topicId": "math-grade-11-logic"
    }
  ]
}

for(let grade=1;grade<=11;grade++) GROUP_MATH_BANK[grade]=expandBank([...GROUP_MATH_BANK[grade],...mathExpansion(grade)],'math-'+grade)

export function sampleMathQuestions(grade:number):Question[]{const bank=GROUP_MATH_BANK[grade]??[];const logic=bank.filter(q=>q.topicId.endsWith('-logic'));const regular=bank.filter(q=>!q.topicId.endsWith('-logic'));return randomSample([...randomSample(regular,24),...randomSample(logic,6)],30)}
