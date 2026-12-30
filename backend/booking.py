from datetime import datetime, timedelta, timezone, date as date_cls
from html import escape
from typing import Optional
from zoneinfo import ZoneInfo
import logging
import uuid

from fastapi import APIRouter, BackgroundTasks, HTTPException, Request, status
from pydantic import BaseModel, EmailStr, Field
from pymongo.errors import DuplicateKeyError

from emailer import send_email

logger = logging.getLogger("marxen.booking")

TZ = ZoneInfo("Europe/Rome")
OPEN_HOUR, CLOSE_HOUR = 9, 18
SLOT_MIN = 30
MIN_LEAD = timedelta(hours=2)
MAX_DAYS_AHEAD = 45


class BookingCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    company: Optional[str] = Field(default=None, max_length=160)
    interest: Optional[str] = Field(default=None, max_length=80)
    notes: Optional[str] = Field(default=None, max_length=2000)
    locale: Optional[str] = Field(default="it", max_length=8)
    start: datetime
    website: Optional[str] = Field(default=None, max_length=500)
    elapsed_ms: Optional[int] = Field(default=None, ge=0)


class Booking(BaseModel):
    id: str
    name: str
    start: str
    end: str
    created_at: str


def _day_slots(day: date_cls) -> list[datetime]:
    if day.weekday() >= 5:
        return []
    first = datetime(day.year, day.month, day.day, OPEN_HOUR, tzinfo=TZ)
    count = (CLOSE_HOUR - OPEN_HOUR) * 60 // SLOT_MIN
    return [(first + timedelta(minutes=SLOT_MIN * i)).astimezone(timezone.utc) for i in range(count)]


def _is_valid_slot(start: datetime) -> bool:
    start = start.astimezone(timezone.utc)
    now = datetime.now(timezone.utc)
    if start < now + MIN_LEAD or start > now + timedelta(days=MAX_DAYS_AHEAD):
        return False
    return start in _day_slots(start.astimezone(TZ).date())


def _iso(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _email_html(title: str, rows: list[tuple[str, str]], footer: str) -> str:
    body = "".join(
        f'<tr><td style="padding:8px 0;color:#7a8597;font-size:12px;text-transform:uppercase;letter-spacing:2px;width:150px;vertical-align:top">{escape(k)}</td>'
        f'<td style="padding:8px 0;color:#0a1f44;font-size:15px">{escape(v or "—")}</td></tr>'
        for k, v in rows
    )
    return (
        '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:24px 0"><tr><td align="center">'
        '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;font-family:Arial,sans-serif">'
        '<tr><td style="background:#0a1f44;padding:24px 32px;color:#ffffff;font-size:13px;letter-spacing:4px">MARXEN GROUP</td></tr>'
        f'<tr><td style="padding:32px"><h1 style="margin:0 0 24px;color:#0a1f44;font-size:22px">{escape(title)}</h1>'
        f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0">{body}</table></td></tr>'
        f'<tr><td style="padding:16px 32px;color:#7a8597;font-size:12px;border-top:1px solid #e5e7eb">{escape(footer)}</td></tr>'
        '</table></td></tr></table>'
    )


def build_router(db, rate_check, client_ip, owner_email_getter) -> APIRouter:
    router = APIRouter(prefix="/api/booking")

    @router.get("/slots")
    async def slots(date: date_cls):
        candidates = [s for s in _day_slots(date) if _is_valid_slot(s)]
        if not candidates:
            return {"date": date.isoformat(), "timezone": "Europe/Rome", "slots": []}
        taken = {
            d["start"]
            async for d in db.bookings.find(
                {"start": {"$in": [_iso(s) for s in candidates]}}, {"_id": 0, "start": 1}
            )
        }
        return {
            "date": date.isoformat(),
            "timezone": "Europe/Rome",
            "slots": [_iso(s) for s in candidates if _iso(s) not in taken],
        }

    async def notify(doc: dict):
        rome = datetime.fromisoformat(doc["start"].replace("Z", "+00:00")).astimezone(TZ)
        when = rome.strftime("%d/%m/%Y %H:%M") + " (Europe/Rome)"
        it = (doc.get("locale") or "it") == "it"
        owner = owner_email_getter()
        try:
            if owner:
                await send_email(
                    to=[owner],
                    subject=f"Nuova call prenotata: {doc['name']} — {rome.strftime('%d/%m %H:%M')}",
                    html=_email_html("Nuova call prenotata dal sito", [
                        ("Quando", when), ("Nome", doc["name"]), ("Email", doc["email"]),
                        ("Azienda", doc.get("company")), ("Interesse", doc.get("interest")),
                        ("Lingua", (doc.get("locale") or "").upper()), ("Note", doc.get("notes")),
                    ], "Notifica automatica di Marxen Group per ogni call prenotata dal sito."),
                    idempotency_key=f"booking-owner-{doc['id']}",
                )
            await send_email(
                to=[doc["email"]],
                subject=("La tua call con Marxen Group è confermata" if it else "Your call with Marxen Group is confirmed"),
                html=_email_html(
                    "Call confermata" if it else "Call confirmed",
                    [("Quando" if it else "When", when), ("Durata" if it else "Duration", "30 min"),
                     ("Nome" if it else "Name", doc["name"])],
                    ("Riceverai il link della videochiamata prima dell'incontro. Per spostare la call rispondi a hello@marxengroup.com."
                     if it else "You will receive the video call link before the meeting. To reschedule write to hello@marxengroup.com."),
                ),
                idempotency_key=f"booking-client-{doc['id']}",
            )
        except Exception as e:
            logger.error("Booking emails failed for %s: %s", doc["id"], e)

    @router.post("", response_model=Booking, status_code=status.HTTP_201_CREATED)
    async def create(payload: BookingCreate, request: Request, background: BackgroundTasks):
        if payload.website:
            raise HTTPException(400, "invalid_submission")
        if payload.elapsed_ms is not None and payload.elapsed_ms < 3000:
            raise HTTPException(400, "invalid_submission")
        if payload.start.tzinfo is None or not _is_valid_slot(payload.start):
            raise HTTPException(422, "invalid_slot")
        if not rate_check(client_ip(request)):
            raise HTTPException(429, "too_many_requests")
        start = payload.start.astimezone(timezone.utc)
        doc = {
            "id": str(uuid.uuid4()),
            "name": payload.name.strip(),
            "email": payload.email.lower(),
            "company": payload.company.strip() if payload.company else None,
            "interest": payload.interest,
            "notes": payload.notes.strip() if payload.notes else None,
            "locale": (payload.locale or "it").lower(),
            "start": _iso(start),
            "end": _iso(start + timedelta(minutes=SLOT_MIN)),
            "created_at": datetime.now(timezone.utc).isoformat(),
        }
        try:
            await db.bookings.insert_one(doc.copy())
        except DuplicateKeyError:
            raise HTTPException(409, "slot_taken")
        background.add_task(notify, doc)
        return Booking(**{k: doc[k] for k in Booking.model_fields})

    return router
