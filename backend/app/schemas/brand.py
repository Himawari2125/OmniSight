
from pydantic import BaseModel, ConfigDict, Field


class BrandCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=150)
    website: str | None = Field(default=None, max_length=255)
    industry: str | None = Field(default=None, max_length=100)


class BrandResponse(BaseModel):
    id: int
    name: str
    website: str | None
    industry: str | None

    model_config = ConfigDict(from_attributes=True)
