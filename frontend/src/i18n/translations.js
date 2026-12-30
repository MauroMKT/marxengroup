// Marxen Group — i18n dictionary
// Active full translations: IT, EN. Other languages keep IT/EN fallback for now (functional switcher).

export const LOCALES = [
  { code: 'it', label: 'Italiano', short: 'IT' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'es', label: 'Español', short: 'ES' },
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
  { code: 'pt', label: 'Português', short: 'PT' },
  { code: 'ru', label: 'Русский', short: 'RU' },
  { code: 'zh', label: '中文', short: 'ZH' },
  { code: 'ar', label: 'العربية', short: 'AR' },
];

export const RTL_LOCALES = ['ar'];

const it = {
  nav: {
    home: 'Home',
    services: 'Servizi',
    cases: 'Casi Studio',
    blog: 'Blog',
    about: 'Chi siamo',
    contact: 'Contatti',
  },
  cta: {
    contact: 'Inizia il dialogo',
    discover: 'Scopri di più',
    explore: 'Esplora i servizi',
    cases: 'Vedi i casi studio',
    learn_more: 'Approfondisci',
    back: 'Indietro',
    submit: 'Invia richiesta',
  },
  hero: {
    eyebrow: 'Marxen Group — Strategia dalla tua parte',
    title_a: 'Strategia',
    title_b: 'dalla tua parte',
    subtitle:
      'Siamo una startup internazionale che cammina al fianco dei propri clienti. Marketing, business development e sistemi integrati di gestione: tre orizzonti, una sola filosofia — comprendere le tue mete prima di costruire la rotta.',
    primary_cta: 'Parlaci del tuo progetto',
    secondary_cta: 'Scopri come lavoriamo',
    metric_1: 'paesi attivi',
    metric_2: 'verticali integrati',
    metric_3: 'lingue di servizio',
    scroll: 'Scorri',
  },
  manifesto: {
    eyebrow: 'Il nostro manifesto',
    title_a: 'Non vendiamo soluzioni',
    title_b: 'Costruiamo direzioni',
    body:
      'Ogni cliente ha una meta. La nostra forza è metterci dalla sua parte del tavolo, ascoltare prima di proporre, capire prima di consigliare. Da qui nascono strategie che non sembrano "di consulenza", ma sembrano tue.',
    pillar_1_title: 'Empatia operativa',
    pillar_1_body:
      'Capire il cliente significa vivere il suo contesto: mercato, persone, vincoli, ambizioni. Solo così la strategia diventa eseguibile.',
    pillar_2_title: 'Visione cross-verticale',
    pillar_2_body:
      'Marketing, sviluppo business e sistemi integrati di gestione dialogano costantemente: la stessa visione, declinata su tre fronti complementari.',
    pillar_3_title: 'Esecuzione internazionale',
    pillar_3_body:
      'Operiamo tra Europa e Americhe con team locali e standard globali. Lo stesso linguaggio in nove lingue, lo stesso rigore in ogni mercato.',
  },
  services: {
    eyebrow: 'Cosa facciamo',
    title: 'Tre orizzonti, un metodo',
    subtitle:
      'Esploriamo ogni macro-area come un ecosistema integrato. Clicca per scoprire i servizi specifici di ognuna.',
    discover: 'Scopri l\'area',
  },
  cases: {
    eyebrow: 'Casi studio',
    title: 'Storie reali, risultati misurabili',
    subtitle:
      'Selezione di progetti tra USA, Perù, Italia, Spagna, Georgia, Germania e Argentina. Cinque per ogni area di competenza.',
    filter_all: 'Tutti',
    challenge: 'Sfida',
    approach: 'Approccio',
    outcome: 'Risultato',
    kpis: 'Indicatori chiave',
    sector: 'Settore',
    country: 'Paese',
    year: 'Anno',
    related: 'Casi correlati',
  },
  blog: {
    eyebrow: 'Approfondimenti & Analisi',
    title: 'Letture lunghe, fatte per essere usate',
    subtitle:
      'Approfondimenti sui temi che muovono i mercati: marketing, business development, sistemi integrati di gestione, compliance, regolamentazione.',
    filter_all: 'Tutti',
    read_time: 'min di lettura',
    by: 'Di',
    published: 'Pubblicato il',
    related: 'Articoli correlati',
    back: 'Torna al blog',
    keep_reading: 'Continua a leggere',
  },
  contact: {
    eyebrow: 'Contatti',
    title_a: 'Raccontaci la tua meta',
    title_b: 'Costruiamo la rotta insieme',
    subtitle:
      'Compila il modulo o scrivici direttamente. Rispondiamo entro 24 ore lavorative, in qualsiasi delle nove lingue di servizio.',
    name: 'Nome e cognome',
    email: 'Email professionale',
    company: 'Azienda',
    phone: 'Telefono (opzionale)',
    interest: 'Area di interesse',
    interest_choose: 'Seleziona un\'area',
    message: 'Il tuo progetto',
    message_placeholder: 'Raccontaci dove vuoi arrivare.',
    submit: 'Invia il messaggio',
    success_title: 'Messaggio ricevuto',
    success_body:
      'Ti risponderemo entro 24 ore lavorative. Nel frattempo, esplora i nostri casi studio.',
    error: 'Si è verificato un errore. Riprova tra qualche minuto.',
    offices: 'Mercati coperti',
    offices_text: 'Italia · Spagna · Stati Uniti · Argentina · Perù · Germania · Georgia',
  },
  footer: {
    tagline: 'Strategia dalla tua parte.',
    rights: 'Tutti i diritti riservati.',
    nav_title: 'Navigazione',
    services_title: 'Servizi',
    contact_title: 'Contatti',
    legal_title: 'Legale',
    privacy: 'Privacy Policy',
    terms: 'Termini & Condizioni',
    cookies: 'Cookie Policy',
  },
  meta: {
    suffix: ' — Marxen Group',
  },
};

const en = {
  nav: {
    home: 'Home',
    services: 'Services',
    cases: 'Case Studies',
    blog: 'Blog',
    about: 'About',
    contact: 'Contact',
  },
  cta: {
    contact: 'Start the conversation',
    discover: 'Discover more',
    explore: 'Explore services',
    cases: 'See case studies',
    learn_more: 'Learn more',
    back: 'Back',
    submit: 'Send request',
  },
  hero: {
    eyebrow: 'Marxen Group — Strategy from your side',
    title_a: 'Strategy',
    title_b: 'from your side',
    subtitle:
      'An international startup that walks alongside its clients. Marketing, business development and integrated management: three horizons, one philosophy — understanding your destination before drawing the route.',
    primary_cta: 'Tell us about your project',
    secondary_cta: 'See how we work',
    metric_1: 'active countries',
    metric_2: 'integrated verticals',
    metric_3: 'service languages',
    scroll: 'Scroll',
  },
  manifesto: {
    eyebrow: 'Our manifesto',
    title_a: 'We don\'t sell solutions',
    title_b: 'We build directions',
    body:
      'Every client has a destination. Our strength is to sit on their side of the table, to listen before proposing, to understand before advising. That is how strategies stop feeling like consulting and start feeling like yours.',
    pillar_1_title: 'Operational empathy',
    pillar_1_body:
      'Understanding the client means living their context: market, people, constraints, ambitions. Only then strategy becomes executable.',
    pillar_2_title: 'Cross-vertical vision',
    pillar_2_body:
      'Marketing, business development and integrated management constantly talk to each other: one vision, three complementary fronts.',
    pillar_3_title: 'International execution',
    pillar_3_body:
      'We operate across Europe and the Americas with local teams and global standards. The same language in nine tongues, the same rigor in every market.',
  },
  services: {
    eyebrow: 'What we do',
    title: 'Three horizons, one method',
    subtitle:
      'We treat each macro area as an integrated ecosystem. Click to discover the specific services within each.',
    discover: 'Explore the area',
  },
  cases: {
    eyebrow: 'Case Studies',
    title: 'Real stories, measurable outcomes',
    subtitle:
      'A selection of projects across USA, Peru, Italy, Spain, Georgia, Germany and Argentina. Five per area of expertise.',
    filter_all: 'All',
    challenge: 'Challenge',
    approach: 'Approach',
    outcome: 'Outcome',
    kpis: 'Key indicators',
    sector: 'Sector',
    country: 'Country',
    year: 'Year',
    related: 'Related cases',
  },
  blog: {
    eyebrow: 'Insights & Analysis',
    title: 'Long reads, made to use',
    subtitle:
      'In-depth pieces on the topics that move markets: marketing, business development, integrated management, compliance, regulation.',
    filter_all: 'All',
    read_time: 'min read',
    by: 'By',
    published: 'Published on',
    related: 'Related articles',
    back: 'Back to blog',
    keep_reading: 'Keep reading',
  },
  contact: {
    eyebrow: 'Contact',
    title_a: 'Tell us your destination',
    title_b: 'We\'ll draw the route together',
    subtitle:
      'Fill the form or write to us directly. We reply within 24 working hours, in any of our nine service languages.',
    name: 'Full name',
    email: 'Work email',
    company: 'Company',
    phone: 'Phone (optional)',
    interest: 'Area of interest',
    interest_choose: 'Choose an area',
    message: 'Your project',
    message_placeholder: 'Tell us where you want to go.',
    submit: 'Send message',
    success_title: 'Message received',
    success_body:
      'We\'ll reply within 24 working hours. Meanwhile, browse our case studies.',
    error: 'Something went wrong. Please try again shortly.',
    offices: 'Markets covered',
    offices_text: 'Italy · Spain · United States · Argentina · Peru · Germany · Georgia',
  },
  footer: {
    tagline: 'Strategy from your side.',
    rights: 'All rights reserved.',
    nav_title: 'Navigation',
    services_title: 'Services',
    contact_title: 'Contact',
    legal_title: 'Legal',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    cookies: 'Cookie Policy',
  },
  meta: {
    suffix: ' — Marxen Group',
  },
};

const es = {
  nav: { home: 'Inicio', services: 'Servicios', cases: 'Casos', blog: 'Blog', about: 'Nosotros', contact: 'Contacto' },
  cta: { contact: 'Iniciar conversación', discover: 'Descubrir más', explore: 'Explorar servicios', cases: 'Ver casos', learn_more: 'Saber más', back: 'Volver', submit: 'Enviar' },
  hero: { eyebrow: 'Marxen Group — Estrategia desde tu lado', title_a: 'Estrategia', title_b: 'desde tu lado', subtitle: 'Una startup internacional que camina junto a sus clientes. Marketing, business development y sistemas integrados de gestión: tres horizontes, una sola filosofía — entender tu meta antes de trazar la ruta.', primary_cta: 'Cuéntanos tu proyecto', secondary_cta: 'Cómo trabajamos', metric_1: 'países activos', metric_2: 'verticales integradas', metric_3: 'idiomas de servicio', scroll: 'Desplaza' },
  manifesto: { eyebrow: 'Nuestro manifiesto', title_a: 'No vendemos soluciones', title_b: 'Construimos direcciones', body: 'Cada cliente tiene una meta. Nuestra fuerza es sentarnos a su lado de la mesa, escuchar antes de proponer, entender antes de aconsejar.', pillar_1_title: 'Empatía operativa', pillar_1_body: 'Entender al cliente es vivir su contexto: mercado, personas, restricciones, ambiciones.', pillar_2_title: 'Visión cross-vertical', pillar_2_body: 'Marketing, desarrollo de negocio y sistemas integrados de gestión dialogan constantemente.', pillar_3_title: 'Ejecución internacional', pillar_3_body: 'Operamos entre Europa y América con equipos locales y estándares globales.' },
  services: { eyebrow: 'Lo que hacemos', title: 'Tres horizontes, un método', subtitle: 'Cada macro-área es un ecosistema integrado.', discover: 'Explorar el área' },
  cases: { eyebrow: 'Casos', title: 'Historias reales, resultados medibles', subtitle: 'Selección de proyectos entre USA, Perú, Italia, España, Georgia, Alemania y Argentina.', filter_all: 'Todos', challenge: 'Desafío', approach: 'Enfoque', outcome: 'Resultado', kpis: 'Indicadores', sector: 'Sector', country: 'País', year: 'Año', related: 'Casos relacionados' },
  blog: { eyebrow: 'Análisis & Perspectivas', title: 'Lecturas largas, hechas para usarse', subtitle: 'Análisis profundos sobre los temas que mueven los mercados: marketing, business development, sistemas integrados de gestión, cumplimiento.', filter_all: 'Todos', read_time: 'min de lectura', by: 'Por', published: 'Publicado el', related: 'Artículos relacionados', back: 'Volver al blog', keep_reading: 'Seguir leyendo' },
  contact: { eyebrow: 'Contacto', title_a: 'Cuéntanos tu meta', title_b: 'Trazamos la ruta juntos', subtitle: 'Completa el formulario. Respondemos en 24 horas laborables.', name: 'Nombre completo', email: 'Email profesional', company: 'Empresa', phone: 'Teléfono (opcional)', interest: 'Área de interés', interest_choose: 'Elige un área', message: 'Tu proyecto', message_placeholder: 'Cuéntanos a dónde quieres llegar.', submit: 'Enviar mensaje', success_title: 'Mensaje recibido', success_body: 'Responderemos en 24 horas laborables.', error: 'Algo salió mal. Inténtalo de nuevo.', offices: 'Mercados cubiertos', offices_text: 'Italia · España · Estados Unidos · Argentina · Perú · Alemania · Georgia' },
  footer: { tagline: 'Estrategia desde tu lado.', rights: 'Todos los derechos reservados.', nav_title: 'Navegación', services_title: 'Servicios', contact_title: 'Contacto', legal_title: 'Legal', privacy: 'Política de Privacidad', terms: 'Términos & Condiciones', cookies: 'Política de Cookies' },
  meta: { suffix: ' — Marxen Group' },
};

const fr = {
  nav: { home: 'Accueil', services: 'Services', cases: 'Études de cas', blog: 'Blog', about: 'À propos', contact: 'Contact' },
  cta: { contact: 'Commencer la conversation', discover: 'Découvrir', explore: 'Explorer les services', cases: 'Voir les études', learn_more: 'En savoir plus', back: 'Retour', submit: 'Envoyer' },
  hero: { eyebrow: 'Marxen Group — La stratégie à vos côtés', title_a: 'Stratégie', title_b: 'à vos côtés', subtitle: 'Une startup internationale qui marche aux côtés de ses clients. Marketing, business development et systèmes de management intégrés.', primary_cta: 'Parlez-nous de votre projet', secondary_cta: 'Notre méthode', metric_1: 'pays actifs', metric_2: 'verticales intégrées', metric_3: 'langues de service', scroll: 'Défiler' },
  manifesto: { eyebrow: 'Notre manifeste', title_a: 'Nous ne vendons pas de solutions', title_b: 'Nous construisons des directions', body: 'Chaque client a une destination. Notre force : nous asseoir de votre côté de la table.', pillar_1_title: 'Empathie opérationnelle', pillar_1_body: 'Comprendre le client, c\'est vivre son contexte.', pillar_2_title: 'Vision transverse', pillar_2_body: 'Marketing, BD et systèmes de management intégrés se parlent en permanence.', pillar_3_title: 'Exécution internationale', pillar_3_body: 'Équipes locales, standards globaux.' },
  services: { eyebrow: 'Ce que nous faisons', title: 'Trois horizons, une méthode', subtitle: 'Chaque macro-domaine est un écosystème intégré.', discover: 'Explorer le domaine' },
  cases: { eyebrow: 'Études de cas', title: 'Histoires réelles, résultats mesurables', subtitle: 'Sélection de projets entre USA, Pérou, Italie, Espagne, Géorgie, Allemagne, Argentine.', filter_all: 'Tous', challenge: 'Défi', approach: 'Approche', outcome: 'Résultat', kpis: 'Indicateurs', sector: 'Secteur', country: 'Pays', year: 'Année', related: 'Cas associés' },
  blog: { eyebrow: 'Analyses & Perspectives', title: 'Lectures longues, faites pour servir', subtitle: 'Analyses approfondies sur les sujets qui font bouger les marchés : marketing, business development, systèmes de management intégrés, conformité.', filter_all: 'Tous', read_time: 'min de lecture', by: 'Par', published: 'Publié le', related: 'Articles associés', back: 'Retour au blog', keep_reading: 'Continuer la lecture' },
  contact: { eyebrow: 'Contact', title_a: 'Dites-nous votre destination', title_b: 'Traçons la route ensemble', subtitle: 'Réponse sous 24h ouvrées.', name: 'Nom complet', email: 'Email professionnel', company: 'Entreprise', phone: 'Téléphone (optionnel)', interest: 'Domaine d\'intérêt', interest_choose: 'Choisir un domaine', message: 'Votre projet', message_placeholder: 'Dites-nous où vous voulez aller.', submit: 'Envoyer', success_title: 'Message reçu', success_body: 'Réponse sous 24h ouvrées.', error: 'Une erreur est survenue.', offices: 'Marchés couverts', offices_text: 'Italie · Espagne · États-Unis · Argentine · Pérou · Allemagne · Géorgie' },
  footer: { tagline: 'La stratégie à vos côtés.', rights: 'Tous droits réservés.', nav_title: 'Navigation', services_title: 'Services', contact_title: 'Contact', legal_title: 'Légal', privacy: 'Confidentialité', terms: 'Conditions', cookies: 'Cookies' },
  meta: { suffix: ' — Marxen Group' },
};

const de = {
  nav: { home: 'Start', services: 'Leistungen', cases: 'Fallstudien', blog: 'Blog', about: 'Über uns', contact: 'Kontakt' },
  cta: { contact: 'Gespräch starten', discover: 'Mehr entdecken', explore: 'Leistungen erkunden', cases: 'Fallstudien ansehen', learn_more: 'Mehr erfahren', back: 'Zurück', submit: 'Senden' },
  hero: { eyebrow: 'Marxen Group — Strategie an Ihrer Seite', title_a: 'Strategie', title_b: 'an Ihrer Seite', subtitle: 'Ein internationales Startup, das an der Seite seiner Kunden geht. Marketing, Business Development und Integrierte Managementsysteme.', primary_cta: 'Erzählen Sie uns Ihr Projekt', secondary_cta: 'Unsere Methode', metric_1: 'aktive Länder', metric_2: 'integrierte Bereiche', metric_3: 'Servicesprachen', scroll: 'Scrollen' },
  manifesto: { eyebrow: 'Unser Manifest', title_a: 'Wir verkaufen keine Lösungen', title_b: 'Wir bauen Richtungen', body: 'Jeder Kunde hat ein Ziel. Unsere Stärke: an seiner Seite sitzen.', pillar_1_title: 'Operative Empathie', pillar_1_body: 'Den Kunden verstehen heißt seinen Kontext leben.', pillar_2_title: 'Vertikalübergreifende Sicht', pillar_2_body: 'Marketing, BD und Integrierte Managementsysteme sprechen ständig miteinander.', pillar_3_title: 'Internationale Umsetzung', pillar_3_body: 'Lokale Teams, globale Standards.' },
  services: { eyebrow: 'Was wir tun', title: 'Drei Horizonte, eine Methode', subtitle: 'Jeder Bereich ist ein integriertes Ökosystem.', discover: 'Bereich erkunden' },
  cases: { eyebrow: 'Fallstudien', title: 'Echte Geschichten, messbare Ergebnisse', subtitle: 'Projekte aus USA, Peru, Italien, Spanien, Georgien, Deutschland und Argentinien.', filter_all: 'Alle', challenge: 'Herausforderung', approach: 'Ansatz', outcome: 'Ergebnis', kpis: 'Kennzahlen', sector: 'Branche', country: 'Land', year: 'Jahr', related: 'Verwandte Fälle' },
  blog: { eyebrow: 'Analysen & Einblicke', title: 'Tiefgehende Lektüre, gemacht für die Praxis', subtitle: 'Vertiefende Beiträge zu den Themen, die Märkte bewegen: Marketing, Business Development, Integrierte Managementsysteme, Compliance.', filter_all: 'Alle', read_time: 'Min. Lesezeit', by: 'Von', published: 'Veröffentlicht am', related: 'Verwandte Artikel', back: 'Zurück zum Blog', keep_reading: 'Weiterlesen' },
  contact: { eyebrow: 'Kontakt', title_a: 'Erzählen Sie uns Ihr Ziel', title_b: 'Wir zeichnen den Weg zusammen', subtitle: 'Antwort innerhalb von 24 Werkstunden.', name: 'Vollständiger Name', email: 'Geschäftliche E-Mail', company: 'Unternehmen', phone: 'Telefon (optional)', interest: 'Interessengebiet', interest_choose: 'Bereich wählen', message: 'Ihr Projekt', message_placeholder: 'Sagen Sie uns, wohin Sie möchten.', submit: 'Senden', success_title: 'Nachricht erhalten', success_body: 'Antwort in 24 Werkstunden.', error: 'Ein Fehler ist aufgetreten.', offices: 'Abgedeckte Märkte', offices_text: 'Italien · Spanien · USA · Argentinien · Peru · Deutschland · Georgien' },
  footer: { tagline: 'Strategie an Ihrer Seite.', rights: 'Alle Rechte vorbehalten.', nav_title: 'Navigation', services_title: 'Leistungen', contact_title: 'Kontakt', legal_title: 'Rechtliches', privacy: 'Datenschutz', terms: 'AGB', cookies: 'Cookies' },
  meta: { suffix: ' — Marxen Group' },
};

const pt = {
  nav: { home: 'Início', services: 'Serviços', cases: 'Casos', blog: 'Blog', about: 'Sobre', contact: 'Contato' },
  cta: { contact: 'Iniciar conversa', discover: 'Descobrir', explore: 'Explorar serviços', cases: 'Ver casos', learn_more: 'Saber mais', back: 'Voltar', submit: 'Enviar' },
  hero: { eyebrow: 'Marxen Group — Estratégia ao seu lado', title_a: 'Estratégia', title_b: 'ao seu lado', subtitle: 'Uma startup internacional que caminha ao lado dos seus clientes.', primary_cta: 'Conte-nos seu projeto', secondary_cta: 'Como trabalhamos', metric_1: 'países ativos', metric_2: 'verticais integradas', metric_3: 'idiomas de serviço', scroll: 'Rolar' },
  manifesto: { eyebrow: 'Nosso manifesto', title_a: 'Não vendemos soluções', title_b: 'Construímos direções', body: 'Cada cliente tem uma meta. Nossa força é sentar ao seu lado da mesa.', pillar_1_title: 'Empatia operacional', pillar_1_body: 'Entender o cliente é viver seu contexto.', pillar_2_title: 'Visão transversal', pillar_2_body: 'Marketing, BD e sistemas integrados de gestão dialogam constantemente.', pillar_3_title: 'Execução internacional', pillar_3_body: 'Equipes locais, padrões globais.' },
  services: { eyebrow: 'O que fazemos', title: 'Três horizontes, um método', subtitle: 'Cada macro-área é um ecossistema integrado.', discover: 'Explorar a área' },
  cases: { eyebrow: 'Casos', title: 'Histórias reais, resultados mensuráveis', subtitle: 'Projetos entre EUA, Peru, Itália, Espanha, Geórgia, Alemanha e Argentina.', filter_all: 'Todos', challenge: 'Desafio', approach: 'Abordagem', outcome: 'Resultado', kpis: 'Indicadores', sector: 'Setor', country: 'País', year: 'Ano', related: 'Casos relacionados' },
  blog: { eyebrow: 'Análises & Insights', title: 'Leituras longas, feitas para usar', subtitle: 'Conteúdos aprofundados sobre os temas que movem os mercados: marketing, business development, sistemi integrati di gestione, segurança, regulação.', filter_all: 'Todos', read_time: 'min de leitura', by: 'Por', published: 'Publicado em', related: 'Artigos relacionados', back: 'Voltar ao blog', keep_reading: 'Continuar lendo' },
  contact: { eyebrow: 'Contato', title_a: 'Conte sua meta', title_b: 'Traçamos a rota juntos', subtitle: 'Resposta em 24 horas úteis.', name: 'Nome completo', email: 'Email profissional', company: 'Empresa', phone: 'Telefone (opcional)', interest: 'Área de interesse', interest_choose: 'Escolha uma área', message: 'Seu projeto', message_placeholder: 'Conte-nos onde quer chegar.', submit: 'Enviar', success_title: 'Mensagem recebida', success_body: 'Resposta em 24h úteis.', error: 'Algo deu errado.', offices: 'Mercados cobertos', offices_text: 'Itália · Espanha · Estados Unidos · Argentina · Peru · Alemanha · Geórgia' },
  footer: { tagline: 'Estratégia ao seu lado.', rights: 'Todos os direitos reservados.', nav_title: 'Navegação', services_title: 'Serviços', contact_title: 'Contato', legal_title: 'Legal', privacy: 'Privacidade', terms: 'Termos', cookies: 'Cookies' },
  meta: { suffix: ' — Marxen Group' },
};

const ru = {
  nav: { home: 'Главная', services: 'Услуги', cases: 'Кейсы', blog: 'Блог', about: 'О нас', contact: 'Контакты' },
  cta: { contact: 'Начать разговор', discover: 'Узнать больше', explore: 'Все услуги', cases: 'Смотреть кейсы', learn_more: 'Подробнее', back: 'Назад', submit: 'Отправить' },
  hero: { eyebrow: 'Marxen Group — Стратегия на вашей стороне', title_a: 'Стратегия', title_b: 'на вашей стороне', subtitle: 'Международный стартап, идущий рядом со своими клиентами.', primary_cta: 'Расскажите о проекте', secondary_cta: 'Наш метод', metric_1: 'активных стран', metric_2: 'интегрированных направлений', metric_3: 'языков сервиса', scroll: 'Прокрутить' },
  manifesto: { eyebrow: 'Наш манифест', title_a: 'Мы не продаём решения', title_b: 'Мы строим направления', body: 'У каждого клиента есть цель. Наша сила — сесть с вашей стороны стола.', pillar_1_title: 'Операционная эмпатия', pillar_1_body: 'Понять клиента — значит жить его контекстом.', pillar_2_title: 'Кросс-вертикальное видение', pillar_2_body: 'Маркетинг, развитие бизнеса и интегрированные системы менеджмента в постоянном диалоге.', pillar_3_title: 'Международное исполнение', pillar_3_body: 'Локальные команды, глобальные стандарты.' },
  services: { eyebrow: 'Что мы делаем', title: 'Три горизонта, один метод', subtitle: 'Каждое направление — интегрированная экосистема.', discover: 'Изучить' },
  cases: { eyebrow: 'Кейсы', title: 'Реальные истории, измеримые результаты', subtitle: 'Проекты в США, Перу, Италии, Испании, Грузии, Германии, Аргентине.', filter_all: 'Все', challenge: 'Задача', approach: 'Подход', outcome: 'Результат', kpis: 'Показатели', sector: 'Сектор', country: 'Страна', year: 'Год', related: 'Похожие кейсы' },
  blog: { eyebrow: 'Аналитика & Инсайты', title: 'Длинные материалы для практики', subtitle: 'Глубокие материалы по темам, которые двигают рынки: маркетинг, развитие бизнеса, системы менеджмента, безопасность, регулирование.', filter_all: 'Все', read_time: 'мин чтения', by: 'Автор:', published: 'Опубликовано', related: 'Похожие статьи', back: 'Назад к блогу', keep_reading: 'Читать дальше' },
  contact: { eyebrow: 'Контакты', title_a: 'Расскажите о вашей цели', title_b: 'Проложим путь вместе', subtitle: 'Ответ в течение 24 рабочих часов.', name: 'Имя и фамилия', email: 'Рабочий email', company: 'Компания', phone: 'Телефон (опц.)', interest: 'Область интереса', interest_choose: 'Выберите область', message: 'Ваш проект', message_placeholder: 'Куда вы хотите прийти?', submit: 'Отправить', success_title: 'Сообщение получено', success_body: 'Ответим в течение 24 рабочих часов.', error: 'Произошла ошибка.', offices: 'Охваченные рынки', offices_text: 'Италия · Испания · США · Аргентина · Перу · Германия · Грузия' },
  footer: { tagline: 'Стратегия на вашей стороне.', rights: 'Все права защищены.', nav_title: 'Навигация', services_title: 'Услуги', contact_title: 'Контакты', legal_title: 'Юр. информация', privacy: 'Конфиденциальность', terms: 'Условия', cookies: 'Cookies' },
  meta: { suffix: ' — Marxen Group' },
};

const zh = {
  nav: { home: '首页', services: '服务', cases: '案例', blog: '博客', about: '关于', contact: '联系' },
  cta: { contact: '开始对话', discover: '了解更多', explore: '探索服务', cases: '查看案例', learn_more: '深入了解', back: '返回', submit: '发送' },
  hero: { eyebrow: 'Marxen Group — 与您并肩的战略', title_a: '战略，', title_b: '与您并肩', subtitle: '一家与客户并肩同行的国际化初创公司。营销、业务发展和综合管理体系。', primary_cta: '告诉我们您的项目', secondary_cta: '我们的方法', metric_1: '活跃国家', metric_2: '整合垂直领域', metric_3: '服务语言', scroll: '向下滚动' },
  manifesto: { eyebrow: '我们的宣言', title_a: '我们不卖解决方案', title_b: '我们建立方向', body: '每位客户都有目标。我们的优势是坐在您这一侧。', pillar_1_title: '务实同理心', pillar_1_body: '理解客户即融入其情境。', pillar_2_title: '跨垂直视野', pillar_2_body: '营销、业务发展与综合管理体系持续对话。', pillar_3_title: '国际化执行', pillar_3_body: '本地团队，全球标准。' },
  services: { eyebrow: '我们的工作', title: '三大领域，一种方法', subtitle: '每个领域都是一个整合生态。', discover: '探索领域' },
  cases: { eyebrow: '案例', title: '真实故事，可衡量的结果', subtitle: '美国、秘鲁、意大利、西班牙、格鲁吉亚、德国、阿根廷的项目精选。', filter_all: '全部', challenge: '挑战', approach: '方法', outcome: '成果', kpis: '关键指标', sector: '行业', country: '国家', year: '年份', related: '相关案例' },
  blog: { eyebrow: '洞察与分析', title: '深度长文，落地可用', subtitle: '聚焦推动市场的主题：营销、业务发展、质量体系、安全与监管。', filter_all: '全部', read_time: '分钟阅读', by: '作者：', published: '发布于', related: '相关文章', back: '返回博客', keep_reading: '继续阅读' },
  contact: { eyebrow: '联系', title_a: '告诉我们您的目标', title_b: '我们一起描绘路线', subtitle: '24个工作小时内回复。', name: '姓名', email: '工作邮箱', company: '公司', phone: '电话（选填）', interest: '兴趣领域', interest_choose: '请选择', message: '您的项目', message_placeholder: '告诉我们您想去哪里。', submit: '发送', success_title: '已收到', success_body: '我们将在24小时内回复。', error: '出现错误。', offices: '覆盖市场', offices_text: '意大利 · 西班牙 · 美国 · 阿根廷 · 秘鲁 · 德国 · 格鲁吉亚' },
  footer: { tagline: '与您并肩的战略。', rights: '版权所有。', nav_title: '导航', services_title: '服务', contact_title: '联系', legal_title: '法律', privacy: '隐私政策', terms: '条款', cookies: 'Cookie 政策' },
  meta: { suffix: ' — Marxen Group' },
};

const ar = {
  nav: { home: 'الرئيسية', services: 'الخدمات', cases: 'دراسات الحالة', blog: 'مدونة', about: 'من نحن', contact: 'اتصل' },
  cta: { contact: 'ابدأ الحوار', discover: 'اكتشف المزيد', explore: 'استكشف الخدمات', cases: 'دراسات الحالة', learn_more: 'المزيد', back: 'رجوع', submit: 'إرسال' },
  hero: { eyebrow: 'Marxen Group — استراتيجية إلى جانبك', title_a: 'استراتيجية', title_b: 'إلى جانبك', subtitle: 'شركة ناشئة دولية تسير إلى جانب عملائها. التسويق وتطوير الأعمال وأنظمة الإدارة المتكاملة.', primary_cta: 'أخبرنا عن مشروعك', secondary_cta: 'منهجيتنا', metric_1: 'دول نشطة', metric_2: 'مجالات متكاملة', metric_3: 'لغات خدمة', scroll: 'مرّر' },
  manifesto: { eyebrow: 'بياننا', title_a: 'نحن لا نبيع حلولاً', title_b: 'نبني اتجاهات', body: 'لكل عميل وجهة. قوتنا هي الجلوس إلى جانبك.', pillar_1_title: 'تعاطف تشغيلي', pillar_1_body: 'فهم العميل يعني فهم سياقه.', pillar_2_title: 'رؤية متعددة المجالات', pillar_2_body: 'التسويق والتطوير وأنظمة الإدارة في حوار دائم.', pillar_3_title: 'تنفيذ دولي', pillar_3_body: 'فرق محلية ومعايير عالمية.' },
  services: { eyebrow: 'ما نقوم به', title: 'ثلاثة آفاق، منهج واحد', subtitle: 'كل مجال هو منظومة متكاملة.', discover: 'استكشف المجال' },
  cases: { eyebrow: 'دراسات الحالة', title: 'قصص حقيقية، نتائج قابلة للقياس', subtitle: 'مشاريع مختارة من الولايات المتحدة وبيرو وإيطاليا وإسبانيا وجورجيا وألمانيا والأرجنتين.', filter_all: 'الكل', challenge: 'التحدي', approach: 'النهج', outcome: 'النتيجة', kpis: 'مؤشرات', sector: 'القطاع', country: 'الدولة', year: 'السنة', related: 'حالات مرتبطة' },
  blog: { eyebrow: 'تحليلات ورؤى', title: 'قراءات معمّقة، صُنعت للتطبيق', subtitle: 'محتوى متعمق حول الموضوعات التي تحرّك الأسواق: التسويق، تطوير الأعمال، أنظمة الإدارة، الأمن، التنظيم.', filter_all: 'الكل', read_time: 'دقيقة قراءة', by: 'بقلم', published: 'نُشر في', related: 'مقالات ذات صلة', back: 'العودة إلى المدونة', keep_reading: 'متابعة القراءة' },
  contact: { eyebrow: 'اتصل', title_a: 'أخبرنا بوجهتك', title_b: 'سنرسم الطريق معاً', subtitle: 'نرد خلال 24 ساعة عمل.', name: 'الاسم الكامل', email: 'البريد المهني', company: 'الشركة', phone: 'الهاتف (اختياري)', interest: 'مجال الاهتمام', interest_choose: 'اختر مجالاً', message: 'مشروعك', message_placeholder: 'أخبرنا أين تريد أن تصل.', submit: 'إرسال', success_title: 'تم الاستلام', success_body: 'سنرد خلال 24 ساعة عمل.', error: 'حدث خطأ.', offices: 'الأسواق المغطاة', offices_text: 'إيطاليا · إسبانيا · الولايات المتحدة · الأرجنتين · بيرو · ألمانيا · جورجيا' },
  footer: { tagline: 'استراتيجية إلى جانبك.', rights: 'جميع الحقوق محفوظة.', nav_title: 'التنقل', services_title: 'الخدمات', contact_title: 'اتصل', legal_title: 'قانوني', privacy: 'سياسة الخصوصية', terms: 'الشروط', cookies: 'سياسة الكوكيز' },
  meta: { suffix: ' — Marxen Group' },
};

export const dictionaries = { it, en, es, fr, de, pt, ru, zh, ar };

export function getDict(locale) {
  return dictionaries[locale] || dictionaries.en;
}
