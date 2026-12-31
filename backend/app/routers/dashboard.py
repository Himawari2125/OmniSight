
from fastapi import APIRouter

from app.schemas.dashboard import (
    DashboardResponse,
    MetricResponse,
    PlatformResponse,
    CompetitorResponse,
    TrendResponse,
    ActivityResponse,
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
        trends=[
            TrendResponse(date="Dec 24", visibility=48),
            TrendResponse(date="Dec 25", visibility=51),
            TrendResponse(date="Dec 26", visibility=49),
            TrendResponse(date="Dec 27", visibility=55),
            TrendResponse(date="Dec 28", visibility=58),
            TrendResponse(date="Dec 29", visibility=61),
            TrendResponse(date="Dec 30", visibility=64),
        ],
        recent_activity=[
            ActivityResponse(
                platform="ChatGPT",
                prompt="Best software solutions for small businesses",
                status="High Visibility",
                time="Today",
            ),
            ActivityResponse(
                platform="Gemini",
                prompt="Top brands in digital marketing",
                status="Medium Visibility",
                time="Today",
            ),
            ActivityResponse(
                platform="Claude",
                prompt="Best productivity tools in 2026",
                status="Low Visibility",
                time="Yesterday",
            ),
            ActivityResponse(
                platform="Perplexity",
                prompt="Recommended business analytics platforms",
                status="High Visibility",
                time="Yesterday",
            ),
        ],
        data_source="simulated",
    )
