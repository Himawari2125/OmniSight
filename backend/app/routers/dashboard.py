from fastapi import APIRouter

from app.schemas.dashboard import (
    DashboardResponse,
    MetricResponse,
    PlatformResponse,
    CompetitorResponse,
)

router = APIRouter(
    prefix="/api/dashboard",
    tags=["Dashboard"],
)


@router.get("/", response_model=DashboardResponse)
def get_dashboard():
    return DashboardResponse(
        metrics=[
            MetricResponse(
                label="AI Visibility Score",
                value="64%",
                change="+8.4%",
            ),
            MetricResponse(
                label="Total Brand Mentions",
                value="493",
                change="+12.6%",
            ),
            MetricResponse(
                label="Share of Voice",
                value="28.5%",
                change="+3.2%",
            ),
            MetricResponse(
                label="Tracked Prompts",
                value="120",
                change="+10 new",
            ),
        ],
        platforms=[
            PlatformResponse(
                name="ChatGPT",
                mentions=128,
                visibility="64%",
            ),
            PlatformResponse(
                name="Gemini",
                mentions=96,
                visibility="48%",
            ),
            PlatformResponse(
                name="Claude",
                mentions=84,
                visibility="42%",
            ),
            PlatformResponse(
                name="Perplexity",
                mentions=112,
                visibility="56%",
            ),
            PlatformResponse(
                name="Google AI",
                mentions=73,
                visibility="37%",
            ),
        ],
        competitors=[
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
        ],
        data_source="simulated",
    )
