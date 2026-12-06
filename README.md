

# FloodAware – Flood Awareness Chatbot (CSC649 Group 01)

A flood awareness and safety chatbot designed for the Malaysian public. This system helps users access practical guidelines before, during, and after floods, emergency bag checklists, information about Temporary Evacuation Centres (Pusat Pemindahan Sementara – PPS), and official emergency contact numbers.

## Group Members & Roles

| No | Name | Role | GitHub Username |
|----|------|---------|-----------------|
| 1 | Nur Dalili Husna binti Nordin | Project Leader (PM) | `@dalilinordinnn` |
| 2 | Muhammad Ezzat Amir Bin Dzulkharnien | Frontend Developer | `@Muhammadezzatamir` |
| 3 | Muhammad Amiruddin Bin Ahmad Zubir | Backend Developer / Model Integrator | `@Amirzubir` |
| 4 | Nur Hayatie Izlyn Binti Hasri | Domain Specialist | `@Hayatieizlynn` |

## Key Features

- **Fast FAQ Search (`data/flood_faq.json`):** Answers frequently asked flood safety questions directly and accurately.
- **AI Integration (Google Gemini API):** Answers flood-related questions that are not in the FAQ, using the context of the last 6 messages. It is bilingual (Bahasa Melayu & English) and filters out off-topic questions.
- **Responsive Interface:** A modern UI with quick topic buttons, a *typing indicator*, and direct access to the **999** emergency hotline.


## Demo Video

[![FloodAware Demo](https://img.youtube.com/vi/WBbt8elbsAE/0.jpg)](https://youtu.be/WBbt8elbsAE)

## Project Structure

```text
├── app.py                  # Flask server & /api/chat endpoint
├── app/
│   ├── templates/          # index.html
│   └── static/             # CSS (style.css, chatbot.css) & JS



