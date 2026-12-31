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


class DashboardResponse(BaseModel):
    metrics: list[MetricResponse]
    platforms: list[PlatformResponse]
    competitors: list[CompetitorResponse]
    data_source: str
