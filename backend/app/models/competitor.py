
from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func

from app.database import Base


class Competitor(Base):
    __tablename__ = "competitors"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(150), nullable=False, unique=True)

    website = Column(String(255), nullable=True)

    visibility_score = Column(Integer, default=0, nullable=False)

    color = Column(String(50), default="bg-violet-500", nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )
