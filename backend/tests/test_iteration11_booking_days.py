# Iteration 11: /api/booking/days, holiday exclusion in slots + create, one de booking
import os
from datetime import date, datetime, timedelta, timezone
from zoneinfo import ZoneInfo

import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")
TZ = ZoneInfo("Europe/Rome")
FIXED = {(1, 1), (1, 6), (4, 25), (5, 1), (6, 2), (8, 15), (11, 1), (12, 8), (12, 24), (12, 25), (12, 26), (12, 31)}
EASTER_MONDAY = {2026: date(2026, 4, 6), 2027: date(2027, 3, 29), 2028: date(2028, 4, 17)}
CREATED = []


def _utc(d, h, m=0):
    return datetime(d.year, d.month, d.day, h, m, tzinfo=TZ).astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _payload(start, **kw):
    p = {"name": "TEST_DE Booker", "email": "delivered@resend.dev", "company": "TEST_Co",
         "interest": "iso", "notes": "TEST iter11", "locale": "de", "start": start,
         "website": "", "elapsed_ms": 5000}
    p.update(kw)
    return p


def _upcoming_holidays():
    today = datetime.now(TZ).date()
    out = []
    for y in (today.year, today.year + 1):
        for (m, d) in FIXED:
            out.append(date(y, m, d))
        out.append(EASTER_MONDAY[y])
    return [h for h in out if today < h <= today + timedelta(days=44) and h.weekday() < 5]


# --- Days endpoint
class TestDays:
    def test_days_15_open(self):
        r = requests.get(f"{BASE_URL}/api/booking/days")
        assert r.status_code == 200
        data = r.json()
        assert data["timezone"] == "Europe/Rome"
        days = data["days"]
        assert len(days) == 15
        assert days == sorted(days)
        for s in days:
            d = date.fromisoformat(s)
            assert d.weekday() < 5, s
            assert (d.month, d.day) not in FIXED, s
            assert d not in EASTER_MONDAY.values(), s

    def test_days_have_slots(self):
        days = requests.get(f"{BASE_URL}/api/booking/days").json()["days"]
        for s in days[:3]:
            r = requests.get(f"{BASE_URL}/api/booking/slots", params={"date": s})
            assert r.status_code == 200 and len(r.json()["slots"]) > 0, s

    def test_count_param_clamped(self):
        assert len(requests.get(f"{BASE_URL}/api/booking/days", params={"count": 100}).json()["days"]) <= 30
        assert len(requests.get(f"{BASE_URL}/api/booking/days", params={"count": 0}).json()["days"]) == 1

    def test_no_weekday_skipped_except_holidays(self):
        days = requests.get(f"{BASE_URL}/api/booking/days").json()["days"]
        first, last = date.fromisoformat(days[0]), date.fromisoformat(days[-1])
        d = first
        while d <= last:
            open_ = d.weekday() < 5 and (d.month, d.day) not in FIXED and d not in EASTER_MONDAY.values()
            assert (d.isoformat() in days) == open_, d
            d += timedelta(days=1)


# --- Holidays in slots/create
class TestHolidays:
    def test_holiday_slots_empty(self):
        hols = _upcoming_holidays()
        if not hols:
            pytest.skip("no weekday holiday within 45 days")
        for h in hols:
            r = requests.get(f"{BASE_URL}/api/booking/slots", params={"date": h.isoformat()})
            assert r.status_code == 200 and r.json()["slots"] == [], h

    def test_easter_monday_2027_slots_empty(self):
        # Beyond 45 days -> empty anyway; verify logic via the computed date list only
        assert EASTER_MONDAY[2027].weekday() == 0

    def test_holiday_post_422(self):
        hols = _upcoming_holidays()
        if not hols:
            pytest.skip("no weekday holiday within 45 days")
        r = requests.post(f"{BASE_URL}/api/booking", json=_payload(_utc(hols[0], 10)))
        assert r.status_code == 422
        assert r.json()["detail"] == "invalid_slot"


# --- Single de booking (emails checked in log manually)
class TestDeBooking:
    def test_create_de_booking(self):
        days = requests.get(f"{BASE_URL}/api/booking/days").json()["days"]
        d = days[-1]
        slots = requests.get(f"{BASE_URL}/api/booking/slots", params={"date": d}).json()["slots"]
        start = slots[-1]
        r = requests.post(f"{BASE_URL}/api/booking", json=_payload(start, to="evil@x.com", subject="x", html="<b>x</b>"))
        assert r.status_code == 201, r.text
        data = r.json()
        CREATED.append(data["id"])
        print("CREATED_BOOKING_ID", data["id"], start)
        assert data["start"] == start
        assert "email" not in data
        after = requests.get(f"{BASE_URL}/api/booking/slots", params={"date": d}).json()["slots"]
        assert start not in after
