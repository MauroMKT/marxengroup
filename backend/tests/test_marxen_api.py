"""Marxen Group backend API tests"""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://f95fd691-05b2-4633-afb0-184e7ab86fc2.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="session")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
class TestHealth:
    def test_health_ok(self, client):
        r = client.get(f"{API}/health", timeout=20)
        assert r.status_code == 200
        data = r.json()
        assert data["status"] == "ok"
        assert data["service"] == "marxen-api"
        assert "time" in data

    def test_root(self, client):
        r = client.get(f"{API}/", timeout=20)
        assert r.status_code == 200
        assert r.json()["status"] == "ok"


# ---------- Leads ----------
class TestLeads:
    def test_create_lead_minimal(self, client):
        payload = {
            "name": "TEST_User",
            "email": "test_user@example.com",
            "message": "Hello, I'd like to know more about Marxen.",
        }
        r = client.post(f"{API}/leads", json=payload, timeout=20)
        assert r.status_code == 201, r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert data["name"] == "TEST_User"
        assert data["email"] == "test_user@example.com"
        assert data["message"] == payload["message"]
        assert data["locale"] == "it"
        assert "created_at" in data
        # No mongo _id leak
        assert "_id" not in data

    def test_create_lead_full_fields(self, client):
        payload = {
            "name": "TEST_Marco Rossi",
            "email": "TEST_Marco@MarxenTest.com",
            "company": "TEST Marxen Spa",
            "phone": "+39 333 1234567",
            "interest": "marketing-digital",
            "message": "Vorrei maggiori informazioni sui servizi di marketing digitale.",
            "locale": "EN",
        }
        r = client.post(f"{API}/leads", json=payload, timeout=20)
        assert r.status_code == 201, r.text
        data = r.json()
        assert data["company"] == "TEST Marxen Spa"
        assert data["phone"] == "+39 333 1234567"
        assert data["interest"] == "marketing-digital"
        # email lowercased
        assert data["email"] == "test_marco@marxentest.com"
        # locale lowercased
        assert data["locale"] == "en"

    def test_create_lead_invalid_email(self, client):
        payload = {"name": "TEST_X", "email": "not-an-email", "message": "Some message here"}
        r = client.post(f"{API}/leads", json=payload, timeout=20)
        assert r.status_code == 422

    def test_create_lead_short_name(self, client):
        payload = {"name": "A", "email": "a@b.com", "message": "Hello there"}
        r = client.post(f"{API}/leads", json=payload, timeout=20)
        assert r.status_code == 422

    def test_create_lead_short_message(self, client):
        payload = {"name": "Bob", "email": "b@b.com", "message": "hi"}
        r = client.post(f"{API}/leads", json=payload, timeout=20)
        assert r.status_code == 422

    def test_list_leads_sorted_desc(self, client):
        # Create two more to ensure order
        first = client.post(f"{API}/leads", json={
            "name": "TEST_First", "email": "first@test.com", "message": "first lead message"
        }, timeout=20)
        assert first.status_code == 201
        second = client.post(f"{API}/leads", json={
            "name": "TEST_Second", "email": "second@test.com", "message": "second lead message"
        }, timeout=20)
        assert second.status_code == 201

        r = client.get(f"{API}/leads", timeout=20)
        assert r.status_code == 200
        leads = r.json()
        assert isinstance(leads, list)
        assert len(leads) >= 2
        # Verify sort desc by created_at
        timestamps = [l["created_at"] for l in leads]
        assert timestamps == sorted(timestamps, reverse=True)
        # Most recent should be 'second@test.com'
        assert leads[0]["email"] == "second@test.com"
        # Ensure no _id leak
        for l in leads:
            assert "_id" not in l

    def test_list_leads_limit_validation(self, client):
        r = client.get(f"{API}/leads?limit=0", timeout=20)
        assert r.status_code == 400
        r2 = client.get(f"{API}/leads?limit=600", timeout=20)
        assert r2.status_code == 400
