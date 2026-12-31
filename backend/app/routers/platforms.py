
from fastapi import APIRouter

from app.schemas.dashboard import PlatformResponse

router = APIRouter(
    prefix="/api/platforms",
    tags=["Platforms"],
)


@router.get("/", response_model=list[PlatformResponse])
def get_platforms():
    return [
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
    ]
