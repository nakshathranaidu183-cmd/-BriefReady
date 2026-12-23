import pytest
from pydantic import ValidationError
from app.validators.analysis_validator import validate_analysis


PROJECT_DESCRIPTION = "I need a restaurant website with an online menu."


def get_valid_data():
    return {
        "project_overview": "A restaurant website.",
        "confirmed_requirements": [
            {
                "requirement": "Online menu",
                "source_phrase": "online menu"
            }
        ],
        "unclear_requirements": [],
        "missing_information": [],
        "vague_expressions": [],
        "clarification_questions": [
            "Should customers be able to filter menu items?"
        ],
        "clarification_question_priorities": ["Medium"],
        "deliverables_checklist": ["Create an online menu"]
    }


def test_valid_analysis():
    data = get_valid_data()

    result = validate_analysis(data, PROJECT_DESCRIPTION)

    assert result.project_overview == "A restaurant website."


def test_duplicate_clarification_questions():
    data = get_valid_data()
    data["clarification_questions"] = [
        "Should customers be able to filter menu items?",
        "Should customers be able to filter menu items?"
    ]
    data["clarification_question_priorities"] = ["High", "Medium"]

    with pytest.raises(ValueError):
        validate_analysis(data, PROJECT_DESCRIPTION)


def test_deliverables_without_confirmed_requirements():
    data = get_valid_data()
    data["confirmed_requirements"] = []

    with pytest.raises(ValueError):
        validate_analysis(data, PROJECT_DESCRIPTION)


def test_empty_project_overview():
    data = get_valid_data()
    data["project_overview"] = "   "

    with pytest.raises(ValueError):
        validate_analysis(data, PROJECT_DESCRIPTION)


def test_missing_required_field():
    data = get_valid_data()
    del data["confirmed_requirements"]

    with pytest.raises(ValidationError):
        validate_analysis(data, PROJECT_DESCRIPTION)


def test_invalid_field_type():
    data = get_valid_data()
    data["confirmed_requirements"] = "Online menu"

    with pytest.raises(ValidationError):
        validate_analysis(data, PROJECT_DESCRIPTION)


def test_unexpected_field():
    data = get_valid_data()
    data["extra_field"] = "Unexpected data"

    with pytest.raises(ValidationError):
        validate_analysis(data, PROJECT_DESCRIPTION)