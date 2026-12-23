from fastapi.testclient import TestClient

from app.main import app
from app.api import analyse


client = TestClient(app)


def get_valid_analysis():
    return {
        "project_overview": "A restaurant website.",
        "confirmed_requirements": [
            {
                "requirement": "Online menu",
                "source_phrase": "restaurant website"
            }
        ],
        "unclear_requirements": [],
        "missing_information": [],
        "vague_expressions": [],
        "clarification_questions": [],
        "clarification_question_priorities": [],
        "deliverables_checklist": ["Create an online menu"]
    }

# Test 1: Successful analysis
def test_successful_analysis(monkeypatch):
    async def mock_analyse_requirements(description):
        return get_valid_analysis()

    monkeypatch.setattr(
        analyse,
        "analyse_requirements",
        mock_analyse_requirements
    )

    response = client.post(
        "/api/analyse",
        json={"project_description": "I need a restaurant website."}
    )

    assert response.status_code == 200
    assert response.json()["project_overview"] == "A restaurant website."


# Test 2: Invalid AI response
def test_invalid_ai_response(monkeypatch):
    async def mock_analyse_requirements(description):
        return {"project_overview": "A restaurant website."}

    monkeypatch.setattr(
        analyse,
        "analyse_requirements",
        mock_analyse_requirements
    )

    response = client.post(
        "/api/analyse",
        json={"project_description": "I need a restaurant website."}
    )

    assert response.status_code == 502
    assert response.json()["detail"] == (
        "The AI returned an invalid response. Please try again."
    )


# Test 3: Groq API failure
def test_groq_api_failure(monkeypatch):
    async def mock_analyse_requirements(description):
        raise RuntimeError("Groq API request timed out.")

    monkeypatch.setattr(
        analyse,
        "analyse_requirements",
        mock_analyse_requirements
    )

    response = client.post(
        "/api/analyse",
        json={"project_description": "I need a restaurant website."}
    )

    assert response.status_code == 502
    assert response.json()["detail"] == (
    "The requirement analysis service is temporarily unavailable. Please try again."
)


# Test 4: Unexpected server error
def test_unexpected_server_error(monkeypatch):
    async def mock_analyse_requirements(description):
        raise Exception("Internal server details")

    monkeypatch.setattr(
        analyse,
        "analyse_requirements",
        mock_analyse_requirements
    )

    response = client.post(
        "/api/analyse",
        json={"project_description": "I need a restaurant website."}
    )

    assert response.status_code == 500
    assert response.json()["detail"] == (
        "An unexpected server error occurred. Please try again later."
    )

def test_empty_description():
    response = client.post(
        "/api/analyse",
        json={"project_description": ""}
    )
    assert response.status_code == 422


def test_short_description():
    response = client.post(
        "/api/analyse",
        json={"project_description": "Good site"}
    )
    assert response.status_code == 422


def test_missing_description():
    response = client.post(
        "/api/analyse",
        json={}
    )
    assert response.status_code == 422


def test_integer_description():
    response = client.post(
        "/api/analyse",
        json={"project_description": 12345}
    )
    assert response.status_code == 422


def test_description_exceeds_max_length():
    response = client.post(
        "/api/analyse",
        json={"project_description": "A" * 10001}
    )
    assert response.status_code == 422