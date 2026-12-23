from app.schemas.analysis import AnalysisResponse


def validate_analysis(data: dict, project_description: str) -> AnalysisResponse:
    """
    Validates the structure and basic consistency
    of the AI-generated analysis.
    """

    # Validate response structure using Pydantic
    analysis = AnalysisResponse.model_validate(data)

        # Validate clarification question priorities
    if len(analysis.clarification_question_priorities) != len(
        analysis.clarification_questions
    ):
        raise ValueError(
            "Each clarification question must have exactly one priority."
        )

    allowed_priorities = {"High", "Medium", "Low"}

    for priority in analysis.clarification_question_priorities:
        if priority not in allowed_priorities:
            raise ValueError(
                "Invalid clarification question priority."
            )

    # Verify source phrases against the original project description
    for field in ["confirmed_requirements", "unclear_requirements"]:
        for item in getattr(analysis, field):
            if item.source_phrase not in project_description:
                raise ValueError(
                    f"Invalid source phrase found in {field}: "
                    f"{item.source_phrase!r}"
                )

    # Check that project overview is not empty
    if not analysis.project_overview.strip():
        raise ValueError("Project overview cannot be empty.")

    # Check for duplicate requirements in each category
    requirement_categories = {
        "confirmed_requirements": [
            item.requirement for item in analysis.confirmed_requirements
        ],
        "unclear_requirements": [
            item.requirement for item in analysis.unclear_requirements
        ]
    }

    string_categories = {
        "missing_information": analysis.missing_information,
        "vague_expressions": analysis.vague_expressions,
        "clarification_questions": analysis.clarification_questions,
        "deliverables_checklist": analysis.deliverables_checklist
    }

    categories = {**requirement_categories, **string_categories}

    for category_name, items in categories.items():
        normalized_items = [item.strip().lower() for item in items]

        if len(normalized_items) != len(set(normalized_items)):
            raise ValueError(
                f"Duplicate entries found in {category_name}."
            )

    # Deliverables cannot exist without confirmed requirements
    if (
        analysis.deliverables_checklist
        and not analysis.confirmed_requirements
    ):
        raise ValueError(
            "Deliverables must be based on confirmed requirements."
        )

    return analysis