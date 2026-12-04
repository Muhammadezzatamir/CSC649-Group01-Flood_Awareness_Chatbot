from src.chatbot import FALLBACK, get_answer


def test_after_flood_question():
    assert "Selepas Banjir" in get_answer("apa buat selepas banjir")


def test_emergency_contacts_question():
    assert "999" in get_answer("talian kecemasan banjir")


def test_short_keyword_not_matched_inside_word():
    # "hi" must not match inside "this"
    assert get_answer("this is random") == FALLBACK


def test_unknown_question_returns_fallback():
    assert get_answer("resepi nasi lemak") == FALLBACK