# Marxen Group — Product Requirements Document

## Original Problem Statement
Costruisci un sito web ed app mobile per Marxen Group, startup internazionale che si occupa di Marketing Management & Digital Transformation, Business Development e Real Estate Investments. Il progetto deve essere tradotto in 9 lingue. Linguaggio diretto, empatico, professionale. Sezione servizi con 3 macrocategorie + pagine interne. 15 casi studio (5 per macrocategoria) sparsi tra USA, Perù, Italia, Spagna, Georgia, Germania, Argentina. Colori del logo (navy + silver/chrome) protagonisti.

## User Choices (gathered via ask_human)
- Scope: **Sito web responsive** (no app nativa in questo MVP)
- Lingue: **IT + EN complete** + altre 7 lingue (ES, FR, DE, PT, RU, ZH, AR) con switch funzionante e traduzioni base AI
- Form contatti: salva **lead nel DB** (no email automatica)
- Casi studio: **realistici fittizi** generati con metriche credibili
- Admin/CMS: **No**, contenuto statico via codice

## Architecture
- **Backend**: FastAPI 0.115 + Motor (async MongoDB) + Pydantic v2. All routes under `/api`.
- **Frontend**: React 18 + React Router v6 + Tailwind 3 + craco. Lucide icons.
- **Database**: MongoDB local. Collection: `leads`.
- **i18n**: Custom React context, 9 locales, localStorage persistence (`marxen.locale`), RTL handling for `ar`.

## Persona
- **Founder / Head of Strategy** at international SMB or scale-up evaluating a partner that operates across markets and disciplines.
- **CFO / Investment Director** considering Marxen for cross-border real estate or capital structuring.
- **Marketing/BD Director** seeking premium strategic partner over generic agencies.

## Core Requirements (static)
1. Multilingual responsive marketing site, navy + chrome aesthetic.
2. Three macro service areas with overview + dedicated detail pages: Marketing Management & Digital Transformation, Business Development, Real Estate Investments.
3. Each macro area lists 6 sub-services with title + description.
4. 15 case studies (5 per macro) covering the 7 required countries with challenge / approach / outcome / KPIs.
5. Contact form: name, email (validated), company, phone, area of interest, message — saved to MongoDB.
6. Premium editorial UI: Playfair Display headings, Manrope body, generous spacing, glassmorphism header, scroll reveals.

## Implemented Features (Jan 2026)
- ✅ FastAPI server with `GET /api/health`, `POST /api/leads`, `GET /api/leads`.
- ✅ React app with 7 routes (home, services, services/:slug, case-studies, case-studies/:slug, about, contact, 404).
- ✅ Sticky multilingual header with glass effect, mobile menu, footer with offices/contact.
- ✅ 9-locale switcher with persistence + RTL for Arabic.
- ✅ 3 macro categories defined with rich IT + EN copy and shorter fallbacks for ES/FR/DE/PT/RU/ZH/AR.
- ✅ 15 case studies covering USA, Peru, Italy, Spain, Georgia, Germany, Argentina with KPIs and city imagery.
- ✅ Contact form with axios → backend, success/error states, locale-aware payload.
- ✅ Brand-aligned design (logo loaded from emergent assets, navy 800 background, silver/chrome accents).
- ✅ **Iteration 3 — Editorial premium redesign**: HomePage fully rewritten with split layouts (5/7 grids with image+content), table-style services list (horizontal rows with hover image preview + ArrowUpRight badge), full-bleed cinematic Quote section over architectural image, bento featured-cases (1 large 7-col + 3 stacked 5-col), giant chapter numbers (deco-number) as background elements, floating chapter labels over imagery. All Unsplash imagery curated and HTTP-200 verified (NYC Brooklyn Bridge, Buenos Aires aerial, Frankfurt night skyline, Tbilisi ridge, Munich, Costa Smeralda, analytics dashboards, executive boardroom, etc.).
- ✅ Tested end-to-end iteration_3: 100% backend, 100% frontend after broken Unsplash URL replacement (altavela-spain).

## Backlog (P1)
- [ ] Full native translations for FR, DE, ES, PT, RU, ZH, AR (currently shorter / partial fallbacks).
- [ ] Email notification on new lead (SendGrid/Resend integration).
- [ ] Simple admin panel to browse leads & toggle case studies.
- [ ] Open Graph / Twitter card meta tags per page.
- [ ] Sitemap.xml + robots.txt + per-page localized meta titles.
- [ ] Cookie / privacy banner (GDPR).

## Backlog (P2)
- [ ] PWA manifest + offline shell.
- [ ] CMS-driven case studies (Sanity / Contentful) for non-dev editing.
- [ ] Analytics (Plausible/GA4).
- [ ] Hosting on custom domain + SSL.
- [ ] Native mobile app (Expo / Capacitor).

## Next Tasks
1. Decide on email integration provider for lead notification.
2. Validate brand copy with founder (especially manifesto pillars).
3. Optionally seed real client logos / case study photography.

## Test Status
- Backend: 100% (9/9) — `/app/backend/tests/test_marxen_api.py`
- Frontend: 100% (Playwright multi-page) — see `/app/test_reports/iteration_1.json`
