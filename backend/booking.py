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


def _easter(year: int) -> date_cls:
    a, b, c = year % 19, year // 100, year % 100
    d, e = b // 4, b % 4
    f = (b + 8) // 25
    g = (b - f + 1) // 3
    h = (19 * a + b - d - g + 15) % 30
    i, k = c // 4, c % 4
    l = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 22 * l) // 451
    month = (h + l - 7 * m + 114) // 31
    return date_cls(year, month, ((h + l - 7 * m + 114) % 31) + 1)


_FIXED_HOLIDAYS = {(1, 1), (1, 6), (4, 25), (5, 1), (6, 2), (8, 15), (11, 1), (12, 8), (12, 24), (12, 25), (12, 26), (12, 31)}


def _is_open_day(day: date_cls) -> bool:
    if day.weekday() >= 5 or (day.month, day.day) in _FIXED_HOLIDAYS:
        return False
    return day != _easter(day.year) + timedelta(days=1)


def _day_slots(day: date_cls) -> list[datetime]:
    if not _is_open_day(day):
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


CLIENT_TEMPLATES = {
    "it": dict(subject="La tua call con Marxen Group è confermata", title="Call confermata", when="Quando", duration="Durata", name="Nome",
               footer="Riceverai il link della videochiamata prima dell'incontro. Per spostare la call scrivi a hello@marxengroup.com."),
    "en": dict(subject="Your call with Marxen Group is confirmed", title="Call confirmed", when="When", duration="Duration", name="Name",
               footer="You will receive the video call link before the meeting. To reschedule write to hello@marxengroup.com."),
    "es": dict(subject="Tu llamada con Marxen Group está confirmada", title="Llamada confirmada", when="Cuándo", duration="Duración", name="Nombre",
               footer="Recibirás el enlace de la videollamada antes de la reunión. Para cambiarla escribe a hello@marxengroup.com."),
    "fr": dict(subject="Votre appel avec Marxen Group est confirmé", title="Appel confirmé", when="Quand", duration="Durée", name="Nom",
               footer="Vous recevrez le lien de la visioconférence avant le rendez-vous. Pour le déplacer, écrivez à hello@marxengroup.com."),
    "de": dict(subject="Ihr Gespräch mit Marxen Group ist bestätigt", title="Gespräch bestätigt", when="Wann", duration="Dauer", name="Name",
               footer="Den Link zum Videocall erhalten Sie vor dem Termin. Zum Verschieben schreiben Sie an hello@marxengroup.com."),
    "pt": dict(subject="A sua chamada com a Marxen Group está confirmada", title="Chamada confirmada", when="Quando", duration="Duração", name="Nome",
               footer="Receberá o link da videochamada antes da reunião. Para reagendar escreva para hello@marxengroup.com."),
    "ru": dict(subject="Ваш звонок с Marxen Group подтверждён", title="Звонок подтверждён", when="Когда", duration="Длительность", name="Имя",
               footer="Ссылку на видеозвонок вы получите до встречи. Чтобы перенести звонок, напишите на hello@marxengroup.com."),
    "zh": dict(subject="您与 Marxen Group 的通话已确认", title="通话已确认", when="时间", duration="时长", name="姓名",
               footer="会议开始前您将收到视频通话链接。如需改期，请发送邮件至 hello@marxengroup.com。"),
    "ar": dict(subject="تم تأكيد مكالمتك مع Marxen Group", title="تم تأكيد المكالمة", when="الموعد", duration="المدة", name="الاسم",
               footer="ستتلقى رابط مكالمة الفيديو قبل الاجتماع. لتغيير الموعد راسلنا على hello@marxengroup.com."),
}


def build_router(db, rate_check, client_ip, owner_email_getter) -> APIRouter:
    router = APIRouter(prefix="/api/booking")

    @router.get("/days")
    async def days(count: int = 15):
        count = max(1, min(count, 30))
        out, day = [], datetime.now(TZ).date()
        while len(out) < count and day <= datetime.now(TZ).date() + timedelta(days=MAX_DAYS_AHEAD):
            if any(_is_valid_slot(s) for s in _day_slots(day)):
                out.append(day.isoformat())
            day += timedelta(days=1)
        return {"timezone": "Europe/Rome", "days": out}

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
        owner = owner_email_getter()
        if owner:
            try:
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
            except Exception as e:
                logger.error("Booking owner email failed for %s: %s", doc["id"], e)
        tpl = CLIENT_TEMPLATES.get(doc.get("locale") or "en", CLIENT_TEMPLATES["en"])
        try:
            await send_email(
                to=[doc["email"]],
                subject=tpl["subject"],
                html=_email_html(tpl["title"], [(tpl["when"], when), (tpl["duration"], "30 min"), (tpl["name"], doc["name"])], tpl["footer"]),
                idempotency_key=f"booking-client-{doc['id']}",
            )
        except Exception as e:
            logger.error("Booking client email failed for %s: %s", doc["id"], e)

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
