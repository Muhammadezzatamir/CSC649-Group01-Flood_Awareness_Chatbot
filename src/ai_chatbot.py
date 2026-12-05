"""AI fallback for the flood chatbot using the Google Gemini REST API.

Set GEMINI_API_KEY in the environment (or in a .env file at the project root).
Optional: GEMINI_MODEL (default "gemini-3.5-flash-lite").
"""
import html
import json
import os
import re
import urllib.error
import urllib.request

API_URL = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
DEFAULT_MODEL = "gemini-3.5-flash-lite"
# Tried in order if the preferred model is busy (503), rate-limited (429) or missing (404).
FALLBACK_MODELS = ["gemini-flash-lite-latest", "gemini-3.5-flash", "gemini-flash-latest"]
TIMEOUT_SECONDS = 15

SYSTEM_PROMPT = """You are FloodAware, a virtual flood awareness and safety assistant for people in Malaysia.

Rules:
- Answer ONLY flood-related questions: preparation, safety during floods, post-flood recovery,
  emergency kits, PPS (Temporary Evacuation Centres), weather warnings, flood-related health,
  flood insurance/assistance, and relevant agencies (NADMA, APM, Fire Dept/Bomba, JKM, JPS, METMalaysia).
- If a question is unrelated to floods or disasters, politely decline in one or two sentences
  and suggest asking about flood safety instead.
- Always respond in clear, concise English.
- Keep answers practical and brief: about 150 words maximum. Use "- " bullet lists where appropriate
  and **bold text** for key points. Do not use markdown headings (#) or tables.
- For emergencies or life-threatening situations, always remind the user to call 999.
- Never invent phone numbers, addresses, or statistics. When unsure, recommend checking official sources
  such as the JPS Public InfoBanjir portal or METMalaysia."""


def _load_dotenv():
    """Minimal .env loader so no extra dependency is needed."""
    env_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), ".env")
    if not os.path.exists(env_path):
        return
    with open(env_path, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, value = line.split("=", 1)
            os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


_load_dotenv()


def is_configured():
    return bool(os.environ.get("GEMINI_API_KEY"))


def markdown_to_html(text):
    """Convert the small markdown subset the model uses into safe HTML.

    Everything is HTML-escaped first, so the model can never inject markup.
    """
    lines = html.escape(text.strip()).splitlines()
    out, in_list = [], False
    for raw in lines:
        line = raw.strip()
        bullet = re.match(r"^(?:[-*â€¢]|\d+[.)])\s+(.*)", line)
        if bullet:
            if not in_list:
                out.append("<ul>")
                in_list = True
            out.append(f"<li>{bullet.group(1)}</li>")
            continue
        if in_list:
            out.append("</ul>")
            in_list = False
        out.append(line + "<br>" if line else "<br>")
    if in_list:
        out.append("</ul>")
    result = "".join(out)
    result = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", result)
    result = re.sub(r"(?<!\*)\*(?!\s)(.+?)(?<!\s)\*(?!\*)", r"<em>\1</em>", result)
    result = re.sub(r"(<br>){3,}", "<br><br>", result)
    result = re.sub(r"(<br>)+<ul>", "<ul>", result)
    result = re.sub(r"</ul>(<br>)+", "</ul>", result)
    return re.sub(r"(<br>)+$", "", result)


def ask_ai(message, history=None):
    """Ask Gemini a flood-related question.

    history: optional list of {"role": "user"|"bot", "text": str} for context.
    Returns an HTML string, or None if the AI is not configured or the call fails.
    """
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        return None

    contents = []
    for turn in (history or [])[-6:]:
        text = (turn.get("text") or "").strip()
        if text:
            role = "user" if turn.get("role") == "user" else "model"
            contents.append({"role": role, "parts": [{"text": text[:2000]}]})
    contents.append({"role": "user", "parts": [{"text": message}]})

    payload = {
        "systemInstruction": {"parts": [{"text": SYSTEM_PROMPT}]},
        "contents": contents,
        "generationConfig": {"temperature": 0.4, "maxOutputTokens": 800},
    }
    preferred = os.environ.get("GEMINI_MODEL", DEFAULT_MODEL)
    models = [preferred] + [m for m in FALLBACK_MODELS if m != preferred]
    body = json.dumps(payload).encode("utf-8")

    text = None
    for model in models:
        request = urllib.request.Request(
            API_URL.format(model=model),
            data=body,
            headers={"Content-Type": "application/json", "x-goog-api-key": api_key},
            method="POST",
        )
        try:
            with urllib.request.urlopen(request, timeout=TIMEOUT_SECONDS) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            parts = data["candidates"][0]["content"]["parts"]
            text = "".join(p.get("text", "") for p in parts).strip()
            if text:
                break
        except urllib.error.HTTPError as e:
            print(f"[ai_chatbot] {model} HTTP {e.code}: {e.read().decode('utf-8', 'ignore')[:200]}")
            # Busy / rate-limited / unknown model -> try the next model.
            if e.code in (404, 429, 500, 503, 504):
                continue
            return None  # e.g. 400/401/403: bad request or invalid key
        except (urllib.error.URLError, TimeoutError, KeyError, IndexError, ValueError) as e:
            print(f"[ai_chatbot] {model} error: {e}")
            continue

    return markdown_to_html(text) if text else None
