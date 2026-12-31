from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.prompt import Prompt
from app.schemas.prompt import PromptCreate, PromptUpdate, PromptResponse

router = APIRouter(
    prefix="/api/prompts",
    tags=["Prompts"],
)


def seed_prompts(db: Session):
    if db.query(Prompt).count() == 0:
        sample_prompts = [
            Prompt(
                prompt="Best project management tools for businesses",
                category="Product Discovery",
                platform="ChatGPT",
                mentions=42,
                visibility=72,
                status="High",
            ),
            Prompt(
                prompt="Affordable software for small businesses",
                category="Comparison",
                platform="Gemini",
                mentions=35,
                visibility=58,
                status="Medium",
            ),
            Prompt(
                prompt="Top productivity platforms in 2026",
                category="Recommendations",
                platform="Claude",
                mentions=28,
                visibility=46,
                status="Medium",
            ),
            Prompt(
                prompt="Alternatives to popular business software",
                category="Competitor Research",
                platform="Perplexity",
                mentions=18,
                visibility=30,
                status="Low",
            ),
        ]

        db.add_all(sample_prompts)
        db.commit()


@router.get("/", response_model=list[PromptResponse])
def get_prompts(db: Session = Depends(get_db)):
    seed_prompts(db)
    return db.query(Prompt).order_by(Prompt.id).all()


@router.get("/{prompt_id}", response_model=PromptResponse)
def get_prompt(prompt_id: int, db: Session = Depends(get_db)):
    prompt = db.query(Prompt).filter(Prompt.id == prompt_id).first()

    if not prompt:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Prompt not found",
        )

    return prompt


@router.post(
    "/",
    response_model=PromptResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_prompt(data: PromptCreate, db: Session = Depends(get_db)):
    prompt = Prompt(**data.model_dump())

    db.add(prompt)
    db.commit()
    db.refresh(prompt)

    return prompt


@router.put("/{prompt_id}", response_model=PromptResponse)
def update_prompt(
    prompt_id: int,
    data: PromptUpdate,
    db: Session = Depends(get_db),
):
    prompt = db.query(Prompt).filter(Prompt.id == prompt_id).first()

    if not prompt:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Prompt not found",
        )

    for field, value in data.model_dump().items():
        setattr(prompt, field, value)

    db.commit()
    db.refresh(prompt)

    return prompt


@router.delete("/{prompt_id}")
def delete_prompt(prompt_id: int, db: Session = Depends(get_db)):
    prompt = db.query(Prompt).filter(Prompt.id == prompt_id).first()

    if not prompt:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Prompt not found",
        )

    db.delete(prompt)
    db.commit()

    return {"message": "Prompt deleted successfully"}
