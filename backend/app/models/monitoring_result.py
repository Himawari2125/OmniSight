
from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    DateTime,
    ForeignKey,
)
from sqlalchemy.sql import func

from app.database import Base


class MonitoringResult(Base):
    __tablename__ = "monitoring_results"

    id = Column(Integer, primary_key=True, index=True)

    platform_id = Column(
        Integer,
        ForeignKey("platforms.id"),
        nullable=False,
    )

    competitor_id = Column(
        Integer,
        ForeignKey("competitors.id"),
        nullable=True,
    )

    prompt = Column(Text, nullable=False)

    mentions = Column(Integer, default=0, nullable=False)

    visibility_score = Column(Integer, default=0, nullable=False)

    position = Column(Integer, nullable=True)

    response_excerpt = Column(Text, nullable=True)

    data_source = Column(
        String(30),
        default="simulated",
        nullable=False,
    )

    checked_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )
