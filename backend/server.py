from fastapi import FastAPI, APIRouter, HTTPException, Request, status, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, EmailStr
from typing import Optional, List, Literal
from collections import deque
from datetime import datetime, timezone
from dotenv import load_dotenv
from pathlib import Path
import os
import time
import uuid
import logging

from emailer import send_email, lead_notification_html
from booking import build_router as build_booking_router
from clerk_auth import clerk_router
from admin import build_admin_router

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

MONGO_URL = os.environ["MONGO_URL"]
DB_NAME = os.environ["DB_NAME"]

client = AsyncIOMotorClient(MONGO_URL)
db = client[DB_NAME]

app = FastAPI(title="Marxen Group API", version="1.0.0")
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("marxen")


# ---------- Anti-spam: rate limiter (in-memory sliding window) ----------
# Simple per-IP sliding window. In a multi-replica deployment swap for Redis,
# but for the current single-process backend this is sufficient and dependency-free.
_RATE_LIMIT_WINDOW_S = 3600          # 1 hour
_RATE_LIMIT_MAX_REQUESTS = 5         # leads per IP per hour
_MIN_FORM_FILL_MS = 3000             # bot if submission lands faster than this
_rate_buckets: dict[str, deque] = {}


def _client_ip(request: Request) -> str:
    fwd = request.headers.get("x-forwarded-for")
    if fwd:
        # Chain is [client-supplied..., real client, CDN, load balancer]; ignore spoofable left entries.
        hops = [h.strip() for h in fwd.split(",") if h.strip()]
        return hops[-3] if len(hops) >= 3 else hops[0]
    return request.client.host if request.client else "unknown"


def _rate_check(ip: str) -> bool:
    """Return True if the request is within the rate limit, False otherwise."""
    now = time.monotonic()
    bucket = _rate_buckets.setdefault(ip, deque())
    cutoff = now - _RATE_LIMIT_WINDOW_S
    while bucket and bucket[0] < cutoff:
        bucket.popleft()
    if len(bucket) >= _RATE_LIMIT_MAX_REQUESTS:
        return False
    bucket.append(now)
    return True


# ---------- Models ----------

class QuizResult(BaseModel):
    standard: Literal["ISO 9001", "ISO 14001", "ISO 45001"]
    score: int = Field(ge=0, le=100)
    level: str = Field(max_length=60)


class LeadCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    company: Optional[str] = Field(default=None, max_length=160)
    phone: Optional[str] = Field(default=None, max_length=40)
    interest: Optional[str] = Field(default=None, max_length=80)  # macro category slug
    message: str = Field(min_length=5, max_length=4000)
    locale: Optional[str] = Field(default="it", max_length=8)
    quiz: Optional[QuizResult] = None
    # ----- anti-spam fields (silently consumed, never persisted) -----
    # Honeypot: hidden input legitimate users never see. Bots fill every field.
    website: Optional[str] = Field(default=None, max_length=500)
    # Milliseconds between page-mount and submission. Bots blast forms <1s.
    elapsed_ms: Optional[int] = Field(default=None, ge=0)


class Lead(BaseModel):
    id: str
    name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    interest: Optional[str] = None
    message: str
    locale: str
    quiz: Optional[QuizResult] = None
    created_at: str


class HealthResponse(BaseModel):
    status: str
    service: str
    time: str


# ---------- Routes ----------

@api_router.get("/", response_model=HealthResponse)
async def root():
    return HealthResponse(
        status="ok",
        service="marxen-api",
        time=datetime.now(timezone.utc).isoformat(),
    )


@api_router.get("/health", response_model=HealthResponse)
async def health():
    return HealthResponse(
        status="ok",
        service="marxen-api",
        time=datetime.now(timezone.utc).isoformat(),
    )


@api_router.post("/leads", response_model=Lead, status_code=status.HTTP_201_CREATED)
async def create_lead(payload: LeadCreate, request: Request, background: BackgroundTasks):
    ip = _client_ip(request)

    # Honeypot — if filled, the request is from a bot. Pretend success so the
    # bot logs a "win" and moves on; never persist.
    if payload.website:
        logger.warning("Honeypot triggered ip=%s email=%s", ip, payload.email)
        fake_doc = {
            "id": str(uuid.uuid4()),
            "name": payload.name.strip(),
            "email": payload.email.lower(),
            "company": None,
            "phone": None,
            "interest": payload.interest,
            "message": payload.message.strip()[:200],
            "locale": (payload.locale or "it").lower(),
            "created_at": datetime.now(timezone.utc).isoformat(),
        }
        return Lead(**fake_doc)

    # Time-trap — submission faster than 3s after the page mounted is bot-like.
    if payload.elapsed_ms is not None and payload.elapsed_ms < _MIN_FORM_FILL_MS:
        logger.warning(
            "Time-trap triggered ip=%s elapsed=%sms email=%s",
            ip, payload.elapsed_ms, payload.email,
        )
        raise HTTPException(status_code=400, detail="invalid_submission")

    # Per-IP rate limit.
    if not _rate_check(ip):
        logger.warning("Rate limit exceeded ip=%s email=%s", ip, payload.email)
        raise HTTPException(status_code=429, detail="too_many_requests")

    doc = {
        "id": str(uuid.uuid4()),
        "name": payload.name.strip(),
        "email": payload.email.lower(),
        "company": payload.company.strip() if payload.company else None,
        "phone": payload.phone.strip() if payload.phone else None,
        "interest": payload.interest,
        "message": payload.message.strip(),
        "locale": (payload.locale or "it").lower(),
        "quiz": payload.quiz.model_dump() if payload.quiz else None,
        "ip": ip,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.leads.insert_one(doc.copy())  # copy to avoid Mongo mutating with _id
    logger.info("New lead captured: %s (%s)", doc["email"], doc["interest"])
    background.add_task(_notify_owner, {k: v for k, v in doc.items() if k != "ip"})
    # Response model drops the IP (not in Lead schema).
    return Lead(**{k: v for k, v in doc.items() if k != "ip"})


async def _notify_owner(lead: dict):
    owner = os.environ.get("OWNER_NOTIFY_EMAIL")
    if not owner:
        logger.warning("OWNER_NOTIFY_EMAIL not set, skipping lead notification")
        return
    priority = lead.get("interest") == "real-estate-marketing"
    if priority:
        subject = f"PRIORITÀ · Marketing immobiliare: {lead['name']} — Marxen Group"
    else:
        prefix = "Questionario ISO" if lead.get("quiz") else "Nuovo contatto"
        subject = f"{prefix}: {lead['name']} — Marxen Group"
    try:
        await send_email(
            to=[owner],
            subject=subject,
            html=lead_notification_html(lead, priority=priority),
            idempotency_key=f"lead-{lead['id']}",
        )
        logger.info("Lead notification sent for %s", lead["id"])
    except Exception as e:
        logger.error("Lead notification failed for %s: %s", lead["id"], e)


app.include_router(api_router)
app.include_router(build_booking_router(db, _rate_check, _client_ip, lambda: os.environ.get("OWNER_NOTIFY_EMAIL")))


app.include_router(clerk_router)
app.include_router(build_admin_router(db))


@app.on_event("startup")
async def ensure_indexes():
    await db.bookings.update_many({"status": {"$exists": False}}, {"$set": {"status": "active"}})
    if "start_1" in await db.bookings.index_information():
        await db.bookings.drop_index("start_1")
    await db.bookings.create_index("start", unique=True, name="active_start",
                                   partialFilterExpression={"status": "active"})
    await db.bookings.create_index("manage_token", unique=True, sparse=True)
    await db.users.create_index("user_id", unique=True)
    await db.pageviews.create_index("ts")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db():
    client.close()
