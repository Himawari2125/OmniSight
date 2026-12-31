
from datetime import datetime
from pydantic import BaseModel, ConfigDict


class MonitoringResultResponse(BaseModel):
    id: int
    platform_id: int
    competitor_id: int | None
    prompt: str
    mentions: int
    visibility_score: int
    position: int | None
    response_excerpt: str | None
    data_source: str
    checked_at: datetime

    model_config = ConfigDict(from_attributes=True)
