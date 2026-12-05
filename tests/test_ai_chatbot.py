import json

import app as flask_app
from src import ai_chatbot
from src.ai_chatbot import markdown_to_html


def test_markdown_to_html_escapes_and_formats():
    out = markdown_to_html("**Important:**\n- Evacuate <script>x</script>\n- Call 999")
    assert "<strong>Important:</strong>" in out
    assert "<ul><li>Evacuate &lt;script&gt;x&lt;/script&gt;</li><li>Call 999</li></ul>" in out
    assert "<script>" not in out


def test_ask_ai_returns_none_without_key(monkeypatch):
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)
    assert ai_chatbot.ask_ai("what is a flash flood?") is None


def test_api_uses_faq_first(monkeypatch):
    monkeypatch.setattr(flask_app, "ask_ai", lambda *a, **k: "SHOULD NOT BE CALLED")
    client = flask_app.app.test_client()
    data = client.post("/api/chat", json={"message": "what should I do after flood"}).get_json()
    assert data["source"] == "faq"
    assert "floodwater goes down" in data["response"]


def test_api_falls_back_to_ai(monkeypatch):
    monkeypatch.setattr(flask_app, "ask_ai", lambda msg, history=None: "<p>AI Answer</p>")
    client = flask_app.app.test_client()
    data = client.post("/api/chat", json={"message": "how does flood insurance work?"}).get_json()
    assert data == {"response": "<p>AI Answer</p>", "source": "ai"}


def test_api_returns_faq_fallback_when_ai_unavailable(monkeypatch):
    monkeypatch.setattr(flask_app, "ask_ai", lambda *a, **k: None)
    client = flask_app.app.test_client()
    data = client.post("/api/chat", json={"message": "nasi lemak recipe"}).get_json()
    assert data["source"] == "faq"
    assert data["response"] == flask_app.FALLBACK
