"""Strip trailing periods (. and Chinese 。) from all visible page titles:
- translations.js: hero/manifesto/contact title_a, title_b + services/cases/blog title + success_title
- HomePage.js: localized() title literals (Tre orizzonti / Un solo metodo / Quattro passi / Un solo principio)
- i18n_overlay.json: same 4 keys + their per-locale values

Avoids touching long-form body text. Idempotent: re-running is safe.
"""
import json
import re
from pathlib import Path

TRANSLATIONS = Path("/app/frontend/src/i18n/translations.js")
HOMEPAGE = Path("/app/frontend/src/pages/HomePage.js")
OVERLAY = Path("/app/frontend/src/data/i18n_overlay.json")

# 1) Strip trailing terminal punctuation from short, title-like values in translations.js
TITLE_KEYS = ("title_a", "title_b", "title", "success_title")
# Match  KEY: 'value with possible \' escapes ending with . or 。'
PATTERNS = [
    (
        re.compile(
            r"(\b(?:" + "|".join(TITLE_KEYS) + r")\s*:\s*')((?:\\.|[^'\\])*?)([。.])(')"
        ),
        r"\1\2\4",  # drop the trailing period before the closing quote
    ),
]

text = TRANSLATIONS.read_text(encoding="utf-8")
before = text
changes = 0
for rx, repl in PATTERNS:
    new, n = rx.subn(repl, text)
    changes += n
    text = new
TRANSLATIONS.write_text(text, encoding="utf-8")
print(f"translations.js: {changes} title strings cleaned")

# 2) HomePage.js: strip period from the 4 known IT title literals used in localized()
HOME_PAIRS = [
    ("'Tre orizzonti.'", "'Tre orizzonti'"),
    ("'Un solo metodo.'", "'Un solo metodo'"),
    ("'Quattro passi.'", "'Quattro passi'"),
    ("'Un solo principio.'", "'Un solo principio'"),
    ("'Three horizons.'", "'Three horizons'"),
    ("'One method.'", "'One method'"),
    ("'Four steps.'", "'Four steps'"),
    ("'One principle.'", "'One principle'"),
]
hp = HOMEPAGE.read_text(encoding="utf-8")
hp_changes = 0
for src, dst in HOME_PAIRS:
    if src in hp:
        hp = hp.replace(src, dst)
        hp_changes += 1
HOMEPAGE.write_text(hp, encoding="utf-8")
print(f"HomePage.js: {hp_changes} title literals cleaned")

# 3) Overlay: for each of the 4 IT keys, rename key (drop period) and strip
# trailing terminal punctuation from each per-locale value (works across scripts).
RENAME_KEYS = {
    "Tre orizzonti.": "Tre orizzonti",
    "Un solo metodo.": "Un solo metodo",
    "Quattro passi.": "Quattro passi",
    "Un solo principio.": "Un solo principio",
}
overlay = json.loads(OVERLAY.read_text(encoding="utf-8"))
ovl_changes = 0
for loc, d in overlay.items():
    for old, new in RENAME_KEYS.items():
        if old in d:
            value = d[old]
            # strip trailing . or 。 from value as well
            if isinstance(value, str) and value:
                if value[-1] in ".。":
                    value = value[:-1]
            d[new] = value
            del d[old]
            ovl_changes += 1
OVERLAY.write_text(
    json.dumps(overlay, ensure_ascii=False, indent=2), encoding="utf-8"
)
print(f"i18n_overlay.json: {ovl_changes} key renames + period strips")
print("DONE.")
