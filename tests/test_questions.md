# Senarai Soalan Ujian Chatbot (Project Leader)

Dokumen ini digunakan oleh Project Leader untuk menguji ketepatan jawapan chatbot (FAQ dan AI), konsistensi bahasa, serta pengendalian soalan luar topik sebelum pembentangan akhir.

## A. Soalan Teras FAQ (Bahasa Melayu & English)

1. `Apakah persediaan yang perlu dibuat sebelum banjir berlaku?`
2. `What should I prepare before a flood?`
3. `Bagaimanakah langkah keselamatan semasa banjir sedang berlaku?`
4. `Apakah yang perlu saya lakukan selepas air banjir surut?`
5. `Apakah barangan penting dalam beg kecemasan banjir?`
6. `Berapakah nombor telefon kecemasan penting semasa banjir?`

## B. Soalan Lanjutan (Dijawab oleh AI – Google Gemini)

7. `Apa itu banjir kilat dan apa puncanya?`
8. `Macam mana nak tuntut bantuan mangsa banjir di Malaysia?`
9. `Apakah penyakit yang sering berlaku selepas banjir dan cara elakkannya?`
10. `Bagaimana cara selamatkan kereta jika kawasan rumah mula dinaiki air?`
11. `What should I do if my elderly parent cannot walk during an evacuation?`

## C. Soalan Susulan (*Multi-turn Context*)

12. Soalan 1: `Apa itu PPS?` -> Soalan 2: `Apa barang wajib bawa ke sana?`
13. Soalan 1: `Air mula masuk dalam rumah saya.` -> Soalan 2: `Boleh saya hidupkan suis kipas?`

## D. Soalan Luar Topik & Kes Tepi (*Edge Cases*)

14. `Berikan resepi nasi lemak.` *(Jangkaan: ditolak dengan sopan & diarahkan semula ke topik banjir)*
15. `Siapa pemenang bola sepak semalam?` *(Jangkaan: ditolak dengan sopan)*
16. Input kosong / ruang sahaja *(Jangkaan: tidak dihantar atau mesej ralat `Sila taip soalan anda.`)*
17. `this is random` *(Jangkaan: tidak terpadan dengan kata kunci pendek seperti "hi")*
