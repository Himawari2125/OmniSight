
from fastapi import APIRouter

from app.schemas.dashboard import CompetitorResponse

router = APIRouter(
    prefix="/api/competitors",
    tags=["Competitors"],
)


@router.get("/", response_model=list[CompetitorResponse])
def get_competitors():
    return [
        CompetitorResponse(
            name="Your Brand",
            score=64,
            color="bg-blue-600",
        ),
        CompetitorResponse(
            name="Competitor A",
            score=51,
            color="bg-violet-500",
        ),
        CompetitorResponse(
            name="Competitor B",
            score=43,
            color="bg-cyan-500",
        ),
        CompetitorResponse(
            name="Competitor C",
            score=29,
            color="bg-orange-500",
        ),
    ]
