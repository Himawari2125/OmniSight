
from sqlalchemy.orm import Session

from app.models.competitor import Competitor


DEFAULT_COMPETITORS = [
    {
        "name": "Your Brand",
        "website": None,
        "visibility_score": 64,
        "color": "bg-blue-600",
    },
    {
        "name": "Competitor A",
        "website": None,
        "visibility_score": 51,
        "color": "bg-violet-500",
    },
    {
        "name": "Competitor B",
        "website": None,
        "visibility_score": 43,
        "color": "bg-cyan-500",
    },
    {
        "name": "Competitor C",
        "website": None,
        "visibility_score": 29,
        "color": "bg-orange-500",
    },
]


def seed_competitors(db: Session):
    for competitor_data in DEFAULT_COMPETITORS:
        existing_competitor = (
            db.query(Competitor)
            .filter(
                Competitor.name == competitor_data["name"]
            )
            .first()
        )

        if not existing_competitor:
            db.add(Competitor(**competitor_data))

    db.commit()
