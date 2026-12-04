# GroupAssignmentCSC649 – FloodAware Chatbot

Chatbot kesedaran banjir (Flask). Soalan dijawab dahulu daripada FAQ (`data/flood_faq.json`);
jika tiada padanan, soalan dihantar kepada AI (Google Gemini).

## Cara jalankan

```bash
pip install -r requirements.txt
copy .env.example .env      # kemudian masukkan GEMINI_API_KEY anda dalam .env
py app.py
```

Buka http://127.0.0.1:5000

- API key percuma: https://aistudio.google.com/apikey
- Tanpa API key, chatbot masih berfungsi menggunakan FAQ sahaja.
- **Jangan commit fail `.env`** (sudah ada dalam `.gitignore`).

## Ujian

```bash
py -m pytest -q
```
