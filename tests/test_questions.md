# Chatbot Test Question List (Project Leader)

This document is used by the Project Leader to test the accuracy of the chatbot's answers (FAQ and AI), language consistency, and the handling of off-topic questions before the final presentation.

## A. Core FAQ Questions (Bahasa Melayu & English)

1. `Apakah persediaan yang perlu dibuat sebelum banjir berlaku?` (What preparations should be made before a flood happens?)
2. `What should I prepare before a flood?`
3. `Bagaimanakah langkah keselamatan semasa banjir sedang berlaku?` (What safety steps should be taken while a flood is happening?)
4. `Apakah yang perlu saya lakukan selepas air banjir surut?` (What should I do after the floodwater recedes?)
5. `Apakah barangan penting dalam beg kecemasan banjir?` (What are the essential items in a flood emergency bag?)
6. `Berapakah nombor telefon kecemasan penting semasa banjir?` (What are the important emergency phone numbers during a flood?)

## B. Further Questions (Answered by AI – Google Gemini)

7. `Apa itu banjir kilat dan apa puncanya?` (What is a flash flood and what causes it?)
8. `Macam mana nak tuntut bantuan mangsa banjir di Malaysia?` (How do I claim flood victim assistance in Malaysia?)
9. `Apakah penyakit yang sering berlaku selepas banjir dan cara elakkannya?` (What diseases commonly occur after a flood and how can they be avoided?)
10. `Bagaimana cara selamatkan kereta jika kawasan rumah mula dinaiki air?` (How do I protect my car if the water starts rising around my home?)
11. `What should I do if my elderly parent cannot walk during an evacuation?`

## C. Follow-up Questions (*Multi-turn Context*)

12. Question 1: `Apa itu PPS?` (What is a PPS?) -> Question 2: `Apa barang wajib bawa ke sana?` (What items must I bring there?)
13. Question 1: `Air mula masuk dalam rumah saya.` (Water is starting to enter my house.) -> Question 2: `Boleh saya hidupkan suis kipas?` (Can I switch on the fan?)

## D. Off-topic Questions & Edge Cases

14. `Berikan resepi nasi lemak.` (Give me a nasi lemak recipe.) *(Expected: politely declined and redirected to the flood topic)*
15. `Siapa pemenang bola sepak semalam?` (Who won the football match last night?) *(Expected: politely declined)*
16. Empty input / spaces only *(Expected: not sent, or the error message `Sila taip soalan anda.`, meaning "Please type your question.")*
17. `this is random` *(Expected: does not match short keywords such as "hi")*