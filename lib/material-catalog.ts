// Materials indexed from the supplied Google Drive folder. Original sharing permissions remain unchanged.
export type MaterialFile = {title:string;url:string|null;mime:string}
export type AudioLesson = {title:string;url:string}
export type MaterialTopic = {id:string;number:number;title:string;quizId:string;files:MaterialFile[];audio:AudioLesson[]}
export type MaterialModule = {number:number;title:string;url:string;topics:MaterialTopic[];files:MaterialFile[]}
export const MATERIAL_MODULES: MaterialModule[] = [
  {
    "number": 1,
    "title": "I. Ta’lim menejmenti moduli",
    "url": "https://drive.google.com/drive/folders/15MTGbPw1QgMSfflNypA5oP7TVl4QFPMA",
    "topics": [
      {
        "id": "drive-1-1",
        "number": 1,
        "title": "Umumiy o‘rta ta’lim muassasasini boshqarish",
        "quizId": "m1t1",
        "files": [
          {
            "title": "Копия 1.1. UMUMIY O‘RTA TA’LIM MUASSASASINI BOSHQARISH.pdf",
            "url": "https://drive.google.com/file/d/1FvMvtarqdWQjvy3pVIF33t1iA4xEnPGF/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "1.1.2. Umumiy o‘rta ta’lim muassasasini boshqarish.pdf",
            "url": "https://drive.google.com/file/d/15XZmIZQUK3DONwxIScPHWUrQhehGs_PZ/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "1.1.1. Umumiy o‘rta ta’lim muassasasini boshqarish.pdf",
            "url": "https://drive.google.com/file/d/1j3ZbBuKPGFnOEOU-_6aHgZG42nYgCNOq/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "1.1. UMUMIY O‘RTA TA’LIM MUASSASASINI BOSHQARISH.pdf",
            "url": "https://drive.google.com/file/d/17W44gbn5gmfU7tos2nmxQ8C33grzkhiA/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-1-2",
        "number": 2,
        "title": "Strategik menejment",
        "quizId": "m1t2",
        "files": [
          {
            "title": "1.2.3. Strategik menejment.pdf",
            "url": "https://drive.google.com/file/d/1-3zjlHO4cVgPFaJayk3bs9y5AEzoJ5Qb/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "1.2. Strategik menejment.pdf",
            "url": "https://drive.google.com/file/d/1BnyfudoCjfhewtogG_M4sXptxAUxU--t/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-1-3",
        "number": 3,
        "title": "Boshqaruv psixologiyasi",
        "quizId": "m1t3",
        "files": [
          {
            "title": "1.3.2.Boshqaruv psixologiyasi.pdf",
            "url": "https://drive.google.com/file/d/1lk_ipC7XB-ltn1Lk8ib6uAxkwqOsScc1/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "1.3.1.Boshqaruv psixologiyasi.pdf",
            "url": "https://drive.google.com/file/d/1fcSg4zCwczT1PcAcNvAk7MIo6oDhAWQW/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "1.3. BOSHQARUV PSIXOLOGIYASI.pdf",
            "url": "https://drive.google.com/file/d/1SMpBq0-lcgXMedyQTTc-40_7jEIcy3P9/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-1-4",
        "number": 4,
        "title": "Korrupsiyaviy xavf-xatarlarni oldini olish va bartaraf etish",
        "quizId": "m1t4",
        "files": [
          {
            "title": "1.4. Korrupsiyaviy xavf-xatarlarni oldini olish va bartaraf etish.pdf",
            "url": "https://drive.google.com/file/d/1sWPGKYEQADFqMtlVffjtyVLJcE1Nr0dU/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "1.4. Korrupsiyaviy xavf-xatarlarni oldini olish va bartaraf etish (1).pdf",
            "url": "https://drive.google.com/file/d/1WGbQbm2v3BesxlJQZyUHnfVDWd6Ys8uK/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-1-5",
        "number": 5,
        "title": "Boshqaruv qarorlari",
        "quizId": "m1t5",
        "files": [
          {
            "title": "1.5.2. Boshqaruv qarorlari.pdf",
            "url": "https://drive.google.com/file/d/1vZCVfZ7nlpUr5dCuLRggyl-26BT2Pzpf/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "1.5.1. Boshqaruv qarorlari.pdf",
            "url": "https://drive.google.com/file/d/1tZLDH1xra74tMF4r5tbhtp4plaAnit_F/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "1.5. Boshqaruv qarorlari.pdf",
            "url": "https://drive.google.com/file/d/1YmyxfinZ2pXUVOihLZuVUYmEBwanZ-sV/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-1-6",
        "number": 6,
        "title": "Maktab imijini shakllantirish",
        "quizId": "m1t6",
        "files": [
          {
            "title": "1.6. Maktab imijini shakllantirish.pdf",
            "url": "https://drive.google.com/file/d/1lf-ZlKZ8LiE0dwJ3u5Ggj8Ms5i42gH_X/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "1.6 Maktab imiji.pdf",
            "url": "https://drive.google.com/file/d/1FkwjOPldWEVgqnDTcoZ7BKFgYf-0Qu6z/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      }
    ],
    "files": []
  },
  {
    "number": 2,
    "title": "II. Oʻquv-tarbiya jarayonini boshqarish va rivojlantirish moduli",
    "url": "https://drive.google.com/drive/folders/1wEXVqd3-_czTyTvemOmqgOvbel_dBmmm",
    "topics": [
      {
        "id": "drive-2-1",
        "number": 1,
        "title": "Ta’lim sifatini boshqarish",
        "quizId": "m2t1",
        "files": [
          {
            "title": "2.1. Ta'lim sifati.pdf",
            "url": "https://drive.google.com/file/d/17Sqx77EDO64DMQ2UBcpfc3j_UMm0b6tw/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "2.1.2. Ta’lim sifatini boshqarish.pdf",
            "url": "https://drive.google.com/file/d/1e5L_A1gtcVUU_DqcxkRygfU8c6gcwcff/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "2.1.1. Ta’lim sifatini boshqarish.pdf",
            "url": "https://drive.google.com/file/d/1gQ2QK6MHQR7MbYuG2VmrYqsQ3CKzjepn/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-2-2",
        "number": 2,
        "title": "O‘quvchilarning ta’lim dasturlarini o‘zlashtirish masalalari",
        "quizId": "m2t2",
        "files": [
          {
            "title": "2.2.2. O‘quvchilarning ta’lim dasturlarini o‘zlashtirish masalalalari.pdf",
            "url": "https://drive.google.com/file/d/140G6HLTEDnvjG25cktv-SLL-EK3yRBTA/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "2.2.1. O‘quvchilarning ta’lim dasturlarini o‘zlashtirish masalalalari.pdf",
            "url": "https://drive.google.com/file/d/1sq7efcxSMnmDMCFRi4wi8wWhugOGRzU5/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "2.2. O‘QUVCHILARNING TA’LIM DASTURLARINI O‘ZLASHTIRISH MASALALARI.pdf",
            "url": "https://drive.google.com/file/d/1V20ivnet30m_mfXuIu5ez67W9pgW8NzO/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-2-3",
        "number": 3,
        "title": "O‘quvchilarni kasbga yo‘naltirish va kasb tanlash",
        "quizId": "m2t3",
        "files": [
          {
            "title": "2_3_2_O‘quvchilarni_kasbga_yo‘naltirish_va_kasb_tanlash_masalalari.pdf",
            "url": "https://drive.google.com/file/d/1mv-DcJCGhPyaUyacrArZjIWoNy3U4CLH/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "2_3_1_O‘quvchilarni_kasbga_yo‘naltirish_va_kasb_tanlash_masalalari.pdf",
            "url": "https://drive.google.com/file/d/15rPbMPRrUzsGoO3Lz06Co73N-bANEpS_/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "2.3. O‘QUVCHILARNI KASBGA YO‘NALTIRISH VA KASB TANLASH MASALALARI.pdf",
            "url": "https://drive.google.com/file/d/1w6n8U1kuAuRXv72byY3yxAIYjt7yRQRi/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-2-4",
        "number": 4,
        "title": "Ta’lim sifatini baholash",
        "quizId": "m2t4",
        "files": [
          {
            "title": "2.4.2. Ta’lim sifatini baholash ppt.pdf",
            "url": "https://drive.google.com/file/d/18TVeo4Zq1G-3GepAyhYXrfDRy33x1vds/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "2.4.1. Ta’lim sifatini baholash ppt.pdf",
            "url": "https://drive.google.com/file/d/1qoz86TFuvFKafBKOqNe6RfjCND6W9h0l/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "2.4. TAʼLIM SIFATINI BAHOLASH.pdf",
            "url": "https://drive.google.com/file/d/17dSm-NentF_EfqUKepl1CJ-W4FfFUmja/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-2-5",
        "number": 5,
        "title": "Bola xavfsizligi va farovonligi",
        "quizId": "m2t5",
        "files": [
          {
            "title": "2.5.2. Bola xavfsizligi va farovonligini ta’minlash tamoyillari.pdf",
            "url": "https://drive.google.com/file/d/1GVsUP0wgNWXr-zHvwE0tNLAV-aPqBmfR/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "2.5.1. Bola xavfsizligi va farovonligini ta’minlash tamoyillari.pdf",
            "url": "https://drive.google.com/file/d/1VvK9zwoO_T9HJFuZiTHvI5VGkaT1ZmKg/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "2.5. BOLA XAVFSIZLIGI VA FAROVONLIGI.pdf",
            "url": "https://drive.google.com/file/d/10kZzIBzxnveRBzptbZPMAy9cV7MXRVz8/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      }
    ],
    "files": []
  },
  {
    "number": 3,
    "title": "III. Rahbarning oʻzini-oʻzi va pedagoglarni uzluksiz kasbiy rivojlantirishi (CPD) moduli",
    "url": "https://drive.google.com/drive/folders/1V4I8QVckdXEvzGI6x12afAdKqO5L-yPJ",
    "topics": [
      {
        "id": "drive-3-1",
        "number": 1,
        "title": "Zamonaviy rahbar xususiyatlari va boshqaruv kompetensiyasi",
        "quizId": "m3t1",
        "files": [
          {
            "title": "3.1.2. Zamonaviy rahbar xususiyatlari va boshqaruv_amaliy PPT.pdf",
            "url": "https://drive.google.com/file/d/1MFgaawKgQpIadlYbT4h-nxTSnw42wiLI/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "3.1.1. Zamonaviy rahbar xususiyatlari va boshqaruv PPT.pdf",
            "url": "https://drive.google.com/file/d/116_bqCzs4MV-AIdpy2LMtopRUA7ELHkg/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "3.1. Zamonaviy rahbar xususiyatlari va boshqaruv kompetensiyasi.pdf",
            "url": "https://drive.google.com/file/d/1wY8UZ6oKvQHQW9G58HVI6-iR8muiABkT/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-3-2",
        "number": 2,
        "title": "Ta’lim muassasasi rahbarlari ma’naviy qiyofasining rivojlanishi",
        "quizId": "m3-spiritual",
        "files": [
          {
            "title": "3.2.1. Ta’lim muassasasi rahbarlari ma’naviy qiyofasining rivojlanishi.pdf",
            "url": "https://drive.google.com/file/d/1RwL93GzXX8ferO8XHZfU-EStWiam7X7j/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "3.2. Ta’lim muassasasi rahbarlari ma’naviy qiyofasining rivojlanishi.pdf",
            "url": "https://drive.google.com/file/d/1wp1R3dP9-gJbK_oPhQ3tTCtnCOrVOrrf/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-3-3",
        "number": 3,
        "title": "Rahbarning boshqaruv va shaxsiy samaradorligini rivojlantirish",
        "quizId": "m3t2",
        "files": [
          {
            "title": "3_3_2_Rahbarning_boshqaruv_va_shaxsiy_samaradorligini_rivojlantirish ppt.pdf",
            "url": "https://drive.google.com/file/d/1zL_Y17I33u9FA8he-uH6FzDk5X0njSZf/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "3_3_1_Rahbarning_boshqaruv_va_shaxsiy_samaradorligini_rivojlantirish PPT.pdf",
            "url": "https://drive.google.com/file/d/129K1Nw5HzMOamnUgVmd6SaAJ4EIP84LZ/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "3.3. RAHBARNING BOSHQARUV VA SHAXSIY SAMARADORLIGINI RIVOJLANTIRISH.pdf",
            "url": "https://drive.google.com/file/d/1llb-chZcgQOy5VmmC5P0agxPq-_rHa2X/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "3_3_Pedagog_Xodimlarni_Kasbiy_Rivojlantirish_va_Ish_Samaradorligini PPT.pdf",
            "url": "https://drive.google.com/file/d/1lecVaO3NfNSMSmzWmRfSy-ls2AxK7_qu/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-3-4",
        "number": 4,
        "title": "Pedagog xodimlarni kasbiy rivojlantirish va ish samaradorligini oshirish",
        "quizId": "m3t3",
        "files": [
          {
            "title": "3_4_2_qism_Pedagog_Xodimlarni_Kasbiy_Rivojlantirish_va_Ish_Samaradorligini ppt.pdf",
            "url": "https://drive.google.com/file/d/1TmJfd5gNNh1_falRkoRWxZqWDxIoSpI7/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "3_4_1_qism_Pedagog_Xodimlarni_Kasbiy_Rivojlantirish_va_Ish_Samaradorligini ppt.pdf",
            "url": "https://drive.google.com/file/d/1RH4poUWd2Fnkq6fz0dcJdR_BuTfHti-0/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "3.4. Pedagog xodimlarni kasbiy rivojlantirish va ish samaradorligini oshirish.pdf",
            "url": "https://drive.google.com/file/d/1UAVS68ieu2Ftjjc1qlX53K8OQZXsfGaa/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      }
    ],
    "files": []
  },
  {
    "number": 4,
    "title": "IV. Inson resurslarini boshqarish (HR) moduli",
    "url": "https://drive.google.com/drive/folders/1wqB2Gjfr4x5sY1zsKoTGaKQxY722Yklo",
    "topics": [
      {
        "id": "drive-4-1",
        "number": 1,
        "title": "Inson resurslarini boshqarish strategiyasi",
        "quizId": "m4t1",
        "files": [
          {
            "title": "4.1.Inson resurslarini boshqarish strategiyasi ppt.pdf",
            "url": "https://drive.google.com/file/d/1yi19_XR_11OAymtqvW9cjceDAPd31hsG/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "4.1. INSON RESURSLARINI BOSHQARISH STRATEGIYASI.pdf",
            "url": "https://drive.google.com/file/d/1RD99v0UlfcxPHUvEhuzWiZQZGvID4tcF/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-4-2",
        "number": 2,
        "title": "Ta’lim muassasalarida mehnat munosabatlari va mehnat qonunchiligi",
        "quizId": "m4t2",
        "files": [
          {
            "title": "4.2.3. Ta’lim muassasalarida mehnat munosabatlari va mehnat qonunchiligi ppt.pdf",
            "url": "https://drive.google.com/file/d/12XqoV8_2FIRGgEpbOVTBwS7UWzJitK0q/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "4.2.2. Ta’lim muassasalarida mehnat munosabatlari va mehnat qonunchiligi ppt.pdf",
            "url": "https://drive.google.com/file/d/1WPXYTK5TEXyW0rjoO3iucIr8C2LrViWv/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "4.2.1. Ta’lim muassasalarida mehnat munosabatlari va mehnat qonunchiligi ppt.pdf",
            "url": "https://drive.google.com/file/d/1ZJCAdS_yDhLTS3ROBx5XxeMJkH9NDpuC/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "4.2. Ta’lim muassasalarida mehnat munosabatlari va mehnat qonunchiligi..pdf",
            "url": "https://drive.google.com/file/d/1-PwQwPzRzXD5pRQSoyopq6LYtby2Q4KX/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-4-3",
        "number": 3,
        "title": "Umumiy o‘rta ta’lim tizimida kadrlarga oid hujjatlarning yuritilishi",
        "quizId": "m4t3",
        "files": [
          {
            "title": "4.3. Umumiy o‘rta ta’lim tizimida kadrlarga oid hujjatlarning yuritilishi PPT.pdf",
            "url": "https://drive.google.com/file/d/1aCx17EiGNWGOSeDkz6ydtDZg1i1sHchZ/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "4.3. UMUMIY O‘RTA TA’LIM TIZIMIDA KADRLARGA OID HUJJATLARNING YURITILISHI .pdf",
            "url": "https://drive.google.com/file/d/1WnRPDhw6DlANX_jQHinCvLr3yY1JosmH/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-4-4",
        "number": 4,
        "title": "Inson resurslari faoliyatini baholash",
        "quizId": "m4t4",
        "files": [
          {
            "title": "4.4.2.Inson resurslar baholash PPT.pdf",
            "url": "https://drive.google.com/file/d/1tyteXoY6zz_00jpw68lSZUbqKfaCwVIn/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "4.4.1. Inson resurslar baholash PPT.pdf",
            "url": "https://drive.google.com/file/d/1lSIHGVmIYBLz9D5ZiAcJUBCYjbtA-2cU/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "4.4. Inson resurslari faoliyatini baholash.pdf",
            "url": "https://drive.google.com/file/d/1csNC2hRQXWPcOiDvWZfyN-zH2ZjRDdK-/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      }
    ],
    "files": []
  },
  {
    "number": 5,
    "title": "V. Ish yuritish va hisobdorlik moduli",
    "url": "https://drive.google.com/drive/folders/1-YLVUkrRjWKp_PMdzPPHNULyTLqbbP04",
    "topics": [
      {
        "id": "drive-5-1",
        "number": 1,
        "title": "Boshqaruvda normativ-huquqiy hujjatlar bilan ishlash",
        "quizId": "m5t1",
        "files": [
          {
            "title": "5.1. Boshqaruvda normativ-huquqiy hujjatlar bilan ishlash word.pdf",
            "url": "https://drive.google.com/file/d/17sOJihlRn5edT_37NZZIc9Kez36B1qn1/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "5.1. Boshqaruvda normativ-huquqiy hujjatlar bilan ishlash.pdf",
            "url": "https://drive.google.com/file/d/1SsXu-91ivk71cTsSSRHDfbicK82AeFUL/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-5-2",
        "number": 2,
        "title": "Maktabda ish yuritish hujjatlari bilan ishlash va hisobdorlik",
        "quizId": "m5t2",
        "files": [
          {
            "title": "5.2.2. Maktabda ish yuritish hujjatlari bilan ishlash va hisobdorlik.pdf",
            "url": "https://drive.google.com/file/d/1UC_RAMk9kIELw4UN2FX0xqPyd9TsVh_4/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "5.2.1. Maktabda ish yuritish hujjatlari bilan ishlash va hisobdorlik.pdf",
            "url": "https://drive.google.com/file/d/1C1tzU6aXRvybJDCjzJWtH00q5uPfZqED/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "5.2. Maktabda ish yuritish hujjatlari bilan ishlash va hisobdorlik.pdf",
            "url": "https://drive.google.com/file/d/1LgLxXIw_y17WLR6O9zRapGnR-TdfcZGJ/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      }
    ],
    "files": []
  },
  {
    "number": 6,
    "title": "VI. Jamoatchilik va ota-onalar bilan oʻzaro hamkorlik moduli",
    "url": "https://drive.google.com/drive/folders/1f5zfZAyiLquJ_tvU3X1_Nl7Cyt1X9Lic",
    "topics": [
      {
        "id": "drive-6-1",
        "number": 1,
        "title": "Maktabning ota-onalar va jamoatchilik bilan hamkorligi",
        "quizId": "m6t1",
        "files": [
          {
            "title": "6.1. Maktabning-оta-onalar-va-jamoatchilik bilan hamkorligi PPT.pdf",
            "url": "https://drive.google.com/file/d/1rOsiecRF1SXuiaTYpGCAN5Bfmc9iMyh8/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "6_1_MAKTABNING_OTA_ONALAR_VA_JAMOATCHILIK_BILAN_HAMKORLIGI_KSA.pdf",
            "url": "https://drive.google.com/file/d/12kZTyx_CjTeaRVTYr3HcsMt8HPlpfJjf/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-6-2",
        "number": 2,
        "title": "Maktabning davlat va jamoat tashkilotlari bilan hamkorligi",
        "quizId": "m6t2",
        "files": [
          {
            "title": "6.2. Davlat va jamoat tashkilotlari hamkorlik PPT.pdf",
            "url": "https://drive.google.com/file/d/1hqtJXbyRyfSYdG9vogH-ZVJuJqmA6Yzf/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "6_2_Maktabning_davlat_va_jamoat_tashkilotlari_bilan_hamkorligi.pdf",
            "url": "https://drive.google.com/file/d/1Ct2tZk-BSyTfAE6WNIuJ07FzCWqEmbGo/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-6-3",
        "number": 3,
        "title": "Boshqaruvda mediasavodxonlik",
        "quizId": "m6t3",
        "files": [
          {
            "title": "6.3. Mediasavodxonlik.pdf",
            "url": "https://drive.google.com/file/d/1Vg-m3-aurGwnD9BP53jEKZEiTHPI5W_n/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "6.3.BOSHQARUVDA MEDIASAVODXONLIK.pdf",
            "url": "https://drive.google.com/file/d/1pDDQiqgGKerAEhzSVTBnbOdTCY-64yj_/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      }
    ],
    "files": []
  },
  {
    "number": 7,
    "title": "VII. Boshqaruvda raqamli texnologiyalar va sun’iy intellekt (AI) moduli",
    "url": "https://drive.google.com/drive/folders/1fPe9VygFEia-vDUmZ7LfurybHld7uK0K",
    "topics": [
      {
        "id": "drive-7-1",
        "number": 1,
        "title": "Boshqaruvda raqamli kompetentlik",
        "quizId": "m7t1",
        "files": [
          {
            "title": "7.1.2. Boshqaruvda raqamli kompetentlik PPT.pdf",
            "url": "https://drive.google.com/file/d/1IKbvUjKUHe5PEFm3FzqR063qln6R0fqb/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "7.1.1. Boshqaruvda raqamli kompetentlik PPT.pdf",
            "url": "https://drive.google.com/file/d/11PfXth15h0OlvxUzs7JvaEPtTY7t6Lm0/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "7.1. BOSHQARUVDA RAQAMLI KOMPETENTLIK.pdf",
            "url": "https://drive.google.com/file/d/12JKbkOh1hBuhV7X36VvfeBoIT4gD43-j/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-7-2",
        "number": 2,
        "title": "Sun’iy intellekt tizimlaridan foydalanish",
        "quizId": "m7t2",
        "files": [
          {
            "title": "7.2.3. Sun’iy intellekt tizimlaridan foydalanish PPT.pdf",
            "url": "https://drive.google.com/file/d/1mjL60tiYAVMEhMVL29DPHt6hThrDniFw/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "7.2.2. Sun’iy intellekt tizimlaridan foydalanish PPT.pdf",
            "url": "https://drive.google.com/file/d/1XyyJxcAmYgD1LQvhfUD002dJvXMr8zXK/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "7.2.1. Sun’iy intellekt tizimlaridan foydalanish PPT.pdf",
            "url": "https://drive.google.com/file/d/1yNOYJoTztThJdJjCvazeP9fQzhItQ6Xj/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "7.2. SUN’IY INTELLEKT TIZIMLARIDAN FOYDALANISH.pdf",
            "url": "https://drive.google.com/file/d/11KUa79zadqR2EnvR7CyrgCcYAABM_ioH/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      }
    ],
    "files": []
  },
  {
    "number": 8,
    "title": "VIII. Taʼlimda liderlik va oʻzgarishlarni boshqarish moduli",
    "url": "https://drive.google.com/drive/folders/1Rq7LxytAHXkPdipOldsU8CyhUVByhBmp",
    "topics": [
      {
        "id": "drive-8-1",
        "number": 1,
        "title": "O‘zgarishlar sharoitida qiyinchiliklarni boshqarish",
        "quizId": "m8t1",
        "files": [
          {
            "title": "8.1.O‘zgarishlar sharoitida qiyinchiliklarni boshqarish.pdf",
            "url": "https://drive.google.com/file/d/1qkIC6xFRZ2k4OtCUQyAImZ4qXTpU4fcl/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "8.1. O‘zgarishlar sharoitida qiyinchiliklarni boshqarish.pdf",
            "url": "https://drive.google.com/file/d/1uNwBiuLyQBOjJlqq-dpm9SyozH2j4K_j/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-8-2",
        "number": 2,
        "title": "Jamoada sog‘lom muhitni tashkil etish va ahil jamoani shakllantirish",
        "quizId": "m8t2",
        "files": [
          {
            "title": "8.2.2. Jamoada sog‘lom muhitni tashkil etish.pdf",
            "url": "https://drive.google.com/file/d/1BQJR7DzzZ6zSi5kqbeBXqDhKEvpTEw3P/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "8.2.1. Jamoada sog‘lom muhitni tashkil etish (2).pdf",
            "url": "https://drive.google.com/file/d/1SG0nfh-x9ICLAtuau9Op9qLYpsy7D1oG/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "8.2. JAMOADA SOG‘LOM MUHITNI TASHKIL ETISH VA AHIL JAMOANI SHAKLLANTIRISH.pdf",
            "url": "https://drive.google.com/file/d/15qRjUUPeNbFQICc2wBcLmeHNSzXHTHom/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-8-3",
        "number": 3,
        "title": "Ta’lim muassasasida risk va xavf-xatarlarni boshqarish",
        "quizId": "m8t3",
        "files": [
          {
            "title": "8.3. Ta’lim muassasasida risk va xavf-xatarlarni boshqarishboshqarish.pdf",
            "url": "https://drive.google.com/file/d/1CX_Gap2KgUaBIG-HXUmRDaqH8L6sFl6K/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "8.3. TA’LIM MUASSASASIDA RISK VA XAVF-XATARLARNI BOSHQARISH.pdf",
            "url": "https://drive.google.com/file/d/11OcKAWwOxvwjNhBUm-cZ7l8n3_V--nmr/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      }
    ],
    "files": []
  },
  {
    "number": 9,
    "title": "IX. Inklyuziv taʼlimni tashkil etish moduli",
    "url": "https://drive.google.com/drive/folders/1fsY-3WNxVHtIUAcmtZbqhE6dpPnfXUPv",
    "topics": [
      {
        "id": "drive-9-1",
        "number": 1,
        "title": "Inklyuziv ta’limning mazmun-mohiyati va ahamiyati",
        "quizId": "m9t1",
        "files": [
          {
            "title": "9.1.Inklyuziv ta’limning mazmun-mohiyati va ahamiyati.pdf",
            "url": "https://drive.google.com/file/d/1fhuAOysgG_AFgluxJ0UkHUHvNEAy-Vz-/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "9.1. INKLYUZIV TA’LIMNING MAZMUN-MOHIYATI VA AHAMIYATI.pdf",
            "url": "https://drive.google.com/file/d/142cl1NQE4CBmMclCIWydWIoKiHh-4tkn/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-9-2",
        "number": 2,
        "title": "Inklyuziv ta’limni tashkil etish mexanizmi",
        "quizId": "m9t2",
        "files": [
          {
            "title": "9.2. Inklyuziv ta’limni tashkil etish mexanizmi.pdf",
            "url": "https://drive.google.com/file/d/1d2LaWJogk_VJTQ7DnyMj0D1VOD4G4Pcl/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "9.2. INKLYUZIV TA’LIMNI TASHKIL ETISH MEXANIZMI.pdf",
            "url": "https://drive.google.com/file/d/1LXr-bJk1NTR72QvB9W1iTN6KeXerRqT8/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-9-3",
        "number": 3,
        "title": "Gospital pedagogika",
        "quizId": "m9t3",
        "files": [
          {
            "title": "9.3. Gospital pedagogika.pdf",
            "url": "https://drive.google.com/file/d/1ndq3BI-KvwfrG3gA1uVp-BLXiN9bUX6_/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "9.3.Gospital pedagogikasi (ma'ruza matni).pdf",
            "url": "https://drive.google.com/file/d/1NLb7T_T5VonRPn-xEz99dSfleZZw5K9H/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      }
    ],
    "files": []
  },
  {
    "number": 10,
    "title": "X. Moliyaviy munosabatlarni boshqarish moduli",
    "url": "https://drive.google.com/drive/folders/1OX5zOhDpC4avw_UUY-uJecjEVr5x8sNT",
    "topics": [
      {
        "id": "drive-10-1",
        "number": 1,
        "title": "Ta’lim muassasasi moliyasi",
        "quizId": "m10t1",
        "files": [
          {
            "title": "10.1. Ta’lim muassasasining moliyaviy faoliyatini tashkil etish PPT.pptx",
            "url": null,
            "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
          },
          {
            "title": "10.1. Ta'lim muassasasi moliyasi.pdf",
            "url": "https://drive.google.com/file/d/13lcG-jMJ_LPIo-XXSA8lERXattJ3qpH8/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-10-2",
        "number": 2,
        "title": "Xodimlar mehnatiga haq to‘lash va tarifikatsiyalarni me’yor asosida tuzish",
        "quizId": "m10t2",
        "files": [
          {
            "title": "10.2. Xodimlar mehnatiga haq to‘lash va tarifikatsiyalarni me’yor asosida tuzish.pdf",
            "url": "https://drive.google.com/file/d/1m7F-s0wsBQ2qcnaZkNgl1Diavdj5-IfH/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "10.2. XODIMLAR MEHNATIGA HAQ TOʻLASH VA TARIFIKATSIYALARNI MEʼYOR ASOSIDA TUZISH AMALIYOTI .pdf",
            "url": "https://drive.google.com/file/d/1bpYIIeFGIS_almZAlAFTpzu2S9MYZdJd/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-10-3",
        "number": 3,
        "title": "Budjetdan tashqari mablag‘lar topish",
        "quizId": "m10t3",
        "files": [
          {
            "title": "10.3. Budjetdan tashqari mablag'lar topish.pdf",
            "url": "https://drive.google.com/file/d/1mWis4--EW-rHcEeXVhlT9OpSyc24-5BJ/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      },
      {
        "id": "drive-10-4",
        "number": 4,
        "title": "Ta’lim xizmatlari",
        "quizId": "m10t4",
        "files": [
          {
            "title": "10.4. Umumiy o‘rta ta’lim maktablarida ta’lim xizmatlari PPT.pdf",
            "url": "https://drive.google.com/file/d/1D7IsGa3O-lvhZ5OOGLbR1Sdl5lFlVoc1/view?usp=drivesdk",
            "mime": "application/pdf"
          },
          {
            "title": "10.4. Ta'lim xizmatlari.pdf",
            "url": "https://drive.google.com/file/d/1j68l2rms2LwQ_Uh0icR50yN2J-IS_SVO/view?usp=drivesdk",
            "mime": "application/pdf"
          }
        ],
        "audio": []
      }
    ],
    "files": []
  },
  {
    "number": 11,
    "title": "XI. Maktab amaliyoti (Ilg'or tajribani o'rganish)",
    "url": "https://drive.google.com/drive/folders/1HcHeRV2aVOOOr6HtMTrMUwT5KL93VfZW",
    "topics": [],
    "files": [
      {
        "title": "Maktab Amaliyot jarayoni.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "2026. Amaliyot kundaligi.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      }
    ]
  },
  {
    "number": 12,
    "title": "XII. Amaliy topshiriqlar konsultatsiyasi",
    "url": "https://drive.google.com/drive/folders/1kVpVXDF4GDRJORA4UZ0U3x-1YUD0tbng",
    "topics": [],
    "files": [
      {
        "title": "681 25.12.2023.pdf",
        "url": "https://drive.google.com/file/d/1wUCbwi3R2FYMV1La1ouLqxu7kDCjxnA8/view?usp=drivesdk",
        "mime": "application/pdf"
      },
      {
        "title": "Критерии_оценивания.pdf",
        "url": "https://drive.google.com/file/d/1FyIsPW1zuJqAoMxxHjg1X4Ce01mbxmCa/view?usp=drivesdk",
        "mime": "application/pdf"
      },
      {
        "title": "Amaliy_topshiriq_tartibi_RU.pdf",
        "url": "https://drive.google.com/file/d/1pjDHfsleLeY1qB52LtMvihaiNhWDnRMl/view?usp=drivesdk",
        "mime": "application/pdf"
      },
      {
        "title": "Amaliy topshiriq tartibi!.pdf",
        "url": "https://drive.google.com/file/d/1E9-Zqqy8YAzhKmA3Kx7kfSunCwfMWQQQ/view?usp=drivesdk",
        "mime": "application/pdf"
      },
      {
        "title": "Baholash mezonlari.pdf",
        "url": "https://drive.google.com/file/d/13E4-9LSQ556vOqZOzFYjsP6MbzYRYBKP/view?usp=drivesdk",
        "mime": "application/pdf"
      }
    ]
  },
  {
    "number": 13,
    "title": "XIII. Rus tilidagi mavzular",
    "url": "https://drive.google.com/drive/folders/1tKUR2TpQgGh88oLueKxJoHdHvsm2KFmL",
    "topics": [],
    "files": [
      {
        "title": "Трудовые_отношения_и_трудовое_законодательство_RU_v2.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "4_2_Таржима.doc",
        "url": null,
        "mime": "application/msword"
      },
      {
        "title": "Prezentatsiya_normativno_pravovye_dokumenty_obrazovanie (1).pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "Текст лекция vye_dokumenty_obrazovanie.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "1.1_Upravlenie_OOU_RU.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "SI_rus.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "Развитие_духовного_облика_руководителя.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "Развитие_духовного_облика_руководителей_образовательных_учреждений.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "2=Принципы_обеспечения_безопасности_и_благополучия_ребёнка.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "1=Принципы_обеспечения_безопасности_и_благополучия_ребёнка.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "Безопасность_и_благополучие_ребёнка_1_ч_.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "Безопасность_и_благополучие_ребёнка_2_ч_.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "Презентация_Коррупционные_риски_Arial_слайд_14_исправлен_pptx+++.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "Маъруза_Arial_+.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "Текст_доклада_Школа,_семья_и_общественность_махалля_от_контроля.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "Тренинг_Партнерство_школы,_семьи_и_сообщества.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "Медиаграмотность.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "Модуль 6.2.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "4.3 модуль.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "Текст_доклада_Профессиональное_развитие_педагогических_кадров_и.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "10-4-тема.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "10-модул. 4-мавзу.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "10-2-тема.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "10-1-тема.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "10-3-тема.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "10-модул. 3-мавзу.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "10-модул. 2-мавзу.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "10-модул. 1-мавзу.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "9_3_ГОСПИТАЛЬНАЯ ПЕДАГОГИКА.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "9_2_ИНКЛЮЗИВНОЕ ОБРАЗОВАНИЕ.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "9_1_ИНКЛЮЗИВНОЕ ОБРАЗОВАНИЕ.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "Ta'lim_muassasa_boshqarish_ПРЕЗЕНТАЦИЯ_06_11_2026_РУС.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "Управление рисками в школе.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "3_модуль_1_тема_Качества_современного_руководителя.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "1-модуль 6-тема 1 LESSON.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "Proforientatsiya_PowerPoint_compatible.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "стратегический менеджмент.ppt",
        "url": null,
        "mime": "application/vnd.ms-powerpoint"
      },
      {
        "title": "ВОПРОСЫ ПРОФЕССИОНАЛЬНОЙ ОРИЕНТАЦИИ УЧАЩИХСЯ И ВЫБОРА ПРОФЕССИИ.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "Ocenka_deyatelnosti_HR_ikonki_PNG.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "Usvoenie_programm_novaya_prezentaciya_PNG.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "ОЦЕНКА ДЕЯТЕЛЬНОСТИ ЧЕЛОВЕЧЕСКИХ РЕСУРСОВ.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "УСВОЕНИЯ УЧАЩИМИСЯ ОБРАЗОВАТЕЛЬНЫХ ПРОГРАММ.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "Usvoenie_obrazovatelnyh_programm_modul_II_ikonka_tuzatilgan.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "Deloproizvodstvo_i_otchetnost_v_shkole_ikonka_tuzatilgan.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "Инструменты и методы СМК.ppt",
        "url": null,
        "mime": "application/vnd.ms-powerpoint"
      },
      {
        "title": "Теории_принятия_управленческих_решений.ppt",
        "url": null,
        "mime": "application/vnd.ms-powerpoint"
      },
      {
        "title": "Инструменты_управления_школой_1.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "ИИ в образовании.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "Управление_социальном_капитале_3.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "STEAM (3).pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "Управленческие_решения_для_директора_ОУ.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "ДЕЛОПРОИЗВОДСТВА И ОТЧЁТНОСТЬ В ШКОЛЕ.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "Образовательные услуги.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "CPD презентация для директоров (3).pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "8_модуль_3_тема_Управление_рисками.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "3 модуль 1 тема.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "1 модуль 6- тема 1 LESSON Имидж школы.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "Пути повышения.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "Колесо жизненного баланса.docx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      },
      {
        "title": "2пара.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "РАЗВИТИЕ_УПРАВЛЕНЧЕСКОЙ_И_ЛИЧНОЙ_ЭФФЕКТИВНОСТИ_РУКОВОДИТЕЛЯ.doc",
        "url": null,
        "mime": "application/msword"
      },
      {
        "title": "7.3.медиаграммотность_Халикова.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "тема_3_Использование_систем_ИИ_в_управлении.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "тема_2_Использование_систем_ИИ_в_управлении.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      },
      {
        "title": "тема_1_Использование_систем_ИИ_в_управлении.pptx",
        "url": null,
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      }
    ]
  }
]
