
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.monitoring_result import MonitoringResult
from app.schemas.monitoring import MonitoringResultResponse


router = APIRouter(
    prefix="/api/monitoring",
    tags=["Monitoring"],
)


@router.get("/", response_model=list[MonitoringResultResponse])
def get_monitoring_results(db: Session = Depends(get_db)):
    return (
        db.query(MonitoringResult)
        .order_by(MonitoringResult.checked_at.desc())
        .all()
    )


@router.get(
    "/platform/{platform_id}",
    response_model=list[MonitoringResultResponse],
)
def get_results_by_platform(
    platform_id: int,
    db: Session = Depends(get_db),
):
    results = (
        db.query(MonitoringResult)
        .filter(MonitoringResult.platform_id == platform_id)
        .order_by(MonitoringResult.checked_at.desc())
        .all()
    )

    return results


@router.get(
    "/{result_id}",
    response_model=MonitoringResultResponse,
)
def get_monitoring_result(
    result_id: int,
    db: Session = Depends(get_db),
):
    result = (
        db.query(MonitoringResult)
        .filter(MonitoringResult.id == result_id)
        .first()
    )

    if not result:
        raise HTTPException(
            status_code=404,
            detail="Monitoring result not found",
        )

    return result
