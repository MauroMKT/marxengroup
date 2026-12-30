import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { getMacroBySlug, localized } from '../data/services';
import { getCasesByMacro } from '../data/cases';
import { QUIZ_TEXT } from '../data/isoQuiz';
import { CaseCard } from '../components/CaseCard';
import { PAGE_TEXT } from '../data/home';
import { IncludesList, AudienceBlock, MethodSteps, FaqList, ServiceCta, BookingSection } from '../components/service/ServiceExtras';
import Reveal from '../components/Reveal';
import SEOHead from '../components/SEOHead';
import { serviceSchema, breadcrumbSchema } from '../lib/jsonld';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const { t, locale } = useI18n();
  const macro = getMacroBySlug(slug);

  if (!macro) return <Navigate to="/services" replace />;

  const Icon = macro.icon;
  const cases = getCasesByMacro(slug).slice(0, 3);

  return (
    <main className="pt-32 pb-24" data-testid={`service-detail-${slug}`}>
      <SEOHead
        title={`${localized(macro.name, locale)}${t.meta.suffix}`}
        description={localized(macro.short, locale)}
        image={macro.image}
        jsonLd={[
          serviceSchema({
            macro,
            locale,
            name: localized(macro.name, locale),
            description: localized(macro.short, locale),
          }),
          breadcrumbSchema({
            locale,
            items: [
              { name: t.nav.home, path: '/' },
              { name: t.nav.services, path: '/services' },
              { name: localized(macro.name, locale), path: `/services/${macro.slug}` },
            ],
          }),
        ]}
      />
      {/* HERO */}
      <section className="relative">
        <div className="container-prose">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-chrome-200 text-xs uppercase tracking-[0.28em] hover:text-white"
            data-testid="service-detail-back"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.cta.back}
          </Link>

          <div className="grid lg:grid-cols-12 gap-12 mt-12 items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="flex items-center gap-4 mb-6">
                  <Icon className="w-8 h-8 text-chrome-200" strokeWidth={1.4} />
                  <span className="eyebrow">{t.nav.services}</span>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <h1 className="font-display text-4xl md:text-5xl lg:text-7xl text-white leading-[1.02]">
                  {localized(macro.name, locale)}
                </h1>
              </Reveal>
              <Reveal delay={240}>
                <p className="mt-8 text-chrome-100 text-lg md:text-xl leading-relaxed max-w-2xl">
                  {localized(macro.promise, locale)}
                </p>
              </Reveal>
            </div>

            <Reveal delay={200} className="lg:col-span-5">
              <div className="relative aspect-[5/4] overflow-hidden border border-white/10">
                <img src={macro.image} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <AudienceBlock macroSlug={macro.slug} />

      {/* SERVICE LIST */}
      <section className="relative mt-24 lg:mt-32">
        <div className="container-prose">
          <Reveal>
            <div className="flex items-end justify-between mb-12">
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white leading-tight max-w-2xl">
                {localized(
                  {
                    it: 'I servizi specifici di quest\'area',
                    en: 'Specific services within this area',
                  },
                  locale
                )}
              </h2>
              <span className="hidden md:inline text-chrome-200 text-xs uppercase tracking-[0.28em]">
                {macro.services.length} {localized({ it: 'servizi', en: 'services' }, locale)}
              </span>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {macro.services.map((s, i) => {
              const SvcIcon = s.icon;
              return (
                <Reveal key={s.slug} delay={i * 80}>
                  <Link
                    to={`/services/${macro.slug}/${s.slug}`}
                    className="group corner-chrome card-lift h-full flex flex-col bg-navy-800 border border-white/10 p-6 sm:p-8 lg:p-10 relative"
                    data-testid={`service-item-${s.slug}`}
                  >
                    <div className="flex items-start justify-between mb-7">
                      <div className="w-14 h-14 border border-chrome-200/40 flex items-center justify-center">
                        <SvcIcon className="w-7 h-7 text-chrome-100" strokeWidth={1.4} />
                      </div>
                      <span className="font-display italic text-3xl text-chrome-200/60">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl md:text-[1.7rem] text-white leading-[1.15] mb-4">
                      {localized(s.title, locale)}
                    </h3>
                    <p className="text-chrome-100 leading-relaxed">
                      {localized(s.body, locale)}
                    </p>
                    <IncludesList macroSlug={macro.slug} serviceSlug={s.slug} />
                    <span className="mt-auto pt-6 inline-flex items-center gap-2 text-sm text-white group-hover:text-chrome-200">
                      {localized(PAGE_TEXT.learn_more, locale)} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <MethodSteps />

      {/* TECH STACK — only on marketing-digital */}
      {macro.slug === 'marketing-digital' && (
        <section className="relative mt-28 lg:mt-36">
          <div className="container-prose">
            <Reveal>
              <span className="eyebrow">
                {localized({ it: 'Stack tecnologico', en: 'Tech stack' }, locale)}
              </span>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white leading-tight mt-6 mb-3 max-w-3xl tracking-tight">
                {localized(
                  {
                    it: 'Lavoriamo con CMS o codice proprietario.',
                    en: 'We work with CMS or proprietary code.',
                  },
                  locale
                )}
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="max-w-2xl text-chrome-100 text-lg leading-relaxed mb-12">
                {localized(
                  {
                    it: 'La scelta dipende dai tuoi obiettivi: time-to-market, customizzazione, performance, governance del prodotto. Ti guidiamo nella decisione e poi costruiamo.',
                    en: 'The choice depends on your goals: time-to-market, customization, performance, product governance. We guide the decision and then build.',
                  },
                  locale
                )}
              </p>
            </Reveal>

            <div className="grid md:grid-cols-2 gap-6">
              <Reveal>
                <div className="bg-navy-800 border border-white/10 p-8 lg:p-10 h-full">
                  <span className="text-chrome-200 text-[0.7rem] uppercase tracking-[0.32em] font-semibold">
                    {localized({ it: 'Piattaforme CMS', en: 'CMS Platforms' }, locale)}
                  </span>
                  <h3 className="font-display text-2xl text-white mt-4 mb-5 leading-tight">
                    {localized(
                      {
                        it: 'Velocità di delivery, governance editoriale',
                        en: 'Delivery speed, editorial governance',
                      },
                      locale
                    )}
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {['WordPress', 'Shopify', 'Webflow', 'Sanity', 'Contentful', 'Storyblok', 'Drupal'].map(
                      (tech) => (
                        <span
                          key={tech}
                          className="text-[0.72rem] tracking-[0.18em] uppercase text-chrome-100 border border-chrome-200/30 px-3 py-1.5 font-semibold"
                        >
                          {tech}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div className="bg-navy-800 border border-white/10 p-8 lg:p-10 h-full">
                  <span className="text-chrome-200 text-[0.7rem] uppercase tracking-[0.32em] font-semibold">
                    {localized({ it: 'Codice proprietario', en: 'Proprietary code' }, locale)}
                  </span>
                  <h3 className="font-display text-2xl text-white mt-4 mb-5 leading-tight">
                    {localized(
                      {
                        it: 'Esperienze uniche, performance estrema',
                        en: 'Unique experiences, extreme performance',
                      },
                      locale
                    )}
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      'React',
                      'Next.js',
                      'Astro',
                      'Node.js',
                      'Python',
                      'PostgreSQL',
                      'MongoDB',
                      'Stripe',
                      'Commercetools',
                      'Saleor',
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="text-[0.72rem] tracking-[0.18em] uppercase text-chrome-100 border border-chrome-200/30 px-3 py-1.5 font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {macro.slug === 'sistemi-integrati-gestione' && (
        <section className="container-prose mt-28 lg:mt-36" data-testid="iso-quiz-cta">
          <Reveal>
            <div className="border border-white/15 bg-navy-900 p-10 md:p-14 grid md:grid-cols-12 gap-8 items-end">
              <div className="md:col-span-8">
                <span className="eyebrow">{localized(QUIZ_TEXT.eyebrow, locale)}</span>
                <h2 className="font-display text-3xl md:text-5xl text-white mt-6 leading-tight">
                  {localized(QUIZ_TEXT.cta_title, locale)}
                </h2>
                <p className="mt-5 text-chrome-100 text-lg max-w-xl">{localized(QUIZ_TEXT.cta_body, locale)}</p>
              </div>
              <div className="md:col-span-4 md:text-right">
                <Link to="/iso-readiness" className="btn-primary" data-testid="iso-quiz-cta-btn">
                  {localized(QUIZ_TEXT.cta_button, locale)} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* RELATED CASES */}
      {cases.length > 0 && (
        <section className="relative mt-28 lg:mt-36">
          <div className="container-prose">
            <Reveal>
              <span className="eyebrow">{t.cases.eyebrow}</span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white leading-tight mt-6 mb-12 max-w-3xl">
                {localized(
                  {
                    it: 'Casi studio in quest\'area di competenza',
                    en: 'Case studies in this area of expertise',
                  },
                  locale
                )}
              </h2>
            </Reveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">
              {cases.map((c, i) => (
                <Reveal key={c.slug} delay={i * 100} className="h-full">
                  <CaseCard c={c} testid={`related-case-${c.slug}`} />
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="mt-12 text-center">
                <Link to="/case-studies" className="btn-secondary inline-flex" data-testid="all-cases-cta">
                  {t.cta.cases} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <ServiceCta macroSlug={macro.slug} />
      <BookingSection macroSlug={macro.slug} />
      <FaqList macroSlug={macro.slug} />
    </main>
  );
}
