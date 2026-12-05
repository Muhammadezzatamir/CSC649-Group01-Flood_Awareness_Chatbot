# Project Plan & Group Management (PM)

## 1. Role Allocation & GitHub Folders

| Role | Main Responsibilities | GitHub Folder / File |
|------|-----------------------|----------------------|
| **Project Leader (PM)** | Manage the timeline, GitHub Issues & Project Board, documentation, test questions, and compile the slides & demo video | `README.md`, `docs/`, `tests/test_questions.md` |
| **Frontend Developer** | Design the chatbot UI and integrate it with the `/api/chat` endpoint | `app/templates/`, `app/static/` |
| **Backend / Model Integrator** | Build the Flask API, integrate the Gemini model, manage prompts & automated tests | `app.py`, `src/`, `tests/test_ai_chatbot.py` |
| **Domain Specialist** | Collect & organise the flood FAQ dataset, design domain prompts, prepare accuracy test cases | `data/`, `tests/test_cases.md` |

## 2. Project Timeline

| Week | Main Tasks | Status |
|------|------------|--------|
| Week 1 | Set the flood domain, create the GitHub repository & folder structure | Completed |
| Week 2 | Build the basic UI & collect the `flood_faq.json` dataset | Completed |
| Week 3 | Flask backend integration, FAQ matching logic & initial unit tests | Completed |
| Week 4 | Modern UI upgrade & AI integration (Google Gemini API) | Completed |
| Week 5 | Comprehensive testing, UX Peer Review, prepare slides (16–25) & record the demo | In Progress |

## 3. GitHub Evidence Checklist (For Slide #13)

- [ ] Every group member has at least 2–3 meaningful *commits*.
- [ ] Each task uses a *branch* and a *Pull Request (PR)* before being merged into `main`.
- [ ] GitHub Issues & Project Board are kept up to date (To Do / In Progress / Done).
- [ ] *Screenshots* of the *Contributors graph*, the PR list and the Project Board are included in the slides.
- [ ] The demo video link (2–4 minutes) is placed in `README.md` and the slides.