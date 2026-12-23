from pydantic import BaseModel, Field, ConfigDict


class AnalysisRequest(BaseModel):
    """Validates the user's website project description."""

    project_description: str = Field(
        ...,
        min_length=10,
        max_length=10000,
        description="Website project description provided by the user."
    )


class RequirementItem(BaseModel):
    """A requirement with evidence from the original project description."""

    model_config = ConfigDict(extra="forbid")

    requirement: str
    source_phrase: str


class AnalysisResponse(BaseModel):
    """Validates the AI-generated website requirement analysis."""

    model_config = ConfigDict(extra="forbid")

    project_overview: str

    confirmed_requirements: list[RequirementItem]

    unclear_requirements: list[RequirementItem]

    missing_information: list[str]

    vague_expressions: list[str]

    clarification_questions: list[str]

    clarification_question_priorities: list[str]

    deliverables_checklist: list[str]