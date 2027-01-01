
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_db
from app.models.monitoring_result import MonitoringResult
from app.models.platform import Platform
from app.models.competitor import Competitor
from app.schemas.monitoring import MonitoringResultResponse

router = APIRouter(prefix="/api/monitoring", tags=["Monitoring"])


@router.get("/", response_model=list[MonitoringResultResponse])
def get_monitoring_results(db: Session = Depends(get_db)):
    return (
        db.query(MonitoringResult)
        .order_by(MonitoringResult.checked_at.desc())
        .all()
    )


@router.get("/platform/{platform_id}", response_model=list[MonitoringResultResponse])
def get_results_by_platform(
    platform_id: int,
    db: Session = Depends(get_db),
):
    return (
        db.query(MonitoringResult)
        .filter(MonitoringResult.platform_id == platform_id)
        .order_by(MonitoringResult.checked_at.desc())
        .all()
    )


@router.get("/analytics/platform/{platform_id}")
def get_platform_analytics(
    platform_id: int,
    days: int | None = Query(default=None, ge=1, le=3650),
    db: Session = Depends(get_db),
):
    platform = db.query(Platform).filter(
        Platform.id == platform_id
    ).first()

    if not platform:
        raise HTTPException(
            status_code=404,
            detail="Platform not found",
        )

    query = (
        db.query(
            Competitor.id.label("competitor_id"),
            Competitor.name.label("competitor_name"),
            func.count(MonitoringResult.id).label("record_count"),
            func.sum(MonitoringResult.mentions).label("total_mentions"),
            func.avg(MonitoringResult.visibility_score).label("average_visibility"),
            func.avg(MonitoringResult.position).label("average_position"),
        )
        .join(
            MonitoringResult,
            MonitoringResult.competitor_id == Competitor.id,
        )
        .filter(MonitoringResult.platform_id == platform_id)
    )

    if days is not None:
        cutoff = (
            datetime.now(timezone.utc).replace(tzinfo=None)
            - timedelta(days=days)
        )
        query = query.filter(MonitoringResult.checked_at >= cutoff)

    results = (
        query
        .group_by(Competitor.id, Competitor.name)
        .order_by(func.avg(MonitoringResult.visibility_score).desc())
        .all()
    )

    total_records = sum(item.record_count for item in results)
    total_mentions = sum(item.total_mentions or 0 for item in results)

    average_visibility = (
        sum(
            (item.average_visibility or 0) * item.record_count
            for item in results
        ) / total_records
        if total_records
        else 0
    )

    average_position = (
        sum(
            (item.average_position or 0) * item.record_count
            for item in results
        ) / total_records
        if total_records
        else 0
    )

    return {
        "platform_id": platform.id,
        "platform_name": platform.name,
        "data_source": "simulated",
        "date_range_days": days,
        "total_records": total_records,
        "total_mentions": total_mentions,
        "average_visibility": round(average_visibility, 2),
        "average_position": round(average_position, 2),
        "competitors": [
            {
                "competitor_id": item.competitor_id,
                "competitor_name": item.competitor_name,
                "record_count": item.record_count,
                "total_mentions": item.total_mentions or 0,
                "average_visibility": round(
                    item.average_visibility or 0, 2
                ),
                "average_position": round(
                    item.average_position or 0, 2
                ),
            }
            for item in results
        ],
    }


@router.get("/{result_id}", response_model=MonitoringResultResponse)
def get_monitoring_result(
    result_id: int,
    db: Session = Depends(get_db),
):
    result = db.query(MonitoringResult).filter(
        MonitoringResult.id == result_id
    ).first()

    if not result:
        raise HTTPException(
            status_code=404,
            detail="Monitoring result not found",
        )

    return result
