from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class PromptCreate(BaseModel):
    prompt: str = Field(..., min_length=1, max_length=500)
    category: str = Field(..., min_length=1, max_length=100)
    platform: str = Field(..., min_length=1, max_length=100)
    mentions: int = Field(default=0, ge=0)
    visibility: int = Field(default=0, ge=0, le=100)
    status: Literal["High", "Medium", "Low"]


class PromptUpdate(BaseModel):
    prompt: str = Field(..., min_length=1, max_length=500)
    category: str = Field(..., min_length=1, max_length=100)
    platform: str = Field(..., min_length=1, max_length=100)
    mentions: int = Field(..., ge=0)
    visibility: int = Field(..., ge=0, le=100)
    status: Literal["High", "Medium", "Low"]


class PromptResponse(BaseModel):
    id: int
    prompt: str
    category: str
    platform: str
    mentions: int
    visibility: int
    status: str

    model_config = ConfigDict(from_attributes=True)
