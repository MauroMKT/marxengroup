"""Replace all Tbilisi references with Batumi across the existing translation
artifacts so they remain coherent with the new IT source text.

- i18n_overlay.json: keys (IT) AND values (per-locale spellings)
- public/blog_bodies/{locale}.json: keys (slug rename) AND content
"""
import json
from pathlib import Path

# (search, replace) — applied to both keys and string values in JSON.
# IT/EN spellings (latin "Tbilisi") cover most cases; locale-specific spellings
# need their corresponding Batumi rendering.
PAIRS = [
    # Slug rename (must run first; affects keys in blog_bodies JSON)
    ("mercato-immobiliare-tbilisi-2026", "mercato-immobiliare-batumi-2026"),
    # Tbilisi neighborhoods → Batumi-style references (kept in body text only)
    ("Mtatsminda Residences", "Batumi Boulevard Residences"),
    ("quartiere Vake", "Riviera del Mar Nero"),
    ("Vake quartiere", "Riviera del Mar Nero"),
    ("quartier Vake", "Riviera de la mer Noire"),
    ("barrio Vake", "Riviera del Mar Negro"),
    ("Stadtteil Vake", "Schwarzmeer-Riviera"),
    ("bairro Vake", "Riviera do Mar Negro"),
    ("район Ваке", "Черноморская Ривьера"),
    ("瓦克区", "黑海里维埃拉"),
    ("حي فاكي", "ريفييرا البحر الأسود"),
    # Standalone "Vake" left over → Black Sea Riviera (in any language)
    # We'll handle as last fallback below.
    # City name swaps — Italian/English latin script
    ("Tbilisi", "Batumi"),
    # French spellings
    ("Tbilissi", "Batoumi"),
    # Spanish/German Spanish-old spelling
    ("Tiflis", "Batumi"),
    # Russian
    ("Тбилиси", "Батуми"),
    # Chinese
    ("第比利斯", "巴统"),
    # Arabic
    ("تبليسي", "باتومي"),
]

FILES = [
    Path("/app/frontend/src/data/i18n_overlay.json"),
    *(Path("/app/frontend/public/blog_bodies").glob("*.json")),
]


def transform(value):
    if isinstance(value, str):
        for src, dst in PAIRS:
            value = value.replace(src, dst)
        return value
    if isinstance(value, dict):
        return {transform(k): transform(v) for k, v in value.items()}
    if isinstance(value, list):
        return [transform(x) for x in value]
    return value


for p in FILES:
    data = json.loads(p.read_text(encoding="utf-8"))
    new = transform(data)
    p.write_text(json.dumps(new, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Rewrote {p}")
print("DONE.")
