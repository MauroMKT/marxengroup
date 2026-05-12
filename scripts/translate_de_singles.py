"""Translate German strings individually (not batched) to bypass JSON-formatting
issues that occurred on one batch."""
import asyncio
import json
import sys
from pathlib import Path
sys.path.insert(0, '/app/scripts')
from translate_content import (
    SHORT_PAIR_RX, js_unescape, OVERLAY_PATH, LOCALE_NAMES, EMERGENT_KEY,
    MODEL_PROVIDER, MODEL_NAME,
)
from emergentintegrations.llm.chat import LlmChat, UserMessage

PAGES_DIR = Path("/app/frontend/src/pages")
COMPONENTS_DIR = Path("/app/frontend/src/components")

def collect():
    out = set()
    for d in (PAGES_DIR, COMPONENTS_DIR):
        for p in d.glob("*.js"):
            text = p.read_text(encoding="utf-8")
            for m in SHORT_PAIR_RX.finditer(text):
                it = js_unescape(m.group(1)).strip()
                if it and len(it) < 800:
                    out.add(it)
    return sorted(out)

async def translate_one(it_text, locale):
    chat = LlmChat(
        api_key=EMERGENT_KEY,
        session_id=f"trans-single-{locale}",
        system_message=(
            f"Translate the Italian text into {LOCALE_NAMES[locale]}. Output ONLY the "
            f"translation text, no JSON, no quotes, no commentary. Preserve "
            f"proper nouns and brand names. Tone: editorial, professional, confident."
        ),
    ).with_model(MODEL_PROVIDER, MODEL_NAME)
    for attempt in range(3):
        try:
            resp = await chat.send_message(UserMessage(text=it_text))
            r = (resp or "").strip().strip('"').strip()
            if r:
                return r
        except Exception as e:
            print(f"  ! err {e}")
        await asyncio.sleep(1)
    return ""

async def main():
    overlay = json.loads(OVERLAY_PATH.read_text(encoding="utf-8"))
    all_it = collect()
    loc = "de"
    overlay.setdefault(loc, {})
    todo = [s for s in all_it if s not in overlay[loc] or not overlay[loc][s]]
    print(f"DE single mode — {len(todo)} strings")
    for i, s in enumerate(todo, 1):
        tr = await translate_one(s, loc)
        if tr:
            overlay[loc][s] = tr
        OVERLAY_PATH.write_text(json.dumps(overlay, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"  {i}/{len(todo)} :: {s[:50]}... → {tr[:50]}")
    print("DONE.")

asyncio.run(main())
