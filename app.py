from flask import Flask, jsonify, render_template, request

from src.ai_chatbot import ask_ai
from src.chatbot import FALLBACK, get_answer

app = Flask(
    __name__,
    template_folder="app/templates",
    static_folder="app/static"
)

@app.route("/")
def home():
    return render_template("index.html")


@app.post("/api/chat")
def chat():
    """Receive a user message and return the chatbot's answer as JSON."""
    data = request.get_json(silent=True) or {}
    message = (data.get("message") or "").strip()
    if not message:
        return jsonify({"response": "Please type your question."}), 400
    message = message[:500]

    # 1) Try the curated FAQ first (fast, verified answers)
    answer = get_answer(message)
    source = "faq"

    # 2) No FAQ match -> ask the AI model
    if answer == FALLBACK:
        history = data.get("history") if isinstance(data.get("history"), list) else None
        ai_answer = ask_ai(message, history)
        if ai_answer:
            answer, source = ai_answer, "ai"

    return jsonify({"response": answer, "source": source})


if __name__ == "__main__":
    app.run(debug=True)