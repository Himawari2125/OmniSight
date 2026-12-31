
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine, SessionLocal

from app.models import (
    Brand,
    Prompt,
    Recommendation,
    Competitor,
    Platform,
    MonitoringResult,
)

from app.services.platform_service import seed_platforms
from app.services.competitor_service import seed_competitors
from app.services.monitoring_service import seed_monitoring_results

from app.routers.brands import router as brands_router
from app.routers.dashboard import router as dashboard_router
from app.routers.platforms import router as platforms_router
from app.routers.competitors import router as competitors_router
from app.routers.prompts import router as prompts_router
from app.routers.recommendations import router as recommendations_router
from app.routers.monitoring import router as monitoring_router


app = FastAPI(
    title="OmniSight API",
    description="Backend API for AI Brand Visibility and Analytics Dashboard",
    version="1.0.0",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register API routers
app.include_router(brands_router)
app.include_router(dashboard_router)
app.include_router(platforms_router)
app.include_router(competitors_router)
app.include_router(prompts_router)
app.include_router(recommendations_router)
app.include_router(monitoring_router)


# Create database tables
Base.metadata.create_all(bind=engine)


@app.on_event("startup")
def initialize_database():
    db = SessionLocal()

    try:
        seed_platforms(db)
        seed_competitors(db)
        seed_monitoring_results(db)
    finally:
        db.close()


@app.get("/")
def root():
    return {
        "message": "Welcome to OmniSight API",
        "status": "running",
        "version": "1.0.0",
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "OmniSight",
    }
