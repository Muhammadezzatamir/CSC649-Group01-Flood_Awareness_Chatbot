from src.chatbot import FALLBACK, get_answer


def test_after_flood_question():
    assert "floodwater goes down" in get_answer("what should I do after flood")


def test_emergency_contacts_question():
    assert "999" in get_answer("flood emergency number")


def test_short_keyword_not_matched_inside_word():
    # "hi" must not match inside "this"
    assert get_answer("this is random") == FALLBACK


def test_unknown_question_returns_fallback():
    assert get_answer("nasi lemak recipe") == FALLBACK
