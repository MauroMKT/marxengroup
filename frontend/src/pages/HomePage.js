import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import Reveal from '../components/Reveal';
import CountUp from '../components/CountUp';
import Marquee from '../components/Marquee';
import { localized, MACRO_CATEGORIES } from '../data/services';
import { CASE_STUDIES } from '../data/cases';
import {
  ArrowRight,
  ArrowDown,
  MapPin,
  Quote,
  Compass,
  Eye,
  Layers,
  Workflow,
} from 'lucide-react';

const HERO_IMG =
  'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=2400&q=85';

const LOGO_URL =
  'https://customer-assets.emergentagent.com/job_ad6efc3b-d3b6-480c-9493-bf203d365a7b/artifacts/ufpud4ok_logo-marxen-fase-1.png';

const CITY_LIST = [
  'New York',
  'Roma',
  'Madrid',
  'Buenos Aires',
  'Tbilisi',
  'Frankfurt',
  'Lima',
  'Milano',
  'Barcelona',
  'Boston',
  'München',
];

export default function HomePage() {
  const { t, locale } = useI18n();
  const isIt = locale === 'it';

  const featuredCases = React.useMemo(
    () =>
      [
        CASE_STUDIES.find((c) => c.slug === 'helios-retail-usa'),
        CASE_STUDIES.find((c) => c.slug === 'caucasus-tech-georgia'),
        CASE_STUDIES.find((c) => c.slug === 'palmera-resort-peru'),
      ].filter(Boolean),
    []
  );

  const methodSteps = React.useMemo(
    () => [
      {
        icon: Eye,
        title: isIt ? 'Ascolto strategico' : 'Strategic listening',
        body: isIt
          ? 'Sediamo dalla tua parte del tavolo. Capiamo dove vuoi andare prima di parlare di come arrivarci.'
          : 'We sit on your side of the table. We learn where you want to go before discussing how to get there.',
      },
      {
        icon: Compass,
        title: isIt ? 'Mappatura del territorio' : 'Terrain mapping',
        body: isIt
          ? 'Mercati, persone, capitale, vincoli: trasformiamo il contesto in un terreno conosciuto.'
          : 'Markets, people, capital, constraints: we turn context into known terrain.',
      },
      {
        icon: Layers,
        title: isIt ? 'Strategia integrata' : 'Integrated strategy',
        body: isIt
          ? 'Marketing, business development e real estate dialogano in un unico piano coerente.'
          : 'Marketing, business development and real estate speak in a single coherent plan.',
      },
      {
        icon: Workflow,
        title: isIt ? 'Esecuzione fianco a fianco' : 'Side-by-side execution',
        body: isIt
          ? 'Restiamo operativi finché i risultati non sono parte della tua nuova normalità.'
          : 'We stay operational until the results become part of your new normal.',
      },
    ],
    [isIt]
  );

  return (
    <main data-testid="home-page" className="overflow-x-hidden">
      {/* ============== HERO ============== */}
      <section className="relative min-h-[100svh] overflow-hidden flex items-center pt-32 pb-16">
        <div className="absolute inset-0">
          <img
            src={HERO_IMG}
            alt=""
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 hero-overlay" />
          {/* faint horizontal lines */}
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
                { v: 7, suffix: '', l: t.hero.metric_1 },
                { v: 3, suffix: '', l: t.hero.metric_2 },
                { v: 9, suffix: '', l: t.hero.metric_3 },
              ].map((m, i) => (
                <div key={i} className="flex flex-col" data-testid={`hero-metric-${i}`}>
                  <span className="metric-num text-chrome">
                    <CountUp end={m.v} suffix={m.suffix} />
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

      {/* ============== CITIES MARQUEE ============== */}
      <Marquee items={CITY_LIST} />

      {/* ============== MANIFESTO ============== */}
      <section className="relative section-pad bg-navy-800" data-testid="manifesto-section">
        <div className="container-prose grid lg:grid-cols-12 gap-12 lg:gap-20 relative">
          <div className="lg:col-span-5 relative">
            <div className="absolute -top-10 -left-4 deco-number select-none pointer-events-none">
              01
            </div>
            <Reveal>
              <span className="eyebrow">{t.manifesto.eyebrow}</span>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="font-display text-4xl md:text-5xl lg:text-[4.4rem] text-white leading-[1] mt-6">
                {t.manifesto.title_a}
                <br />
                <span className="text-chrome italic">{t.manifesto.title_b}</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:pt-6">
            <Reveal delay={180}>
              <p className="text-chrome-100 text-xl md:text-2xl leading-[1.5] font-light">
                {t.manifesto.body}
              </p>
            </Reveal>

            <div className="mt-16 grid md:grid-cols-3 gap-10">
              {[
                { t: t.manifesto.pillar_1_title, b: t.manifesto.pillar_1_body },
                { t: t.manifesto.pillar_2_title, b: t.manifesto.pillar_2_body },
                { t: t.manifesto.pillar_3_title, b: t.manifesto.pillar_3_body },
              ].map((p, i) => (
                <Reveal key={i} delay={220 + i * 130}>
                  <div className="border-t border-chrome-200/40 pt-7 relative">
                    <p className="text-chrome-200 text-xs uppercase tracking-[0.32em] mb-4 font-semibold">
                      0{i + 1}
                    </p>
                    <h3 className="font-display text-2xl text-white mb-3">{p.t}</h3>
                    <p className="text-chrome-100 leading-relaxed">{p.b}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============== SERVICES ============== */}
      <section className="relative section-pad bg-navy-900" data-testid="services-overview">
        <div className="container-prose">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
            <div className="relative">
              <div className="absolute -top-12 -left-2 deco-number select-none pointer-events-none">
                02
              </div>
              <Reveal>
                <span className="eyebrow">{t.services.eyebrow}</span>
              </Reveal>
              <Reveal delay={120}>
                <h2 className="font-display text-4xl md:text-5xl lg:text-[4.4rem] text-white leading-[1.02] mt-6 max-w-3xl">
                  {t.services.title}
                </h2>
              </Reveal>
            </div>
            <Reveal delay={200}>
              <Link
                to="/services"
                className="btn-secondary self-start md:self-end"
                data-testid="services-overview-cta"
              >
                {t.cta.explore} <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
            {MACRO_CATEGORIES.map((m, i) => {
              const Icon = m.icon;
              return (
                <Reveal key={m.slug} delay={i * 140}>
                  <Link
                    to={`/services/${m.slug}`}
                    className="group corner-chrome card-lift block relative overflow-hidden border border-white/10 bg-navy-800 h-full"
                    data-testid={`macro-card-${m.slug}`}
                  >
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <img
                        src={m.image}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/55 to-transparent" />
                      <div className="absolute top-6 left-6 w-12 h-12 border border-chrome-200/60 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-chrome-100" strokeWidth={1.4} />
                      </div>
                      <span className="absolute top-6 right-6 text-chrome-200 text-xs tracking-[0.4em] font-semibold">
                        0{i + 1} / 03
                      </span>
                    </div>
                    <div className="p-7 lg:p-9">
                      <h3 className="font-display text-2xl md:text-[1.7rem] text-white mb-4 leading-[1.1]">
                        {localized(m.name, locale)}
                      </h3>
                      <p className="text-chrome-100 leading-relaxed mb-6 min-h-[3.5rem]">
                        {localized(m.short, locale)}
                      </p>
                      <div className="hairline" />
                      <span className="mt-6 inline-flex items-center gap-2 text-chrome-100 text-xs tracking-[0.28em] uppercase font-semibold group-hover:text-white transition-colors">
                        {t.services.discover}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============== METHOD ============== */}
      <section className="relative section-pad bg-navy-800" data-testid="method-section">
        <div className="container-prose">
          <div className="grid lg:grid-cols-12 gap-10 mb-20">
            <div className="lg:col-span-6 relative">
              <div className="absolute -top-12 -left-2 deco-number select-none pointer-events-none">
                03
              </div>
              <Reveal>
                <span className="eyebrow">
                  {isIt ? 'Il metodo' : 'The method'}
                </span>
              </Reveal>
              <Reveal delay={120}>
                <h2 className="font-display text-4xl md:text-5xl lg:text-[4.4rem] text-white leading-[1.02] mt-6">
                  {isIt ? (
                    <>
                      Quattro passi.<br />
                      <span className="text-chrome italic">Un solo principio.</span>
                    </>
                  ) : (
                    <>
                      Four steps.<br />
                      <span className="text-chrome italic">One principle.</span>
                    </>
                  )}
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-6 lg:pt-12">
              <Reveal delay={180}>
                <p className="text-chrome-100 text-lg md:text-xl leading-relaxed">
                  {isIt
                    ? 'Non applichiamo template. Costruiamo il percorso intorno al tuo obiettivo, dalla prima conversazione al risultato che vivi ogni giorno.'
                    : "We don't apply templates. We build the path around your goal, from the first conversation to the outcome you live with daily."}
                </p>
              </Reveal>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {methodSteps.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={i} delay={i * 130}>
                  <div className="corner-chrome card-lift bg-navy-900 border border-white/10 p-8 lg:p-10 h-full relative">
                    <div className="flex items-center justify-between mb-8">
                      <Icon className="w-7 h-7 text-chrome-100" strokeWidth={1.4} />
                      <span className="font-display italic text-3xl text-chrome-200/60">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-xl md:text-2xl text-white leading-tight mb-4">
                      {s.title}
                    </h3>
                    <p className="text-chrome-100 leading-relaxed text-[0.96rem]">{s.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============== QUOTE ============== */}
      <section className="relative py-24 lg:py-36 bg-navy-900 overflow-hidden">
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="container-prose relative">
          <Reveal>
            <Quote className="w-14 h-14 text-chrome-200/40 mx-auto" strokeWidth={1} />
          </Reveal>
          <Reveal delay={120}>
            <blockquote
              className="mt-10 mx-auto max-w-5xl text-center font-display text-3xl md:text-5xl lg:text-[3.6rem] leading-[1.15] text-white"
              data-testid="home-quote"
            >
              <span className="italic">
                {isIt
                  ? '"La differenza tra un consulente e un partner è da che parte del tavolo si siede.'
                  : '"The difference between a consultant and a partner is which side of the table they sit on.'}
              </span>{' '}
              <span className="text-chrome-shimmer italic">
                {isIt ? 'Noi siamo dalla tua."' : 'We sit on yours."'}
              </span>
            </blockquote>
          </Reveal>
          <Reveal delay={260}>
            <div className="divider-chrome mt-12 mx-auto max-w-md">
              <span className="text-chrome-200 text-xs tracking-[0.4em] uppercase font-semibold">
                {isIt ? 'Manifesto Marxen' : 'Marxen Manifesto'}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============== FEATURED CASES ============== */}
      <section className="relative section-pad bg-navy-800" data-testid="featured-cases">
        <div className="container-prose">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="relative">
              <div className="absolute -top-12 -left-2 deco-number select-none pointer-events-none">
                04
              </div>
              <Reveal>
                <span className="eyebrow">{t.cases.eyebrow}</span>
              </Reveal>
              <Reveal delay={120}>
                <h2 className="font-display text-4xl md:text-5xl lg:text-[4.4rem] text-white leading-[1.02] mt-6 max-w-3xl">
                  {t.cases.title}
                </h2>
              </Reveal>
            </div>
            <Reveal delay={200}>
              <Link to="/case-studies" className="btn-secondary self-start md:self-end" data-testid="featured-cases-cta">
                {t.cta.cases} <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {featuredCases.map((c, i) => (
              <Reveal
                key={c.slug}
                delay={i * 130}
                className={i === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}
              >
                <Link
                  to={`/case-studies/${c.slug}`}
                  className="group corner-chrome card-lift block relative overflow-hidden border border-white/10 bg-navy-900 h-full"
                  data-testid={`featured-case-${c.slug}`}
                >
                  <div className={`overflow-hidden relative ${i === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
                    <img
                      src={c.image}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/95 via-navy-900/30 to-transparent" />
                    <span className="absolute top-5 left-5 px-3 py-1.5 text-[0.65rem] tracking-[0.3em] uppercase border border-chrome-200/60 text-chrome-100 font-semibold backdrop-blur-md bg-navy-900/40">
                      {c.country}
                    </span>
                  </div>
                  <div className="p-7 lg:p-9">
                    <div className="flex items-center gap-3 text-chrome-200 text-[0.7rem] uppercase tracking-[0.3em] mb-4 font-semibold">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{c.city}, {localized(c.countryLabel, locale)}</span>
                      <span className="opacity-50">·</span>
                      <span>{c.year}</span>
                    </div>
                    <h3 className={`font-display text-white leading-[1.1] mb-4 ${i === 0 ? 'text-3xl md:text-[2.6rem]' : 'text-2xl md:text-[1.7rem]'}`}>
                      {localized(c.title, locale)}
                    </h3>
                    <p className="text-chrome-100 leading-relaxed">
                      {localized(c.summary, locale)}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============== CTA STRIP ============== */}
      <section className="relative section-pad bg-navy-950" data-testid="home-cta-strip">
        <div className="container-prose">
          <div className="border border-chrome-200/30 p-10 md:p-16 lg:p-24 relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900">
            <div className="absolute inset-0 grain pointer-events-none" />
            <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-chrome-200/5 blur-3xl pointer-events-none" />
            <Reveal>
              <span className="eyebrow">{t.contact.eyebrow}</span>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="font-display text-4xl md:text-5xl lg:text-[4.4rem] text-white leading-[1.02] mt-6 max-w-3xl">
                {t.contact.title_a}
                <br />
                <span className="text-chrome-shimmer italic">{t.contact.title_b}</span>
              </h2>
            </Reveal>
            <Reveal delay={220}>
              <div className="mt-12 flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary" data-testid="home-strip-cta-primary">
                  {t.cta.contact} <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/case-studies" className="btn-secondary" data-testid="home-strip-cta-secondary">
                  {t.cta.cases}
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
