# Iteration 10: booking slots + booking creation API tests
import os
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")
TZ = ZoneInfo("Europe/Rome")


def _next_weekday(min_days=3):
    d = datetime.now(TZ).date() + timedelta(days=min_days)
    while d.weekday() >= 5:
        d += timedelta(days=1)
    return d


def _next_weekend():
    d = datetime.now(TZ).date() + timedelta(days=2)
    while d.weekday() != 5:
        d += timedelta(days=1)
    return d


def _utc(d, h, m=0):
    return datetime(d.year, d.month, d.day, h, m, tzinfo=TZ).astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _payload(start, **kw):
    p = {"name": "TEST_Booker", "email": "someone@example.com", "company": "TEST_Co",
         "interest": "iso", "notes": "TEST note", "locale": "en", "start": start,
         "website": "", "elapsed_ms": 5000}
    p.update(kw)
    return p


# --- Slots endpoint
class TestSlots:
    def test_weekday_18_slots(self):
        d = _next_weekday()
        r = requests.get(f"{BASE_URL}/api/booking/slots", params={"date": d.isoformat()})
        assert r.status_code == 200
        data = r.json()
        assert data["timezone"] == "Europe/Rome"
        expected = [_utc(d, 9 + i // 2, 30 * (i % 2)) for i in range(18)]
        # all returned slots must be subset of expected, in order
        assert all(s in expected for s in data["slots"])
        assert len(data["slots"]) >= 16  # a couple may have been booked by previous runs
        assert data["slots"][0] in (expected[0], expected[1], expected[2])

    def test_weekend_empty(self):
        r = requests.get(f"{BASE_URL}/api/booking/slots", params={"date": _next_weekend().isoformat()})
        assert r.status_code == 200 and r.json()["slots"] == []

    def test_too_far_empty(self):
        d = datetime.now(TZ).date() + timedelta(days=60)
        while d.weekday() >= 5:
            d += timedelta(days=1)
        r = requests.get(f"{BASE_URL}/api/booking/slots", params={"date": d.isoformat()})
        assert r.status_code == 200 and r.json()["slots"] == []

    def test_past_empty(self):
        d = datetime.now(TZ).date() - timedelta(days=7)
        r = requests.get(f"{BASE_URL}/api/booking/slots", params={"date": d.isoformat()})
        assert r.status_code == 200 and r.json()["slots"] == []

    def test_today_respects_lead_time(self):
        now = datetime.now(timezone.utc)
        r = requests.get(f"{BASE_URL}/api/booking/slots", params={"date": datetime.now(TZ).date().isoformat()})
        assert r.status_code == 200
        for s in r.json()["slots"]:
            assert datetime.fromisoformat(s.replace("Z", "+00:00")) >= now + timedelta(hours=2) - timedelta(minutes=1)

    def test_bad_date_422(self):
        r = requests.get(f"{BASE_URL}/api/booking/slots", params={"date": "notadate"})
        assert r.status_code == 422


# --- Booking validation (no rate-limit consumption: rejected before rate check)
class TestBookingValidation:
    def test_weekend_invalid(self):
        r = requests.post(f"{BASE_URL}/api/booking", json=_payload(_utc(_next_weekend(), 10)))
        assert r.status_code == 422 and r.json()["detail"] == "invalid_slot"

    def test_out_of_hours(self):
        r = requests.post(f"{BASE_URL}/api/booking", json=_payload(_utc(_next_weekday(), 18)))
        assert r.status_code == 422 and r.json()["detail"] == "invalid_slot"
        r = requests.post(f"{BASE_URL}/api/booking", json=_payload(_utc(_next_weekday(), 8, 30)))
        assert r.status_code == 422

    def test_misaligned(self):
        r = requests.post(f"{BASE_URL}/api/booking", json=_payload(_utc(_next_weekday(), 10, 15)))
        assert r.status_code == 422 and r.json()["detail"] == "invalid_slot"

    def test_past(self):
        d = datetime.now(TZ).date() - timedelta(days=7)
        while d.weekday() >= 5:
            d -= timedelta(days=1)
        r = requests.post(f"{BASE_URL}/api/booking", json=_payload(_utc(d, 10)))
        assert r.status_code == 422

    def test_too_far(self):
        d = datetime.now(TZ).date() + timedelta(days=60)
        while d.weekday() >= 5:
            d += timedelta(days=1)
        r = requests.post(f"{BASE_URL}/api/booking", json=_payload(_utc(d, 10)))
        assert r.status_code == 422

    def test_naive_datetime(self):
        d = _next_weekday()
        r = requests.post(f"{BASE_URL}/api/booking", json=_payload(f"{d.isoformat()}T10:00:00"))
        assert r.status_code == 422

    def test_honeypot(self):
        r = requests.post(f"{BASE_URL}/api/booking", json=_payload(_utc(_next_weekday(), 10), website="http://spam"))
        assert r.status_code == 400

    def test_too_fast(self):
        r = requests.post(f"{BASE_URL}/api/booking", json=_payload(_utc(_next_weekday(), 10), elapsed_ms=1000))
        assert r.status_code == 400

    def test_bad_email(self):
        r = requests.post(f"{BASE_URL}/api/booking", json=_payload(_utc(_next_weekday(), 10), email="nope"))
        assert r.status_code == 422


# --- Happy path + duplicate (consumes 2 rate slots, 2 emails)
class TestBookingCreate:
    def test_create_then_duplicate(self):
        d = _next_weekday(min_days=10)
        slots = requests.get(f"{BASE_URL}/api/booking/slots", params={"date": d.isoformat()}).json()["slots"]
        assert slots
        start = slots[-1]
        body = _payload(start, to="attacker@evil.com", subject="x", html="<b>x</b>")
        r = requests.post(f"{BASE_URL}/api/booking", json=body)
        assert r.status_code == 201, r.text
        data = r.json()
        assert data["start"] == start and data["name"] == "TEST_Booker"
        assert isinstance(data["id"], str) and data["end"]
        assert "email" not in data
        after = requests.get(f"{BASE_URL}/api/booking/slots", params={"date": d.isoformat()}).json()["slots"]
        assert start not in after and len(after) == len(slots) - 1
        dup = requests.post(f"{BASE_URL}/api/booking", json=_payload(start))
        assert dup.status_code == 409 and dup.json()["detail"] == "slot_taken"
