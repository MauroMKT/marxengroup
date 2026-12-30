import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import Reveal from '../components/Reveal';
import CountUp from '../components/CountUp';
import Marquee from '../components/Marquee';
import SEOHead from '../components/SEOHead';
import WorldMap from '../components/WorldMap';
import { websiteSchema } from '../lib/jsonld';
import { localized, MACRO_CATEGORIES } from '../data/services';
import { CASE_STUDIES } from '../data/cases';
import {
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  MapPin,
  Quote,
  Compass,
  Eye,
  Layers,
  Workflow,
  Plus,
} from 'lucide-react';

const HERO_IMG =
  'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=2400&q=85';

const MANIFESTO_IMG =
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85';

const METHOD_IMG =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85';

const QUOTE_BG =
  'https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&w=2400&q=85';

const CITY_LIST = [
  'New York',
  'Roma',
  'Madrid',
  'Buenos Aires',
  'Batumi',
  'Frankfurt',
  'Lima',
  'Milano',
  'Barcelona',
  'Boston',
  'München',
];

export default function HomePage() {
  const { t, locale } = useI18n();

  const featuredCases = React.useMemo(
    () =>
      [
        CASE_STUDIES.find((c) => c.slug === 'helios-retail-usa'),
        CASE_STUDIES.find((c) => c.slug === 'caucasus-tech-georgia'),
        CASE_STUDIES.find((c) => c.slug === 'andes-ecom-peru'),
        CASE_STUDIES.find((c) => c.slug === 'meridian-health-usa'),
      ].filter(Boolean),
    []
  );

  const methodSteps = React.useMemo(
    () => [
      {
        icon: Eye,
        title: localized({ it: 'Ascolto strategico', en: 'Strategic listening' }, locale),
        body: localized(
          {
            it: 'Sediamo dalla tua parte del tavolo. Capiamo dove vuoi andare prima di parlare di come arrivarci.',
            en: 'We sit on your side of the table. We learn where you want to go before discussing how to get there.',
          },
          locale
        ),
      },
      {
        icon: Compass,
        title: localized({ it: 'Mappatura del territorio', en: 'Terrain mapping' }, locale),
        body: localized(
          {
            it: 'Mercati, persone, capitale, vincoli: trasformiamo il contesto in un terreno conosciuto.',
            en: 'Markets, people, capital, constraints: we turn context into known terrain.',
          },
          locale
        ),
      },
      {
        icon: Layers,
        title: localized({ it: 'Strategia integrata', en: 'Integrated strategy' }, locale),
        body: localized(
          {
            it: 'Marketing, business development e sistemi integrati di gestione dialogano in un unico piano coerente.',
            en: 'Marketing, business development and integrated management speak in a single coherent plan.',
          },
          locale
        ),
      },
      {
        icon: Workflow,
        title: localized(
          { it: 'Esecuzione fianco a fianco', en: 'Side-by-side execution' },
          locale
        ),
        body: localized(
          {
            it: 'Restiamo operativi finché i risultati non sono parte della tua nuova normalità.',
            en: 'We stay operational until the results become part of your new normal.',
          },
          locale
        ),
      },
    ],
    [locale]
  );

  return (
    <main data-testid="home-page" className="overflow-x-hidden">
      <SEOHead
        title={`${t.hero.title_a} ${t.hero.title_b}${t.meta.suffix}`}
        description={t.hero.subtitle}
        image={HERO_IMG}
        jsonLd={websiteSchema({ locale })}
      />
      {/* ============== HERO ============== */}
      <section className="relative min-h-[100svh] overflow-hidden flex items-center pt-32 pb-16">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="" className="w-full h-full object-cover scale-105" />
          <div className="absolute inset-0 hero-overlay" />
          <div className="absolute inset-x-0 top-1/3 hairline opacity-30" />
          <div className="absolute inset-x-0 bottom-1/3 hairline opacity-30" />
        </div>

        <div className="relative container-prose w-full">
          <Reveal>
            <span className="eyebrow text-chrome-200">{t.hero.eyebrow}</span>
          </Reveal>

          <Reveal delay={140}>
            <h1
              className="font-display hero-h1 text-white mt-8"
              data-testid="hero-title"
              style={{ textShadow: '0 4px 30px rgba(0,0,0,0.5)' }}
            >
              {t.hero.title_a}{' '}
              <span className="text-chrome-shimmer italic">{t.hero.title_b}</span>
            </h1>
          </Reveal>

          <Reveal delay={300}>
            <p className="mt-8 max-w-2xl text-chrome-100 text-lg md:text-xl leading-relaxed">
              {t.hero.subtitle}
            </p>
          </Reveal>

          <Reveal delay={420}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="btn-primary" data-testid="hero-primary-cta">
                {t.hero.primary_cta} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/about" className="btn-secondary" data-testid="hero-secondary-cta">
                {t.hero.secondary_cta}
              </Link>
            </div>
          </Reveal>

          <Reveal delay={560}>
            <div className="mt-16 grid grid-cols-3 gap-6 md:gap-12 max-w-2xl border-t border-chrome-200/30 pt-7">
              {[
                { v: 7, l: t.hero.metric_1 },
                { v: 3, l: t.hero.metric_2 },
                { v: 9, l: t.hero.metric_3 },
              ].map((m, i) => (
                <div key={i} className="flex flex-col" data-testid={`hero-metric-${i}`}>
                  <span className="metric-num text-chrome">
                    <CountUp end={m.v} />
                  </span>
                  <span className="mt-2 text-[0.65rem] uppercase tracking-[0.32em] text-chrome-300 font-semibold">
                    {m.l}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="absolute bottom-8 right-8 hidden md:flex items-center gap-2 text-chrome-200 text-[0.6rem] uppercase tracking-[0.4em] rotate-[-90deg] origin-bottom-right">
          <ArrowDown className="w-3 h-3" />
          {t.hero.scroll}
        </div>
      </section>

      {/* CITIES MARQUEE */}
      <Marquee items={CITY_LIST} />

      {/* ============== MANIFESTO — split editorial ============== */}
      <section className="relative bg-navy-900 overflow-hidden" data-testid="manifesto-section">
        <div className="grid lg:grid-cols-12 min-h-[88vh]">
          {/* Left: image with overlay */}
          <div className="lg:col-span-5 relative min-h-[50vh] lg:min-h-full">
            <img
              src={MANIFESTO_IMG}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-900/30 via-navy-900/10 to-navy-900/80" />
            <div className="absolute inset-0 grain pointer-events-none" />

            {/* Floating numerical badge */}
            <div className="absolute top-10 left-10 lg:top-16 lg:left-16 flex items-start gap-4">
              <span className="font-display italic text-7xl lg:text-8xl text-white leading-none drop-shadow-2xl">
                01
              </span>
              <div className="pt-3">
                <span className="text-chrome-200 text-[0.65rem] uppercase tracking-[0.4em] font-semibold block">
                  {localized({ it: 'Capitolo', en: 'Chapter' }, locale)}
                </span>
                <span className="text-white text-sm tracking-[0.3em] uppercase font-semibold block mt-1">
                  {t.manifesto.eyebrow}
                </span>
              </div>
            </div>
          </div>

          {/* Right: content */}
          <div className="lg:col-span-7 bg-navy-900 px-6 lg:px-20 py-20 lg:py-28 relative">
            <div className="max-w-2xl">
              <Reveal>
                <h2 className="font-display text-[2.6rem] md:text-6xl lg:text-[5.2rem] text-white leading-[0.98] tracking-tight">
                  {t.manifesto.title_a}
                </h2>
                <h2 className="font-display text-[2.6rem] md:text-6xl lg:text-[5.2rem] leading-[0.98] tracking-tight mt-1">
                  <span className="text-chrome-shimmer italic">{t.manifesto.title_b}</span>
                </h2>
              </Reveal>

              <Reveal delay={150}>
                <div className="hairline mt-12 max-w-md" />
              </Reveal>

              <Reveal delay={200}>
                <p className="mt-12 text-chrome-100 text-lg md:text-[1.3rem] leading-[1.55] font-light">
                  {t.manifesto.body}
                </p>
              </Reveal>

              <div className="mt-16 grid sm:grid-cols-3 gap-8 lg:gap-10">
                {[
                  { t: t.manifesto.pillar_1_title, b: t.manifesto.pillar_1_body },
                  { t: t.manifesto.pillar_2_title, b: t.manifesto.pillar_2_body },
                  { t: t.manifesto.pillar_3_title, b: t.manifesto.pillar_3_body },
                ].map((p, i) => (
                  <Reveal key={i} delay={280 + i * 100}>
                    <div className="relative">
                      <span className="font-display italic text-4xl text-chrome-200/30 absolute -top-7 -left-2">
                        ·{i + 1}·
                      </span>
                      <h3 className="font-display text-xl text-white mb-3 mt-1 hyphens-auto break-words">{p.t}</h3>
                      <p className="text-chrome-100 leading-relaxed text-[0.92rem]">{p.b}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============== SERVICES — editorial split with first dominant ============== */}
      <section className="relative bg-navy-950 section-pad overflow-hidden" data-testid="services-overview">
        {/* Background giant 02 */}
        <div className="absolute -right-20 -top-10 select-none pointer-events-none deco-number opacity-100 text-[28rem]">
          02
        </div>

        <div className="container-prose relative">
          <div className="grid lg:grid-cols-12 gap-8 mb-20 items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="eyebrow">{t.services.eyebrow}</span>
              </Reveal>
              <Reveal delay={120}>
                <h2 className="font-display text-[2.6rem] md:text-6xl lg:text-[5rem] text-white leading-[0.98] mt-7 tracking-tight">
                  {localized({ it: 'Tre orizzonti', en: 'Three horizons' }, locale)}
                  <br />
                  <span className="text-chrome italic">
                    {localized({ it: 'Un solo metodo', en: 'One method' }, locale)}
                  </span>
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-5 lg:pb-3">
              <Reveal delay={200}>
                <p className="text-chrome-100 text-lg leading-relaxed mb-6">
                  {t.services.subtitle}
                </p>
                <Link
                  to="/services"
                  className="link-chrome text-chrome-100 text-xs tracking-[0.3em] uppercase font-semibold"
                  data-testid="services-overview-cta"
                >
                  {t.cta.explore} <ArrowUpRight className="w-4 h-4" />
                </Link>
              </Reveal>
            </div>
          </div>

          {/* Services list — editorial table layout */}
          <div className="grid gap-4">
            {MACRO_CATEGORIES.map((m, i) => {
              const Icon = m.icon;
              return (
                <Reveal key={m.slug} delay={i * 100}>
                  <Link
                    to={`/services/${m.slug}`}
                    className="group relative block border-t border-chrome-200/20 hover:border-chrome-200/60 transition-colors"
                    data-testid={`macro-card-${m.slug}`}
                  >
                    <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 py-10 lg:py-14 items-center">
                      {/* Number */}
                      <div className="lg:col-span-1">
                        <span className="font-display italic text-3xl text-chrome-200/60 group-hover:text-chrome-100 transition-colors">
                          0{i + 1}
                        </span>
                      </div>

                      {/* Title + icon */}
                      <div className="lg:col-span-5 flex items-start gap-5">
                        <div className="w-14 h-14 border border-chrome-200/40 flex items-center justify-center flex-shrink-0 group-hover:border-chrome-200 transition-colors">
                          <Icon className="w-7 h-7 text-chrome-100" strokeWidth={1.4} />
                        </div>
                        <h3 className="font-display text-2xl md:text-[1.9rem] lg:text-[2.1rem] text-white leading-[1.05]">
                          {localized(m.name, locale)}
                        </h3>
                      </div>

                      {/* Description */}
                      <div className="lg:col-span-4">
                        <p className="text-chrome-100 leading-relaxed text-[0.96rem]">
                          {localized(m.short, locale)}
                        </p>
                      </div>

                      {/* Arrow + image preview */}
                      <div className="lg:col-span-2 flex items-center justify-end gap-6">
                        <div className="hidden lg:block w-20 h-20 overflow-hidden border border-white/10 flex-shrink-0">
                          <img
                            src={m.image}
                            alt=""
                            className="w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-110"
                          />
                        </div>
                        <span className="w-12 h-12 border border-chrome-200/40 flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:border-white transition-all">
                          <ArrowUpRight className="w-5 h-5 text-chrome-100 group-hover:text-navy-800" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
            <div className="border-t border-chrome-200/20" />
          </div>
        </div>
      </section>

      {/* ============== METHOD with imagery ============== */}
      <section className="relative bg-navy-900 overflow-hidden" data-testid="method-section">
        <div className="grid lg:grid-cols-12 min-h-[80vh]">
          {/* Left: text */}
          <div className="lg:col-span-7 px-6 lg:px-20 py-20 lg:py-28 relative">
            <div className="max-w-2xl">
              <Reveal>
                <span className="eyebrow">
                  {localized({ it: 'Il metodo', en: 'The method' }, locale)}
                </span>
              </Reveal>
              <Reveal delay={120}>
                <h2 className="font-display text-[2.4rem] md:text-5xl lg:text-[4.6rem] text-white leading-[1] mt-7 tracking-tight">
                  {localized({ it: 'Quattro passi', en: 'Four steps' }, locale)}
                  <br />
                  <span className="text-chrome-shimmer italic">
                    {localized(
                      { it: 'Un solo principio', en: 'One principle' },
                      locale
                    )}
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={220}>
                <p className="mt-10 text-chrome-100 text-lg leading-relaxed">
                  {localized(
                    {
                      it: 'Non applichiamo template. Costruiamo il percorso intorno al tuo obiettivo, dalla prima conversazione al risultato che vivi ogni giorno.',
                      en: "We don't apply templates. We build the path around your goal, from the first conversation to the outcome you live with daily.",
                    },
                    locale
                  )}
                </p>
              </Reveal>

              {/* Steps as numbered list */}
              <div className="mt-16 space-y-8">
                {methodSteps.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <Reveal key={i} delay={300 + i * 100}>
                      <div className="grid grid-cols-12 gap-4 lg:gap-6 group items-start">
                        <div className="col-span-2 lg:col-span-1 flex items-start pt-1">
                          <span className="font-display italic text-2xl text-chrome-200/70">
                            0{i + 1}
                          </span>
                        </div>
                        <div className="col-span-2 lg:col-span-1">
                          <Icon className="w-6 h-6 text-chrome-100" strokeWidth={1.4} />
                        </div>
                        <div className="col-span-8 lg:col-span-10">
                          <h3 className="font-display text-xl md:text-2xl text-white leading-tight mb-2">
                            {s.title}
                          </h3>
                          <p className="text-chrome-100 leading-relaxed text-[0.96rem]">
                            {s.body}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: tall image */}
          <div className="lg:col-span-5 relative min-h-[50vh] lg:min-h-full order-first lg:order-last">
            <img
              src={METHOD_IMG}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-navy-900/30 via-navy-900/10 to-navy-900/70" />
            <div className="absolute inset-0 grain pointer-events-none" />

            {/* Floating chapter */}
            <div className="absolute bottom-10 right-10 lg:bottom-16 lg:right-16 flex items-end gap-4 text-right">
              <div className="pb-3">
                <span className="text-chrome-200 text-[0.65rem] uppercase tracking-[0.4em] font-semibold block">
                  {localized({ it: 'Capitolo', en: 'Chapter' }, locale)}
                </span>
                <span className="text-white text-sm tracking-[0.3em] uppercase font-semibold block mt-1">
                  {localized({ it: 'Il metodo', en: 'The method' }, locale)}
                </span>
              </div>
              <span className="font-display italic text-7xl lg:text-8xl text-white leading-none drop-shadow-2xl">
                03
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============== QUOTE — full-bleed cinematic ============== */}
      <section className="relative py-32 lg:py-48 overflow-hidden">
        <div className="absolute inset-0">
          <img src={QUOTE_BG} alt="" className="w-full h-full object-cover scale-105" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/85 via-navy-900/85 to-navy-950/95" />
          <div className="absolute inset-0 grain pointer-events-none" />
        </div>

        <div className="container-prose relative">
          <Reveal>
            <Quote className="w-12 h-12 text-chrome-200/50 mx-auto" strokeWidth={1} />
          </Reveal>
          <Reveal delay={150}>
            <blockquote
              className="mt-10 mx-auto max-w-5xl text-center font-display text-[1.85rem] md:text-5xl lg:text-[3.6rem] leading-[1.18] text-white tracking-tight"
              data-testid="home-quote"
            >
              <span className="italic">
                {localized(
                  {
                    it: '"La differenza tra un consulente e un partner è da che parte del tavolo si siede.',
                    en: '"The difference between a consultant and a partner is which side of the table they sit on.',
                  },
                  locale
                )}
              </span>{' '}
              <span className="text-chrome-shimmer italic">
                {localized(
                  { it: 'Noi siamo dalla tua."', en: 'We sit on yours."' },
                  locale
                )}
              </span>
            </blockquote>
          </Reveal>
          <Reveal delay={300}>
            <div className="divider-chrome mt-16 mx-auto max-w-md">
              <span className="text-chrome-200 text-xs tracking-[0.4em] uppercase font-semibold">
                {localized({ it: 'Manifesto Marxen', en: 'Marxen Manifesto' }, locale)}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============== FEATURED CASES — editorial bento ============== */}
      <section className="relative bg-navy-950 section-pad overflow-hidden" data-testid="featured-cases">
        <div className="absolute -left-20 -top-10 select-none pointer-events-none deco-number opacity-100 text-[28rem]">
          04
        </div>

        <div className="container-prose relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <Reveal>
                <span className="eyebrow">{t.cases.eyebrow}</span>
              </Reveal>
              <Reveal delay={120}>
                <h2 className="font-display text-[2.6rem] md:text-6xl lg:text-[5rem] text-white leading-[0.98] mt-7 max-w-3xl tracking-tight">
                  {t.cases.title}
                </h2>
              </Reveal>
            </div>
            <Reveal delay={200}>
              <Link
                to="/case-studies"
                className="link-chrome text-chrome-100 text-xs tracking-[0.3em] uppercase font-semibold"
                data-testid="featured-cases-cta"
              >
                {t.cta.cases} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>

          {/* 4 cases bento: 1 large + 3 stacked */}
          <div className="grid lg:grid-cols-12 gap-5 lg:gap-6">
            {/* Big featured */}
            {featuredCases[0] && (
              <Reveal className="lg:col-span-7 lg:row-span-3">
                <Link
                  to={`/case-studies/${featuredCases[0].slug}`}
                  className="group relative block overflow-hidden h-full min-h-[460px] lg:min-h-[640px]"
                  data-testid={`featured-case-${featuredCases[0].slug}`}
                >
                  <img
                    src={featuredCases[0].image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-900/30 to-navy-950/40" />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />

                  <div className="absolute top-6 left-6 flex items-center gap-3">
                    <span className="px-4 py-2 text-[0.65rem] tracking-[0.4em] uppercase border border-chrome-200/70 text-white font-semibold backdrop-blur-md bg-navy-950/40">
                      {featuredCases[0].country}
                    </span>
                    <span className="text-chrome-200 text-[0.65rem] tracking-[0.4em] uppercase font-semibold">
                      {featuredCases[0].year}
                    </span>
                  </div>

                  <Plus className="absolute top-6 right-6 w-6 h-6 text-chrome-200 group-hover:rotate-90 transition-transform duration-500" strokeWidth={1.4} />

                  <div className="absolute bottom-0 left-0 right-0 p-7 lg:p-12">
                    <p className="text-chrome-200 text-[0.7rem] uppercase tracking-[0.3em] font-semibold flex items-center gap-2 mb-5">
                      <MapPin className="w-3.5 h-3.5" />
                      {featuredCases[0].city}, {localized(featuredCases[0].countryLabel, locale)}
                    </p>
                    <h3 className="font-display text-3xl md:text-4xl lg:text-[3rem] text-white leading-[1.05] tracking-tight max-w-2xl">
                      {localized(featuredCases[0].title, locale)}
                    </h3>
                    <p className="mt-5 text-chrome-100 leading-relaxed max-w-xl">
                      {localized(featuredCases[0].summary, locale)}
                    </p>
                  </div>
                </Link>
              </Reveal>
            )}

            {/* Three smaller cases */}
            {featuredCases.slice(1).map((c, i) => (
              <Reveal key={c.slug} delay={(i + 1) * 100} className="lg:col-span-5">
                <Link
                  to={`/case-studies/${c.slug}`}
                  className="group relative block overflow-hidden h-full min-h-[200px] lg:min-h-[206px]"
                  data-testid={`featured-case-${c.slug}`}
                >
                  <img
                    src={c.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/65 to-navy-950/30" />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />

                  <div className="relative h-full flex flex-col justify-between p-6 lg:p-8">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1.5 text-[0.6rem] tracking-[0.4em] uppercase border border-chrome-200/70 text-white font-semibold backdrop-blur-md bg-navy-950/40">
                        {c.country}
                      </span>
                      <Plus className="w-5 h-5 text-chrome-200 group-hover:rotate-90 transition-transform duration-500" strokeWidth={1.4} />
                    </div>
                    <div>
                      <p className="text-chrome-200 text-[0.65rem] uppercase tracking-[0.3em] font-semibold flex items-center gap-2 mb-3">
                        <MapPin className="w-3 h-3" />
                        {c.city} · {c.year}
                      </p>
                      <h3 className="font-display text-xl md:text-2xl text-white leading-[1.1] tracking-tight">
                        {localized(c.title, locale)}
                      </h3>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============== WORLD MAP — global footprint ============== */}
      <section className="relative bg-navy-900 section-pad overflow-hidden" data-testid="home-world-map-section">
        <div className="absolute inset-0 grain pointer-events-none opacity-50" />
        <Reveal>
          <WorldMap />
        </Reveal>
      </section>

      {/* ============== CTA STRIP ============== */}
      <section
        className="relative section-pad overflow-hidden bg-navy-900"
        data-testid="home-cta-strip"
      >
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="absolute -top-32 -right-32 w-[40rem] h-[40rem] rounded-full bg-chrome-200/[0.04] blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-[40rem] h-[40rem] rounded-full bg-chrome-200/[0.04] blur-3xl pointer-events-none" />

        <div className="container-prose relative">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="eyebrow">{t.contact.eyebrow}</span>
              </Reveal>
              <Reveal delay={120}>
                <h2 className="font-display text-[2.6rem] md:text-6xl lg:text-[5rem] text-white leading-[0.98] mt-7 tracking-tight">
                  {t.contact.title_a}
                  <br />
                  <span className="text-chrome-shimmer italic">{t.contact.title_b}</span>
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-chrome-200/20">
              <Reveal delay={220}>
                <p className="text-chrome-100 text-lg leading-relaxed mb-10">
                  {t.contact.subtitle}
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/contact" className="btn-primary" data-testid="home-strip-cta-primary">
                    {t.cta.contact} <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/case-studies"
                    className="btn-secondary"
                    data-testid="home-strip-cta-secondary"
                  >
                    {t.cta.cases}
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
