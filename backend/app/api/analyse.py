import logging
from fastapi import APIRouter, HTTPException
from pydantic import ValidationError

from app.schemas.analysis import AnalysisRequest, AnalysisResponse
from app.services.groq_service import analyse_requirements
from app.validators.analysis_validator import validate_analysis

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api", tags=["Requirement Analysis"])


@router.post("/analyse", response_model=AnalysisResponse)
async def analyse_project(request: AnalysisRequest):

    try:
        # Step 1: Get AI analysis from Groq
        ai_result = await analyse_requirements(
            request.project_description
        )

        # Step 2: Validate AI response
        validated_result = validate_analysis(
        ai_result,
        request.project_description
    )

        # Step 3: Return validated analysis
        return validated_result

    except (ValueError, ValidationError) as error:
        logger.warning("Invalid AI response: %s", error)

        raise HTTPException(
            status_code=502,
            detail="The AI returned an invalid response. Please try again."
        )

    except RuntimeError:
        logger.exception("Groq API error during requirement analysis.")

        raise HTTPException(
            status_code=502,
            detail="The requirement analysis service is temporarily unavailable. Please try again."
        )
    except Exception:
        logger.exception("Unexpected error during requirement analysis.")
        raise HTTPException(
            status_code=500,
            detail="An unexpected server error occurred. Please try again later."
        )