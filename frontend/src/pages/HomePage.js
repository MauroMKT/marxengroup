import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import Reveal from '../components/Reveal';
import { localized, MACRO_CATEGORIES } from '../data/services';
import { CASE_STUDIES } from '../data/cases';
import { ArrowRight, ArrowDown, MapPin } from 'lucide-react';

const HERO_IMG =
  'https://static.prod-images.emergentagent.com/jobs/ad6efc3b-d3b6-480c-9493-bf203d365a7b/images/d7a79957d6e9267b19631b9ceb995f77dd514cc04286cf69bbdeb6d3824f98a8.png';

export default function HomePage() {
  const { t, locale } = useI18n();

  const featuredCases = React.useMemo(() => {
    return [
      CASE_STUDIES.find((c) => c.slug === 'helios-retail-usa'),
      CASE_STUDIES.find((c) => c.slug === 'caucasus-tech-georgia'),
      CASE_STUDIES.find((c) => c.slug === 'palmera-resort-peru'),
    ].filter(Boolean);
  }, []);

  return (
    <main data-testid="home-page">
      {/* HERO */}
      <section className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HERO_IMG}
            alt=""
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 hero-overlay" />
          <div className="absolute inset-0 grain" />
        </div>

        <div className="relative container-prose pb-24 md:pb-32 pt-40">
          <Reveal>
            <span className="eyebrow text-chrome-200">{t.hero.eyebrow}</span>
          </Reveal>

          <Reveal delay={120}>
            <h1
              className="font-display hero-h1 leading-[0.95] tracking-tight text-white mt-8"
              data-testid="hero-title"
            >
              {t.hero.title_a}
              <br />
              <span className="text-chrome-shimmer italic">{t.hero.title_b}</span>
            </h1>
          </Reveal>

          <Reveal delay={260}>
            <p className="mt-8 max-w-2xl text-chrome-100 text-lg md:text-xl leading-relaxed">
              {t.hero.subtitle}
            </p>
          </Reveal>

          <Reveal delay={380}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="btn-primary" data-testid="hero-primary-cta">
                {t.hero.primary_cta} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/about" className="btn-secondary" data-testid="hero-secondary-cta">
                {t.hero.secondary_cta}
              </Link>
            </div>
          </Reveal>

          <Reveal delay={520}>
            <div className="mt-20 grid grid-cols-3 gap-6 md:gap-12 max-w-2xl border-t border-white/10 pt-8">
              {[
                { v: '7', l: t.hero.metric_1 },
                { v: '3', l: t.hero.metric_2 },
                { v: '9', l: t.hero.metric_3 },
              ].map((m, i) => (
                <div key={i} className="flex flex-col" data-testid={`hero-metric-${i}`}>
                  <span className="font-display text-4xl md:text-5xl text-chrome">{m.v}</span>
                  <span className="mt-2 text-xs uppercase tracking-[0.28em] text-chrome-300">
                    {m.l}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="absolute bottom-6 right-6 hidden md:flex items-center gap-2 text-chrome-200 text-xs uppercase tracking-[0.32em] rotate-[-90deg] origin-bottom-right">
          <ArrowDown className="w-3 h-3" />
          {t.hero.scroll}
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="relative section-pad bg-navy-800" data-testid="manifesto-section">
        <div className="container-prose grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="eyebrow">{t.manifesto.eyebrow}</span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white leading-[1.05] mt-6">
                {t.manifesto.title_a}
                <br />
                <span className="text-chrome italic">{t.manifesto.title_b}</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:pt-6">
            <Reveal delay={150}>
              <p className="text-chrome-100 text-lg md:text-xl leading-relaxed">
                {t.manifesto.body}
              </p>
            </Reveal>

            <div className="mt-14 grid md:grid-cols-3 gap-8">
              {[
                { t: t.manifesto.pillar_1_title, b: t.manifesto.pillar_1_body },
                { t: t.manifesto.pillar_2_title, b: t.manifesto.pillar_2_body },
                { t: t.manifesto.pillar_3_title, b: t.manifesto.pillar_3_body },
              ].map((p, i) => (
                <Reveal key={i} delay={200 + i * 120}>
                  <div className="border-t border-white/15 pt-6">
                    <p className="text-chrome-200 text-xs uppercase tracking-[0.28em] mb-4">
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

      {/* SERVICES OVERVIEW */}
      <section className="relative section-pad bg-navy-900" data-testid="services-overview">
        <div className="container-prose">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <Reveal>
                <span className="eyebrow">{t.services.eyebrow}</span>
              </Reveal>
              <Reveal delay={120}>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white leading-tight mt-6 max-w-2xl">
                  {t.services.title}
                </h2>
              </Reveal>
            </div>
            <Reveal delay={200}>
              <Link to="/services" className="btn-secondary self-start md:self-end" data-testid="services-overview-cta">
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
                    className="group block relative overflow-hidden border border-white/10 bg-navy-800 hover:border-white/30 transition-all duration-500"
                    data-testid={`macro-card-${m.slug}`}
                  >
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <img
                        src={m.image}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/60 to-transparent" />
                      <Icon className="absolute top-6 left-6 w-7 h-7 text-chrome-200" strokeWidth={1.4} />
                      <span className="absolute top-6 right-6 text-chrome-200 text-xs tracking-[0.32em]">
                        0{i + 1}
                      </span>
                    </div>
                    <div className="p-7 lg:p-9">
                      <h3 className="font-display text-2xl md:text-3xl text-white mb-4 leading-tight">
                        {localized(m.name, locale)}
                      </h3>
                      <p className="text-chrome-100 leading-relaxed mb-6">
                        {localized(m.short, locale)}
                      </p>
                      <div className="hairline" />
                      <span className="mt-6 inline-flex items-center gap-2 text-chrome-100 text-sm tracking-[0.18em] uppercase group-hover:text-white transition-colors">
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

      {/* FEATURED CASES */}
      <section className="relative section-pad bg-navy-800" data-testid="featured-cases">
        <div className="container-prose">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <Reveal>
                <span className="eyebrow">{t.cases.eyebrow}</span>
              </Reveal>
              <Reveal delay={120}>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white leading-tight mt-6 max-w-3xl">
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
                  className="group block relative overflow-hidden border border-white/10 bg-navy-900 hover:border-white/30 transition-colors h-full"
                  data-testid={`featured-case-${c.slug}`}
                >
                  <div className={`overflow-hidden ${i === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
                    <img
                      src={c.image}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                    />
                  </div>
                  <div className="p-7 lg:p-9">
                    <div className="flex items-center gap-3 text-chrome-200 text-xs uppercase tracking-[0.28em] mb-4">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{c.city}, {localized(c.countryLabel, locale)}</span>
                      <span className="opacity-50">·</span>
                      <span>{c.year}</span>
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl text-white mb-4 leading-tight">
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

      {/* CTA STRIP */}
      <section className="relative section-pad bg-navy-900" data-testid="home-cta-strip">
        <div className="container-prose">
          <div className="border border-white/10 p-10 md:p-16 lg:p-24 relative overflow-hidden">
            <div className="absolute inset-0 grain pointer-events-none" />
            <Reveal>
              <span className="eyebrow">{t.contact.eyebrow}</span>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white leading-tight mt-6 max-w-3xl">
                {t.contact.title_a}
                <br />
                <span className="text-chrome italic">{t.contact.title_b}</span>
              </h2>
            </Reveal>
            <Reveal delay={220}>
              <div className="mt-10 flex flex-wrap gap-4">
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
