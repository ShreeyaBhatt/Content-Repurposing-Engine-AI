from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional, Dict, Any

# Source Content Schemas
class SourceContentCreate(BaseModel):
    title: str
    original_text: str
    source_type: str  # blog, podcast, video, transcript, outline
    tone: str  # professional, casual, witty, inspirational, academic

class SourceContentResponse(BaseModel):
    id: int
    title: str
    original_text: str
    source_type: str
    tone: str
    created_at: datetime

    class Config:
        from_attributes = True

# Repurposed Asset Schemas
class RepurposedAssetResponse(BaseModel):
    id: int
    source_id: int
    platform: str
    content_text: str
    virality_score: int
    virality_breakdown: Dict[str, Any]
    monetization_guidance: Dict[str, Any]
    created_at: datetime

    class Config:
        from_attributes = True

class RepurposedAssetUpdate(BaseModel):
    content_text: str

# Calendar Event Schemas
class CalendarEventCreate(BaseModel):
    scheduled_time: datetime
    status: str = "scheduled"

class CalendarEventResponse(BaseModel):
    id: int
    asset_id: int
    scheduled_time: datetime
    status: str
    created_at: datetime
    asset: Optional[RepurposedAssetResponse] = None

    class Config:
        from_attributes = True

# Analytics Schemas
class AnalyticsResponse(BaseModel):
    id: int
    asset_id: int
    views: int
    clicks: int
    conversions: int
    engagement_rate: float
    recorded_at: datetime

    class Config:
        from_attributes = True

class ConfigCreate(BaseModel):
    gemini_api_key: str
