import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { CASE_STUDIES } from '../data/cases';
import { MACRO_CATEGORIES, localized } from '../data/services';
import Reveal from '../components/Reveal';
import SEOHead from '../components/SEOHead';
import { ArrowRight, MapPin } from 'lucide-react';

export default function CasesPage() {
  const { t, locale } = useI18n();
  const [filter, setFilter] = React.useState('all');

  const filtered = filter === 'all' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.macro === filter);

  const filters = [
    { id: 'all', label: t.cases.filter_all },
    ...MACRO_CATEGORIES.map((m) => ({ id: m.slug, label: localized(m.name, locale) })),
  ];

  return (
    <main className="pt-32 pb-24" data-testid="cases-page">
      <SEOHead
        title={`${t.cases.title}${t.meta.suffix}`}
        description={t.cases.subtitle}
      />
      <section className="container-prose">
        <Reveal>
          <span className="eyebrow">{t.cases.eyebrow}</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-white mt-8 leading-[1.02] max-w-4xl">
            {t.cases.title}
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-8 max-w-2xl text-chrome-100 text-lg md:text-xl leading-relaxed">
            {t.cases.subtitle}
          </p>
        </Reveal>

        <Reveal delay={280}>
          <div className="mt-14 flex flex-wrap gap-3" data-testid="cases-filters">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                data-testid={`cases-filter-${f.id}`}
                className={`px-6 py-3 text-[0.7rem] uppercase tracking-[0.28em] font-semibold border transition-all ${
                  filter === f.id
                    ? 'border-white bg-white text-navy-800 shadow-[0_8px_30px_-12px_rgba(192,192,192,0.4)]'
                    : 'border-chrome-200/30 text-chrome-100 hover:border-chrome-200/70 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Bento grid */}
      <section className="container-prose mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6 auto-rows-auto">
          {filtered.map((c, i) => {
            // Bento sizing pattern: alternating big/small
            const span =
              i % 6 === 0
                ? 'lg:col-span-7'
                : i % 6 === 1
                ? 'lg:col-span-5'
                : i % 6 === 2
                ? 'lg:col-span-4'
                : i % 6 === 3
                ? 'lg:col-span-4'
                : i % 6 === 4
                ? 'lg:col-span-4'
                : 'lg:col-span-12';

            const big = span === 'lg:col-span-7' || span === 'lg:col-span-12';

            return (
              <Reveal key={c.slug} delay={(i % 6) * 100} className={span}>
                <Link
                  to={`/case-studies/${c.slug}`}
                  className="group corner-chrome card-lift block relative overflow-hidden bg-navy-900 border border-white/10 h-full"
                  data-testid={`case-card-${c.slug}`}
                >
                  <div className={`overflow-hidden relative ${big ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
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
                      <span>{c.city}</span>
                      <span className="opacity-50">·</span>
                      <span>{localized(c.countryLabel, locale)}</span>
                      <span className="opacity-50">·</span>
                      <span>{c.year}</span>
                    </div>
                    <h3 className={`font-display text-white leading-[1.1] mb-3 ${big ? 'text-3xl md:text-[2.4rem]' : 'text-2xl'}`}>
                      {localized(c.title, locale)}
                    </h3>
                    <p className="text-chrome-100 leading-relaxed line-clamp-3">
                      {localized(c.summary, locale)}
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 text-chrome-100 text-xs uppercase tracking-[0.28em] font-semibold">
                      {t.cta.learn_more}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
    </main>
  );
}
