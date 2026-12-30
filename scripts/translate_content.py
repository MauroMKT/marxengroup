"""
Marxen Group — content translation pipeline.

Reads /app/frontend/src/data/{services,cases,blog}.js, extracts every
  { it: '...', en: '...' } pair  (short strings)
and every  bodyIt: `...`         (long blog markdown bodies)

Translates IT → ES, FR, DE, PT, RU, ZH, AR via Claude Sonnet 4.5 (Emergent
Universal Key), then writes:

  /app/frontend/src/data/i18n_overlay.json
     { "<locale>": { "<it_text>": "<translated>", ... }, ... }

  /app/frontend/public/blog_bodies/<locale>.json
     { "<slug>": "<translated markdown body>", ... }

Idempotent: skips strings already present in the existing overlay/body files,
so re-running the script only translates new content.
"""
import asyncio
import json
import os
import re
import sys
from pathlib import Path

from dotenv import load_dotenv

load_dotenv("/app/backend/.env")

from emergentintegrations.llm.chat import LlmChat, UserMessage  # noqa: E402

EMERGENT_KEY = os.environ["EMERGENT_LLM_KEY"]
MODEL_PROVIDER = "anthropic"
MODEL_NAME = "claude-sonnet-5-5"

TARGET_LOCALES = ["es", "fr", "de", "pt", "ru", "zh", "ar"]
LOCALE_NAMES = {
    "es": "Spanish (Castilian)",
    "fr": "French (France)",
    "de": "German (Germany)",
    "pt": "Portuguese (Portugal)",
    "ru": "Russian",
    "zh": "Simplified Chinese",
    "ar": "Modern Standard Arabic",
}

DATA_DIR = Path("/app/frontend/src/data")
OVERLAY_PATH = DATA_DIR / "i18n_overlay.json"
BODIES_DIR = Path("/app/frontend/public/blog_bodies")
BODIES_DIR.mkdir(parents=True, exist_ok=True)


# ---------------------- JS string literal handling ----------------------

# Matches  it: '....' , en: '....'  (single-quoted, with \' escapes), tolerates
# multi-line formatting and trailing commas.
SHORT_PAIR_RX = re.compile(
    r"""it:\s*'((?:\\.|[^'\\])*)'\s*,\s*\n?\s*en:\s*'((?:\\.|[^'\\])*)'""",
    re.MULTILINE,
)
# bodyIt: `...`
BODY_RX = re.compile(r"body(It|En):\s*`((?:[^`\\]|\\.)*)`", re.MULTILINE | re.DOTALL)
# slug declaration to associate bodies to posts
SLUG_RX = re.compile(r"slug:\s*'([^']+)'")


def js_unescape(s: str) -> str:
    """Convert a JS single-quoted string body into the raw text."""
    out = []
    i = 0
    while i < len(s):
        c = s[i]
        if c == "\\" and i + 1 < len(s):
            nxt = s[i + 1]
            if nxt == "n":
                out.append("\n")
            elif nxt == "t":
                out.append("\t")
            elif nxt == "r":
                out.append("\r")
            elif nxt in ("'", '"', "\\", "`"):
                out.append(nxt)
            else:
                out.append(nxt)
            i += 2
        else:
            out.append(c)
            i += 1
    return "".join(out)


def extract_short_pairs(text: str):
    """Return list of (it_unescaped, en_unescaped) pairs."""
    out = []
    for m in SHORT_PAIR_RX.finditer(text):
        it_raw, en_raw = m.group(1), m.group(2)
        out.append((js_unescape(it_raw), js_unescape(en_raw)))
    return out


def extract_blog_bodies(blog_js: str):
    """Return list of dicts { slug, body_it, body_en }."""
    posts = []
    # Find each post block by walking through occurrences of "post({"
    chunks = blog_js.split("post({")
    for chunk in chunks[1:]:
        slug_m = SLUG_RX.search(chunk)
        if not slug_m:
            continue
        slug = slug_m.group(1)
        body_it = None
        body_en = None
        for bm in BODY_RX.finditer(chunk):
            lang = bm.group(1)
            txt = js_unescape(bm.group(2))
            if lang == "It":
                body_it = txt
            elif lang == "En":
                body_en = txt
        if body_it:
            posts.append({"slug": slug, "body_it": body_it, "body_en": body_en})
    return posts


# ---------------------- LLM translation ----------------------

SHORT_SYS = (
    "You are a professional editorial translator for an international "
    "consulting firm (Marxen Group: marketing, business development, real "
    "estate). Translate the given Italian text into {LANG} with editorial, "
    "professional, confident tone. Preserve proper nouns and brand names. "
    "Output ONLY a single JSON object: {{\"out\":[\"...\", \"...\", ...]}} "
    "with the translations in the same order as the input list. No markdown "
    "fences, no commentary."
)

BODY_SYS = (
    "You are a professional editorial translator for the Marxen Group blog "
    "(marketing, business development, real estate, security). Translate the "
    "Italian markdown article into {LANG}, preserving ALL formatting exactly: "
    "## h2, ### h3, --- dividers, > quotes, - bullets, **bold**, *italic*, "
    "`code`, blank lines between paragraphs. Translate prose only; keep "
    "proper nouns, brand names, regulatory acronyms (NIS2, GDPR, RICS, etc.) "
    "unchanged. Output ONLY the translated markdown, no preface."
)


async def translate_short_batch(it_texts, locale, max_retries=2):
    """Translate a batch of short IT strings → locale. Returns list[str]."""
    chat = LlmChat(
        api_key=EMERGENT_KEY,
        session_id=f"trans-short-{locale}",
        system_message=SHORT_SYS.format(LANG=LOCALE_NAMES[locale]),
    ).with_model(MODEL_PROVIDER, MODEL_NAME)

    payload = json.dumps({"in": it_texts}, ensure_ascii=False)
    msg = UserMessage(text=f"Translate this list. Input JSON:\n{payload}")

    for attempt in range(max_retries + 1):
        try:
            resp = await chat.send_message(msg)
            # Try to parse JSON. Some models add stray text — strip braces.
            text = resp.strip()
            # Find the first { and last }
            start = text.find("{")
            end = text.rfind("}")
            if start >= 0 and end > start:
                text = text[start:end + 1]
            data = json.loads(text)
            out = data.get("out") or data.get("translations") or []
            if len(out) == len(it_texts):
                return [str(x) for x in out]
            print(
                f"  ! batch length mismatch (got {len(out)}, want {len(it_texts)}) "
                f"locale={locale} attempt={attempt}"
            )
        except Exception as e:
            print(f"  ! short batch error locale={locale} attempt={attempt}: {e}")
        await asyncio.sleep(1.5)
    # If still failing, return empty strings (caller will retry next run)
    return [""] * len(it_texts)


async def translate_body(it_body, locale, max_retries=2):
    chat = LlmChat(
        api_key=EMERGENT_KEY,
        session_id=f"trans-body-{locale}",
        system_message=BODY_SYS.format(LANG=LOCALE_NAMES[locale]),
    ).with_model(MODEL_PROVIDER, MODEL_NAME)

    msg = UserMessage(text=it_body)
    for attempt in range(max_retries + 1):
        try:
            resp = await chat.send_message(msg)
            if resp and len(resp.strip()) > 100:
                return resp.strip()
            print(f"  ! body too short locale={locale} attempt={attempt}")
        except Exception as e:
            print(f"  ! body error locale={locale} attempt={attempt}: {e}")
        await asyncio.sleep(2)
    return ""


# ---------------------- Orchestration ----------------------

async def run():
    files = ["services.js", "cases.js", "blog.js", "isoQuiz.js", "serviceDetails.js", "legal.js", "extras.js", "home.js", "realEstate.js", "serviceDeep.js", "../pages/HomePage.js", "../pages/AboutPage.js", "../pages/ContactPage.js", "../pages/CaseDetailPage.js", "../pages/ServiceDetailPage.js", "../pages/BlogDetailPage.js"]
    all_short_it = set()
    for f in files:
        text = (DATA_DIR / f).read_text(encoding="utf-8")
        for it, _en in extract_short_pairs(text):
            it = it.strip()
            if it and len(it) < 800:  # bodies are long, exclude
                all_short_it.add(it)
    short_list = sorted(all_short_it)
    print(f"Found {len(short_list)} unique short IT strings")

    # Load existing overlay (idempotent re-run)
    overlay = {}
    if OVERLAY_PATH.exists():
        overlay = json.loads(OVERLAY_PATH.read_text(encoding="utf-8"))
    for loc in TARGET_LOCALES:
        overlay.setdefault(loc, {})

    # Translate short strings — batch of 10 per call
    BATCH = 10
    for loc in TARGET_LOCALES:
        todo = [s for s in short_list if s not in overlay[loc] or not overlay[loc][s]]
        print(f"[{loc}] short todo: {len(todo)}")
        for i in range(0, len(todo), BATCH):
            batch = todo[i:i + BATCH]
            translations = await translate_short_batch(batch, loc)
            for src, tr in zip(batch, translations):
                if tr:
                    overlay[loc][src] = tr
            # persist after each batch so we don't lose progress
            OVERLAY_PATH.write_text(
                json.dumps(overlay, ensure_ascii=False, indent=2), encoding="utf-8"
            )
            done = min(i + BATCH, len(todo))
            print(f"  [{loc}] {done}/{len(todo)}")

    # Blog bodies
    blog_text = (DATA_DIR / "blog.js").read_text(encoding="utf-8")
    posts = extract_blog_bodies(blog_text)
    print(f"Found {len(posts)} blog posts with IT bodies")

    for loc in TARGET_LOCALES:
        out_path = BODIES_DIR / f"{loc}.json"
        bodies = {}
        if out_path.exists():
            bodies = json.loads(out_path.read_text(encoding="utf-8"))
        todo = [p for p in posts if p["slug"] not in bodies or not bodies[p["slug"]]]
        print(f"[{loc}] body todo: {len(todo)}")
        for j, p in enumerate(todo, 1):
            tr = await translate_body(p["body_it"], loc)
            if tr:
                bodies[p["slug"]] = tr
                out_path.write_text(
                    json.dumps(bodies, ensure_ascii=False, indent=2), encoding="utf-8"
                )
            print(f"  [{loc}] body {j}/{len(todo)} :: {p['slug']}")

    print("DONE.")


if __name__ == "__main__":
    asyncio.run(run())
