import os
from datetime import datetime
from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime, ForeignKey, Float, JSON
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, relationship

DATABASE_URL = "sqlite:///./content_repurpose.db"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class SourceContent(Base):
    __tablename__ = "source_contents"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    original_text = Column(Text)
    source_type = Column(String)  # blog, podcast, video, transcript, outline
    tone = Column(String)  # professional, casual, witty, inspirational, academic
    created_at = Column(DateTime, default=datetime.utcnow)

    assets = relationship("RepurposedAsset", back_populates="source", cascade="all, delete-orphan")

class RepurposedAsset(Base):
    __tablename__ = "repurposed_assets"

    id = Column(Integer, primary_key=True, index=True)
    source_id = Column(Integer, ForeignKey("source_contents.id"))
    platform = Column(String)  # linkedin, twitter, instagram, newsletter, blog_outline
    content_text = Column(Text)
    virality_score = Column(Integer)
    virality_breakdown = Column(JSON)  # Dict with keys: hook, readability, trend, shares, reasons
    monetization_guidance = Column(JSON)  # Dict with keys: sponsorship, placements, pathways
    created_at = Column(DateTime, default=datetime.utcnow)

    source = relationship("SourceContent", back_populates="assets")
    calendar_events = relationship("CalendarEvent", back_populates="asset", cascade="all, delete-orphan")
    analytics = relationship("AnalyticsRecord", back_populates="asset", cascade="all, delete-orphan")

class CalendarEvent(Base):
    __tablename__ = "calendar_events"

    id = Column(Integer, primary_key=True, index=True)
    asset_id = Column(Integer, ForeignKey("repurposed_assets.id"))
    scheduled_time = Column(DateTime)
    status = Column(String)  # scheduled, published, failed
    created_at = Column(DateTime, default=datetime.utcnow)

    asset = relationship("RepurposedAsset", back_populates="calendar_events")

class AnalyticsRecord(Base):
    __tablename__ = "analytics_records"

    id = Column(Integer, primary_key=True, index=True)
    asset_id = Column(Integer, ForeignKey("repurposed_assets.id"))
    views = Column(Integer, default=0)
    clicks = Column(Integer, default=0)
    conversions = Column(Integer, default=0)
    engagement_rate = Column(Float, default=0.0)
    recorded_at = Column(DateTime, default=datetime.utcnow)

    asset = relationship("RepurposedAsset", back_populates="analytics")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def init_db():
    Base.metadata.create_all(bind=engine)
