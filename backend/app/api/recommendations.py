
import logging

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field, ValidationError

from app.services.recommendation_service import generate_recommendations

logger = logging.getLogger(__name__)

router = APIRouter(
    prefix="/api",
    tags=["Website Feature Recommendations"]
)


class RecommendationRequest(BaseModel):
    project_description: str = Field(
        ...,
        min_length=30,
        max_length=10000
    )


class RecommendationItem(BaseModel):
    title: str
    description: str
    reason: str


class RecommendationResponse(BaseModel):
    recommendations: list[RecommendationItem]


@router.post(
    "/recommendations",
    response_model=RecommendationResponse
)
async def get_recommendations(request: RecommendationRequest):

    try:
        result = await generate_recommendations(
            request.project_description
        )

        return RecommendationResponse.model_validate(result)

    except (ValueError, ValidationError) as error:
        logger.warning("Invalid recommendation response: %s", error)
        raise HTTPException(
            status_code=502,
            detail="The AI returned an invalid recommendation response."
        )

    except RuntimeError:
        logger.exception("Recommendation AI service error.")
        raise HTTPException(
            status_code=502,
            detail="The recommendation service is temporarily unavailable."
        )

    except Exception:
        logger.exception("Unexpected recommendation error.")
        raise HTTPException(
            status_code=500,
            detail="An unexpected server error occurred."
        )
