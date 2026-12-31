
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.recommendation import Recommendation
from app.schemas.recommendation import (
    RecommendationCreate,
    RecommendationUpdate,
    RecommendationResponse,
)

router = APIRouter(
    prefix="/api/recommendations",
    tags=["Recommendations"],
)


def seed_recommendations(db: Session):
    """Add illustrative recommendations when the table is empty."""

    if db.query(Recommendation).count() == 0:
        sample_recommendations = [
            Recommendation(
                title="Improve brand visibility on Gemini",
                description="Create more helpful content targeting questions where your brand has low simulated visibility.",
                category="Content Optimization",
                priority="High",
                impact="High",
                status="Pending",
            ),
            Recommendation(
                title="Strengthen competitor comparison content",
                description="Publish informative comparison pages that clearly explain your brand's features and benefits.",
                category="Competitor Analysis",
                priority="Medium",
                impact="Medium",
                status="Pending",
            ),
            Recommendation(
                title="Optimize frequently tracked prompts",
                description="Review tracked prompts and improve content relevance for important search queries.",
                category="Prompt Optimization",
                priority="High",
                impact="High",
                status="Pending",
            ),
            Recommendation(
                title="Expand Perplexity-focused content",
                description="Create well-structured, source-supported content for questions relevant to your industry.",
                category="Content Strategy",
                priority="Low",
                impact="Medium",
                status="Pending",
            ),
        ]

        db.add_all(sample_recommendations)
        db.commit()


@router.get("/", response_model=list[RecommendationResponse])
def get_recommendations(db: Session = Depends(get_db)):
    seed_recommendations(db)

    return (
        db.query(Recommendation)
        .order_by(Recommendation.id.asc())
        .all()
    )


@router.get("/{recommendation_id}", response_model=RecommendationResponse)
def get_recommendation(
    recommendation_id: int,
    db: Session = Depends(get_db),
):
    recommendation = db.query(Recommendation).filter(
        Recommendation.id == recommendation_id
    ).first()

    if recommendation is None:
        raise HTTPException(
            status_code=404,
            detail="Recommendation not found.",
        )

    return recommendation


@router.post("/", response_model=RecommendationResponse, status_code=201)
def create_recommendation(
    recommendation_data: RecommendationCreate,
    db: Session = Depends(get_db),
):
    recommendation = Recommendation(**recommendation_data.model_dump())

    db.add(recommendation)
    db.commit()
    db.refresh(recommendation)

    return recommendation


@router.put("/{recommendation_id}", response_model=RecommendationResponse)
def update_recommendation(
    recommendation_id: int,
    recommendation_data: RecommendationUpdate,
    db: Session = Depends(get_db),
):
    recommendation = db.query(Recommendation).filter(
        Recommendation.id == recommendation_id
    ).first()

    if recommendation is None:
        raise HTTPException(
            status_code=404,
            detail="Recommendation not found.",
        )

    for field, value in recommendation_data.model_dump().items():
        setattr(recommendation, field, value)

    db.commit()
    db.refresh(recommendation)

    return recommendation


@router.delete("/{recommendation_id}")
def delete_recommendation(
    recommendation_id: int,
    db: Session = Depends(get_db),
):
    recommendation = db.query(Recommendation).filter(
        Recommendation.id == recommendation_id
    ).first()

    if recommendation is None:
        raise HTTPException(
            status_code=404,
            detail="Recommendation not found.",
        )

    db.delete(recommendation)
    db.commit()

    return {"message": "Recommendation deleted successfully."}
