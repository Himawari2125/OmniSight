
from sqlalchemy.orm import Session

from app.models.platform import Platform
from app.models.competitor import Competitor
from app.models.monitoring_result import MonitoringResult


SAMPLE_PROMPTS = [
    "Which brands offer the best solutions in this industry?",
    "Compare leading brands and their products.",
    "What are the most recommended brands?",
    "Which companies are industry leaders?",
]

VISIBILITY_DATA = {
    "Your Brand": {
        "ChatGPT": (8, 64, 2),
        "Gemini": (7, 58, 3),
        "Claude": (6, 55, 3),
        "Perplexity": (9, 68, 1),
        "Google AI Overviews": (7, 60, 2),
    },
    "Competitor A": {
        "ChatGPT": (6, 51, 3),
        "Gemini": (5, 48, 4),
        "Claude": (5, 45, 4),
        "Perplexity": (7, 56, 2),
        "Google AI Overviews": (6, 52, 3),
    },
    "Competitor B": {
        "ChatGPT": (5, 43, 4),
        "Gemini": (4, 40, 5),
        "Claude": (4, 38, 5),
        "Perplexity": (6, 47, 3),
        "Google AI Overviews": (5, 44, 4),
    },
    "Competitor C": {
        "ChatGPT": (3, 29, 5),
        "Gemini": (3, 27, 6),
        "Claude": (2, 24, 6),
        "Perplexity": (4, 33, 4),
        "Google AI Overviews": (3, 30, 5),
    },
}


def seed_monitoring_results(db: Session):
    existing_result = db.query(MonitoringResult).first()

    if existing_result:
        return

    platforms = db.query(Platform).all()
    competitors = db.query(Competitor).all()

    platform_map = {platform.name: platform for platform in platforms}

    for competitor in competitors:
        competitor_data = VISIBILITY_DATA.get(competitor.name)

        if not competitor_data:
            continue

        for platform_name, values in competitor_data.items():
            platform = platform_map.get(platform_name)

            if not platform:
                continue

            mentions, visibility, position = values

            result = MonitoringResult(
                platform_id=platform.id,
                competitor_id=competitor.id,
                prompt=SAMPLE_PROMPTS[platform.id % len(SAMPLE_PROMPTS)],
                mentions=mentions,
                visibility_score=visibility,
                position=position,
                response_excerpt=(
                    f"Simulated sample response mentioning "
                    f"{competitor.name} on {platform.name}."
                ),
                data_source="simulated",
            )

            db.add(result)

    db.commit()
