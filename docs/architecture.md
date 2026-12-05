# System Architecture & Model Details (FloodAware)

## 1. Architecture Overview

FloodAware uses a **hybrid approach (Local FAQ + AI API)**:

1. **User Interface (Frontend):** Built with HTML, CSS (`style.css`, `chatbot.css`), and JavaScript (`chatbot.js`), which sends a JSON request to `/api/chat` along with the history of the last 6 messages.
2. **Web Server (Backend):** Flask (`app.py`) receives the user's message, checks the length limit (maximum 500 characters), and decides the source of the answer.
3. **FAQ Layer (`src/chatbot.py` + `data/flood_faq.json`):** Calculates keyword matching scores against the verified flood dataset. If there is a match, the answer is returned immediately (`source: "faq"`).
4. **AI Layer (`src/ai_chatbot.py`):** If there is no FAQ match, the question is sent to the **Google Gemini REST API** with a *system prompt* specific to the Malaysian flood domain (`source: "ai"`). If the API fails or is not configured, a safety *fallback* message (referring to 999) is displayed.

## 2. System Flow Diagram

```mermaid
flowchart TD
    A[User Types Question in UI] --> B[POST /api/chat + Last 6 Messages History]
    B --> C{Match in flood_faq.json?}
    C -- Yes --> D[Return FAQ Answer]
    C -- No --> E{GEMINI_API_KEY Set?}
    E -- No --> H[Return Fallback Message + 999]
    E -- Yes --> F[Call Google Gemini API]
    F --> G{Successful?}
    G -- Yes --> I[Format Markdown to Safe HTML]
    G -- No / Busy --> J[Try Fallback Model]
    J --> K{Successful?}
    K -- Yes --> I
    K -- No --> H
    D --> L[Display Message on Chat Screen]
    I --> L
    H --> L
```

## 3. Model Details & Parameters

| Item | Value / Description |
|------|---------------------|
| **API Provider** | Google Gemini REST API (`generativelanguage.googleapis.com/v1beta`) |
| **Primary Model** | `gemini-3.5-flash-lite` (fast and suitable for real-time responses) |
| **Fallback Models** | `gemini-flash-lite-latest`, `gemini-3.5-flash`, `gemini-flash-latest` |
| **Temperature** | `0.4` (more consistent answers grounded in safety facts) |
| **Max Output Tokens** | `800` (concise and easy to read during an emergency) |
| **Timeout** | `15 seconds` per model attempt |
| **Output Safety** | All AI text is escaped (`html.escape`) before being converted to safe HTML lists, to prevent XSS |