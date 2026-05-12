// Service catalog — 3 macro-categories, each with detailed sub-services.
// Multi-locale: full IT/EN, other locales gracefully fall back.

import {
  Megaphone,
  Cpu,
  TrendingUp,
  Building2,
  Target,
  Globe2,
  BarChart3,
  Sparkles,
  Network,
  Briefcase,
  Compass,
  Handshake,
  Scale,
  KeyRound,
  Map as MapIcon,
  HardHat,
  PiggyBank,
  Landmark,
  Code2,
  ShoppingBag,
  Database,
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
    slug: 'real-estate',
    icon: Building2,
    accent: '#C0C0C0',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1800&q=85',
    name: {
      it: 'Real Estate Investments',
      en: 'Real Estate Investments',
      es: 'Inversiones Inmobiliarias',
      fr: 'Investissements Immobiliers',
      de: 'Immobilieninvestitionen',
      pt: 'Investimentos Imobiliários',
      ru: 'Инвестиции в недвижимость',
      zh: '房地产投资',
      ar: 'الاستثمار العقاري',
    },
    short: {
      it: 'Investiamo, valorizziamo, gestiamo asset immobiliari su scala internazionale.',
      en: 'We invest, develop and manage real estate assets at international scale.',
      es: 'Invertimos, desarrollamos y gestionamos activos inmobiliarios a escala internacional.',
      fr: 'Investir, valoriser et gérer des actifs immobiliers à l\'échelle internationale.',
      de: 'Wir investieren, entwickeln und verwalten Immobilien international.',
      pt: 'Investimos, desenvolvemos e gerimos ativos imobiliários internacionalmente.',
      ru: 'Инвестируем, развиваем и управляем объектами недвижимости.',
      zh: '在国际层面投资、开发并管理房地产资产。',
      ar: 'نستثمر ونطور وندير الأصول العقارية دولياً.',
    },
    promise: {
      it:
        'Trattiamo ogni asset come un progetto strategico: scenario, capitale, esecuzione e rendimento sono parte di una stessa visione.',
      en:
        'We treat every asset as a strategic project: scenario, capital, execution and yield are part of the same vision.',
    },
    services: [
      {
        slug: 'investment-strategy',
        icon: MapIcon,
        title: { it: 'Investment Strategy & Sourcing', en: 'Investment Strategy & Sourcing' },
        body: {
          it: 'Selezione di opportunità residenziali, commerciali e mixed-use con analisi di mercato e capital plan dedicati.',
          en: 'Sourcing of residential, commercial and mixed-use opportunities with dedicated market analysis and capital plans.',
        },
      },
      {
        slug: 'asset-management',
        icon: KeyRound,
        title: { it: 'Asset & Property Management', en: 'Asset & Property Management' },
        body: {
          it: 'Gestione attiva degli asset, ottimizzazione yield, reporting trasparente per investitori privati e istituzionali.',
          en: 'Active asset management, yield optimization, transparent reporting for private and institutional investors.',
        },
      },
      {
        slug: 'development-construction',
        icon: HardHat,
        title: { it: 'Development & Construction Management', en: 'Development & Construction Management' },
        body: {
          it: 'Coordiniamo progettazione, permitting e cantiere: dal terreno alla consegna chiavi in mano.',
          en: 'We coordinate design, permitting and construction: from raw land to turnkey delivery.',
        },
      },
      {
        slug: 'capital-structuring',
        icon: Scale,
        title: { it: 'Capital Structuring & Private Equity', en: 'Capital Structuring & Private Equity' },
        body: {
          it: 'Strutture societarie, club deal, joint venture e veicoli di investimento conformi a standard internazionali.',
          en: 'Corporate structures, club deals, JVs and international-grade investment vehicles.',
        },
      },
      {
        slug: 'hospitality-luxury',
        icon: Landmark,
        title: { it: 'Hospitality & Luxury Real Estate', en: 'Hospitality & Luxury Real Estate' },
        body: {
          it: 'Hotel, resort e residenze di pregio: posizionamento, brand, operations e revenue management integrati.',
          en: 'Hotels, resorts and luxury residences: integrated positioning, brand, operations and revenue management.',
        },
      },
      {
        slug: 'cross-border-deals',
        icon: Globe2,
        title: { it: 'Cross-border Deals & Advisory', en: 'Cross-border Deals & Advisory' },
        body: {
          it: 'Operazioni cross-border tra Europa e Americhe: aspetti fiscali, legali e operativi gestiti localmente.',
          en: 'Cross-border deals between Europe and the Americas: tax, legal and operations handled locally.',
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
