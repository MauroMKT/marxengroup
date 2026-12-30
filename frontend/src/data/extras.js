// Booking, cookie consent and sectors strings + data. {it,en} pairs are auto-translated.

export const BOOKING_TEXT = {
  eyebrow: { it: 'Call gratuita di 30 minuti', en: 'Free 30-minute call' },
  title: { it: 'Prenotate la vostra call', en: 'Book your call' },
  body: {
    it: 'Scegliete giorno e orario: un consulente vi ascolterà, capirà obiettivi e priorità e vi proporrà i primi passi concreti.',
    en: 'Pick a day and time: a consultant will listen, understand your goals and priorities and suggest concrete first steps.',
  },
  pick_day: { it: 'Scegliete il giorno', en: 'Choose the day' },
  pick_time: { it: 'Scegliete l\'orario', en: 'Choose the time' },
  tz_note: { it: 'Orari mostrati nel vostro fuso orario', en: 'Times shown in your time zone' },
  no_slots: { it: 'Nessun orario disponibile in questo giorno', en: 'No times available on this day' },
  loading: { it: 'Caricamento orari...', en: 'Loading times...' },
  your_details: { it: 'I vostri dati', en: 'Your details' },
  notes: { it: 'Di cosa volete parlare (facoltativo)', en: 'What would you like to discuss (optional)' },
  confirm: { it: 'Conferma la prenotazione', en: 'Confirm booking' },
  sending: { it: 'Prenotazione in corso...', en: 'Booking...' },
  change: { it: 'Cambia orario', en: 'Change time' },
  done_title: { it: 'Call prenotata', en: 'Call booked' },
  done_body: {
    it: 'Vi abbiamo inviato una email di conferma. Riceverete il link della videochiamata prima dell\'incontro.',
    en: 'We have sent you a confirmation email. You will receive the video call link before the meeting.',
  },
  taken: { it: 'Questo orario è appena stato prenotato, sceglietene un altro', en: 'This time was just booked, please choose another' },
  error: { it: 'Prenotazione non riuscita, riprovate tra qualche minuto', en: 'Booking failed, please try again in a few minutes' },
  cta: { it: 'Prenota la call gratuita', en: 'Book the free call' },
};

export const CONSENT_TEXT = {
  title: { it: 'Rispettiamo la vostra privacy', en: 'We respect your privacy' },
  body: {
    it: 'Usiamo strumenti tecnici necessari al funzionamento del sito. Con il vostro consenso potremo usare anche statistiche anonime di visita e strumenti di marketing.',
    en: 'We use technical tools required for the website to work. With your consent we may also use anonymous visit statistics and marketing tools.',
  },
  accept: { it: 'Accetta tutti', en: 'Accept all' },
  reject: { it: 'Solo necessari', en: 'Necessary only' },
  customize: { it: 'Personalizza', en: 'Customise' },
  save: { it: 'Salva preferenze', en: 'Save preferences' },
  policy: { it: 'Cookie policy', en: 'Cookie policy' },
  prefs: { it: 'Preferenze cookie', en: 'Cookie preferences' },
  necessary: { it: 'Necessari', en: 'Necessary' },
  necessary_desc: { it: 'Lingua scelta e funzionamento offline. Sempre attivi.', en: 'Chosen language and offline mode. Always active.' },
  analytics: { it: 'Statistiche', en: 'Statistics' },
  analytics_desc: { it: 'Ci aiutano a capire quali pagine sono più utili, in forma anonima.', en: 'Help us understand which pages are most useful, anonymously.' },
  marketing: { it: 'Marketing', en: 'Marketing' },
  marketing_desc: { it: 'Misurano l\'efficacia delle nostre campagne pubblicitarie.', en: 'Measure the effectiveness of our advertising campaigns.' },
  always: { it: 'Sempre attivi', en: 'Always active' },
};

export const SECTORS_TEXT = {
  nav: { it: 'Settori', en: 'Sectors' },
  eyebrow: { it: 'Settori', en: 'Sectors' },
  title: { it: 'Conosciamo il vostro settore', en: 'We know your industry' },
  subtitle: {
    it: 'Ogni settore ha regole, clienti e sfide diverse. Ecco come aiutiamo le imprese in ciascuno di essi, con i progetti che lo dimostrano.',
    en: 'Every industry has different rules, customers and challenges. Here is how we help businesses in each of them, with the projects that prove it.',
  },
  challenges: { it: 'Le sfide tipiche', en: 'Typical challenges' },
  how: { it: 'Come vi aiutiamo', en: 'How we help' },
  cases: { it: 'Casi studio del settore', en: 'Sector case studies' },
  articles: { it: 'Articoli per questo settore', en: 'Articles for this sector' },
  jump: { it: 'Vai al settore', en: 'Go to sector' },
};

export const SECTORS = [
  {
    slug: 'real-estate',
    icon: 'Building2',
    name: { it: 'Real Estate', en: 'Real Estate' },
    intro: {
      it: 'Sviluppatori, fondi, agenzie e gestori immobiliari che devono vendere o affittare più in fretta, trovare capitali e costruire con standard certificati.',
      en: 'Developers, funds, agencies and property managers who need to sell or let faster, raise capital and build to certified standards.',
    },
    challenges: [
      { it: 'Vendere su carta ad acquirenti esteri', en: 'Selling off-plan to foreign buyers' },
      { it: 'Trovare investitori e partner affidabili', en: 'Finding reliable investors and partners' },
      { it: 'Requisiti ESG per accedere ai finanziamenti', en: 'ESG requirements to access financing' },
    ],
    services: [
      ['marketing-digital', 'performance-marketing'],
      ['marketing-digital', 'web-ecommerce-app-development'],
      ['business-development', 'fundraising'],
      ['sistemi-integrati-gestione', 'sistema-integrato'],
    ],
    posts: ['mercato-immobiliare-batumi-2026', 'btr-germania-2026', 'documenti-rogito-italia-2026'],
    cases: ['residenze-batumi-georgia', 'fondo-residenziale-madrid', 'sviluppatore-iso-milano'],
  },
  {
    slug: 'moda',
    icon: 'Shirt',
    name: { it: 'Moda e Lusso', en: 'Fashion and Luxury' },
    intro: {
      it: 'Brand di moda, accessori, maison del lusso e produttori tessili che vogliono vendere direttamente ai clienti, entrare nei negozi giusti all\'estero e dimostrare una filiera sostenibile.',
      en: 'Fashion and accessories brands, luxury houses and textile producers who want to sell directly to customers, get into the right stores abroad and prove a sustainable supply chain.',
    },
    challenges: [
      { it: 'Dipendenza da marketplace e distributori', en: 'Dependence on marketplaces and distributors' },
      { it: 'Accesso a boutique e grandi magazzini esteri', en: 'Access to boutiques and department stores abroad' },
      { it: 'Prove di sostenibilità richieste dai marchi', en: 'Sustainability proof required by brands' },
    ],
    services: [
      ['marketing-digital', 'brand-strategy'],
      ['marketing-digital', 'web-ecommerce-app-development'],
      ['business-development', 'partnerships-channel'],
      ['sistemi-integrati-gestione', 'iso-14001-ambiente'],
    ],
    posts: ['ecommerce-moda-vendita-diretta-2026', 'brand-moda-italiano-stati-uniti', 'sostenibilita-filiera-moda-iso-14001'],
    cases: ['brand-moda-milano-germania', 'moda-italiana-usa-retail', 'tessile-alpaca-iso-peru'],
  },
  {
    slug: 'retail-ecommerce',
    icon: 'ShoppingBag',
    name: { it: 'Retail ed E-commerce', en: 'Retail and E-commerce' },
    intro: {
      it: 'Negozi fisici e online che devono attirare clienti, aumentare le vendite e offrire un\'esperienza unica su ogni canale.',
      en: 'Physical and online stores that need to attract customers, grow sales and deliver a seamless experience on every channel.',
    },
    challenges: [
      { it: 'Costi di acquisizione clienti in crescita', en: 'Rising customer acquisition costs' },
      { it: 'Negozio e online che non si parlano', en: 'Stores and online channels working in silos' },
      { it: 'Concorrenza dei grandi marketplace', en: 'Competition from large marketplaces' },
    ],
    services: [
      ['marketing-digital', 'performance-marketing'],
      ['marketing-digital', 'web-ecommerce-app-development'],
      ['marketing-digital', 'brand-strategy'],
    ],
    posts: ['headless-commerce-vs-shopify', 'seo-multilingua-core-web-vitals-2026', 'marketing-automation-crm-2026'],
    cases: ['helios-retail-usa', 'andes-ecom-peru'],
  },
  {
    slug: 'industria-manifattura',
    icon: 'Factory',
    name: { it: 'Industria e Manifattura', en: 'Industry and Manufacturing' },
    intro: {
      it: 'Aziende produttive che vogliono trovare nuovi clienti B2B, qualificarsi presso i grandi gruppi e lavorare con processi certificati.',
      en: 'Manufacturers that want to find new B2B customers, qualify with major groups and work with certified processes.',
    },
    challenges: [
      { it: 'Vendite affidate solo a fiere e passaparola', en: 'Sales relying only on trade fairs and word of mouth' },
      { it: 'Certificazioni richieste dai clienti', en: 'Certifications required by customers' },
      { it: 'Processi interni lenti e poco tracciati', en: 'Slow, poorly tracked internal processes' },
    ],
    services: [
      ['sistemi-integrati-gestione', 'iso-9001-qualita'],
      ['marketing-digital', 'digital-transformation'],
      ['business-development', 'crm-erp-development'],
    ],
    posts: ['crm-ad-hoc-vs-salesforce', 'ai-generativa-marketing-b2b-2026', 'm-and-a-cross-border-2026'],
    cases: ['lattanzio-italy', 'meccanica-iso9001-italia'],
  },
  {
    slug: 'agroalimentare',
    icon: 'Wheat',
    name: { it: 'Agroalimentare e Food', en: 'Agri-food and Food' },
    intro: {
      it: 'Produttori ed esportatori alimentari che devono raggiungere nuovi mercati e rispondere alle richieste di sostenibilità della grande distribuzione.',
      en: 'Food producers and exporters who need to reach new markets and meet the sustainability demands of large retailers.',
    },
    challenges: [
      { it: 'Accesso ai mercati esteri e ai distributori', en: 'Access to foreign markets and distributors' },
      { it: 'Prove concrete di sostenibilità', en: 'Concrete proof of sustainability' },
      { it: 'Marchio poco conosciuto fuori dal paese', en: 'Little brand awareness abroad' },
    ],
    services: [
      ['business-development', 'market-entry'],
      ['sistemi-integrati-gestione', 'iso-14001-ambiente'],
      ['marketing-digital', 'global-expansion-mkt'],
    ],
    posts: ['espansione-ue-startup-latam', 'cross-border-deals-usa-italia', 'seo-multilingua-core-web-vitals-2026'],
    cases: ['pampa-foods-argentina', 'agroalimentare-iso14001-spagna', 'mercado-iberia-spain'],
  },
  {
    slug: 'tecnologia-finanza-salute',
    icon: 'Cpu',
    name: { it: 'Tecnologia, Finanza e Salute', en: 'Technology, Finance and Health' },
    intro: {
      it: 'Software house, fintech e aziende sanitarie che devono crescere in fretta, proteggere i dati e convincere clienti e investitori.',
      en: 'Software companies, fintechs and healthcare businesses that must grow fast, protect data and win over customers and investors.',
    },
    challenges: [
      { it: 'Cicli di vendita lunghi e complessi', en: 'Long, complex sales cycles' },
      { it: 'Sicurezza dei dati e conformità normativa', en: 'Data security and regulatory compliance' },
      { it: 'Ricerca di capitali per crescere', en: 'Raising capital to grow' },
    ],
    services: [
      ['business-development', 'sales-enablement'],
      ['business-development', 'fundraising'],
      ['sistemi-integrati-gestione', 'iso-27001-sicurezza-informazioni'],
    ],
    posts: ['cybersecurity-imprese-2026', 'gdpr-dati-sensibili-2026', 'pitch-deck-series-a-2026'],
    cases: ['caucasus-tech-georgia', 'meridian-health-usa', 'rheinwerk-germany'],
  },
  {
    slug: 'costruzioni-energia',
    icon: 'HardHat',
    name: { it: 'Costruzioni, Energia e Ambiente', en: 'Construction, Energy and Environment' },
    intro: {
      it: 'Imprese di costruzione, infrastrutture ed energia rinnovabile dove sicurezza, gare d\'appalto e impatto ambientale fanno la differenza.',
      en: 'Construction, infrastructure and renewable energy companies where safety, tenders and environmental impact make the difference.',
    },
    challenges: [
      { it: 'Sicurezza dei lavoratori in cantiere', en: 'Worker safety on site' },
      { it: 'Requisiti per partecipare alle gare', en: 'Requirements to take part in tenders' },
      { it: 'Partner e capitali per nuovi progetti', en: 'Partners and capital for new projects' },
    ],
    services: [
      ['sistemi-integrati-gestione', 'iso-45001-sicurezza'],
      ['sistemi-integrati-gestione', 'sistema-integrato'],
      ['business-development', 'partnerships-channel'],
    ],
    posts: ['btr-germania-2026', 'm-and-a-cross-border-2026', 'cross-border-deals-usa-italia'],
    cases: ['costruzioni-iso45001-peru', 'altavela-spain'],
  },
  {
    slug: 'turismo-hospitality',
    icon: 'Hotel',
    name: { it: 'Turismo e Hospitality', en: 'Tourism and Hospitality' },
    intro: {
      it: 'Hotel, strutture ricettive e operatori turistici che vogliono più prenotazioni dirette, ospiti internazionali e partner affidabili.',
      en: 'Hotels, accommodation and tour operators who want more direct bookings, international guests and reliable partners.',
    },
    challenges: [
      { it: 'Dipendenza dai portali di prenotazione', en: 'Dependence on booking portals' },
      { it: 'Stagionalità e occupazione irregolare', en: 'Seasonality and uneven occupancy' },
      { it: 'Visibilità sui mercati esteri', en: 'Visibility in foreign markets' },
    ],
    services: [
      ['marketing-digital', 'performance-marketing'],
      ['business-development', 'partnerships-channel'],
      ['business-development', 'internationalization'],
    ],
    posts: ['hospitality-luxury-costa-smeralda', 'seo-multilingua-core-web-vitals-2026', 'marketing-automation-crm-2026'],
    cases: ['borgo-italy-bd'],
  },
];

export const MANAGE_TEXT = {
  eyebrow: { it: 'La vostra prenotazione', en: 'Your booking' },
  title: { it: 'Gestite la vostra call', en: 'Manage your call' },
  current: { it: 'Call prenotata', en: 'Booked call' },
  cancelled: { it: 'Call annullata', en: 'Call cancelled' },
  reschedule: { it: 'Sposta la call', en: 'Reschedule' },
  cancel: { it: 'Annulla la call', en: 'Cancel the call' },
  confirm_q: { it: 'Volete davvero annullare questa call?', en: 'Do you really want to cancel this call?' },
  confirm_yes: { it: 'Sì, annulla', en: 'Yes, cancel' },
  moved: { it: 'Fatto, vi abbiamo inviato una nuova conferma via email', en: 'Done, we have sent you a new confirmation by email' },
  taken: { it: 'Questo orario è appena stato prenotato, sceglietene un altro', en: 'This time was just booked, please choose another' },
  error: { it: 'Operazione non riuscita, riprovate tra qualche minuto', en: 'Something went wrong, please try again in a few minutes' },
  not_found: { it: 'Prenotazione non trovata', en: 'Booking not found' },
  rebook: { it: 'Prenota una nuova call', en: 'Book a new call' },
};
