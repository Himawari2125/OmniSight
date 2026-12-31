
from sqlalchemy.orm import Session

from app.models.platform import Platform


DEFAULT_PLATFORMS = [
    {
        "name": "ChatGPT",
        "slug": "chatgpt",
        "color": "bg-emerald-500",
    },
    {
        "name": "Gemini",
        "slug": "gemini",
        "color": "bg-blue-500",
    },
    {
        "name": "Claude",
        "slug": "claude",
        "color": "bg-orange-500",
    },
    {
        "name": "Perplexity",
        "slug": "perplexity",
        "color": "bg-cyan-500",
    },
    {
        "name": "Google AI Overviews",
        "slug": "google-ai-overviews",
        "color": "bg-violet-500",
    },
]


def seed_platforms(db: Session):
    for platform_data in DEFAULT_PLATFORMS:
        existing_platform = (
            db.query(Platform)
            .filter(Platform.slug == platform_data["slug"])
            .first()
        )

        if not existing_platform:
            db.add(Platform(**platform_data))

    db.commit()
