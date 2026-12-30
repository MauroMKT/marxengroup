# Marxen Group — PRD

## Original Problem Statement
Multilingual website and mobile app for Marxen Group (international startup): Marketing Management, Digital Transformation, Business Development, Real Estate Investments. Languages: IT, EN, ES, FR, DE, PT, RU, ZH, AR. Premium / editorial design. Services with macro → detail pages, 5 case studies per macro across USA/Peru/Italy/Spain/Georgia/Germany/Argentina, and an SEO-optimized blog (including a detailed Italian conveyancing guide).

## Stack
- React 18 + React Router DOM 6 + Tailwind CSS
- FastAPI + MongoDB
- i18n via custom React context (`/app/frontend/src/i18n/`)
- Translation pipeline: Claude Sonnet 4.5 via Emergent Universal Key

## Implemented
- Pages: Home, Services, ServiceDetail, Cases, CaseDetail, Blog, BlogDetail, About, Contact (editorial layout)
- 15 SEO blog articles with markdown bodies
- Lead capture: `POST /api/leads` → MongoDB `leads`
- **Full 9-locale translations**: UI dictionaries + services + 15 case studies + 15 blog articles (titles, excerpts, **bodies**) — all translated via Claude Sonnet 4.5
- **Translation architecture**: short strings overlay (`i18n_overlay.json`, ~263 strings × 7 target locales) consulted by `localized()`; long blog bodies lazy-fetched from `/blog_bodies/{locale}.json` (only when locale ∉ {it, en})
- **RTL support** for Arabic; locale-aware date formatting (BCP47); locale-scoped fonts (Tajawal, Noto Serif SC)

## 2026-02-07 — SEO Multilingua + JSON-LD (latest)
- **SEOHead component** (`/app/frontend/src/components/SEOHead.js`): per-page injection of <title>, <meta description>, robots, Open Graph, Twitter Card, <link rel=canonical>, 10 hreflang alternates, **and schema.org JSON-LD**.
- **schema.org JSON-LD builders** (`/app/frontend/src/lib/jsonld.js`): Organization (sitewide), WebSite (Home), BlogPosting (blog detail), Article (case detail), Service (service detail), AboutPage, ContactPage, BreadcrumbList (all detail pages). All nodes include `inLanguage` and localized labels.
- **Query-param locale routing**: I18nContext reads `?lang=xx` on first load (priority over localStorage). Default locale (it) lives at bare URL — first-time visitors with neither URL param nor localStorage are pinned to IT to keep sitemap canonical consistent.
- **Sitemap & robots**: `/app/frontend/public/sitemap.xml` generated (39 routes × 9 locales = 351 URLs, full hreflang). `/app/frontend/public/robots.txt` references it.
- **Verified**: iter7 100% pass on SEO surface + JSON-LD spot-checks (Home: Org+WebSite; Blog detail DE: Org+BlogPosting+BreadcrumbList with `inLanguage: de-DE`; Service detail FR: Org+Service+Breadcrumb; Case detail ES: Org+Article+Breadcrumb; Contact AR: Org+ContactPage with RTL).

## Backlog (prioritized)
- **P2** PWA / installable mobile app shell (manifest + service worker)
- **P2** Anti-spam contact form (honeypot/rate-limit) + admin lead viewer
- **P3** Native React Native / Capacitor mobile app
- **P3** Refactor arbitrary Tailwind `[X]` values to standard classes; silence React Router v7 future-flag warnings
- **P3** Split `/app/frontend/src/data/blog.js` (~1300 lines) into one file per post
- **P3** Submit sitemap.xml to Google Search Console / Bing Webmaster Tools / Yandex Webmaster

## Files of reference
- `/app/frontend/src/i18n/translations.js` — 9-locale UI dictionaries
- `/app/frontend/src/i18n/I18nContext.js` — `?lang=xx` URL routing
- `/app/frontend/src/components/SEOHead.js` — declarative SEO injector
- `/app/frontend/src/data/services.js` — `localized()` helper consults overlay
- `/app/frontend/src/data/i18n_overlay.json` — short-string translations (~280 KB)
- `/app/frontend/public/blog_bodies/{es,fr,de,pt,ru,zh,ar}.json` — lazy-loaded body translations
- `/app/frontend/public/sitemap.xml` — generated, 351 URLs with hreflang
- `/app/frontend/public/robots.txt`
- `/app/scripts/translate_content.py` — re-runnable LLM translation pipeline
- `/app/scripts/generate_seo.py` — re-runnable sitemap/robots generator
- `/app/backend/server.py` — `POST /api/leads`

## API
- `POST /api/leads` → `{name, email, company, service, message, locale}`

## 2026-12 — Casi studio QHSE
- Aggiunti 3 casi studio macro sistemi-integrati-gestione: ISO 9001 (Brescia, IT), ISO 45001 (Arequipa, PE), ISO 14001 (Valencia, ES); tradotti in 9 lingue; sitemap 333 URL

## 2026-12 — PWA, avviso email, questionario ISO
- PWA: manifest.json, sw.js (network-first, offline fallback), icone 192/512/maskable/apple; pulsante Installa app nel footer (Android prompt / hint iOS)
- Email al titolare per ogni lead (Emergent managed email, backend/emailer.py, background task); destinatario env OWNER_NOTIFY_EMAIL (ora delivered@resend.dev, DA SOSTITUIRE con indirizzo reale)
- Questionario /iso-readiness: ISO 9001/14001/45001, 8 domande, punteggio, livelli, priorità, form lead con quiz salvato; CTA su pagina servizio QHSE e link footer; tradotto 9 lingue
- Sicurezza: IP rate-limit dal 3° hop da destra di X-Forwarded-For (anti-spoof); rimosso GET /api/leads pubblico
- Pipeline traduzioni ora su anthropic claude-sonnet-5-5 (gpt-5 dismesso)
## Backlog
- Indirizzo email reale del titolare; area admin protetta per consultare i lead; pagine privacy/termini/cookie reali

## 2026-12 — Pagine legali, servizi ampliati, restyling
- /privacy /terms /cookies (data/legal.js, LegalPage con indice sticky) in 9 lingue; segnaposto [Ragione sociale] [Partita IVA] [Indirizzo sede legale] [Email privacy] [Città del foro] DA COMPLETARE
- Servizi: per ogni area blocco 'A chi si rivolge' + 3 situazioni, 'Cosa include' (3 punti per ogni sotto-servizio), metodo in 4 fasi, FAQ, CTA (data/serviceDetails.js, components/service/ServiceExtras.js)
- Casi e Blog: griglia uniforme 3/2/1 colonne, schede ad altezza uguale (CaseCard, BlogCard), articolo in evidenza nel blog, filtri a scorrimento con conteggi (FilterChips)
- Mobile: spaziatura lettere ridotta, pulsanti più compatti; fix CTA header che copriva il logo (btn in @layer components); KPI dir=ltr in arabo
- Sitemap 369 URL

## 2026-12 — Banner cookie, Settori, Prenota call
- Banner consenso (CookieConsent.js + lib/consent.js: getConsent/saveConsent/hasConsent/onConsent per caricare statistiche/marketing solo dopo consenso), link Preferenze cookie nel footer
- Pagina /sectors con 6 settori, sfide, servizi collegati e casi studio; voce Settori in header e footer
- Prenotazione call 30 min integrata (backend/booking.py, collezione bookings con indice unico su start): lun-ven 9-18 Europe/Rome, festività italiane escluse, orari nel fuso del visitatore; email al titolare + conferma al cliente in 9 lingue; su /services e su ogni pagina servizio (#book-call)
- Header: menu completo da 1280px, hamburger sotto
## Backlog
- Area admin protetta per vedere lead e prenotazioni; link videochiamata automatico; annulla/sposta prenotazione dal link email; dati societari reali nelle pagine legali

## 2026-12 — Area riservata, sposta/annulla, statistiche, nuovo header
- Login Clerk (email+password, Google) /sign-in /sign-up; ruoli admin/member in users (ADMIN_EMAIL=mauro@mauroferrante.com); /admin con tab Contatti, Prenotazioni (filtri + CSV), Statistiche, Amministratori (promuovi utenti)
- Prenotazioni: status active/cancelled, manage_token, link nell'email -> /booking/manage/:token per spostare o annullare (email al titolare)
- Statistiche integrate (pageviews solo con consenso analytics, rate-limit per sessione) + Google Analytics pronto (env GA_MEASUREMENT_ID vuoto, serve ID G-...)
- Header riprogettato: più spazio logo-menu, testi leggibili, menu mobile a tutto schermo

## 2026-12 — Home stile Starlink, Real Estate, pagine SEO
- Home: hero con 3 città che si alternano (München sera, Luxembourg e Madrid al tramonto), poi schermate intere stile Starlink (testo in basso a sinistra, titoli maiuscoli Manrope, 2 pulsanti), mappa, chiusura con prenotazione
- Settore Real Estate + 3 casi (residenze-batumi-georgia, fondo-residenziale-madrid, sviluppatore-iso-milano); 16 casi totali
- Nuove pagine SEO: /services/:macro/:sub (25) e /sectors/:slug (7) con Service/Breadcrumb/FAQPage JSON-LD; sitemap 77 route x 9 lingue
- ScrollToTop gestisce i link #ancora (es. /services#book-call)
## Backlog
- Prerender/SSR per indicizzazione più rapida; dati societari reali nelle pagine legali; codice GA4; email reale per gli avvisi

## 2026-12 — Settore Moda
- Settore 'Moda e Lusso' (slug moda, 2° in elenco) + 3 casi: brand-moda-milano-germania (marketing), moda-italiana-usa-retail (BD), tessile-alpaca-iso-peru (QHSE); 19 casi totali; foto Monaco hero sostituita (tramonto aereo); sitemap 81 route x 9 lingue

## 2026-12 — Articoli moda
- 3 articoli blog moda (ecommerce-moda-vendita-diretta-2026, brand-moda-italiano-stati-uniti, sostenibilita-filiera-moda-iso-14001) tradotti 9 lingue; 18 articoli; sitemap 84 route
- Fix header: opacità sfondo non valida (/92 -> /95)
- Hero: foto con movimento cinematografico (zoom e panoramiche diverse per città, bagliore caldo, grana pellicola), scelto dall utente al posto del video

## 2026-12 — Pagine interne stile Starlink + articoli nei settori
- PageHero (components/PageHero.js) a tutto schermo su Chi siamo, Contatti, Casi studio e dettaglio caso (titolo ridotto sl-hero-sm, a capo con sillabazione)
- SECTORS[].posts: 3 articoli per settore mostrati in /sectors/:slug (sector-articles)
- Fix tester: honeypot contatti in RTL causava scroll orizzontale (insetInlineStart)

## 2026-12 — Home v4 (clone layout starlink.com attuale)
- Solo la hero resta a tutto schermo (città che si alternano, titolo in minuscolo, pulsanti arrotondati); poi 3 schede servizi affiancate (immagine, titolo, 1 riga, 'Prima call gratuita', 2 pulsanti), link 'Aiutami a scegliere' -> /iso-readiness, 8 riquadri settori con icona, 3 casi recenti, mappa in scheda, chiusura in scheda. Componente Scene non più usato in Home

## 2026-12-30 — Ritorno alla grafica iniziale (scelta utente)
- HomePage ripristinata da commit cbcb66e; About/Contact/Cases/CaseDetail da 167528a (prima delle aperture stile Starlink); header migliorato mantenuto; tutte le funzioni mantenute
- Pipeline traduzioni ora include anche pages/*.js con stringhe {it,en}
- Tester iteration_15: corretti casi in evidenza mancanti in Home, testo metodo non tradotto, overflow titoli About (768) e Case detail (390 de/ru)
- Componenti Starlink (Scene, PageHero, stili sl-*) restano nel codice ma non sono usati in Home/About/Contact/Cases

## 2026-12-30 — Nuovo stile Starlink elegante + verticale Marketing Immobiliare
- Home riscritta (components/home/HomeSections.js): una sola immagine hero, barra numeri, aree a righe, spotlight marketing immobiliare, settori, casi a righe, mappa, CTA; pulsanti pill (.pill/.pill-ghost)
- Nuovo sotto-servizio /services/marketing-digital/real-estate-marketing (collegato al settore Real Estate)
- Pagina di vendita nascosta /private/real-estate-marketing (noindex, non in sitemap/menu): problemi, metodo, scheda, processo, formule, casi, form brief (lead interest real-estate-marketing), booking, FAQ
- Testi in data/realEstate.js tradotti in 9 lingue; sitemap 85 route
- Tester iteration_16: 97%, fix applicati (sub-service in nuovo stile, allineamento numeri, didascalia mappa, spazio booking)

## 2026-12-30 — Pagine interne nello stile della Home + avviso prioritario immobiliare
- About e Services riscritti (apertura solo testo, righe, pill, 1 immagine arrotondata in About); ServiceDetail senza immagine laterale, card arrotondate; Contact apertura pulita e form arrotondato
- Pulsanti btn-primary/secondary ora pill ovunque; card casi, quiz ISO, booking, mappa, selettore lingua e hamburger arrotondati; singolare '1 caso studio' sulla mappa
- Email prioritaria separata al titolare per lead con interest real-estate-marketing (oggetto 'PRIORITÀ · Marketing immobiliare: ...', intestazione rossa, pulsante Rispondi subito) — verificata (202)
- Tester iteration_17: 97%, fix applicati

## 2026-12-30 — Venditori/agenti immobiliari + menu Starlink
- Marketing immobiliare: aggiunti 'Campagne per venditori' e 'Ricerca agenti immobiliari' (sezione offer-extras pagina riservata, opzioni form, includes sotto-servizio, riga spec in Home)
- Header: mega menu stile Starlink (components/header/MegaMenu.js) per Servizi (3 colonne + card Marketing immobiliare) e Settori; mobile con accordion; CTA header nascosta sotto 1280px
- Tester iteration_18: 100% dopo fix (parole lunghe DE, altezza pannello, card); fix extra: un solo elemento attivo, ArrowDown nel pannello, chiusura menu mobile, bidi arabo

## 2026-12-30 — Settori/Casi/Blog stile pulito + servizi ampliati
- components/ListRows.js (CaseRow, BlogRow, SectorGrid, SideBlock, NumberedRows) usati da Home, Settori, Dettaglio settore, Casi, Blog, Sotto-servizi
- Settori: elenco a righe numerate; dettaglio settore apertura testo + 1 immagine arrotondata + blocchi a righe
- Casi: righe con filtri; Blog: articolo in evidenza + righe
- Sotto-servizi (26): nuova apertura pulita + sezioni Il servizio (2 paragrafi + tempi), Per chi è, Cosa include, Cosa ottieni, 2 FAQ specifiche (data/serviceDeep.js generato con scripts/gen_service_deep.py, tradotto 9 lingue)
- Metodo in 4 fasi a linee; tester iteration_19: 99%, fix applicati

## 2026-12-30 — Dettaglio casi e articoli in stile pulito
- CaseDetailPage: apertura testo + meta a righe + immagine 21:9 arrotondata + KPI a barra + blocchi Sfida/Approccio/Risultato + casi correlati a righe
- BlogDetailPage: apertura testo, meta in una riga, immagine arrotondata, sidebar sticky a linee (overflow-x-clip), correlati a righe; liste numerate nel markdown; rimossi tag (erano solo in italiano)
- Header: spazio garantito tra menu e selettore lingua (verificato 7 lingue, 1280–1920)
- Verifica: screenshot + misure overflow (self-test, no testing agent)

## 2026-12-30 — Preparazione VPS Hostinger (marxengroup.com)
- URL canonico/SEO/sitemap ora https://marxengroup.com (jsonld.js, SEOHead.js, generate_seo.py; sitemap rigenerata 765 URL)
- emailer.py: se RESEND_API_KEY presente usa Resend diretto (mittente EMAIL_FROM), altrimenti email gestita Emergent
- deploy/: install.sh (Ubuntu: nginx, node20, yarn, mongodb 8, venv, build, systemd), nginx-marxen.conf, marxen-backend.service, backend.env.example
- Clerk proprio: chiavi pk_live/sk_live + proxy /api/__clerk già supportato

## 2026-12-30 — Fix pagina vuota su VPS
- Causa: ClerkAuthProvider restituiva null finché Clerk non era attivo (VPS senza chiavi Clerk)
- Fix: se config enabled:false o fetch fallisce 3 volte (~3s) il sito si mostra senza Clerk; /admin, /sign-in, /sign-up protetti da ClerkOnly (messaggio 'Area riservata non ancora attiva')
- Tester iteration_20: 3/3 ok; fix extra per config 404 verificato
- VPS: Ubuntu 26.04, Docker (mongo:8 + backend python3.11), nginx host, certbot OK, repo MauroMKT/marxengroup in /var/www/marxen

## 2026-12-30 — SITO ONLINE su https://marxengroup.com (VPS)
- install.sh non sovrascrive più la config nginx di certbot; reinstalla il certificato se manca listen 443
- Verificato live: Home, sotto-servizi, www, /admin mostra 'Area riservata non ancora attiva'
- Da fare: Resend (RESEND_API_KEY, EMAIL_FROM con dominio verificato) e Clerk produzione (pk_live/sk_live + proxy https://marxengroup.com/api/__clerk) nel backend/.env della VPS, poi 'docker compose -f /var/www/marxen/deploy/docker-compose.yml up -d' (ricarica env)

## 2026-12-30 — Dati titolare nelle pagine legali
- legal.js: titolare Mauro Ferrante (Marxen Group), P.IVA (RUC) 15613786217, email mauro@mauroferrante.com; tradotto 9 lingue. Rimane solo [Città del foro] nei Termini (legge italiana)
