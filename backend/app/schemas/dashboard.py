
from pydantic import BaseModel


class MetricResponse(BaseModel):
    label: str
    value: str
    change: str


class PlatformResponse(BaseModel):
    name: str
    mentions: int
    visibility: str


class CompetitorResponse(BaseModel):
    name: str
    score: int
    color: str


class TrendResponse(BaseModel):
    date: str
    visibility: int


class ActivityResponse(BaseModel):
    platform: str
    prompt: str
    status: str
    time: str


class DashboardResponse(BaseModel):
    metrics: list[MetricResponse]
    platforms: list[PlatformResponse]
    competitors: list[CompetitorResponse]
    trends: list[TrendResponse]
    recent_activity: list[ActivityResponse]
    data_source: str
