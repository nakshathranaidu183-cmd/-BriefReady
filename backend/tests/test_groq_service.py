import asyncio
import json
from types import SimpleNamespace

import pytest

from app.services import groq_service


# Create a fake Groq client
def fake_groq_client(content):
    async def fake_create(**kwargs):
        return SimpleNamespace(
            choices=[
                SimpleNamespace(
                    message=SimpleNamespace(content=content)
                )
            ]
        )

    return SimpleNamespace(
        chat=SimpleNamespace(
            completions=SimpleNamespace(create=fake_create)
        )
    )


# Sample valid AI response
def valid_response():
    return {
        "project_overview": "A restaurant website.",
        "confirmed_requirements": [
            {
                "requirement": "Online menu",
                "source_phrase": "online menu"
            }
        ],
        "unclear_requirements": [],
        "missing_information": ["Restaurant contact details"],
        "vague_expressions": [],
        "clarification_questions": [
            "What are the restaurant's opening hours?"
        ],
        "clarification_question_priorities": ["Medium"],
        "deliverables_checklist": ["Create an online menu"]
    }


def test_successful_groq_response(monkeypatch):
    response = json.dumps(valid_response())

    monkeypatch.setattr(
        groq_service,
        "client",
        fake_groq_client(response)
    )

    result = asyncio.run(
        groq_service.analyse_requirements(
            "I want a restaurant website with an online menu."
        )
    )

    assert result == valid_response()


def test_invalid_json_response(monkeypatch):
    monkeypatch.setattr(
        groq_service,
        "client",
        fake_groq_client("This is not JSON")
    )

    with pytest.raises(ValueError, match="invalid JSON"):
        asyncio.run(
            groq_service.analyse_requirements(
                "I want a restaurant website."
            )
        )


def test_missing_required_field(monkeypatch):
    response = json.dumps({
        "project_overview": "A restaurant website."
    })

    monkeypatch.setattr(
        groq_service,
        "client",
        fake_groq_client(response)
    )

    with pytest.raises(ValueError, match="Missing field"):
        asyncio.run(
            groq_service.analyse_requirements(
                "I want a restaurant website."
            )
        )


def test_unexpected_field(monkeypatch):
    data = valid_response()
    data["extra_field"] = "Unexpected data"

    monkeypatch.setattr(
        groq_service,
        "client",
        fake_groq_client(json.dumps(data))
    )

    with pytest.raises(ValueError, match="Unexpected field"):
        asyncio.run(
            groq_service.analyse_requirements(
                "I want a restaurant website."
            )
        )

def test_empty_input():
    with pytest.raises(ValueError, match="empty"):
        asyncio.run(
            groq_service.analyse_requirements("   ")
        )


def test_short_input():
    with pytest.raises(ValueError, match="too short"):
        asyncio.run(
            groq_service.analyse_requirements("Hello")
        )

def test_empty_ai_response(monkeypatch):
    monkeypatch.setattr(
        groq_service, "client", fake_groq_client("")
    )

    with pytest.raises(ValueError, match="empty or invalid"):
        asyncio.run(
            groq_service.analyse_requirements(
                "I want a restaurant website."
            )
        )


def test_empty_string_in_array(monkeypatch):
    data = valid_response()
    data["confirmed_requirements"] = [
    {
        "requirement": "",
        "source_phrase": "online menu"
    }
]

    monkeypatch.setattr(
        groq_service, "client",
        fake_groq_client(json.dumps(data))
    )

    with pytest.raises(ValueError, match="non-empty string"):
        asyncio.run(
            groq_service.analyse_requirements(
                "I want a restaurant website."
            )
        )


def test_invalid_field_type(monkeypatch):
    data = valid_response()
    data["confirmed_requirements"] = "Online menu"

    monkeypatch.setattr(
        groq_service, "client",
        fake_groq_client(json.dumps(data))
    )

    with pytest.raises(ValueError, match="must be a list"):
        asyncio.run(
            groq_service.analyse_requirements(
                "I want a restaurant website."
            )
        )


def test_no_response_choices(monkeypatch):
    fake_client = fake_groq_client("")

    async def empty_choices(**kwargs):
        return SimpleNamespace(choices=[])

    fake_client.chat.completions.create = empty_choices

    monkeypatch.setattr(groq_service, "client", fake_client)

    with pytest.raises(ValueError, match="no response choices"):
        asyncio.run(
            groq_service.analyse_requirements(
                "I want a restaurant website."
            )
        )