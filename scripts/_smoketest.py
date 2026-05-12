"""Quick smoke test: translate 3 short strings + 1 short body in Spanish only."""
import asyncio
import sys
import os
sys.path.insert(0, '/app/scripts')
from translate_content import translate_short_batch, translate_body

async def main():
    samples = [
        "Strategia di marca, performance, dati e tecnologie. Tutto sotto un'unica regia.",
        "Apriamo mercati, strutturiamo partnership, abilitiamo crescita sostenibile.",
        "Brand Strategy & Positioning",
    ]
    res = await translate_short_batch(samples, "es")
    print("== ES short translations ==")
    for s, r in zip(samples, res):
        print(f"  IT: {s}\n  ES: {r}\n")
    short_body = (
        "## Test\n\nQuesto è un breve testo di prova per verificare la traduzione "
        "in **markdown**. Funziona?\n\n- Punto uno\n- Punto due\n"
    )
    b = await translate_body(short_body, "es")
    print("== ES body translation ==")
    print(b)

asyncio.run(main())
