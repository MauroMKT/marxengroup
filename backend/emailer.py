import logging
import os
from html import escape

import httpx
from fastapi import HTTPException

from email_guard import _assert_safe_email

logger = logging.getLogger(__name__)
EMAIL_BASE = (os.environ.get("INTEGRATION_PROXY_URL") or "").strip() or "https://integrations.emergentagent.com"
EMAIL_FROM_NAME = "Marxen Group"
EMAIL_REPLY_TO = None
BILLING_CODES = ("insufficient_credits", "integration_disabled", "daily_limit_reached")


async def _send_resend(key: str, to: list[str], subject: str, html: str, idempotency_key: str | None) -> str:
    headers = {"Authorization": f"Bearer {key}"}
    if idempotency_key:
        headers["Idempotency-Key"] = idempotency_key[:256]
    payload = {"from": os.environ["EMAIL_FROM"], "to": to, "subject": subject, "html": html}
    async with httpx.AsyncClient(timeout=30) as client:
        resp = await client.post("https://api.resend.com/emails", headers=headers, json=payload)
    if resp.status_code in (200, 202):
        return resp.json().get("id", "")
    logger.error("Resend send failed: %s %s", resp.status_code, resp.text[:200])
    raise HTTPException(429 if resp.status_code == 429 else 502, "Failed to send email")


async def send_email(*, to: list[str], subject: str, html: str, idempotency_key: str | None = None) -> str:
    _assert_safe_email(subject, html)
    own_key = os.environ.get("RESEND_API_KEY")
    if own_key:
        return await _send_resend(own_key, to, subject, html, idempotency_key)
    key = os.environ.get("EMERGENT_EMAIL_KEY")
    if not key:
        raise HTTPException(503, "Email is not configured yet")
    payload = {"to": to, "subject": subject, "html": html, "from_name": EMAIL_FROM_NAME}
    if EMAIL_REPLY_TO:
        payload["contact_email"] = EMAIL_REPLY_TO
    if idempotency_key:
        payload["idempotency_key"] = idempotency_key
    async with httpx.AsyncClient(timeout=30) as client:
        resp = await client.post(f"{EMAIL_BASE.rstrip('/')}/api/v1/email/send",
                                 headers={"X-Email-Key": key}, json=payload)
    if resp.status_code == 202:
        return resp.json().get("id", "")
    try:
        err = resp.json()
    except ValueError:
        err = {}
    if err.get("code") in BILLING_CODES:
        logger.warning("Email paused: %s: %s", err.get("code"), err.get("message", ""))
        raise HTTPException(503, "Email is temporarily unavailable")
    if resp.status_code == 422:
        logger.warning("Email rejected: %s", err.get("error") or resp.text[:200])
        raise HTTPException(422, "This email could not be sent")
    if resp.status_code == 429:
        raise HTTPException(429, "Too many emails, try again in a few minutes")
    logger.error("Email send failed: %s %s", resp.status_code, resp.text[:200])
    raise HTTPException(502, "Failed to send email")


def _row(label: str, value) -> str:
    v = escape(str(value)) if value else "—"
    return (f'<tr><td style="padding:8px 0;color:#7a8597;font-size:12px;text-transform:uppercase;'
            f'letter-spacing:2px;width:150px;vertical-align:top">{escape(label)}</td>'
            f'<td style="padding:8px 0;color:#0a1f44;font-size:15px">{v}</td></tr>')


def lead_notification_html(lead: dict, priority: bool = False) -> str:
    quiz = lead.get("quiz") or {}
    quiz_rows = ""
    if quiz:
        quiz_rows = (_row("Questionario ISO", quiz.get("standard"))
                     + _row("Punteggio", f'{quiz.get("score")}% · {quiz.get("level", "")}'))
    message = escape(lead.get("message") or "").replace("\n", "<br>")
    email = escape(lead["email"])
    head_bg = "#9a1b1b" if priority else "#0a1f44"
    head = "MARXEN GROUP · PRIORITÀ" if priority else "MARXEN GROUP"
    kicker = "Richiesta prioritaria · Marketing immobiliare (pagina riservata)" if priority else "Nuovo contatto dal sito"
    reply_btn = (f'<a href="mailto:{email}" style="display:inline-block;margin-top:24px;background:#9a1b1b;color:#ffffff;'
                 'padding:12px 22px;text-decoration:none;font-size:14px;font-weight:bold">Rispondi subito</a>') if priority else ""
    return (
        '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:24px 0">'
        '<tr><td align="center"><table role="presentation" width="600" cellpadding="0" cellspacing="0" '
        'style="background:#ffffff;font-family:Arial,sans-serif">'
        f'<tr><td style="background:{head_bg};padding:24px 32px;color:#ffffff;font-size:13px;letter-spacing:4px">{head}</td></tr>'
        '<tr><td style="padding:32px">'
        f'<p style="margin:0 0 4px;color:#7a8597;font-size:12px;letter-spacing:2px;text-transform:uppercase">{kicker}</p>'
        f'<h1 style="margin:0 0 24px;color:#0a1f44;font-size:24px">{escape(lead["name"])}</h1>'
        '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">'
        + _row("Email", None).replace("—", f'<a href="mailto:{email}" style="color:#0a1f44">{email}</a>')
        + _row("Azienda", lead.get("company"))
        + _row("Telefono", lead.get("phone"))
        + _row("Interesse", lead.get("interest"))
        + _row("Lingua", (lead.get("locale") or "").upper())
        + quiz_rows
        + '</table>'
        f'<div style="margin-top:24px;padding:20px;background:#f3f4f6;color:#0a1f44;font-size:15px;line-height:1.6">{message}</div>'
        + reply_btn +
        '</td></tr>'
        '<tr><td style="padding:16px 32px;color:#7a8597;font-size:12px;border-top:1px solid #e5e7eb">'
        'Notifica automatica inviata da Marxen Group per ogni richiesta ricevuta dal modulo del sito.'
        '</td></tr></table></td></tr></table>'
    )
