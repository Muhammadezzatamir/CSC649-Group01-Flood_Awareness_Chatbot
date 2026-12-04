from flask import Flask, jsonify, render_template, request

from src.chatbot import get_answer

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
        return jsonify({"response": "Sila taip soalan anda."}), 400
    return jsonify({"response": get_answer(message)})


if __name__ == "__main__":
    app.run(debug=True)