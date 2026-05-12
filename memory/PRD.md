# Marxen Group — PRD

## Original Problem Statement
Build a multilingual website and mobile app for Marxen Group — international startup operating in Marketing Management, Digital Transformation, Business Development and Real Estate Investments. Languages: IT, EN, ES, FR, DE, PT, RU, ZH, AR. Premium / empathetic / editorial design matching the logo (navy + chrome). Services with macro → detail pages, 5 case studies per macro across USA/Peru/Italy/Spain/Georgia/Germany/Argentina, and an SEO-optimized blog (including a detailed Italian conveyancing guide).

## Stack
- React 18 + React Router DOM 6 + Tailwind CSS (frontend, port 3000)
- FastAPI + MongoDB (backend, port 8001)
- i18n via custom React context (`/app/frontend/src/i18n/`)
- Translation pipeline: Claude Sonnet 4.5 via Emergent Universal Key

## Implemented (cumulative)
- Pages: Home, Services, ServiceDetail, Cases, CaseDetail, Blog, BlogDetail, About, Contact (editorial layout)
- 15 SEO blog articles (Italian + English bodies); lightweight markdown renderer
- Marketing & Business Development include web/CRM/e-commerce dev services
- Lead capture: `POST /api/leads` → MongoDB `leads`
- i18n full 9-locale UI strings + RTL support for Arabic

## 2026-02-07 — Multilingual content pipeline
- **P0 fix**: Added missing `blog` namespace to 8 language dictionaries; fixed `de.nav.blog`. Resolved "white page on /blog when locale ≠ EN".
- **Translation pipeline**: Built `/app/scripts/translate_content.py` and follow-ups (`translate_pages.py`, `translate_extra.py`, `translate_de_singles.py`). Used Claude Sonnet 4.5 via Universal Key to translate:
  - **Short fields** (services + case studies + blog metadata + UI strings): 263 unique IT strings × 7 target locales → `/app/frontend/src/data/i18n_overlay.json` (~280 KB). Lookup via enhanced `localized(field, locale)` helper, IT text used as key.
  - **Blog bodies** (15 long markdown articles × 7 locales): saved as `/app/frontend/public/blog_bodies/{locale}.json`, lazy-fetched in `BlogDetailPage.js` only when locale ∉ {it, en}. Keeps bundle size lean (~45 KB / locale).
- **Refactor**: replaced all hardcoded `locale === 'it' ? ... : ...` ternaries (28 occurrences across HomePage/AboutPage/ContactPage/ServiceDetailPage/BlogDetailPage) with `localized({it, en}, locale)` calls. New IT strings auto-resolved via overlay.
- **Polish**: locale-aware `formatDate` (BCP47 map for all 9 locales); locale-scoped font fallbacks for Arabic (Tajawal) and Chinese (Noto Serif SC); RTL letter-spacing disabled; Google Fonts updated.
- **Verified**: 54/54 page loads green (9 locales × 6 pages), zero runtime errors, zero source-string leaks, RTL/lazy-fetch confirmed.

## Backlog (prioritized)
- **P1** SEO multilingua: per-locale meta titles/descriptions, hreflang tags, sitemap.xml
- **P2** PWA / installable mobile app shell (manifest + service worker)
- **P2** Anti-spam contact form (honeypot/rate-limit) + admin lead viewer
- **P3** Native React Native / Capacitor mobile app
- **P3** Refactor arbitrary Tailwind `[X]` values to standard classes; silence React Router v7 future-flag warnings
- **P3** Split `/app/frontend/src/data/blog.js` (~1300 lines) into one file per post

## Files of reference
- `/app/frontend/src/i18n/translations.js` — 9-locale UI dictionaries (blog namespace included)
- `/app/frontend/src/data/services.js` — `localized()` helper consults the JSON overlay
- `/app/frontend/src/data/i18n_overlay.json` — overlay keyed by IT source text, ~263 strings × 7 locales
- `/app/frontend/public/blog_bodies/{es,fr,de,pt,ru,zh,ar}.json` — translated markdown bodies per locale
- `/app/frontend/src/pages/BlogDetailPage.js` — lazy-fetches body per locale, uses LOCALE_BCP47 date formatter
- `/app/frontend/src/pages/BlogPage.js` — locale-aware date formatter
- `/app/frontend/src/i18n/I18nContext.js` — applies `dir="rtl"` for Arabic
- `/app/frontend/src/index.css` — locale-scoped font fallbacks (AR, ZH)
- `/app/frontend/public/index.html` — Google Fonts: Playfair, Manrope, Tajawal, Noto Serif SC
- `/app/scripts/translate_content.py` (+ companions) — re-runnable translation pipeline
- `/app/backend/server.py` — `POST /api/leads`

## API
- `POST /api/leads` → `{name, email, company, service, message, locale}`

## Architecture notes
- Translation overlay is a build-time artifact; re-running the script is idempotent (only translates new IT strings).
- For locales ∉ {it, en}, blog body is lazy-fetched as a static JSON (cacheable, SEO-friendly).
- All UI strings now flow through either `t.<namespace>.<key>` (translations.js dictionaries) or `localized({it, en}, locale)` (overlay-based).
