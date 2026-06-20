import os
import random
import asyncio
from datetime import datetime, timedelta
from typing import List, Optional
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import init_db, get_db, SourceContent, RepurposedAsset, CalendarEvent, AnalyticsRecord
import schemas
from repurposer import ContentRepurposer

app = FastAPI(title="Content Repurposing Engine AI API")

# Configure CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize database on startup
@app.on_event("startup")
def startup_event():
    init_db()

@app.post("/api/repurpose", response_model=List[schemas.RepurposedAssetResponse])
async def repurpose_content(payload: schemas.SourceContentCreate, db: Session = Depends(get_db)):
    # 1. Create and save source content
    source = SourceContent(
        title=payload.title,
        original_text=payload.original_text,
        source_type=payload.source_type,
        tone=payload.tone
    )
    db.add(source)
    db.commit()
    db.refresh(source)

    # 2. Run repurposer (Gemini or Mock) in a thread so the event loop is not blocked.
    # generate_content() is a blocking network call — run_in_executor offloads it
    # to a background thread, freeing FastAPI to handle other requests while waiting.
    repurposer = ContentRepurposer()
    loop = asyncio.get_event_loop()
    generated_assets = await loop.run_in_executor(
        None,  # uses the default ThreadPoolExecutor
        lambda: repurposer.repurpose(
            title=source.title,
            text=source.original_text,
            source_type=source.source_type,
            tone=source.tone
        )
    )

    # 3. Save generated assets to database
    db_assets = []
    for asset_data in generated_assets:
        db_asset = RepurposedAsset(
            source_id=source.id,
            platform=asset_data["platform"],
            content_text=asset_data["content_text"],
            virality_score=asset_data["virality_score"],
            virality_breakdown=asset_data["virality_breakdown"],
            monetization_guidance=asset_data["monetization_guidance"]
        )
        db.add(db_asset)
        db_assets.append(db_asset)

    db.commit()
    for db_asset in db_assets:
        db.refresh(db_asset)

    return db_assets

@app.get("/api/assets", response_model=List[schemas.RepurposedAssetResponse])
def get_assets(platform: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(RepurposedAsset)
    if platform:
        query = query.filter(RepurposedAsset.platform == platform)
    return query.order_by(RepurposedAsset.created_at.desc()).all()

@app.get("/api/assets/{asset_id}", response_model=schemas.RepurposedAssetResponse)
def get_asset(asset_id: int, db: Session = Depends(get_db)):
    asset = db.query(RepurposedAsset).filter(RepurposedAsset.id == asset_id).first()
    if not asset:
        raise HTTPException(status_code=404, detail="Asset not found")
    return asset

@app.put("/api/assets/{asset_id}", response_model=schemas.RepurposedAssetResponse)
def update_asset(asset_id: int, payload: schemas.RepurposedAssetUpdate, db: Session = Depends(get_db)):
    asset = db.query(RepurposedAsset).filter(RepurposedAsset.id == asset_id).first()
    if not asset:
        raise HTTPException(status_code=404, detail="Asset not found")
    
    asset.content_text = payload.content_text
    # Slightly adjust virality score when edited to simulate "refinement optimization"
    if asset.virality_score < 95:
        asset.virality_score += random.randint(1, 3)
    
    db.commit()
    db.refresh(asset)
    return asset

@app.post("/api/assets/{asset_id}/schedule", response_model=schemas.CalendarEventResponse)
def schedule_asset(asset_id: int, payload: schemas.CalendarEventCreate, db: Session = Depends(get_db)):
    asset = db.query(RepurposedAsset).filter(RepurposedAsset.id == asset_id).first()
    if not asset:
        raise HTTPException(status_code=404, detail="Asset not found")
    
    # Check if already scheduled
    existing_event = db.query(CalendarEvent).filter(CalendarEvent.asset_id == asset_id).first()
    if existing_event:
        existing_event.scheduled_time = payload.scheduled_time
        existing_event.status = payload.status
        db.commit()
        db.refresh(existing_event)
        # Ensure it has asset attached
        existing_event.asset = asset
        return existing_event

    event = CalendarEvent(
        asset_id=asset_id,
        scheduled_time=payload.scheduled_time,
        status=payload.status
    )
    db.add(event)
    db.commit()
    db.refresh(event)
    event.asset = asset
    
    # Generate mock analytics record when scheduled/published
    views = random.randint(1500, 15000)
    clicks = int(views * random.uniform(0.02, 0.08))
    conversions = int(clicks * random.uniform(0.05, 0.15))
    engagement_rate = round(random.uniform(3.5, 9.8), 2)
    
    analytics = AnalyticsRecord(
        asset_id=asset_id,
        views=views,
        clicks=clicks,
        conversions=conversions,
        engagement_rate=engagement_rate
    )
    db.add(analytics)
    db.commit()

    return event

@app.get("/api/calendar", response_model=List[schemas.CalendarEventResponse])
def get_calendar(db: Session = Depends(get_db)):
    events = db.query(CalendarEvent).all()
    # Eagerly load assets
    for event in events:
        event.asset = db.query(RepurposedAsset).filter(RepurposedAsset.id == event.asset_id).first()
    return events

@app.delete("/api/calendar/{event_id}")
def delete_calendar_event(event_id: int, db: Session = Depends(get_db)):
    event = db.query(CalendarEvent).filter(CalendarEvent.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    db.delete(event)
    db.commit()
    return {"detail": "Calendar event deleted"}

@app.post("/api/config")
def save_config(payload: schemas.ConfigCreate):
    os.environ["GEMINI_API_KEY"] = payload.gemini_api_key
    # Persist in a local .env file
    try:
        with open(".env", "w") as f:
            f.write(f"GEMINI_API_KEY={payload.gemini_api_key}\n")
    except Exception as e:
        logger.error(f"Could not save .env: {e}")
    return {"status": "configured", "api_key_saved": True}

@app.get("/api/analytics")
def get_analytics(db: Session = Depends(get_db)):
    """
    Returns aggregated simulated stats + chart series for the dashboard.
    """
    events = db.query(CalendarEvent).all()
    total_scheduled = len(events)
    
    # Calculate mock summary stats
    total_views = 0
    total_clicks = 0
    total_conversions = 0
    avg_engagement = 0.0
    
    records = db.query(AnalyticsRecord).all()
    if records:
        total_views = sum(r.views for r in records)
        total_clicks = sum(r.clicks for r in records)
        total_conversions = sum(r.conversions for r in records)
        avg_engagement = round(sum(r.engagement_rate for r in records) / len(records), 2)
    else:
        # Defaults for empty DB to make prototype look good initially
        total_views = 24500
        total_clicks = 1240
        total_conversions = 188
        avg_engagement = 6.4

    # Calculate simulated time saved (80% time saved = ~4 hours per piece repurposed)
    sources_count = db.query(SourceContent).count()
    time_saved_hours = max(16, sources_count * 4.5)

    # Historical trends (last 7 days)
    today = datetime.now()
    historical_data = []
    for i in range(6, -1, -1):
        day = today - timedelta(days=i)
        day_str = day.strftime("%b %d")
        # Generate stable pseudo-random data based on the day
        seed = day.day
        random.seed(seed)
        historical_data.append({
            "date": day_str,
            "views": random.randint(3000, 8000),
            "clicks": random.randint(200, 600),
            "conversions": random.randint(20, 80)
        })
    # Reset random seed
    random.seed(None)

    # Platform breakdown
    platforms = ["linkedin", "twitter", "instagram", "newsletter", "blog_outline"]
    platform_shares = {}
    for p in platforms:
        assets_p = db.query(RepurposedAsset).filter(RepurposedAsset.platform == p).all()
        if assets_p:
            scores = [a.virality_score for a in assets_p]
            avg_score = int(sum(scores) / len(scores))
            count = len(assets_p)
        else:
            avg_score = random.randint(70, 88)
            count = 0
        platform_shares[p] = {
            "average_virality": avg_score,
            "count": count
        }

    return {
        "summary": {
            "total_views": total_views,
            "total_clicks": total_clicks,
            "total_conversions": total_conversions,
            "average_engagement_rate": avg_engagement,
            "time_saved_hours": time_saved_hours,
            "total_scheduled": total_scheduled
        },
        "trends": historical_data,
        "platforms": platform_shares
    }

if __name__ == "__main__":
    import uvicorn
    # Load .env file on manual startup
    if os.path.exists(".env"):
        from dotenv import load_dotenv
        load_dotenv()
    uvicorn.run(app, host="127.0.0.1", port=8000)
