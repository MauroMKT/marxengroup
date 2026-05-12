"""Re-scan pages/*.js for { it: '...', en: '...' } pairs and translate any new
IT strings not yet in the i18n overlay."""
import asyncio
import json
import re
import sys
from pathlib import Path
sys.path.insert(0, '/app/scripts')
from translate_content import (
    SHORT_PAIR_RX, js_unescape, translate_short_batch,
    OVERLAY_PATH, TARGET_LOCALES,
)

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

async def main():
    overlay = json.loads(OVERLAY_PATH.read_text(encoding="utf-8"))
    all_it = collect()
    print(f"Found {len(all_it)} unique IT strings across pages/components")
    BATCH = 10
    for loc in TARGET_LOCALES:
        overlay.setdefault(loc, {})
        todo = [s for s in all_it if s not in overlay[loc] or not overlay[loc][s]]
        if not todo:
            print(f"[{loc}] up to date")
            continue
        print(f"[{loc}] {len(todo)} new strings")
        for i in range(0, len(todo), BATCH):
            batch = todo[i:i + BATCH]
            trs = await translate_short_batch(batch, loc)
            for src, tr in zip(batch, trs):
                if tr:
                    overlay[loc][src] = tr
            OVERLAY_PATH.write_text(json.dumps(overlay, ensure_ascii=False, indent=2), encoding="utf-8")
            print(f"  [{loc}] {min(i+BATCH,len(todo))}/{len(todo)}")
    print("DONE.")

asyncio.run(main())
