# Pelan Projek & Pengurusan Kumpulan (PM)

## 1. Pembahagian Peranan & Folder GitHub

| Peranan | Tanggungjawab Utama | Folder / Fail GitHub |
|---------|---------------------|----------------------|
| **Project Leader (PM)** | Urus garis masa, GitHub Issues & Project Board, dokumentasi, soalan ujian, kompilasi slide & video demo | `README.md`, `docs/`, `tests/test_questions.md` |
| **Frontend Developer** | Reka bentuk UI chatbot & integrasi dengan endpoint `/api/chat` | `app/templates/`, `app/static/` |
| **Backend / Model Integrator** | Bangunkan API Flask, integrasi model Gemini, pengurusan prompt & ujian automatik | `app.py`, `src/`, `tests/test_ai_chatbot.py` |
| **Domain Specialist** | Kumpul & susun dataset FAQ banjir, reka prompt domain, sediakan kes ujian ketepatan | `data/`, `tests/test_cases.md` |

## 2. Garis Masa Projek (*Timeline*)

| Minggu | Tugasan Utama | Status |
|--------|---------------|--------|
| Minggu 1 | Penetapan domain banjir, penciptaan repositori GitHub & struktur folder | Selesai |
| Minggu 2 | Pembangunan UI asas & pengumpulan dataset `flood_faq.json` | Selesai |
| Minggu 3 | Integrasi backend Flask, logik padanan FAQ & ujian unit awal | Selesai |
| Minggu 4 | Naik taraf UI moden & integrasi AI (Google Gemini API) | Selesai |
| Minggu 5 | Pengujian menyeluruh, UX Peer Review, penyediaan slide (16–25) & rakaman demo | Sedang Berjalan |

## 3. Senarai Semak Bukti GitHub (Untuk Slide #13)

- [ ] Semua ahli kumpulan mempunyai sekurang-kurangnya 2–3 *commit* yang bermakna.
- [ ] Setiap tugasan menggunakan *branch* dan *Pull Request (PR)* sebelum digabung ke `main`.
- [ ] GitHub Issues & Project Board dikemas kini (To Do / In Progress / Done).
- [ ] Tangkapan skrin (*screenshot*) *Contributors graph*, senarai PR, dan Project Board dimasukkan ke dalam slide.
- [ ] Pautan video demo (2–4 minit) diletakkan dalam `README.md` dan slide.
