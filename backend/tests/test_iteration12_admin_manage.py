# Iteration 12: admin API (Clerk roles), analytics pageview, public config, booking manage (reschedule/cancel)
import os
import sys
import uuid
from datetime import datetime, timedelta

import pytest
import requests

sys.path.insert(0, os.path.dirname(__file__))
from clerk_helpers import bapi, token_for, mongo_db, test_user as clerk_user  # noqa: E402

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")
API = f"{BASE_URL}/api"
PROTECTED = ["/me", "/users", "/admin/leads", "/admin/bookings", "/admin/stats"]


@pytest.fixture(scope="module")
def db():
    return mongo_db()


@pytest.fixture(scope="module")
def users(db):
    admin, member = clerk_user("admin"), clerk_user("member")
    for u, role in ((admin, "admin"), (member, "member")):
        email = u["email_addresses"][0]["email_address"]
        db.users.update_one({"user_id": u["id"]}, {"$set": {"role": role, "env": "preview", "email": email},
                                                   "$setOnInsert": {"created_at": datetime.utcnow().isoformat()}}, upsert=True)
    return {"admin": admin, "member": member, "admin_tok": token_for(admin), "member_tok": token_for(member)}


def H(tok):
    return {"Authorization": f"Bearer {tok}"}


# ---- Auth / roles ----
class TestAdminAuth:
    @pytest.mark.parametrize("path", PROTECTED)
    def test_no_token_401(self, path):
        assert requests.get(API + path).status_code == 401

    def test_bad_token_401(self):
        assert requests.get(API + "/me", headers=H("garbage.token.x")).status_code == 401

    @pytest.mark.parametrize("path", PROTECTED[1:])
    def test_member_403(self, users, path):
        assert requests.get(API + path, headers=H(users["member_tok"])).status_code == 403

    def test_me(self, users):
        r = requests.get(API + "/me", headers=H(users["admin_tok"]))
        assert r.status_code == 200 and r.json()["role"] == "admin"
        r = requests.get(API + "/me", headers=H(users["member_tok"]))
        assert r.status_code == 200 and r.json()["role"] == "member"
        assert r.json()["email"] == "member+clerk_test@example.com"

    def test_admin_leads_no_ip(self, users):
        r = requests.get(API + "/admin/leads", headers=H(users["admin_tok"]))
        assert r.status_code == 200 and isinstance(r.json(), list)
        assert all("ip" not in x and "_id" not in x for x in r.json())

    def test_admin_users_list(self, users):
        r = requests.get(API + "/users", headers=H(users["admin_tok"]))
        assert r.status_code == 200
        d = r.json()
        assert d["roles"] == ["admin", "member"]
        ids = {u["user_id"] for u in d["users"]}
        assert users["admin"]["id"] in ids and users["member"]["id"] in ids

    def test_member_cannot_patch_role(self, users):
        r = requests.patch(f"{API}/users/{users['member']['id']}/role", json={"role": "admin"}, headers=H(users["member_tok"]))
        assert r.status_code == 403

    def test_demote_only_admin_409(self, users, db):
        assert db.users.count_documents({"role": "admin", "env": {"$in": ["preview", None]}}) == 1
        r = requests.patch(f"{API}/users/{users['admin']['id']}/role", json={"role": "member"}, headers=H(users["admin_tok"]))
        assert r.status_code == 409

    def test_invalid_role_403(self, users):
        r = requests.patch(f"{API}/users/{users['member']['id']}/role", json={"role": "god"}, headers=H(users["admin_tok"]))
        assert r.status_code == 403

    def test_promote_then_demote_member(self, users, db):
        r = requests.patch(f"{API}/users/{users['member']['id']}/role", json={"role": "admin"}, headers=H(users["admin_tok"]))
        assert r.status_code == 200 and r.json()["role"] == "admin"
        assert requests.get(API + "/admin/leads", headers=H(users["member_tok"])).status_code == 200
        db.users.update_one({"user_id": users["member"]["id"]}, {"$set": {"role": "member"}})  # demoted in DB
        assert requests.get(API + "/admin/leads", headers=H(users["member_tok"])).status_code == 403

    def test_unknown_role_and_other_env(self, users, db):
        uid_unknown, uid_other = f"TEST_unk_{uuid.uuid4().hex[:6]}", f"TEST_oth_{uuid.uuid4().hex[:6]}"
        db.users.insert_one({"user_id": uid_unknown, "role": "wizard", "env": "preview", "email": "TEST_unk@example.com"})
        db.users.insert_one({"user_id": uid_other, "role": "admin", "env": "other", "email": "TEST_oth@example.com"})
        try:
            d = requests.get(API + "/users", headers=H(users["admin_tok"])).json()
            byid = {u["user_id"]: u for u in d["users"]}
            assert byid[uid_unknown]["role"] == "member"
            assert uid_other not in byid
            r = requests.patch(f"{API}/users/{uid_other}/role", json={"role": "member"}, headers=H(users["admin_tok"]))
            assert r.status_code == 404
            # other-env admin does not count: demoting the only preview admin still 409
            r = requests.patch(f"{API}/users/{users['admin']['id']}/role", json={"role": "member"}, headers=H(users["admin_tok"]))
            assert r.status_code == 409
        finally:
            db.users.delete_one({"user_id": uid_unknown})
            db.users.delete_one({"user_id": uid_other})

    def test_stats(self, users):
        for d in (7, 30, 365, 9999):
            r = requests.get(f"{API}/admin/stats?days={d}", headers=H(users["admin_tok"]))
            assert r.status_code == 200
            j = r.json()
            assert j["days"] == min(d, 365)
            for k in ("visitors", "pageviews", "leads", "bookings", "daily", "pages", "referrers", "locales", "devices"):
                assert k in j


# ---- Analytics / public config ----
class TestAnalytics:
    def test_public_config(self):
        r = requests.get(API + "/config/public")
        assert r.status_code == 200 and r.json() == {"ga_measurement_id": None}

    def test_pageview_recorded_and_excluded(self, db):
        sid = "TESTsid" + uuid.uuid4().hex[:10]
        for p in ("/services", "/admin", "/sign-in/x", "/booking/manage/abc"):
            r = requests.post(API + "/analytics/pageview", json={"path": p, "sid": sid, "locale": "it", "w": 1920})
            assert r.status_code == 204
        docs = list(db.pageviews.find({"sid": sid}, {"_id": 0}))
        assert [d["path"] for d in docs] == ["/services"] and docs[0]["device"] == "desktop"
        db.pageviews.delete_many({"sid": sid})

    def test_pageview_validation(self):
        assert requests.post(API + "/analytics/pageview", json={"path": "/x", "sid": "short"}).status_code == 422


# ---- Booking manage (uses delivered@resend.dev; 1 booking => 2+1 emails) ----
class TestBookingManage:
    def test_manage_flow(self, db, users):
        days = requests.get(API + "/booking/days?count=30").json()["days"]
        day = days[-1]
        slots = requests.get(f"{API}/booking/slots?date={day}").json()["slots"]
        assert len(slots) >= 2
        start, new_start = slots[-1], slots[-2]
        r = requests.post(API + "/booking", json={"name": "TEST_Manage Bot", "email": "delivered@resend.dev",
                                                  "locale": "fr", "start": start, "elapsed_ms": 5000,
                                                  "to": "evil@example.com", "html": "<b>x</b>", "subject": "hi"})
        assert r.status_code == 201, r.text
        bid = r.json()["id"]
        print("CREATED_BOOKING_ID", bid)
        try:
            doc = db.bookings.find_one({"id": bid})
            assert doc["status"] == "active" and doc["email"] == "delivered@resend.dev"
            tok = doc["manage_token"]
            assert len(tok) >= 24
            ab = requests.get(API + "/admin/bookings", headers=H(users["admin_tok"])).json()
            mine = [b for b in ab if b["id"] == bid]
            assert mine and "manage_token" not in mine[0] and "_id" not in mine[0]

            g = requests.get(f"{API}/booking/manage/{tok}")
            assert g.status_code == 200
            assert set(g.json()) >= {"name", "start", "end", "status"} and g.json()["start"] == start
            assert "email" not in g.json()
            assert requests.get(f"{API}/booking/manage/badtoken123").status_code == 404
            assert start not in requests.get(f"{API}/booking/slots?date={day}").json()["slots"]

            # invalid reschedule slot -> 422 (no email)
            bad = (datetime.fromisoformat(start.replace("Z", "+00:00")) + timedelta(minutes=7)).isoformat()
            assert requests.post(f"{API}/booking/manage/{tok}/reschedule", json={"start": bad}).status_code == 422

            # cancel -> slot free, reschedule after cancel 409
            c = requests.post(f"{API}/booking/manage/{tok}/cancel")
            assert c.status_code == 200 and c.json()["status"] == "cancelled"
            assert db.bookings.find_one({"id": bid})["status"] == "cancelled"
            assert start in requests.get(f"{API}/booking/slots?date={day}").json()["slots"]
            rr = requests.post(f"{API}/booking/manage/{tok}/reschedule", json={"start": new_start})
            assert rr.status_code == 409
            assert requests.post(f"{API}/booking/manage/{tok}/cancel").status_code == 200  # idempotent
        finally:
            db.bookings.delete_one({"id": bid})
