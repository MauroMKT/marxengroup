# Marxen Group — PRD

## Original Problem Statement
Build a multilingual website and mobile app for Marxen Group (international startup): Marketing Management, Digital Transformation, Business Development, Real Estate Investments. Languages: EN, IT, ES, FR, DE, RU, ZH, AR, PT. Premium / empathetic / editorial design. Services with macro→detail pages, 5 case studies per macro across USA/Peru/Italy/Spain/Georgia/Germany/Argentina. Plus: SEO blog with detailed Italian conveyancing article.

## Stack
- React 18 + React Router DOM 6 + Tailwind CSS (frontend, port 3000)
- FastAPI + MongoDB (backend, port 8001)
- i18n via custom React context (`/app/frontend/src/i18n/`)

## Implemented (cumulative)
- Pages: Home, Services, ServiceDetail, Cases, CaseDetail, Blog, BlogDetail, About, Contact (all editorial layout)
- 15 SEO blog articles (EN + IT bodies); markdown-ish renderer
- Marketing & Business Development now include web/CRM dev services
- Lead capture: `POST /api/leads` → MongoDB `leads`
- i18n: full nav/UI strings dictionaries for all 9 locales (it, en, es, fr, de, pt, ru, zh, ar) — including `blog` namespace
- Long-form content (services copy, case studies, blog bodies) currently bilingual EN/IT (other locales fall back via `localized()` helper)

## 2026-02-07 — Fix
- **P0 Blog white page when locale ≠ EN** → ROOT CAUSE: `t.blog` namespace existed only in `en` dict; switching to IT/ES/FR/DE/PT/RU/ZH/AR threw `Cannot read properties of undefined (reading 'filter_all')` and crashed `<BlogPage>`.
- **Fix**: added `blog` block to all 8 missing language dictionaries in `/app/frontend/src/i18n/translations.js`; also added missing `nav.blog` for `de`.
- **Verified**: Playwright click flow on IT — list renders 15 cards, click opens detail with translated chrome; zero runtime errors.

## Backlog (prioritized)
- **P1** Translate long-form content (services copy, 35 case studies, 15 blog bodies) into ES/FR/DE/RU/ZH/AR/PT — likely via LLM pipeline (GPT-5.2 / Claude Sonnet 4.5)
- **P1** SEO: per-locale meta titles/descriptions, hreflang tags, sitemap
- **P2** PWA / installable mobile app shell (manifest + service worker)
- **P2** Refactor arbitrary Tailwind values (`text-[X]`, `duration-[Xms]`) to standard classes
- **P2** Contact form anti-spam (honeypot / rate-limit) and admin lead viewer
- **P3** Native React Native / Capacitor mobile app

## Files of reference
- `/app/frontend/src/i18n/translations.js` — 9 locales
- `/app/frontend/src/pages/BlogPage.js`, `/app/frontend/src/pages/BlogDetailPage.js`
- `/app/frontend/src/data/blog.js` — 15 posts (IT+EN bodies)
- `/app/frontend/src/data/services.js`, `/app/frontend/src/data/cases.js`
- `/app/backend/server.py` — `/api/leads`

## API
- `POST /api/leads` → `{name, email, company, service, message, locale}`
