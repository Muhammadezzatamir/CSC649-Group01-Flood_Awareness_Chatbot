import json
import re
from pathlib import Path

DATA_FILE = Path(__file__).resolve().parent.parent / "data" / "flood_faq.json"

FALLBACK = (
    "Sorry, I don't have information on that question yet.<br><br>"
    "For life-threatening emergencies, please call <strong>999</strong> immediately."
)


def _load_entries():
    with open(DATA_FILE, encoding="utf-8") as f:
        return json.load(f)


def _to_html(entry):
    if "text" in entry:
        return entry["text"]
    items = "".join(f"<li>{p}</li>" for p in entry["points"])
    return f"<strong>{entry['title']}</strong><ul>{items}</ul>"

def _matches(keyword, message):
    kw = re.escape(keyword.lower())
    # Short keywords (hi, ok, pps) must match as whole words.
    # Longer ones may match the start of a word (e.g. "banjir" in "banjirnya").
    pattern = rf"\b{kw}\b" if len(keyword) <= 3 else rf"\b{kw}"
    return re.search(pattern, message) is not None

def get_answer(message):
    """Return the HTML answer for the entry with the most matching keywords."""
    msg = message.lower()
    best_entry, best_score = None, 0
    for entry in _load_entries():
        # Count how many of this entry's keywords appear in the message
        score = sum(1 for kw in entry["keywords"] if _matches(kw, msg))
        if score > best_score:
            best_entry, best_score = entry, score
    return _to_html(best_entry) if best_entry else FALLBACK