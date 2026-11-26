import json
import re
from pathlib import Path

DATA_FILE = Path(__file__).resolve().parent.parent / "data" / "flood_faq.json"

FALLBACK = (
    "Maaf, saya belum mempunyai maklumat mengenai soalan itu.<br><br>"
    "Untuk kecemasan yang mengancam nyawa, segera hubungi <strong>999</strong>."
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
    msg = message.lower()
    for entry in _load_entries():
        #if any(kw in msg for kw in entry["keywords"]):
        if any(_matches(kw, msg) for kw in entry["keywords"]):
            return _to_html(entry)
    return FALLBACK