// 15 case studies — 5 per macro category — distributed across USA, Peru, Italy, Spain, Georgia, Germany, Argentina.
// Realistic but fictional client names. Multi-locale text (full IT/EN).

const cs = (data) => data;

export const CASE_STUDIES = [
  // ==================== MARKETING & DIGITAL TRANSFORMATION (5) ====================
  cs({
    slug: 'helios-retail-usa',
    macro: 'marketing-digital',
    country: 'USA',
    countryLabel: { it: 'Stati Uniti', en: 'United States' },
    city: 'New York',
    year: 2024,
    sector: { it: 'Retail Omnicanale', en: 'Omnichannel Retail' },
    client: 'Helios Retail Group',
    image:
      'https://images.pexels.com/photos/33619969/pexels-photo-33619969.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400',
    title: {
      it: 'Da catena regionale a brand digitale nazionale',
      en: 'From regional chain to national digital brand',
    },
    summary: {
      it: 'Riposizionamento del brand e migrazione MarTech per 84 punti vendita lungo la East Coast.',
      en: 'Brand repositioning and MarTech migration across 84 stores along the East Coast.',
    },
    challenge: {
      it: 'Helios cresceva organicamente ma stava perdendo rilevanza online: brand frammentato, dati silos, attribution inesistente.',
      en: 'Helios was growing organically but losing online relevance: fragmented brand, siloed data, no attribution.',
    },
    approach: {
      it: 'In 6 mesi abbiamo costruito un nuovo positioning basato sui clienti reali, ricostruito lo stack MarTech (CDP + attribution) e attivato un funnel di performance unificato store + e-commerce.',
      en: 'In 6 months we built a new positioning grounded in real customers, rebuilt the MarTech stack (CDP + attribution) and activated a unified store + e-commerce performance funnel.',
    },
    outcome: {
      it: 'L\'azienda ha raddoppiato i ricavi digitali e dimezzato il costo di acquisizione cliente.',
      en: 'Digital revenue doubled while customer acquisition cost halved.',
    },
    kpis: [
      { value: '+118%', label: { it: 'ricavi digitali', en: 'digital revenue' } },
      { value: '-49%', label: { it: 'CAC', en: 'CAC' } },
      { value: '84', label: { it: 'punti vendita allineati', en: 'stores aligned' } },
    ],
  }),
  cs({
    slug: 'andes-ecom-peru',
    macro: 'marketing-digital',
    country: 'PER',
    countryLabel: { it: 'Perù', en: 'Peru' },
    city: 'Lima',
    year: 2023,
    sector: { it: 'E-commerce Fashion', en: 'Fashion E-commerce' },
    client: 'Andes Atelier',
    image:
      'https://images.unsplash.com/photo-1730063527029-74df8363fd76?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400',
    title: {
      it: 'Lancio internazionale di un brand andino contemporaneo',
      en: 'International launch of a contemporary Andean brand',
    },
    summary: {
      it: 'Da DTC locale a brand riconosciuto in 12 paesi.',
      en: 'From local DTC to recognized brand in 12 countries.',
    },
    challenge: {
      it: 'Brand locale di Lima con un\'estetica unica, ma piattaforme tecniche fragili e nessuna esperienza export.',
      en: 'Local Lima brand with a unique aesthetic but fragile tech and no export experience.',
    },
    approach: {
      it: 'Replatforming completo, design system multilingua, content engine in 6 lingue e strategia paid + creator-led nelle aree EU/US/LATAM.',
      en: 'Full replatforming, multilingual design system, content engine in 6 languages and paid + creator-led strategy across EU/US/LATAM.',
    },
    outcome: {
      it: 'In 9 mesi il digital è diventato il primo canale di ricavi.',
      en: 'In 9 months digital became the #1 revenue channel.',
    },
    kpis: [
      { value: '+3.4x', label: { it: 'GMV digitale', en: 'digital GMV' } },
      { value: '12', label: { it: 'paesi attivi', en: 'active countries' } },
      { value: '4.7%', label: { it: 'CR medio store', en: 'avg store CR' } },
    ],
  }),
  cs({
    slug: 'lattanzio-italy',
    macro: 'marketing-digital',
    country: 'ITA',
    countryLabel: { it: 'Italia', en: 'Italy' },
    city: 'Milano',
    year: 2024,
    sector: { it: 'Manifattura B2B', en: 'B2B Manufacturing' },
    client: 'Lattanzio Industriale',
    image:
      'https://images.unsplash.com/photo-1603475845559-7f45802958db?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400',
    title: {
      it: 'Digital transformation per un\'azienda industriale storica',
      en: 'Digital transformation for a historic industrial firm',
    },
    summary: {
      it: 'Nuovo modello di lead-gen B2B e CRM unificato per la rete vendita europea.',
      en: 'New B2B lead-gen model and unified CRM for the European sales network.',
    },
    challenge: {
      it: 'Vendite trainate da fiere fisiche e relazioni storiche; nessun dato strutturato sui prospect.',
      en: 'Sales driven by trade fairs and legacy relationships; no structured prospect data.',
    },
    approach: {
      it: 'Abbiamo costruito un sistema lead-to-cash basato su HubSpot, contenuto tecnico tradotto in 7 lingue e un programma di account-based marketing su 320 target account.',
      en: 'We built a lead-to-cash system on HubSpot, translated technical content in 7 languages and ran an ABM program on 320 target accounts.',
    },
    outcome: {
      it: 'Pipeline qualificata duplicata in due trimestri.',
      en: 'Qualified pipeline doubled in two quarters.',
    },
    kpis: [
      { value: '2.1x', label: { it: 'pipeline B2B', en: 'B2B pipeline' } },
      { value: '320', label: { it: 'account ABM', en: 'ABM accounts' } },
      { value: '7', label: { it: 'lingue di contenuto', en: 'content languages' } },
    ],
  }),
  cs({
    slug: 'mercado-iberia-spain',
    macro: 'marketing-digital',
    country: 'ESP',
    countryLabel: { it: 'Spagna', en: 'Spain' },
    city: 'Madrid',
    year: 2023,
    sector: { it: 'FoodTech', en: 'FoodTech' },
    client: 'Mercado Ibérica',
    image:
      'https://images.unsplash.com/photo-1682282910440-0e054ff0dce5?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400',
    title: {
      it: 'Brand identity e crescita performance per una FoodTech',
      en: 'Brand identity & performance growth for a FoodTech',
    },
    summary: {
      it: 'Riposizionamento + scaling paid in 4 mercati EU.',
      en: 'Repositioning + paid scaling across 4 EU markets.',
    },
    challenge: {
      it: 'Startup post-seed con product-market fit ma identità debole e CAC fuori controllo.',
      en: 'Post-seed startup with PMF but weak identity and runaway CAC.',
    },
    approach: {
      it: 'Brand redesign editoriale, nuovo content system, modello di attribuzione multi-touch e gestione paid integrata Meta/Google/TikTok.',
      en: 'Editorial brand redesign, new content system, multi-touch attribution and integrated Meta/Google/TikTok paid management.',
    },
    outcome: {
      it: 'Round Series A chiuso a +60% sulla valutazione precedente.',
      en: 'Series A closed at +60% from previous valuation.',
    },
    kpis: [
      { value: '-38%', label: { it: 'CAC blended', en: 'blended CAC' } },
      { value: '4.2x', label: { it: 'ROAS Meta', en: 'Meta ROAS' } },
      { value: '€18M', label: { it: 'Series A chiuso', en: 'Series A closed' } },
    ],
  }),
  cs({
    slug: 'rheinwerk-germany',
    macro: 'marketing-digital',
    country: 'DEU',
    countryLabel: { it: 'Germania', en: 'Germany' },
    city: 'Frankfurt',
    year: 2024,
    sector: { it: 'Servizi Finanziari', en: 'Financial Services' },
    client: 'Rheinwerk Capital',
    image:
      'https://images.unsplash.com/photo-1607879344639-d5f8dec22a60?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400',
    title: {
      it: 'Marketing compliance-first per un asset manager',
      en: 'Compliance-first marketing for an asset manager',
    },
    summary: {
      it: 'Costruzione di un programma editoriale e di lead-gen rispettoso di MiFID/BaFin.',
      en: 'Editorial and lead-gen program built around MiFID/BaFin compliance.',
    },
    challenge: {
      it: 'L\'asset manager voleva crescere in qualità di lead senza rischi di compliance e in tempi rapidi.',
      en: 'The asset manager wanted high-quality leads without compliance risk, fast.',
    },
    approach: {
      it: 'Studio normativo congiunto con il legale, content review board interno, automazione di nurturing in DE/EN/IT con scoring proprietario.',
      en: 'Joint regulatory study with legal, internal content review board, nurturing automation in DE/EN/IT with proprietary scoring.',
    },
    outcome: {
      it: 'Leads SQL +180% in 12 mesi a parità di budget.',
      en: 'SQL leads +180% in 12 months at constant budget.',
    },
    kpis: [
      { value: '+180%', label: { it: 'lead SQL', en: 'SQL leads' } },
      { value: '0', label: { it: 'finding compliance', en: 'compliance findings' } },
      { value: '3', label: { it: 'lingue regolamentate', en: 'regulated languages' } },
    ],
  }),

  // ==================== BUSINESS DEVELOPMENT (5) ====================
  cs({
    slug: 'pampa-foods-argentina',
    macro: 'business-development',
    country: 'ARG',
    countryLabel: { it: 'Argentina', en: 'Argentina' },
    city: 'Buenos Aires',
    year: 2024,
    sector: { it: 'Agrifood Export', en: 'Agrifood Export' },
    client: 'Pampa Foods',
    image:
      'https://images.unsplash.com/photo-1611865422861-391cf5f3ba49?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400',
    title: {
      it: 'Espansione di un brand agrifood argentino in Europa',
      en: 'European expansion for an Argentine agrifood brand',
    },
    summary: {
      it: 'Apertura mercati IT, ES, DE con distribuzione retail e HoReCa.',
      en: 'Market entry into IT, ES, DE with retail and HoReCa distribution.',
    },
    challenge: {
      it: 'Brand leader sul mercato interno, nessuna esperienza di export strutturato in Europa.',
      en: 'Leader at home, no structured European export experience.',
    },
    approach: {
      it: 'Studio di posizionamento per ogni paese, scouting di 60+ distributori e buyer, negoziazione dei primi 14 contratti, coordinamento logistico e dazi.',
      en: 'Country-by-country positioning, scouting of 60+ distributors and buyers, negotiation of first 14 contracts, logistics and tariff coordination.',
    },
    outcome: {
      it: 'In 14 mesi l\'export europeo ha raggiunto il 22% dei ricavi totali.',
      en: 'In 14 months European exports reached 22% of total revenue.',
    },
    kpis: [
      { value: '14', label: { it: 'contratti firmati', en: 'contracts signed' } },
      { value: '22%', label: { it: 'ricavi da export EU', en: 'EU export revenue' } },
      { value: '3', label: { it: 'paesi attivati', en: 'countries activated' } },
    ],
  }),
  cs({
    slug: 'caucasus-tech-georgia',
    macro: 'business-development',
    country: 'GEO',
    countryLabel: { it: 'Georgia', en: 'Georgia' },
    city: 'Tbilisi',
    year: 2024,
    sector: { it: 'B2B SaaS', en: 'B2B SaaS' },
    client: 'Caucasus Tech',
    image:
      'https://images.unsplash.com/photo-1673200123361-0b51f215410a?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400',
    title: {
      it: 'Da hub regionale a player europeo per una SaaS georgiana',
      en: 'From regional hub to European player for a Georgian SaaS',
    },
    summary: {
      it: 'GTM EU, struttura sales europea e Series A da €9M.',
      en: 'EU GTM, European sales org and €9M Series A.',
    },
    challenge: {
      it: 'Eccellenza di prodotto, ma narrativa locale e team di vendita immaturo per il mercato europeo.',
      en: 'Excellent product, but local narrative and a sales team unready for the European market.',
    },
    approach: {
      it: 'Riscritta la value proposition per il pubblico EU, creato un sales playbook quadrilingue, hire di un head of sales e gestione roadshow investitori.',
      en: 'Rewrote the EU value proposition, built a quadrilingual sales playbook, hired the head of sales, ran the investor roadshow.',
    },
    outcome: {
      it: 'Series A chiuso, 26 nuovi clienti enterprise EU in 9 mesi.',
      en: 'Series A closed, 26 new EU enterprise clients in 9 months.',
    },
    kpis: [
      { value: '€9M', label: { it: 'Series A', en: 'Series A' } },
      { value: '26', label: { it: 'clienti enterprise EU', en: 'EU enterprise clients' } },
      { value: '4', label: { it: 'lingue commerciali', en: 'commercial languages' } },
    ],
  }),
  cs({
    slug: 'meridian-health-usa',
    macro: 'business-development',
    country: 'USA',
    countryLabel: { it: 'Stati Uniti', en: 'United States' },
    city: 'Boston',
    year: 2023,
    sector: { it: 'HealthTech', en: 'HealthTech' },
    client: 'Meridian Health Systems',
    image:
      'https://images.pexels.com/photos/33619969/pexels-photo-33619969.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400',
    title: {
      it: 'Acquisizione strategica di una clinica digitale',
      en: 'Strategic acquisition of a digital clinic',
    },
    summary: {
      it: 'M&A advisory, due diligence commerciale e integrazione post-deal.',
      en: 'M&A advisory, commercial DD and post-deal integration.',
    },
    challenge: {
      it: 'Identificare e integrare un asset capace di portare Meridian dal modello B2B2C al D2C in 18 mesi.',
      en: 'Identify and integrate an asset to move Meridian from B2B2C to D2C in 18 months.',
    },
    approach: {
      it: 'Long list di 32 target, due diligence commerciale su 6, supporto in negoziazione e piano di integrazione 100 giorni.',
      en: 'Long list of 32 targets, commercial DD on 6, negotiation support and 100-day integration plan.',
    },
    outcome: {
      it: 'Deal chiuso con multipli inferiori del 18% al benchmark di settore.',
      en: 'Deal closed at multiples 18% below industry benchmark.',
    },
    kpis: [
      { value: '32→1', label: { it: 'target → deal', en: 'targets → deal' } },
      { value: '-18%', label: { it: 'multiplo vs benchmark', en: 'multiple vs benchmark' } },
      { value: '100', label: { it: 'giorni di integrazione', en: 'integration days' } },
    ],
  }),
  cs({
    slug: 'altavela-spain',
    macro: 'business-development',
    country: 'ESP',
    countryLabel: { it: 'Spagna', en: 'Spain' },
    city: 'Barcelona',
    year: 2024,
    sector: { it: 'CleanTech', en: 'CleanTech' },
    client: 'AltaVela Energía',
    image:
      'https://images.unsplash.com/photo-1682282910440-0e054ff0dce5?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400',
    title: {
      it: 'Strutturazione di un round growth da €24M',
      en: 'Structuring a €24M growth round',
    },
    summary: {
      it: 'Equity story, modello finanziario e investor relations.',
      en: 'Equity story, financial model and investor relations.',
    },
    challenge: {
      it: 'Storia tecnica eccezionale ma narrativa finanziaria poco persuasiva per fondi growth europei.',
      en: 'Outstanding technical story but a financial narrative not persuasive enough for European growth funds.',
    },
    approach: {
      it: 'Riscrittura della equity story, modello unit economics granulare, data room editoriale, introduzione di 31 fondi qualificati.',
      en: 'Rewritten equity story, granular unit economics model, editorial data room, intros to 31 qualified funds.',
    },
    outcome: {
      it: 'Round chiuso in 4 mesi con un lead investor tier-1.',
      en: 'Round closed in 4 months with a tier-1 lead investor.',
    },
    kpis: [
      { value: '€24M', label: { it: 'growth round', en: 'growth round' } },
      { value: '31', label: { it: 'fondi engaged', en: 'funds engaged' } },
      { value: '4', label: { it: 'mesi di esecuzione', en: 'months of execution' } },
    ],
  }),
  cs({
    slug: 'borgo-italy-bd',
    macro: 'business-development',
    country: 'ITA',
    countryLabel: { it: 'Italia', en: 'Italy' },
    city: 'Roma',
    year: 2023,
    sector: { it: 'Hospitality', en: 'Hospitality' },
    client: 'Borgo Antico Collection',
    image:
      'https://images.unsplash.com/photo-1603475845559-7f45802958db?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400',
    title: {
      it: 'Joint venture internazionale per una collezione di hotel',
      en: 'International joint venture for a hotel collection',
    },
    summary: {
      it: 'Negoziazione e strutturazione di una JV USA–Italia.',
      en: 'Negotiation and structuring of a USA–Italy JV.',
    },
    challenge: {
      it: 'Una collezione di 7 strutture italiane voleva accedere a capitale e domanda americana mantenendo controllo operativo.',
      en: 'A 7-property Italian collection wanted access to US capital and demand while keeping operational control.',
    },
    approach: {
      it: 'Disegno della governance, term sheet bilanciato, modello revenue sharing, supporto legale italiano e statunitense.',
      en: 'Governance design, balanced term sheet, revenue share model, US + Italy legal support.',
    },
    outcome: {
      it: 'JV operativa in 5 mesi, +34% revenue annuali.',
      en: 'JV live in 5 months, +34% annual revenue.',
    },
    kpis: [
      { value: '7', label: { it: 'strutture coinvolte', en: 'properties involved' } },
      { value: '+34%', label: { it: 'revenue annuali', en: 'annual revenue' } },
      { value: '5', label: { it: 'mesi al closing', en: 'months to closing' } },
    ],
  }),

  // ==================== REAL ESTATE INVESTMENTS (5) ====================
  cs({
    slug: 'palmera-resort-peru',
    macro: 'real-estate',
    country: 'PER',
    countryLabel: { it: 'Perù', en: 'Peru' },
    city: 'Paracas',
    year: 2023,
    sector: { it: 'Hospitality Luxury', en: 'Luxury Hospitality' },
    client: 'Palmera Resort Holdings',
    image:
      'https://images.unsplash.com/photo-1730063527029-74df8363fd76?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400',
    title: {
      it: 'Sviluppo greenfield di un resort eco-luxury',
      en: 'Greenfield development of an eco-luxury resort',
    },
    summary: {
      it: 'Da terreno a 64 ville operative in 28 mesi.',
      en: 'From raw land to 64 operational villas in 28 months.',
    },
    challenge: {
      it: 'Sviluppare un resort di lusso sostenibile in un\'area protetta con vincoli ambientali stringenti.',
      en: 'Developing a sustainable luxury resort in a protected area with strict environmental constraints.',
    },
    approach: {
      it: 'Capital structuring tramite club deal internazionale, master plan certificato, gestione end-to-end di permitting e cantiere.',
      en: 'Capital structuring via international club deal, certified master plan, end-to-end permitting and construction management.',
    },
    outcome: {
      it: 'IRR >19% e occupazione media del 78% dal secondo anno.',
      en: 'IRR >19% and 78% average occupancy from year two.',
    },
    kpis: [
      { value: '64', label: { it: 'ville', en: 'villas' } },
      { value: '19%', label: { it: 'IRR target', en: 'target IRR' } },
      { value: '28', label: { it: 'mesi a regime', en: 'months to ramp' } },
    ],
  }),
  cs({
    slug: 'manhattan-tower-usa',
    macro: 'real-estate',
    country: 'USA',
    countryLabel: { it: 'Stati Uniti', en: 'United States' },
    city: 'New York',
    year: 2024,
    sector: { it: 'Mixed-use Urban', en: 'Mixed-use Urban' },
    client: 'Hudson Pier Partners',
    image:
      'https://images.pexels.com/photos/33619969/pexels-photo-33619969.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400',
    title: {
      it: 'Riqualificazione mixed-use a Manhattan',
      en: 'Mixed-use repositioning in Manhattan',
    },
    summary: {
      it: 'Edificio storico convertito in residenze + retail di prestigio.',
      en: 'Heritage building converted into prestige residential + retail.',
    },
    challenge: {
      it: 'Asset Class B obsoleto in un\'area in transizione: necessario un riposizionamento ambizioso.',
      en: 'Obsolete Class B asset in a transitioning area requiring an ambitious reposition.',
    },
    approach: {
      it: 'Analisi mercato e tenant mix, capital plan con club deal italo-americano, regia integrata con architetti e general contractor.',
      en: 'Market and tenant mix analysis, capital plan via Italo-American club deal, integrated direction with architects and GC.',
    },
    outcome: {
      it: 'Valore d\'asset +52% post-stabilizzazione.',
      en: 'Asset value +52% after stabilization.',
    },
    kpis: [
      { value: '+52%', label: { it: 'valore asset', en: 'asset value' } },
      { value: '94%', label: { it: 'occupancy', en: 'occupancy' } },
      { value: '$78M', label: { it: 'capital deployed', en: 'capital deployed' } },
    ],
  }),
  cs({
    slug: 'tbilisi-residences-geo',
    macro: 'real-estate',
    country: 'GEO',
    countryLabel: { it: 'Georgia', en: 'Georgia' },
    city: 'Tbilisi',
    year: 2024,
    sector: { it: 'Residenziale Premium', en: 'Premium Residential' },
    client: 'Mtatsminda Residences',
    image:
      'https://images.unsplash.com/photo-1673200123361-0b51f215410a?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400',
    title: {
      it: 'Strutturazione di un fondo immobiliare per la nuova Tbilisi',
      en: 'Real estate fund for the new Tbilisi',
    },
    summary: {
      it: 'Veicolo di investimento per residenze premium nel cuore della capitale.',
      en: 'Investment vehicle for premium residences in the heart of the capital.',
    },
    challenge: {
      it: 'Capitale internazionale interessato al boom di Tbilisi ma senza un veicolo strutturato e conforme.',
      en: 'International capital interested in the Tbilisi boom but with no structured, compliant vehicle.',
    },
    approach: {
      it: 'Disegno del fondo (struttura EU + locale), pipeline di 9 asset, governance investor-friendly e reporting trimestrale.',
      en: 'Fund design (EU + local structure), 9-asset pipeline, investor-friendly governance and quarterly reporting.',
    },
    outcome: {
      it: 'Fundraising da €18M chiuso in due closing successivi.',
      en: '€18M fundraising closed across two consecutive closings.',
    },
    kpis: [
      { value: '€18M', label: { it: 'AUM', en: 'AUM' } },
      { value: '9', label: { it: 'asset in pipeline', en: 'pipeline assets' } },
      { value: '12%', label: { it: 'yield target', en: 'target yield' } },
    ],
  }),
  cs({
    slug: 'munich-living-germany',
    macro: 'real-estate',
    country: 'DEU',
    countryLabel: { it: 'Germania', en: 'Germany' },
    city: 'München',
    year: 2023,
    sector: { it: 'Residenziale BTR', en: 'Build-to-Rent' },
    client: 'München Living Capital',
    image:
      'https://images.unsplash.com/photo-1607879344639-d5f8dec22a60?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400',
    title: {
      it: 'Portfolio Build-to-Rent in area metropolitana',
      en: 'Build-to-Rent portfolio across the metro area',
    },
    summary: {
      it: 'Acquisizione e ristrutturazione di 4 building residenziali.',
      en: 'Acquisition and refurbishment of 4 residential buildings.',
    },
    challenge: {
      it: 'Mercato BTR competitivo a Monaco e ESG come fattore decisionale chiave per gli LP.',
      en: 'Competitive Munich BTR market with ESG as key LP decision driver.',
    },
    approach: {
      it: 'Selezione asset con scoring ESG proprietario, retrofit energetico mirato, strutturazione di un fondo Lux + GP locale tedesco.',
      en: 'Asset selection with proprietary ESG scoring, targeted energy retrofit, Lux fund + German local GP structuring.',
    },
    outcome: {
      it: 'Yield stabilizzato al 5.4% con classificazione A+.',
      en: 'Stabilized yield at 5.4% with A+ classification.',
    },
    kpis: [
      { value: '4', label: { it: 'building', en: 'buildings' } },
      { value: '5.4%', label: { it: 'yield stabilizzato', en: 'stabilized yield' } },
      { value: 'A+', label: { it: 'rating ESG', en: 'ESG rating' } },
    ],
  }),
  cs({
    slug: 'costa-mediterranea-italy',
    macro: 'real-estate',
    country: 'ITA',
    countryLabel: { it: 'Italia', en: 'Italy' },
    city: 'Costa Smeralda',
    year: 2024,
    sector: { it: 'Luxury Resort', en: 'Luxury Resort' },
    client: 'Costa Mediterranea Group',
    image:
      'https://images.unsplash.com/photo-1603475845559-7f45802958db?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400',
    title: {
      it: 'Riposizionamento di un resort 5 stelle italiano',
      en: 'Repositioning of an Italian 5-star resort',
    },
    summary: {
      it: 'Brand, operations, revenue management e capex plan integrati.',
      en: 'Brand, operations, revenue management and capex plan integrated.',
    },
    challenge: {
      it: 'Resort iconico ma fermo su standard di servizio del 2010 e ADR sotto-mercato.',
      en: 'Iconic resort stuck on 2010 service standards and below-market ADR.',
    },
    approach: {
      it: 'Brand audit e re-design, programma di formazione del personale, nuova revenue strategy e piano capex su 3 anni.',
      en: 'Brand audit and redesign, staff training program, new revenue strategy and a 3-year capex plan.',
    },
    outcome: {
      it: 'ADR +41% nella prima stagione, NPS ospiti da 41 a 78.',
      en: 'ADR +41% in the first season, guest NPS from 41 to 78.',
    },
    kpis: [
      { value: '+41%', label: { it: 'ADR', en: 'ADR' } },
      { value: '41→78', label: { it: 'NPS ospiti', en: 'guest NPS' } },
      { value: '3', label: { it: 'anni di capex plan', en: 'years of capex plan' } },
    ],
  }),
];

export function getCasesByMacro(slug) {
  return CASE_STUDIES.filter((c) => c.macro === slug);
}

export function getCaseBySlug(slug) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
