"""Translate 3 new UI strings and append them to the overlay."""
import asyncio
import json
import sys
sys.path.insert(0, '/app/scripts')
from translate_content import translate_short_batch, OVERLAY_PATH, TARGET_LOCALES

NEW_STRINGS = [
    "Campi obbligatori",
    "Vuoi parlarne con un nostro partner?",
    "Approfondisci l'area",
]

async def main():
    overlay = json.loads(OVERLAY_PATH.read_text(encoding="utf-8"))
    for loc in TARGET_LOCALES:
        overlay.setdefault(loc, {})
        todo = [s for s in NEW_STRINGS if s not in overlay[loc]]
        if not todo:
            print(f"[{loc}] up to date")
            continue
        trans = await translate_short_batch(todo, loc)
        for src, tr in zip(todo, trans):
            if tr:
                overlay[loc][src] = tr
        print(f"[{loc}] translated {len(todo)}: {trans}")
    OVERLAY_PATH.write_text(json.dumps(overlay, ensure_ascii=False, indent=2), encoding="utf-8")
    print("Saved overlay.")

asyncio.run(main())
