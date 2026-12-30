import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { getCaseBySlug, CASE_STUDIES } from '../data/cases';
import { getMacroBySlug, localized } from '../data/services';
import Reveal from '../components/Reveal';
import SEOHead from '../components/SEOHead';
import { caseStudyArticleSchema, breadcrumbSchema } from '../lib/jsonld';
import { ArrowLeft, ArrowRight, MapPin, Calendar, Briefcase } from 'lucide-react';

export default function CaseDetailPage() {
  const { slug } = useParams();
  const { t, locale } = useI18n();
  const c = getCaseBySlug(slug);

  if (!c) return <Navigate to="/case-studies" replace />;

  const macro = getMacroBySlug(c.macro);
  const related = CASE_STUDIES.filter((x) => x.macro === c.macro && x.slug !== c.slug).slice(0, 3);

  return (
    <main className="pt-32 pb-24" data-testid={`case-detail-${slug}`}>
      <SEOHead
        title={`${localized(c.title, locale)}${t.meta.suffix}`}
        description={localized(c.summary, locale)}
        image={c.image}
        type="article"
        jsonLd={[
          caseStudyArticleSchema({
            caseItem: c,
            locale,
            headline: localized(c.title, locale),
            description: localized(c.summary, locale),
          }),
          breadcrumbSchema({
            locale,
            items: [
              { name: t.nav.home, path: '/' },
              { name: t.nav.cases, path: '/case-studies' },
              { name: localized(c.title, locale), path: `/case-studies/${c.slug}` },
            ],
          }),
        ]}
      />
      <section className="container-prose">
        <Link
          to="/case-studies"
          className="inline-flex items-center gap-2 text-chrome-200 text-xs uppercase tracking-[0.28em] hover:text-white"
          data-testid="case-detail-back"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.cases.eyebrow}
        </Link>

        <Reveal>
          <p className="eyebrow mt-10">{macro && localized(macro.name, locale)}</p>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-display text-[2rem] sm:text-4xl md:text-5xl lg:text-7xl text-white mt-6 leading-[1.05] max-w-5xl hyphens-auto md:hyphens-manual break-words">
            {localized(c.title, locale)}
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-chrome-100 text-sm">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-chrome-200" />
              <span>
                <span className="text-chrome-200 text-xs uppercase tracking-[0.28em] mr-2">
                  {t.cases.country}
                </span>
                {c.city}, {localized(c.countryLabel, locale)}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Calendar className="w-4 h-4 text-chrome-200" />
              <span>
                <span className="text-chrome-200 text-xs uppercase tracking-[0.28em] mr-2">
                  {t.cases.year}
                </span>
                {c.year}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Briefcase className="w-4 h-4 text-chrome-200" />
              <span>
                <span className="text-chrome-200 text-xs uppercase tracking-[0.28em] mr-2">
                  {t.cases.sector}
                </span>
                {localized(c.sector, locale)}
              </span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Hero image */}
      <section className="container-prose mt-14">
        <Reveal>
          <div className="relative aspect-[16/9] overflow-hidden border border-white/10">
            <img src={c.image} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 to-transparent" />
          </div>
        </Reveal>
      </section>

      {/* Body */}
      <section className="container-prose mt-20 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-14">
          <Reveal>
            <div>
              <span className="eyebrow">{t.cases.challenge}</span>
              <p className="mt-5 text-chrome-100 text-lg md:text-xl leading-relaxed">
                {localized(c.challenge, locale)}
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <span className="eyebrow">{t.cases.approach}</span>
              <p className="mt-5 text-chrome-100 text-lg md:text-xl leading-relaxed">
                {localized(c.approach, locale)}
              </p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div>
              <span className="eyebrow">{t.cases.outcome}</span>
              <p className="mt-5 text-chrome-100 text-lg md:text-xl leading-relaxed">
                {localized(c.outcome, locale)}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="lg:col-span-4">
          <div className="bg-navy-800 border border-white/10 p-8 sticky top-32">
            <span className="eyebrow">{t.cases.kpis}</span>
            <div className="mt-6 space-y-6">
              {c.kpis.map((k, i) => (
                <div key={i} className="border-t border-white/10 pt-5 first:border-t-0 first:pt-0">
                  <div dir="ltr" className="font-display text-4xl md:text-5xl text-chrome">{k.value}</div>
                  <div className="mt-2 text-chrome-100 text-sm uppercase tracking-[0.18em]">
                    {localized(k.label, locale)}
                  </div>
                </div>
              ))}
            </div>
            {macro && (
              <Link
                to={`/services/${macro.slug}`}
                className="mt-8 inline-flex items-center gap-2 text-chrome-100 text-xs uppercase tracking-[0.22em] hover:text-white"
                data-testid="case-detail-macro-link"
              >
                {t.services.discover}
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </Reveal>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="container-prose mt-28">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-12">
              {t.cases.related}
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((r, i) => (
              <Reveal key={r.slug} delay={i * 100}>
                <Link
                  to={`/case-studies/${r.slug}`}
                  className="group block bg-navy-800 border border-white/10 hover:border-white/30 transition-colors h-full"
                  data-testid={`related-case-link-${r.slug}`}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={r.image}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-chrome-200 text-xs uppercase tracking-[0.28em] mb-3">
                      {r.city} · {localized(r.countryLabel, locale)}
                    </div>
                    <h3 className="font-display text-xl text-white leading-tight hyphens-auto lg:hyphens-manual break-words">
                      {localized(r.title, locale)}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="container-prose mt-24">
        <div className="border border-white/10 p-10 md:p-16 bg-navy-900 relative overflow-hidden">
          <div className="absolute inset-0 grain pointer-events-none" />
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white leading-tight max-w-3xl">
            {t.contact.title_a}{' '}
            <span className="text-chrome italic">{t.contact.title_b}</span>
          </h2>
          <Link
            to={`/contact?interest=${c.macro}`}
            className="mt-8 inline-flex btn-primary"
            data-testid="case-detail-contact-cta"
          >
            {t.cta.contact} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
