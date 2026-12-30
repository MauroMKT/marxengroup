# Clerk dev-instance helpers for signed-in tests (never print the secret key)
import os
import json
import urllib.parse
import urllib.request

from dotenv import dotenv_values
from pymongo import MongoClient


def _dev_secret(name="CLERK_SECRET_KEY"):
    if os.environ.get(name):
        return os.environ[name]
    for path in ("/app/backend/.env",):
        if os.path.exists(path):
            for line in open(path):
                if line.startswith(name + "="):
                    return line.split("=", 1)[1].strip().strip('"')
    raise SystemExit(name + " is not set")


SK = _dev_secret()


def bapi(path, body=None):
    req = urllib.request.Request(
        "https://api.clerk.com/v1" + path,
        None if body is None else json.dumps(body).encode(),
        headers={"Authorization": "Bearer " + SK, "Content-Type": "application/json", "User-Agent": "emergent-test"},
    )
    return json.load(urllib.request.urlopen(req))


def test_user(name):
    email = f"{name}+clerk_test@example.com"
    found = bapi("/users?" + urllib.parse.urlencode({"email_address": email}))
    return found[0] if found else bapi("/users", {"email_address": [email], "password": "Test-pass-12345!", "skip_password_checks": True})


def token_for(user):
    session = bapi("/sessions", {"user_id": user["id"]})
    return bapi(f"/sessions/{session['id']}/tokens", {"expires_in_seconds": 600})["jwt"]


def mongo_db():
    v = dotenv_values("/app/backend/.env")
    return MongoClient(v["MONGO_URL"])[v["DB_NAME"]]
