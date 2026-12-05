# Seni Bina Sistem & Butiran Model (FloodAware)

## 1. Gambaran Keseluruhan Seni Bina

FloodAware menggunakan pendekatan **hibrid (FAQ Tempatan + AI API)**:

1. **Antaramuka Pengguna (Frontend):** Dibina menggunakan HTML, CSS (`style.css`, `chatbot.css`), dan JavaScript (`chatbot.js`) yang menghantar permintaan JSON ke `/api/chat` bersama sejarah 6 mesej terakhir.
2. **Pelayan Web (Backend):** Flask (`app.py`) menerima mesej pengguna, menyemak had panjang (maksimum 500 aksara), dan menentukan sumber jawapan.
3. **Lapisan FAQ (`src/chatbot.py` + `data/flood_faq.json`):** Mengira skor padanan kata kunci daripada dataset banjir yang disahkan. Jika ada padanan, jawapan dipulangkan serta-merta (`source: "faq"`).
4. **Lapisan AI (`src/ai_chatbot.py`):** Jika tiada padanan FAQ, soalan dihantar ke **Google Gemini REST API** dengan *system prompt* khusus domain banjir Malaysia (`source: "ai"`). Jika API gagal atau tidak dikonfigurasi, mesej *fallback* keselamatan (rujuk 999) dipaparkan.

## 2. Rajah Aliran Sistem (*System Flow Diagram*)

```mermaid
flowchart TD
    A[Pengguna Taip Soalan di UI] --> B[POST /api/chat + Sejarah 6 Mesej]
    B --> C{Padanan dalam flood_faq.json?}
    C -- Ya --> D[Pulangkan Jawapan FAQ]
    C -- Tidak --> E{GEMINI_API_KEY Ditetapkan?}
    E -- Tidak --> H[Pulangkan Mesej Fallback + 999]
    E -- Ya --> F[Panggil Google Gemini API]
    F --> G{Berjaya?}
    G -- Ya --> I[Format Markdown ke HTML Selamat]
    G -- Tidak / Sibuk --> J[Cuba Model Sandaran]
    J --> K{Berjaya?}
    K -- Ya --> I
    K -- Tidak --> H
    D --> L[Papar Mesej di Skrin Chat]
    I --> L
    H --> L
```

## 3. Butiran Model & Parameter

| Perkara | Nilai / Penerangan |
|---------|--------------------|
| **Penyedia API** | Google Gemini REST API (`generativelanguage.googleapis.com/v1beta`) |
| **Model Utama** | `gemini-3.5-flash-lite` (pantas & sesuai untuk respons masa nyata) |
| **Model Sandaran** | `gemini-flash-lite-latest`, `gemini-3.5-flash`, `gemini-flash-latest` |
| **Temperature** | `0.4` (jawapan lebih konsisten dan berasaskan fakta keselamatan) |
| **Max Output Tokens** | `800` (ringkas dan mudah dibaca semasa kecemasan) |
| **Timeout** | `15 saat` setiap cubaan model |
| **Keselamatan Output** | Semua teks AI di-*escape* (`html.escape`) sebelum ditukar kepada senarai HTML selamat bagi mencegah XSS |
