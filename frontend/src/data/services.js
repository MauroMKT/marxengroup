// Service catalog — 3 macro-categories, each with detailed sub-services.
// Multi-locale: full IT/EN, other locales gracefully fall back.

import {
  Megaphone,
  Cpu,
  TrendingUp,
  ShieldCheck,
  Target,
  Globe2,
  BarChart3,
  Sparkles,
  Network,
  Briefcase,
  Compass,
  Handshake,
  Scale,
  Leaf,
  HardHat,
  PiggyBank,
  BadgeCheck,
  Code2,
  ShoppingBag,
  Database,
  Lock,
  BookOpenCheck,
  ClipboardCheck,
  Building2,
} from 'lucide-react';

export const MACRO_CATEGORIES = [
  {
    slug: 'marketing-digital',
    icon: Megaphone,
    accent: '#C0C0C0',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=85',
    name: {
      it: 'Marketing Management & Digital Transformation',
      en: 'Marketing Management & Digital Transformation',
      es: 'Marketing Management & Transformación Digital',
      fr: 'Marketing Management & Transformation Digitale',
      de: 'Marketing Management & Digitale Transformation',
      pt: 'Marketing Management & Transformação Digital',
      ru: 'Маркетинг-менеджмент и цифровая трансформация',
      zh: '营销管理与数字化转型',
      ar: 'إدارة التسويق والتحول الرقمي',
    },
    short: {
      it: 'Strategia di marca, performance, dati e tecnologie. Tutto sotto un\'unica regia.',
      en: 'Brand strategy, performance, data and technology. Under one direction.',
      es: 'Estrategia de marca, performance, datos y tecnología bajo una sola dirección.',
      fr: 'Stratégie de marque, performance, données et technologie sous une seule direction.',
      de: 'Markenstrategie, Performance, Daten und Technologie aus einer Hand.',
      pt: 'Estratégia de marca, performance, dados e tecnologia sob uma só direção.',
      ru: 'Бренд, перфоманс, данные и технологии — под единым управлением.',
      zh: '品牌、绩效、数据与技术，由统一方向驱动。',
      ar: 'استراتيجية العلامة والأداء والبيانات والتقنية تحت قيادة واحدة.',
    },
    promise: {
      it:
        'Trasformiamo il marketing da centro di costo a motore strategico. Uniamo brand, performance, dati e tecnologie in un unico sistema operativo guidato dai tuoi obiettivi.',
      en:
        'We turn marketing from a cost center into a strategic engine. Brand, performance, data and tech in one operating system driven by your goals.',
    },
    services: [
      {
        slug: 'brand-strategy',
        icon: Sparkles,
        title: {
          it: 'Brand Strategy & Positioning',
          en: 'Brand Strategy & Positioning',
        },
        body: {
          it: 'Definiamo la promessa, il territorio competitivo e la voce della tua marca per renderla riconoscibile in mercati saturi.',
          en: 'We craft your brand promise, competitive territory and voice to stand out in crowded markets.',
        },
      },
      {
        slug: 'digital-transformation',
        icon: Cpu,
        title: { it: 'Digital Transformation', en: 'Digital Transformation' },
        body: {
          it: 'Mappiamo processi, dati e tecnologie per trasformare l\'azienda in un sistema digitale fluido, scalabile e misurabile.',
          en: 'We map processes, data and technology to turn your company into a fluid, scalable, measurable digital system.',
        },
      },
      {
        slug: 'performance-marketing',
        icon: Target,
        title: { it: 'Performance Marketing', en: 'Performance Marketing' },
        body: {
          it: 'Acquisizione, retention e lifetime value gestiti con un funnel data-driven across canali (Meta, Google, programmatic).',
          en: 'Acquisition, retention and LTV managed via a data-driven funnel across Meta, Google and programmatic channels.',
        },
      },
      {
        slug: 'content-creative',
        icon: Megaphone,
        title: { it: 'Content & Creative Production', en: 'Content & Creative Production' },
        body: {
          it: 'Studio creativo internazionale: dal concept all\'asset finale, in 9 lingue e con coerenza editoriale assoluta.',
          en: 'International creative studio: from concept to final asset, in 9 languages with absolute editorial consistency.',
        },
      },
      {
        slug: 'martech-data',
        icon: BarChart3,
        title: { it: 'MarTech, Analytics & Data', en: 'MarTech, Analytics & Data' },
        body: {
          it: 'Stack MarTech, attribution model, dashboard real-time e modelli predittivi per decisioni che generano valore.',
          en: 'MarTech stack, attribution models, real-time dashboards and predictive models for value-generating decisions.',
        },
      },
      {
        slug: 'global-expansion-mkt',
        icon: Globe2,
        title: { it: 'Global Marketing Expansion', en: 'Global Marketing Expansion' },
        body: {
          it: 'Apriamo nuovi mercati con localizzazione vera: SEO multilingua, partnership locali, GTM rigoroso.',
          en: 'We open new markets with real localization: multilingual SEO, local partnerships, rigorous GTM.',
        },
      },
      {
        slug: 'real-estate-marketing',
        icon: Building2,
        title: { it: 'Marketing Immobiliare', en: 'Real Estate Marketing' },
        body: {
          it: 'Verticale dedicata a sviluppatori, fondi e agenzie: posizionamento del progetto, materiali di vendita, campagne verso acquirenti qualificati in Italia e all\'estero, campagne per trovare venditori, ricerca di agenti immobiliari e pipeline misurata unità per unità.',
          en: 'A vertical for developers, funds and agencies: project positioning, sales materials, campaigns aimed at qualified buyers in Italy and abroad, seller campaigns, real estate agent recruitment and a pipeline measured unit by unit.',
        },
      },
      {
        slug: 'web-ecommerce-app-development',
        icon: Code2,
        title: {
          it: 'Sviluppo Siti, E-commerce & App',
          en: 'Web, E-commerce & App Development',
        },
        body: {
          it: 'Costruiamo siti, e-commerce e app mobile su misura: dalle piattaforme CMS più diffuse (WordPress, Shopify, Webflow) fino a soluzioni interamente in codice proprietario per esperienze uniche e performance senza compromessi.',
          en: 'We build websites, e-commerce platforms and mobile apps tailored to your needs: from leading CMS platforms (WordPress, Shopify, Webflow) to fully proprietary code for unique experiences and uncompromising performance.',
        },
      },
      {
        slug: 'cms-headless-platforms',
        icon: ShoppingBag,
        title: {
          it: 'Piattaforme CMS & Headless Commerce',
          en: 'CMS & Headless Commerce Platforms',
        },
        body: {
          it: 'Architetture content e shop scalabili: WordPress, Webflow, Shopify, Sanity e setup headless per portare la stessa esperienza su web, app e canali fisici.',
          en: 'Scalable content and shop architectures: WordPress, Webflow, Shopify, Sanity and headless setups to deliver the same experience across web, app and physical channels.',
        },
      },
    ],
  },

  {
    slug: 'business-development',
    icon: TrendingUp,
    accent: '#C0C0C0',
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1800&q=85',
    name: {
      it: 'Business Development',
      en: 'Business Development',
      es: 'Business Development',
      fr: 'Business Development',
      de: 'Business Development',
      pt: 'Business Development',
      ru: 'Развитие бизнеса',
      zh: '业务发展',
      ar: 'تطوير الأعمال',
    },
    short: {
      it: 'Apriamo mercati, strutturiamo partnership, abilitiamo crescita sostenibile.',
      en: 'We open markets, structure partnerships, enable sustainable growth.',
      es: 'Abrimos mercados y estructuramos partnerships sostenibles.',
      fr: 'Nous ouvrons des marchés et structurons des partenariats durables.',
      de: 'Wir erschließen Märkte und strukturieren nachhaltige Partnerschaften.',
      pt: 'Abrimos mercados e estruturamos parcerias sustentáveis.',
      ru: 'Открываем рынки и формируем устойчивые партнёрства.',
      zh: '开拓市场,构建可持续合作关系。',
      ar: 'نفتح الأسواق ونبني شراكات مستدامة.',
    },
    promise: {
      it:
        'Disegniamo la crescita come architettura: dove andare, con chi andarci, come finanziarla. Da Lima a Berlino, costruiamo il tuo prossimo capitolo.',
      en:
        'We design growth as architecture: where to go, with whom, and how to fund it. From Lima to Berlin, we build your next chapter.',
    },
    services: [
      {
        slug: 'market-entry',
        icon: Compass,
        title: { it: 'Market Entry & GTM Strategy', en: 'Market Entry & GTM Strategy' },
        body: {
          it: 'Studi di fattibilità, segmentazione, pricing locale, pianificazione operativa per ogni mercato target.',
          en: 'Feasibility studies, segmentation, local pricing, operational planning for every target market.',
        },
      },
      {
        slug: 'partnerships-channel',
        icon: Handshake,
        title: { it: 'Partnership & Channel Strategy', en: 'Partnership & Channel Strategy' },
        body: {
          it: 'Identifichiamo, negoziamo e strutturiamo alleanze strategiche e canali distributivi su scala internazionale.',
          en: 'We identify, negotiate and structure strategic alliances and distribution channels at international scale.',
        },
      },
      {
        slug: 'corporate-development',
        icon: Briefcase,
        title: { it: 'Corporate Development & M&A Advisory', en: 'Corporate Development & M&A Advisory' },
        body: {
          it: 'Affianchiamo founder e leadership in scouting target, due diligence commerciale e integrazione post-deal.',
          en: 'We support founders and leadership in target scouting, commercial due diligence and post-deal integration.',
        },
      },
      {
        slug: 'sales-enablement',
        icon: Network,
        title: { it: 'Sales Enablement & Revenue Operations', en: 'Sales Enablement & Revenue Ops' },
        body: {
          it: 'CRM, processi, playbook, formazione: trasformiamo la vendita in una macchina prevedibile e scalabile.',
          en: 'CRM, processes, playbooks, training: we turn sales into a predictable, scalable machine.',
        },
      },
      {
        slug: 'fundraising',
        icon: PiggyBank,
        title: { it: 'Fundraising & Investor Relations', en: 'Fundraising & Investor Relations' },
        body: {
          it: 'Storytelling finanziario, pitch deck, modelli, introduzioni a fondi e family office tra Europa e Americhe.',
          en: 'Financial storytelling, pitch decks, models, intros to funds and family offices across Europe and the Americas.',
        },
      },
      {
        slug: 'internationalization',
        icon: Globe2,
        title: { it: 'Internationalization Programs', en: 'Internationalization Programs' },
        body: {
          it: 'Programmi end-to-end di espansione: legale, fiscale, operativo, marketing, recruiting locale.',
          en: 'End-to-end expansion programs: legal, tax, operations, marketing, local recruiting.',
        },
      },
      {
        slug: 'crm-erp-development',
        icon: Database,
        title: {
          it: 'Sviluppo CRM & Gestionali su misura',
          en: 'Custom CRM & ERP Development',
        },
        body: {
          it: 'Progettiamo e sviluppiamo CRM e software gestionali ad-hoc per le imprese: dalla mappatura dei processi all\'integrazione con sistemi esistenti, fino al rilascio in produzione con team operativi formati.',
          en: 'We design and develop custom CRMs and management software for enterprises: from process mapping to integration with existing systems, all the way to production release with trained operating teams.',
        },
      },
      {
        slug: 'business-process-automation',
        icon: Cpu,
        title: {
          it: 'Business Process Automation',
          en: 'Business Process Automation',
        },
        body: {
          it: 'Automatizziamo flussi commerciali, finanziari e operativi con integrazioni native (API, ETL, RPA) per liberare il tempo dei team e ridurre il costo per transazione.',
          en: 'We automate commercial, financial and operational workflows through native integrations (API, ETL, RPA) to free up team time and reduce cost per transaction.',
        },
      },
    ],
  },

  {
    slug: 'sistemi-integrati-gestione',
    icon: ShieldCheck,
    accent: '#C0C0C0',
    image:
      'https://images.pexels.com/photos/3862365/pexels-photo-3862365.jpeg?auto=compress&cs=tinysrgb&w=1800&q=85',
    name: {
      it: 'Sistemi Integrati di Gestione',
      en: 'Integrated Management Systems',
      es: 'Sistemas Integrados de Gestión',
      fr: 'Systèmes de Management Intégrés',
      de: 'Integrierte Managementsysteme',
      pt: 'Sistemas Integrados de Gestão',
      ru: 'Интегрированные системы менеджмента',
      zh: '集成管理体系',
      ar: 'أنظمة الإدارة المتكاملة',
    },
    short: {
      it: 'Audit, consulenza e formazione sugli standard ISO che aprono mercati, proteggono l\'impresa e costruiscono fiducia.',
      en: 'Audit, consulting and training on the ISO standards that open markets, protect the business and build trust.',
      es: 'Auditoría, consultoría y capacitación en estándares ISO que abren mercados, protegen la empresa y construyen confianza.',
      fr: 'Audit, conseil et formation sur les normes ISO qui ouvrent les marchés, protègent l\'entreprise et construisent la confiance.',
      de: 'Audit, Beratung und Schulung zu ISO-Standards, die Märkte öffnen, das Unternehmen schützen und Vertrauen aufbauen.',
      pt: 'Auditoria, consultoria e formação nos padrões ISO que abrem mercados, protegem o negócio e constroem confiança.',
      ru: 'Аудит, консалтинг и обучение по стандартам ISO: открываем рынки, защищаем бизнес, укрепляем доверие.',
      zh: '围绕 ISO 标准的审核、咨询与培训:打开市场、保护企业、建立信任。',
      ar: 'التدقيق والاستشارات والتدريب على معايير ISO: نفتح الأسواق، ونحمي الأعمال، ونبني الثقة.',
    },
    promise: {
      it:
        'La sostenibilità nasce dall\'eccellenza operativa. Trasformiamo audit, consulenza e formazione in strumenti che rendono le organizzazioni più etiche, affidabili e competitive — dalla baseline iniziale al certificato internazionale.',
      en:
        'Sustainability is born from operational excellence. We turn audit, consulting and training into tools that make organisations more ethical, reliable and competitive — from the opening baseline to the international certificate.',
    },
    services: [
      {
        slug: 'iso-9001-qualita',
        icon: BadgeCheck,
        title: {
          it: 'ISO 9001 — Gestione della Qualità',
          en: 'ISO 9001 — Quality Management',
        },
        body: {
          it: 'Standardizzare i processi, mettere il cliente al centro e sbloccare nuovi contratti. Implementazione, audit interni e preparazione alla certificazione secondo la struttura di alto livello ISO.',
          en: 'Standardise processes, put the customer at the centre and unlock new contracts. Implementation, internal audits and certification readiness aligned with the ISO high-level structure.',
        },
      },
      {
        slug: 'iso-14001-ambiente',
        icon: Leaf,
        title: {
          it: 'ISO 14001 — Gestione Ambientale',
          en: 'ISO 14001 — Environmental Management',
        },
        body: {
          it: 'Ridurre impatti, rispettare gli obblighi di legge, raccontare un ambientalismo credibile a clienti, investitori e stakeholder. Analisi di contesto, matrice degli aspetti ambientali, piani di miglioramento.',
          en: 'Reduce impact, comply with legal duties and tell a credible environmental story to clients, investors and stakeholders. Context analysis, environmental-aspect matrix, improvement plans.',
        },
      },
      {
        slug: 'iso-45001-sicurezza',
        icon: HardHat,
        title: {
          it: 'ISO 45001 — Salute e Sicurezza sul Lavoro',
          en: 'ISO 45001 — Occupational Health & Safety',
        },
        body: {
          it: 'Prevenzione degli infortuni e cultura della sicurezza che va oltre l\'adempimento. Analisi dei rischi, procedure operative, formazione delle squadre, preparazione agli audit di certificazione.',
          en: 'Injury prevention and a safety culture that goes beyond mere compliance. Risk assessment, operating procedures, team training, readiness for certification audits.',
        },
      },
      {
        slug: 'iso-27001-sicurezza-informazioni',
        icon: Lock,
        title: {
          it: 'ISO 27001 — Sicurezza delle Informazioni',
          en: 'ISO 27001 — Information Security',
        },
        body: {
          it: 'Proteggere dati sensibili, proprietà intellettuale e continuità operativa. Risk assessment, piano di trattamento, policy, formazione e audit interni allineati all\'Annex A aggiornato.',
          en: 'Protect sensitive data, IP and operational continuity. Risk assessment, treatment plan, policies, training and internal audits aligned with the updated Annex A.',
        },
      },
      {
        slug: 'iso-37001-anticorruzione',
        icon: Scale,
        title: {
          it: 'ISO 37001 — Sistema Anticorruzione',
          en: 'ISO 37001 — Anti-bribery Management',
        },
        body: {
          it: 'Integrità ed etica come vantaggio competitivo. Codice anticorruzione, mappatura dei rischi di bribery, due diligence su terze parti, formazione mirata, segnalazioni e indagini.',
          en: 'Integrity and ethics as competitive advantages. Anti-bribery code, bribery-risk mapping, third-party due diligence, targeted training, reporting and investigation flows.',
        },
      },
      {
        slug: 'sistema-integrato',
        icon: Network,
        title: {
          it: 'Sistema Integrato — Un Sistema, Più Certificazioni',
          en: 'Integrated System — One System, Multiple Certifications',
        },
        body: {
          it: 'ISO 9001, 14001, 45001, 27001 e 37001 condividono la stessa struttura di alto livello. Integriamo politiche, matrici di rischio e audit interni per ridurre documentazione e costi di mantenimento.',
          en: 'ISO 9001, 14001, 45001, 27001 and 37001 share the same high-level structure. We integrate policies, risk matrices and internal audits to cut documentation and maintenance cost.',
        },
      },
      {
        slug: 'omologazione-fornitori',
        icon: Handshake,
        title: {
          it: 'Omologazione & Qualifica Fornitori',
          en: 'Supplier Homologation & Qualification',
        },
        body: {
          it: 'Un cliente chiede di qualificarti come fornitore? Ti prepariamo sui fronti che verrà a valutare: qualità, ambiente, SST, integrità. Accompagnamento attivo durante l\'audit di omologazione.',
          en: 'A client asks you to qualify as a vendor? We prepare you on the exact fronts they will assess — quality, environment, OHS, integrity — and stand by you during the homologation audit.',
        },
      },
      {
        slug: 'formazione-qhse',
        icon: BookOpenCheck,
        title: {
          it: 'Formazione QHSE & Auditor Interni',
          en: 'QHSE Training & Internal Auditors',
        },
        body: {
          it: 'Percorsi applicativi con diagnosi iniziale, docenti specializzati, role play, esercitazioni pratiche e valutazione finale. Interpretazione delle norme, formazione auditor interni, workshop verticali.',
          en: 'Applied programmes with up-front diagnosis, specialist trainers, role-play, hands-on exercises and final assessment. Standard interpretation, internal-auditor training, vertical workshops.',
        },
      },
      {
        slug: 'audit-indipendenti',
        icon: ClipboardCheck,
        title: {
          it: 'Audit Indipendenti & Due Diligence',
          en: 'Independent Audits & Due Diligence',
        },
        body: {
          it: 'Audit interni, pre-audit di certificazione, due diligence su fornitori e target di M&A. Report con non conformità, opportunità di miglioramento, punti di forza e aree critiche prioritarie.',
          en: 'Internal audits, pre-certification audits, supplier and M&A target due diligence. Reports listing non-conformities, improvement opportunities, strengths and priority gaps.',
        },
      },
    ],
  },
];

import overlay from './i18n_overlay.json';

export function getMacroBySlug(slug) {
  return MACRO_CATEGORIES.find((m) => m.slug === slug);
}

export function localized(field, locale, fallback = 'en') {
  if (!field) return '';
  if (typeof field === 'string') return field;
  // Direct hit on the requested locale.
  if (field[locale]) return field[locale];
  // Fallback to translation overlay keyed by the IT source string.
  if (field.it && overlay && overlay[locale] && overlay[locale][field.it]) {
    return overlay[locale][field.it];
  }
  return field[fallback] || field.en || field.it || '';
}
