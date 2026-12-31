
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class RecommendationCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=1)
    category: str = Field(..., min_length=1, max_length=100)
    priority: Literal["High", "Medium", "Low"]
    impact: str = Field(..., min_length=1, max_length=100)
    status: Literal["Pending", "Reviewed"] = "Pending"


class RecommendationUpdate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=1)
    category: str = Field(..., min_length=1, max_length=100)
    priority: Literal["High", "Medium", "Low"]
    impact: str = Field(..., min_length=1, max_length=100)
    status: Literal["Pending", "Reviewed"]


class RecommendationResponse(BaseModel):
    id: int
    title: str
    description: str
    category: str
    priority: str
    impact: str
    status: str

    model_config = ConfigDict(from_attributes=True)
