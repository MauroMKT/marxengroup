"""Generate /app/frontend/public/sitemap.xml and robots.txt for the production
site. Uses xhtml:link rel=alternate hreflang=xx pattern to declare all 9 locale
variants of each page.

Default locale (it) lives at the bare URL; other locales at ?lang=xx.
"""
import json
import re
import sys
from datetime import date
from pathlib import Path

SITE = "https://marxen-transform.preview.emergentagent.com"
DEFAULT_LOCALE = "it"
LOCALES = ["it", "en", "es", "fr", "de", "pt", "ru", "zh", "ar"]
TODAY = date.today().isoformat()
DATA_DIR = Path("/app/frontend/src/data")
PUBLIC_DIR = Path("/app/frontend/public")


def extract_slugs(filename, declaration_var):
    """Extract slugs from a JS data file (services/cases/blog)."""
    text = (DATA_DIR / filename).read_text(encoding="utf-8")
    return re.findall(r"slug:\s*'([^']+)'", text)


def macro_slugs():
    text = (DATA_DIR / "services.js").read_text(encoding="utf-8")
    # Pull top-level macro slugs (only inside MACRO_CATEGORIES block; we keep them
    # by listing the first occurrence after each "{" that has a known set).
    candidates = re.findall(r"slug:\s*'([^']+)'", text)
    # Keep only the known top-level macros to avoid sub-service slugs.
    known = {"marketing-digital", "business-development", "sistemi-integrati-gestione"}
    return [s for s in candidates if s in known]


def build_routes():
    routes = [
        "/",
        "/services",
        "/case-studies",
        "/blog",
        "/about",
        "/contact",
        "/iso-readiness",
        "/sectors",
        "/privacy",
        "/terms",
        "/cookies",
    ]
    for s in dict.fromkeys(macro_slugs()):
        routes.append(f"/services/{s}")
    # Sub-service pages, from serviceDetails.js includes blocks
    det = (DATA_DIR / "serviceDetails.js").read_text(encoding="utf-8")
    for block in re.finditer(r"^  '([a-z-]+)': \{\n(.*?)^  \},", det, re.M | re.S):
        inc = block.group(2).split("includes: {", 1)
        if len(inc) == 2:
            for sub in re.findall(r"^      '([a-z0-9-]+)': \[", inc[1], re.M):
                routes.append(f"/services/{block.group(1)}/{sub}")
    # Sector pages
    ext = (DATA_DIR / "extras.js").read_text(encoding="utf-8").split("export const SECTORS = [", 1)[1]
    for sec in re.findall(r"^    slug: '([a-z-]+)',", ext, re.M):
        routes.append(f"/sectors/{sec}")
    # Case studies
    case_text = (DATA_DIR / "cases.js").read_text(encoding="utf-8")
    for s in dict.fromkeys(re.findall(r"slug:\s*'([^']+)'", case_text)):
        routes.append(f"/case-studies/{s}")
    # Blog posts
    blog_text = (DATA_DIR / "blog.js").read_text(encoding="utf-8")
    for s in dict.fromkeys(re.findall(r"slug:\s*'([^']+)'", blog_text)):
        routes.append(f"/blog/{s}")
    return routes


def url_for(path, locale):
    if locale == DEFAULT_LOCALE:
        return SITE + path
    sep = "&" if "?" in path else "?"
    return f"{SITE}{path}{sep}lang={locale}"


def priority_for(path):
    if path == "/":
        return "1.0"
    if path in ("/services", "/case-studies", "/blog"):
        return "0.9"
    if path in ("/about", "/contact", "/iso-readiness", "/sectors", "/privacy", "/terms", "/cookies"):
        return "0.7"
    if path.startswith(("/blog/", "/case-studies/", "/services/", "/sectors/")):
        return "0.8"
    return "0.6"


def changefreq_for(path):
    if path == "/" or path.startswith("/blog"):
        return "weekly"
    if path.startswith("/case-studies") or path.startswith("/services"):
        return "monthly"
    return "monthly"


def generate_sitemap():
    routes = build_routes()
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
        '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ]
    for path in routes:
        for loc in LOCALES:
            lines.append("  <url>")
            lines.append(f"    <loc>{url_for(path, loc)}</loc>")
            lines.append(f"    <lastmod>{TODAY}</lastmod>")
            lines.append(f"    <changefreq>{changefreq_for(path)}</changefreq>")
            lines.append(f"    <priority>{priority_for(path)}</priority>")
            # hreflang alternates
            for alt in LOCALES:
                lines.append(
                    f'    <xhtml:link rel="alternate" hreflang="{alt}" '
                    f'href="{url_for(path, alt)}" />'
                )
            lines.append(
                f'    <xhtml:link rel="alternate" hreflang="x-default" '
                f'href="{url_for(path, DEFAULT_LOCALE)}" />'
            )
            lines.append("  </url>")
    lines.append("</urlset>")
    out = "\n".join(lines)
    (PUBLIC_DIR / "sitemap.xml").write_text(out, encoding="utf-8")
    print(f"Wrote sitemap.xml — {len(routes)} routes × {len(LOCALES)} locales = "
          f"{len(routes) * len(LOCALES)} <url> entries")


def generate_robots():
    content = f"""User-agent: *
Allow: /

Sitemap: {SITE}/sitemap.xml
"""
    (PUBLIC_DIR / "robots.txt").write_text(content, encoding="utf-8")
    print("Wrote robots.txt")


if __name__ == "__main__":
    generate_sitemap()
    generate_robots()
