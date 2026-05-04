from fastapi import FastAPI, APIRouter, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, EmailStr
from typing import Optional, List
from datetime import datetime, timezone
from dotenv import load_dotenv
from pathlib import Path
import os
import uuid
import logging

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


# ---------- Models ----------

class LeadCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    company: Optional[str] = Field(default=None, max_length=160)
    phone: Optional[str] = Field(default=None, max_length=40)
    interest: Optional[str] = Field(default=None, max_length=80)  # macro category slug
    message: str = Field(min_length=5, max_length=4000)
    locale: Optional[str] = Field(default="it", max_length=8)


class Lead(BaseModel):
    id: str
    name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    interest: Optional[str] = None
    message: str
    locale: str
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
async def create_lead(payload: LeadCreate):
    doc = {
        "id": str(uuid.uuid4()),
        "name": payload.name.strip(),
        "email": payload.email.lower(),
        "company": payload.company.strip() if payload.company else None,
        "phone": payload.phone.strip() if payload.phone else None,
        "interest": payload.interest,
        "message": payload.message.strip(),
        "locale": (payload.locale or "it").lower(),
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.leads.insert_one(doc.copy())  # copy to avoid Mongo mutating with _id
    logger.info("New lead captured: %s (%s)", doc["email"], doc["interest"])
    return Lead(**doc)


@api_router.get("/leads", response_model=List[Lead])
async def list_leads(limit: int = 100):
    if limit < 1 or limit > 500:
        raise HTTPException(status_code=400, detail="limit must be between 1 and 500")
    cursor = db.leads.find({}, {"_id": 0}).sort("created_at", -1).limit(limit)
    items = await cursor.to_list(length=limit)
    return [Lead(**i) for i in items]


app.include_router(api_router)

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
