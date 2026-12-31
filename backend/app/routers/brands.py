
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.brand import Brand
from app.schemas.brand import BrandCreate, BrandResponse

router = APIRouter(
    prefix="/api/brands",
    tags=["Brands"],
)


@router.post("/", response_model=BrandResponse, status_code=201)
def create_brand(
    brand_data: BrandCreate,
    db: Session = Depends(get_db),
):
    brand_name = brand_data.name.strip()

    if not brand_name:
        raise HTTPException(
            status_code=422,
            detail="Brand name cannot be empty.",
        )

    brand = Brand(
        name=brand_name,
        website=brand_data.website,
        industry=brand_data.industry,
    )

    db.add(brand)
    db.commit()
    db.refresh(brand)

    return brand


@router.get("/", response_model=list[BrandResponse])
def get_brands(db: Session = Depends(get_db)):
    return db.query(Brand).order_by(Brand.id.desc()).all()


@router.get("/{brand_id}", response_model=BrandResponse)
def get_brand(brand_id: int, db: Session = Depends(get_db)):
    brand = db.query(Brand).filter(Brand.id == brand_id).first()

    if brand is None:
        raise HTTPException(
            status_code=404,
            detail="Brand not found.",
        )

    return brand


@router.put("/{brand_id}", response_model=BrandResponse)
def update_brand(
    brand_id: int,
    brand_data: BrandCreate,
    db: Session = Depends(get_db),
):
    brand = db.query(Brand).filter(Brand.id == brand_id).first()

    if brand is None:
        raise HTTPException(
            status_code=404,
            detail="Brand not found.",
        )

    brand_name = brand_data.name.strip()

    if not brand_name:
        raise HTTPException(
            status_code=422,
            detail="Brand name cannot be empty.",
        )

    brand.name = brand_name
    brand.website = brand_data.website
    brand.industry = brand_data.industry

    db.commit()
    db.refresh(brand)

    return brand
