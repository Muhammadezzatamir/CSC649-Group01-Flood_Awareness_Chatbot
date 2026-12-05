# FloodAware – Flood Awareness Chatbot (CSC649 Group 01)

Chatbot kesedaran dan keselamatan banjir untuk rakyat Malaysia. Sistem ini membantu pengguna mendapatkan panduan praktikal **sebelum, semasa, dan selepas banjir**, senarai beg kecemasan, maklumat Pusat Pemindahan Sementara (PPS), serta talian kecemasan rasmi.

## Ahli Kumpulan & Peranan

| No | Nama | Peranan | GitHub Username |
|----|------|---------|-----------------|
| 1 | *(Isi nama)* | Project Leader (PM) | `@username` |
| 2 | *(Isi nama)* | Frontend Developer | `@username` |
| 3 | *(Isi nama)* | Backend Developer / Model Integrator | `@username` |
| 4 | *(Isi nama)* | Domain Specialist | `@username` |

## Ciri-Ciri Utama

- **Carian FAQ Pantas (`data/flood_faq.json`):** Menjawab soalan lazim keselamatan banjir secara terus dan tepat.
- **Integrasi AI (Google Gemini API):** Menjawab soalan banjir yang tiada dalam FAQ dengan konteks 6 mesej terakhir, dwibahasa (Bahasa Melayu & English), serta menapis soalan luar topik.
- **Antaramuka Responsif:** UI moden dengan butang topik pantas, *typing indicator*, dan akses terus talian kecemasan **999**.

## Struktur Projek

```text
├── app.py                  # Pelayan Flask & endpoint /api/chat
├── app/
│   ├── templates/          # index.html
│   └── static/             # CSS (style.css, chatbot.css) & JS (chatbot.js)
├── src/
│   ├── chatbot.py          # Enjin padanan FAQ tempatan
│   └── ai_chatbot.py       # Integrasi Google Gemini API + fallback model
├── data/
│   └── flood_faq.json      # Dataset FAQ keselamatan banjir
├── docs/                   # Dokumentasi seni bina & pelan projek
└── tests/                  # Ujian unit (pytest) & senarai soalan ujian
```

## Cara Menjalankan Projek

1. Pasang keperluan Python:
   ```bash
   pip install -r requirements.txt
   ```
2. Sediakan fail `.env` daripada templat:
   ```bash
   copy .env.example .env
   ```
   Masukkan `GEMINI_API_KEY` anda di dalam `.env` (dapatkan percuma di https://aistudio.google.com/apikey).
   *(Nota: Tanpa API key, chatbot masih berfungsi menggunakan FAQ tempatan sahaja. Jangan commit fail `.env`.)*
3. Jalankan pelayan Flask:
   ```bash
   py app.py
   ```
4. Buka pelayar web di `http://127.0.0.1:5000`.

## Menjalankan Ujian (Testing)

```bash
py -m pytest -q
```

Rujuk juga senarai soalan ujian manual di [`tests/test_questions.md`](tests/test_questions.md).

## Video Demonstrasi

- **Pautan Video Demo (2–4 minit):** *(Masukkan pautan Google Drive / YouTube di sini)*

## Dokumentasi Tambahan

- [Seni Bina Sistem & Model (`docs/architecture.md`)](docs/architecture.md)
- [Pelan Projek & Garis Masa (`docs/project_plan.md`)](docs/project_plan.md)
