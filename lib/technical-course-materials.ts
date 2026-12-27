// Catalog of the available technical-college director course materials. Original Drive access controls remain intact.
export type TechnicalFile = {title:string;url:string;kind:'PDF'|'Taqdimot (PDF)'|'PPTX'}
export type TechnicalTopic = {number:number;title:string;files:TechnicalFile[]}
export type TechnicalModule = {number:number;title:string;url:string;topics:TechnicalTopic[];files:TechnicalFile[]}
export const TECHNICAL_MODULES: TechnicalModule[] = [
  {
    "number": 1,
    "title": "Ta’lim menejmenti va innovatsiyalarni boshqarish",
    "url": "https://drive.google.com/drive/folders/1epCkPFmYvfqz4As_hO6WBNXQpLB3v8w0",
    "topics": [
      {
        "number": 1,
        "title": "Kasbiy ta’lim tashkilotini strategik rejalashtirish",
        "files": [
          {
            "title": "1.1. KASBIY TA’LIM TASHKILOTINI STRATEGIK REJALASHTIRISH.pdf",
            "url": "https://drive.google.com/file/d/1lG5eyKESGUpyeXL324k2m2pTKW3JKSto/view",
            "kind": "PDF"
          },
          {
            "title": "1.1.1. Kasbiy ta’lim tashkilotini strategik rejalashtirish ppt.pdf",
            "url": "https://drive.google.com/file/d/1QpPzQlnMB7ATzTTWNw_6Stes1JPTtryV/view",
            "kind": "Taqdimot (PDF)"
          }
        ]
      },
      {
        "number": 2,
        "title": "Kasbiy ta’lim tashkilotini boshqarish va KPI tizimi",
        "files": [
          {
            "title": "1.2. KASBIY TA’LIM TASHKILOTINI BOSHQARISH VA KPI TIZIMI.pdf",
            "url": "https://drive.google.com/file/d/1VDMzbxIVfhEptQdG2hs2xI4xv9NO2GLW/view",
            "kind": "PDF"
          },
          {
            "title": "1.2.1.KASBIY TA’LIM TASHKILOTINI BOSHQARISH VA KPI TIZIMI.pdf",
            "url": "https://drive.google.com/file/d/1xZX3rxARm6HBDteGYh19_Yx3W45dcJzB/view",
            "kind": "PDF"
          },
          {
            "title": "1.2.2. KASBIY TA’LIM TASHKILOTINI BOSHQARISH VA KPI TIZIMI.pdf",
            "url": "https://drive.google.com/file/d/1FCUOq9bTQUlAWQ2BTQA3pVqOpUdYOsjy/view",
            "kind": "PDF"
          }
        ]
      },
      {
        "number": 3,
        "title": "Boshqaruv qarorlarini qabul qilish va asoslash",
        "files": [
          {
            "title": "1.3. Boshqaruv qarorlarini qabul qilish va asoslash taqdimot.pdf",
            "url": "https://drive.google.com/file/d/1nlhlTqxR3HiAJzjcCgFDcEW2z3dugMYK/view",
            "kind": "Taqdimot (PDF)"
          },
          {
            "title": "1.3. Boshqaruv qarorlarini qabul qilish.pdf",
            "url": "https://drive.google.com/file/d/1wboEj7IkOAvZxKEJyq_5NVEjbZcnWGKP/view",
            "kind": "PDF"
          }
        ]
      },
      {
        "number": 4,
        "title": "Korrupsiyaviy holatlarning oldini olish va bartaraf etish",
        "files": [
          {
            "title": "1.4. KORRUPSIYAVIY XAVF-XATARLARNI OLDINI OLISH VA BARTARAF ETISH ma'ruza.pdf",
            "url": "https://drive.google.com/file/d/1AdALabzTDlsEv7z7QqVjWHSPqyhROmRk/view",
            "kind": "PDF"
          },
          {
            "title": "1.4. KORRUPSIYAVIY XAVF-XATARLARNI OLDINI OLISH VA BARTARAF ETISH.pdf",
            "url": "https://drive.google.com/file/d/1WZx_5V3VXLfA1Hyf03HjTgx1g_regldd/view",
            "kind": "PDF"
          }
        ]
      }
    ],
    "files": []
  },
  {
    "number": 2,
    "title": "Taʼlimda liderlik va oʻzgarishlarni boshqarish",
    "url": "https://drive.google.com/drive/folders/1XbkFsLJtgX-VHYwSLHnixZBwypyVIogh",
    "topics": [
      {
        "number": 1,
        "title": "Rahbarlik kompetensiyalari va liderlik modeli",
        "files": [
          {
            "title": "2.1. Rahbarlik kompetensiyalari va liderlik modeli PPt.pdf",
            "url": "https://drive.google.com/file/d/1pkLeqz3xc9C_Kt2uZEYaE2bN9vAACVUD/view",
            "kind": "Taqdimot (PDF)"
          },
          {
            "title": "2.1. RAHBARLIK KOMPETENSIYALARI VA LIDERLIK MODELLARI.pdf",
            "url": "https://drive.google.com/file/d/1MCM5XdM1uAjIow2tHYRGsthuQxPCX1kr/view",
            "kind": "PDF"
          }
        ]
      },
      {
        "number": 2,
        "title": "Boshqaruv psixologiyasi va samaradorlik",
        "files": [
          {
            "title": "2.2. Boshqaruv psixologiyasi va samaradorlik.pdf",
            "url": "https://drive.google.com/file/d/1vG4XErnBJBPi2GQBLEI5hbXhMEnxQrHS/view",
            "kind": "PDF"
          },
          {
            "title": "2.2.BOSHQARUV PSIXOLOGIYASI VA SAMARADORLIK.pdf",
            "url": "https://drive.google.com/file/d/1w7EQNrNExCsV7XCbhpbCDVP-SMKd6Puw/view",
            "kind": "PDF"
          }
        ]
      }
    ],
    "files": []
  },
  {
    "number": 3,
    "title": "Oʻquv jarayonini boshqarish va akademik rivojlanish",
    "url": "https://drive.google.com/drive/folders/1ky_nBgKr6Tds3jrQnpjwdzL6Sbz4dzpd",
    "topics": [],
    "files": []
  },
  {
    "number": 4,
    "title": "Ta’lim sifatini boshqarish va takomillashtirish",
    "url": "https://drive.google.com/drive/folders/143wSZk80QkUOgrLwQ2uzwv7dTBDAbhjO",
    "topics": [
      {
        "number": 2,
        "title": "Ta’lim sifatini ichki ta’minlash tizimini joriy etish va rivojlantirish",
        "files": [
          {
            "title": "4.2. TA’LIM SIFATINI ICHKI TA’MINLASH TIZIMINI JORIY ETISH VA RIVOJLANTIRISH.pdf",
            "url": "https://drive.google.com/file/d/152B3l_KWWsdhCH-bcoZvLLGDi5m9tq1E/view",
            "kind": "PDF"
          },
          {
            "title": "4.2.1.TA’LIM SIFATINI ICHKI TA’MINLASH TIZIMINI JORIY ETISH VA RIVOJLANTIRISH.pdf",
            "url": "https://drive.google.com/file/d/1b4feYxR6yLRIqo4HpUDyanNoa-5kayqM/view",
            "kind": "PDF"
          }
        ]
      },
      {
        "number": 3,
        "title": "Ta’lim sifatini ta’minlash mexanizmlari, jarayonlari va standartlari",
        "files": [
          {
            "title": "4.3. TA’LIM SIFATINI TA’MINLASH MEXANIZMLARI, JARAYONLARI VA STANDARTLARI.pdf",
            "url": "https://drive.google.com/file/d/1EXy25x_149mxA3Jmk3EtQbEZYETdCUPB/view",
            "kind": "PDF"
          }
        ]
      }
    ],
    "files": []
  },
  {
    "number": 5,
    "title": "Pedagog va xodimlarni uzluksiz kasbiy rivojlantirish",
    "url": "https://drive.google.com/drive/folders/1C6YFALQpQRD7sFxE_W-30tQdA32jOrwx",
    "topics": [
      {
        "number": 1,
        "title": "Pedagoglar faoliyati samaradorligini baholash va rivojlantirish",
        "files": [
          {
            "title": "5.1-mavzu Pedagoglar faoliyati samaradorligini baholash va rivojlantirish (1).pdf",
            "url": "https://drive.google.com/file/d/1nP7InvrNfmAfXBbvGQZ6jR9REtFYG9he/view",
            "kind": "PDF"
          }
        ]
      },
      {
        "number": 2,
        "title": "Pedagog va xodimlarni uzluksiz kasbiy rivojlantirish jarayonini boshqarish",
        "files": [
          {
            "title": "5.2. PEDAGOG VA XODIMLARNI UZLUKSIZ KASBIY RIVOJLANTIRISH JARAYONINI BOSHQARISH.pdf",
            "url": "https://drive.google.com/file/d/1qjwrGiZW_P79riIuxX9efPpVqCsVmxb1/view",
            "kind": "PDF"
          },
          {
            "title": "5.2.1 Pedagog va xodimlarni uzluksiz kasbiy rivojlantirish.pdf",
            "url": "https://drive.google.com/file/d/1as8RW6Ldks6ovl8K3c0h3dQ184RSan-O/view",
            "kind": "PDF"
          },
          {
            "title": "5.2.2. Pedagog va xodimlarni uzluksiz kasbiy rivojlantirish.pdf",
            "url": "https://drive.google.com/file/d/1N_mKAJ5PpbzBl2KEcft4QUUHvBA9tuRk/view",
            "kind": "PDF"
          },
          {
            "title": "5.2.3. Pedagog va xodimlarni uzluksiz kasbiy rivojlantirish jarayonini boshqarish PPT.pdf",
            "url": "https://drive.google.com/file/d/1ExqrLbp-lW0WyOEtG6QlAl7iihx2QLGx/view",
            "kind": "Taqdimot (PDF)"
          },
          {
            "title": "5.2.3.Pedagog va xodimlarni uzluksiz kasbiy rivojlantirish jarayonini PPT.pdf",
            "url": "https://drive.google.com/file/d/1f_9hGfOu7hX-qDaqW3P-pA-Vf01DiIYQ/view",
            "kind": "Taqdimot (PDF)"
          }
        ]
      }
    ],
    "files": []
  },
  {
    "number": 6,
    "title": "Moliyaviy, moddiy va inson resurslarini boshqarish",
    "url": "https://drive.google.com/drive/folders/1AVqDteNAfLN5H2osvTAAbs9TtZour9O5",
    "topics": [],
    "files": []
  },
  {
    "number": 7,
    "title": "Ish yuritish va hisobdorlik",
    "url": "https://drive.google.com/drive/folders/1YUc646nr6O-e_75Q74_EMxMYUaHbDhb3",
    "topics": [
      {
        "number": 1,
        "title": "Tashkiliy boshqaruv va ichki siyosat",
        "files": [
          {
            "title": "7.1. TASHKILIY BOSHQARUV VA ICHKI SIYOSAT (7).pdf",
            "url": "https://drive.google.com/file/d/1cgu8fi6mDwDT5gP_MA5gBtYx-kyMBl1l/view",
            "kind": "PDF"
          },
          {
            "title": "7.1.1.Tashkiliy boshqaruv va ichki siyosat ppt.pdf",
            "url": "https://drive.google.com/file/d/1LCynaehoF8CcIZsrrO8xzjEg9XwkANWL/view",
            "kind": "Taqdimot (PDF)"
          }
        ]
      },
      {
        "number": 2,
        "title": "Moliyaviy, mehnat va asosiy faoliyat hisobdorligini boshqarish",
        "files": [
          {
            "title": "7.2. Moliyaviy, mehnat va asosiy faoliyat hisobdorligi.pdf",
            "url": "https://drive.google.com/file/d/1S72jBUgPhmxZx7x4SfTQAtgIedstqxzO/view",
            "kind": "PDF"
          },
          {
            "title": "7.2. Moliyaviy, mehnat va asosiy faoliyat hisobdorligini boshqarish PPT.pdf",
            "url": "https://drive.google.com/file/d/16c_OJ-mHopHLkEQScy3f2x--4s_vi9iN/view",
            "kind": "Taqdimot (PDF)"
          }
        ]
      },
      {
        "number": 3,
        "title": "Boshqaruv tuzilmasi va vakolatlarni uzatish",
        "files": [
          {
            "title": "7.3. BOSHQARUV TUZILMASI VA VAKOLATLARNI UZATISH.pdf",
            "url": "https://drive.google.com/file/d/1U62-wVksbaR_RoKPiPF8tK3w02Q3_tpl/view",
            "kind": "PDF"
          }
        ]
      },
      {
        "number": 4,
        "title": "Hujjatlar va ma’lumotlar bilan ishlash",
        "files": [
          {
            "title": "7.4. Hujjatlar va ma’lumotlar bilan ishlash.pdf",
            "url": "https://drive.google.com/file/d/1tHeMPs5hGYmtRe24Rf5qBdkjU9Y7nZwr/view",
            "kind": "PDF"
          }
        ]
      }
    ],
    "files": []
  },
  {
    "number": 8,
    "title": "Dual ta’limni tashkil etish va boshqarish",
    "url": "https://drive.google.com/drive/folders/1oqt4p7a7_Kq5vn5f7H3sAtk7mAN9n4Bl",
    "topics": [],
    "files": []
  },
  {
    "number": 9,
    "title": "Xalqaro hamkorlik va xorijiy ta’lim dasturlarini joriy etish",
    "url": "https://drive.google.com/drive/folders/1-vCbRjpa3gre8gQS7TJfUMfqo8Gddfer",
    "topics": [],
    "files": []
  },
  {
    "number": 10,
    "title": "Kasbiy amaliyot (ilgʻor tajribani oʻrganish)",
    "url": "https://drive.google.com/drive/folders/10OymBkz6m4XYWC78ZFYwWmvrgMsLTNSm",
    "topics": [],
    "files": []
  },
  {
    "number": 11,
    "title": "Yakuniy sinov",
    "url": "https://drive.google.com/drive/folders/1Bc3lUFRUOc6ybzuFTacNUktJnP1n3vS1",
    "topics": [],
    "files": [
      {
        "title": "Texnikum direktorlari uchun Konsultatsiya.pptx",
        "url": "https://docs.google.com/presentation/d/1vRNRDTM0A_adgvQL0ppUp-dJ7CI8aF54/edit",
        "kind": "PPTX"
      },
      {
        "title": "Baholash mezoni uz va rus tillarida.pdf",
        "url": "https://drive.google.com/file/d/1WTWv08MHLyDIpsTHkUCIGExa6Cy1PR6w/view",
        "kind": "PDF"
      }
    ]
  }
]
