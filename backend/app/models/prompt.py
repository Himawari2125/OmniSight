
from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func

from app.database import Base


class Prompt(Base):
    __tablename__ = "prompts"

    id = Column(Integer, primary_key=True, index=True)

    prompt = Column(String(500), nullable=False)

    category = Column(String(100), nullable=False)

    platform = Column(String(100), nullable=False)

    mentions = Column(Integer, default=0, nullable=False)

    visibility = Column(Integer, default=0, nullable=False)

    status = Column(String(20), nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )
