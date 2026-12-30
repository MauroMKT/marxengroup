// 13 case studies — 5 marketing, 5 business development, 3 sistemi integrati di gestione (qualità, sicurezza, ambiente).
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
      'https://images.unsplash.com/photo-1522083165195-3424ed129620?auto=format&fit=crop&w=1600&q=85',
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
      'https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&w=1600&q=85',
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
      'https://images.unsplash.com/photo-1520175480921-4edfa2983e0f?auto=format&fit=crop&w=1600&q=85',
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
      'https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1600&q=85',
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
      'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1600&q=85',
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
      'https://images.unsplash.com/photo-1665254369274-4b459f3ce48c?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600',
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
    city: 'Batumi',
    year: 2024,
    sector: { it: 'B2B SaaS', en: 'B2B SaaS' },
    client: 'Caucasus Tech',
    image:
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1600&q=85',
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
      'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1600&q=85',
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
      'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1600&q=85',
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
      'https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=1600&q=85',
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

  // ==================== SISTEMI INTEGRATI DI GESTIONE (3) ====================
  cs({
    slug: 'meccanica-iso9001-italia',
    macro: 'sistemi-integrati-gestione',
    country: 'ITA',
    countryLabel: { it: 'Italia', en: 'Italy' },
    city: 'Brescia',
    year: 2024,
    sector: { it: 'Meccanica di Precisione', en: 'Precision Engineering' },
    client: 'Officine Valtrompia',
    image:
      'https://images.unsplash.com/photo-1700727448686-b314cb5f9948?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600',
    title: {
      it: 'Qualità certificata ISO 9001 per entrare nella filiera automotive',
      en: 'ISO 9001 certified quality to enter the automotive supply chain',
    },
    summary: {
      it: 'Sistema di gestione qualità costruito da zero e certificato al primo audit per un fornitore di componenti meccanici.',
      en: 'Quality management system built from scratch and certified at first audit for a mechanical components supplier.',
    },
    challenge: {
      it: 'L\'azienda perdeva gare con i grandi gruppi automotive per assenza di certificazione: processi non documentati, scarti al 6% e tracciabilità dei lotti affidata alla memoria degli operatori.',
      en: 'The company was losing tenders with major automotive groups due to lack of certification: undocumented processes, 6% scrap rate and batch traceability relying on operators\' memory.',
    },
    approach: {
      it: 'Gap analysis iniziale, mappatura dei processi, definizione di procedure e indicatori, digitalizzazione della tracciabilità, formazione di 4 auditor interni e audit pre-certificazione.',
      en: 'Initial gap analysis, process mapping, definition of procedures and KPIs, digital traceability, training of 4 internal auditors and pre-certification audit.',
    },
    outcome: {
      it: 'Certificazione ISO 9001 ottenuta in 7 mesi senza non conformità maggiori e qualifica come fornitore di due gruppi automotive europei.',
      en: 'ISO 9001 certification achieved in 7 months with no major non-conformities and qualification as supplier for two European automotive groups.',
    },
    kpis: [
      { value: '7', label: { it: 'mesi alla certificazione', en: 'months to certification' } },
      { value: '-58%', label: { it: 'scarti di produzione', en: 'production scrap' } },
      { value: '2', label: { it: 'nuovi clienti automotive', en: 'new automotive clients' } },
    ],
  }),
  cs({
    slug: 'costruzioni-iso45001-peru',
    macro: 'sistemi-integrati-gestione',
    country: 'PER',
    countryLabel: { it: 'Perù', en: 'Peru' },
    city: 'Arequipa',
    year: 2023,
    sector: { it: 'Costruzioni e Infrastrutture', en: 'Construction & Infrastructure' },
    client: 'Constructora Misti',
    image:
      'https://images.pexels.com/photos/11139140/pexels-photo-11139140.jpeg?auto=compress&cs=tinysrgb&w=1600',
    title: {
      it: 'Sicurezza sul lavoro ISO 45001 per oltre 600 operai in cantiere',
      en: 'ISO 45001 occupational safety for over 600 site workers',
    },
    summary: {
      it: 'Sistema di gestione salute e sicurezza esteso a 9 cantieri attivi, con riduzione drastica degli infortuni.',
      en: 'Health and safety management system rolled out across 9 active sites, with a sharp reduction in injuries.',
    },
    challenge: {
      it: 'Un indice infortuni superiore alla media di settore e la richiesta dei committenti minerari di una certificazione ISO 45001 entro dodici mesi.',
      en: 'An injury rate above the sector average and mining clients requiring ISO 45001 certification within twelve months.',
    },
    approach: {
      it: 'Valutazione dei rischi per mansione, procedure operative di cantiere, programma di formazione in spagnolo e quechua, sistema digitale di segnalazione dei quasi-incidenti e audit interni mensili.',
      en: 'Task-based risk assessment, site operating procedures, training programme in Spanish and Quechua, digital near-miss reporting system and monthly internal audits.',
    },
    outcome: {
      it: 'Certificazione ISO 45001 in 10 mesi e un anno intero senza infortuni gravi su tutti i cantieri.',
      en: 'ISO 45001 certification in 10 months and a full year without serious injuries across all sites.',
    },
    kpis: [
      { value: '-72%', label: { it: 'infortuni con assenza', en: 'lost-time injuries' } },
      { value: '600+', label: { it: 'lavoratori formati', en: 'workers trained' } },
      { value: '9', label: { it: 'cantieri certificati', en: 'sites certified' } },
    ],
  }),
  cs({
    slug: 'agroalimentare-iso14001-spagna',
    macro: 'sistemi-integrati-gestione',
    country: 'ESP',
    countryLabel: { it: 'Spagna', en: 'Spain' },
    city: 'Valencia',
    year: 2024,
    sector: { it: 'Agroalimentare', en: 'Agri-food' },
    client: 'Huerta Mediterránea',
    image:
      'https://images.unsplash.com/photo-1771178301028-49a922aefccd?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600',
    title: {
      it: 'Gestione ambientale ISO 14001 per un gruppo agroalimentare esportatore',
      en: 'ISO 14001 environmental management for an exporting agri-food group',
    },
    summary: {
      it: 'Riduzione di consumi idrici, rifiuti ed emissioni con un sistema ambientale certificato richiesto dalla GDO del Nord Europa.',
      en: 'Reduced water use, waste and emissions with a certified environmental system required by Northern European retailers.',
    },
    challenge: {
      it: 'I principali clienti della grande distribuzione nordeuropea chiedevano prove misurabili di sostenibilità, mentre consumi idrici e rifiuti di lavorazione erano in crescita.',
      en: 'Key Northern European retail clients demanded measurable proof of sustainability, while water consumption and processing waste were rising.',
    },
    approach: {
      it: 'Analisi ambientale iniziale, registro degli aspetti e degli obblighi normativi, piano di efficienza idrica, recupero degli scarti organici, monitoraggio energetico e formazione del personale.',
      en: 'Initial environmental review, register of aspects and legal obligations, water efficiency plan, organic waste recovery, energy monitoring and staff training.',
    },
    outcome: {
      it: 'Certificazione ISO 14001 ottenuta in 8 mesi e contratti di fornitura rinnovati con tre catene della GDO europea.',
      en: 'ISO 14001 certification obtained in 8 months and supply contracts renewed with three European retail chains.',
    },
    kpis: [
      { value: '-34%', label: { it: 'consumi idrici', en: 'water consumption' } },
      { value: '81%', label: { it: 'rifiuti recuperati', en: 'waste recovered' } },
      { value: '-22%', label: { it: 'emissioni CO2', en: 'CO2 emissions' } },
    ],
  }),
];

export function getCasesByMacro(slug) {
  return CASE_STUDIES.filter((c) => c.macro === slug);
}

export function getCaseBySlug(slug) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
