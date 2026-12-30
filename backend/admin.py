import os
from datetime import datetime, timedelta, timezone
from typing import Optional

import requests
from fastapi import APIRouter, Depends, HTTPException, Request
from pydantic import BaseModel, Field
from pymongo import ReturnDocument
from pymongo.errors import DuplicateKeyError
from starlette.concurrency import run_in_threadpool
import time
from collections import deque

from clerk_auth import require_user

ROLES = ["admin", "member"]
DEFAULT_ROLE = "member"
RETIRED_ROLES = {}
RANK = {r: len(ROLES) - i for i, r in enumerate(ROLES)}

ENV = "live" if os.environ.get("CLERK_PUBLISHABLE_KEY", "").startswith("pk_live_") else "preview"
IN_ENV = {"env": {"$in": [ENV, None]}}


def effective_role(role) -> str:
    role = RETIRED_ROLES.get(role, role)
    return role if role in ROLES else DEFAULT_ROLE


def _clerk_user(user_id: str) -> dict:
    r = requests.get(f"https://api.clerk.com/v1/users/{user_id}", timeout=10,
                     headers={"Authorization": f"Bearer {os.environ['CLERK_SECRET_KEY']}", "User-Agent": "emergent-app"})
    r.raise_for_status()
    return r.json()


def _primary_email(u: dict) -> str:
    for e in u.get("email_addresses", []):
        if e.get("id") == u.get("primary_email_address_id"):
            return e["email_address"].lower()
    return (u.get("email_addresses") or [{}])[0].get("email_address", "").lower()


def build_admin_router(db) -> APIRouter:
    router = APIRouter(prefix="/api")

    async def current_member(user: dict = Depends(require_user)) -> dict:
        uid = user["user_id"]
        member = await db.users.find_one({"user_id": uid}, {"_id": 0})
        if member is None or not member.get("role"):
            try:
                cu = await run_in_threadpool(_clerk_user, uid)
            except requests.RequestException:
                raise HTTPException(status_code=503, detail="Auth service unavailable, retry")
            admins = {e.strip().lower() for e in os.environ.get("ADMIN_EMAIL", "").split(",") if e.strip()}
            is_admin = any(e["email_address"].lower() in admins and (e.get("verification") or {}).get("status") == "verified"
                           for e in cu.get("email_addresses", []))
            role = "admin" if is_admin else DEFAULT_ROLE
            info = {"email": _primary_email(cu), "name": " ".join(filter(None, [cu.get("first_name"), cu.get("last_name")]))}
            await db.users.update_one({"user_id": uid, "role": {"$in": [None, ""]}}, {"$set": {"role": role, **info}})
            try:
                member = await db.users.find_one_and_update(
                    {"user_id": uid}, {"$setOnInsert": {"user_id": uid, "role": role, **info,
                                                        "created_at": datetime.now(timezone.utc).isoformat()}},
                    upsert=True, projection={"_id": 0}, return_document=ReturnDocument.AFTER)
            except DuplicateKeyError:
                member = await db.users.find_one({"user_id": uid}, {"_id": 0})
        if member.get("env") != ENV:
            await db.users.update_one({"user_id": uid}, {"$set": {"env": ENV}})
        return {**member, "env": ENV, "role": effective_role(member["role"])}

    def require_role(*roles: str):
        async def check(member: dict = Depends(current_member)) -> dict:
            if member["role"] not in roles:
                raise HTTPException(status_code=403, detail="Not allowed")
            return member
        return check

    admin_only = require_role("admin")

    @router.get("/me")
    async def me(member: dict = Depends(current_member)):
        return {"user_id": member["user_id"], "email": member.get("email"), "role": member["role"]}

    @router.get("/users")
    async def list_users(admin: dict = Depends(admin_only)):
        people = await db.users.find(IN_ENV, {"_id": 0}).to_list(1000)
        return {"roles": [r for r in ROLES if RANK[r] <= RANK[admin["role"]]],
                "users": [{**p, "role": effective_role(p.get("role"))} for p in people]}

    class RoleIn(BaseModel):
        role: str

    @router.patch("/users/{user_id}/role")
    async def set_role(user_id: str, body: RoleIn, admin: dict = Depends(admin_only)):
        if body.role not in ROLES or RANK[body.role] > RANK[admin["role"]]:
            raise HTTPException(status_code=403, detail="Not allowed")
        target = await db.users.find_one({"user_id": user_id, **IN_ENV}, {"_id": 0})
        if target is None:
            raise HTTPException(status_code=404, detail="Not found")
        if (effective_role(target.get("role")) == "admin" and body.role != "admin"
                and await db.users.count_documents({"role": "admin", **IN_ENV}) <= 1):
            raise HTTPException(status_code=409, detail="Keep at least one admin")
        await db.users.update_one({"user_id": user_id}, {"$set": {"role": body.role}})
        return {"user_id": user_id, "role": body.role}

    @router.get("/admin/leads")
    async def admin_leads(admin: dict = Depends(admin_only)):
        return await db.leads.find({}, {"_id": 0, "ip": 0}).sort("created_at", -1).to_list(5000)

    @router.get("/admin/bookings")
    async def admin_bookings(admin: dict = Depends(admin_only)):
        return await db.bookings.find({}, {"_id": 0, "manage_token": 0}).sort("start", -1).to_list(5000)

    @router.get("/admin/stats")
    async def admin_stats(days: int = 30, admin: dict = Depends(admin_only)):
        days = max(1, min(days, 365))
        since = (datetime.now(timezone.utc) - timedelta(days=days)).isoformat()
        match = {"$match": {"ts": {"$gte": since}}}

        async def group(field, limit=10):
            rows = await db.pageviews.aggregate([match, {"$group": {"_id": f"${field}", "n": {"$sum": 1}}},
                                                 {"$sort": {"n": -1}}, {"$limit": limit}]).to_list(limit)
            return [{"key": r["_id"] or "—", "count": r["n"]} for r in rows]

        daily = await db.pageviews.aggregate([match, {"$group": {"_id": {"$substr": ["$ts", 0, 10]}, "n": {"$sum": 1},
                                                                 "s": {"$addToSet": "$sid"}}}, {"$sort": {"_id": 1}}]).to_list(400)
        total = await db.pageviews.count_documents({"ts": {"$gte": since}})
        sessions = len(await db.pageviews.distinct("sid", {"ts": {"$gte": since}}))
        return {
            "days": days, "pageviews": total, "visitors": sessions,
            "daily": [{"date": d["_id"], "pageviews": d["n"], "visitors": len(d["s"])} for d in daily],
            "pages": await group("path"), "referrers": await group("ref"),
            "locales": await group("locale"), "devices": await group("device"),
            "leads": await db.leads.count_documents({"created_at": {"$gte": since}}),
            "bookings": await db.bookings.count_documents({"created_at": {"$gte": since}, "status": {"$ne": "cancelled"}}),
        }

    class PageView(BaseModel):
        path: str = Field(max_length=300)
        ref: Optional[str] = Field(default=None, max_length=200)
        locale: Optional[str] = Field(default=None, max_length=8)
        sid: str = Field(min_length=8, max_length=64)
        w: Optional[int] = Field(default=None, ge=0, le=10000)

    buckets: dict = {}

    @router.post("/analytics/pageview", status_code=204)
    async def pageview(pv: PageView, request: Request):
        now = time.monotonic()
        b = buckets.setdefault(pv.sid, deque())
        while b and b[0] < now - 3600:
            b.popleft()
        if len(b) >= 200 or len(buckets) > 50000:
            return
        b.append(now)
        if pv.path.startswith(("/admin", "/sign-", "/booking/manage")):
            return
        device = "mobile" if (pv.w or 0) < 768 else "tablet" if (pv.w or 0) < 1200 else "desktop"
        await db.pageviews.insert_one({
            "path": pv.path.split("?")[0], "ref": pv.ref, "locale": pv.locale, "sid": pv.sid,
            "device": device, "ts": datetime.now(timezone.utc).isoformat(),
        })

    @router.get("/config/public")
    async def public_config():
        return {"ga_measurement_id": os.environ.get("GA_MEASUREMENT_ID") or None}

    return router
