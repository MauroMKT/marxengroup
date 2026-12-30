import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { localized, getMacroBySlug } from '../data/services';
import { getCasesByMacro } from '../data/cases';
import { SERVICE_DETAILS, SERVICE_TEXT, FAQ } from '../data/serviceDetails';
import { PAGE_TEXT, HOME_TEXT } from '../data/home';
import SEOHead from '../components/SEOHead';
import ScrollReveal from '../components/ScrollReveal';
import { CaseCard } from '../components/CaseCard';
import { MethodSteps, FaqList, BookingSection } from '../components/service/ServiceExtras';
import { serviceSchema, breadcrumbSchema, faqSchema } from '../lib/jsonld';

export default function SubServicePage() {
  const { slug, sub } = useParams();
  const { t, locale } = useI18n();
  const L = (f) => localized(f, locale);
  const macro = getMacroBySlug(slug);
  const svc = macro?.services.find((s) => s.slug === sub);
  if (!macro) return <Navigate to="/services" replace />;
  if (!svc) return <Navigate to={`/services/${slug}`} replace />;

  const Icon = svc.icon;
  const includes = SERVICE_DETAILS[slug]?.includes?.[sub] || [];
  const others = macro.services.filter((s) => s.slug !== sub);
  const cases = getCasesByMacro(slug).slice(0, 3);
  const path = `/services/${slug}/${sub}`;
  const title = L(svc.title);

  return (
    <main className="pb-24" data-testid={`subservice-page-${sub}`}>
      <SEOHead
        title={`${title} — ${L(macro.name)}${t.meta.suffix}`}
        description={L(svc.body)}
        image={macro.image}
        jsonLd={[
          serviceSchema({ macro, locale, name: title, description: L(svc.body), path }),
          breadcrumbSchema({ locale, items: [
            { name: t.nav.home, path: '/' }, { name: t.nav.services, path: '/services' },
            { name: L(macro.name), path: `/services/${slug}` }, { name: title, path },
          ] }),
          faqSchema({ items: (FAQ[slug] || []).map((f) => ({ q: L(f.q), a: L(f.a) })) }),
        ]}
      />
      <section className="relative min-h-[80svh] flex items-end pt-32 pb-16 sm:pb-20 overflow-hidden">
        <img src={macro.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-shade" />
        <div className="relative container-prose w-full">
          <Link to={`/services/${slug}`} className="inline-flex items-center gap-2 text-chrome-200 hover:text-white text-xs uppercase tracking-[0.2em]" data-testid="subservice-back">
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" /> {L(macro.name)}
          </Link>
          <div className="mt-8 flex items-center gap-4">
            <span className="w-12 h-12 border border-white/30 flex items-center justify-center"><Icon className="w-6 h-6 text-white" strokeWidth={1.4} /></span>
          </div>
          <h1 className="scene-title mt-6 max-w-5xl" data-testid="subservice-title">{title}</h1>
          <p className="mt-6 max-w-2xl text-chrome-100 text-base sm:text-lg md:text-xl leading-relaxed">{L(svc.body)}</p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <a href="#book-call" className="btn-primary" data-testid="subservice-book">{L(SERVICE_TEXT.cta_title)} <ArrowRight className="w-4 h-4 rtl:rotate-180" /></a>
            {slug === 'sistemi-integrati-gestione' && (
              <Link to="/iso-readiness" className="btn-secondary" data-testid="subservice-quiz">{L(HOME_TEXT.quiz_cta)}</Link>
            )}
          </div>
        </div>
      </section>

      {includes.length > 0 && (
        <section className="container-prose mt-20 lg:mt-28 grid lg:grid-cols-12 gap-8 lg:gap-12" data-testid="subservice-includes">
          <ScrollReveal className="lg:col-span-4"><span className="eyebrow">{L(SERVICE_TEXT.includes)}</span></ScrollReveal>
          <ol className="lg:col-span-8 border-t border-white/10">
            {includes.map((it, i) => (
              <ScrollReveal as="li" key={i} delay={i * 90} className="flex items-start gap-6 py-6 sm:py-8 border-b border-white/10">
                <span className="font-display text-3xl sm:text-4xl text-chrome leading-none">0{i + 1}</span>
                <span className="text-white text-lg sm:text-2xl leading-snug flex gap-3"><Check className="w-5 h-5 mt-1.5 text-chrome-200 flex-shrink-0" />{L(it)}</span>
              </ScrollReveal>
            ))}
          </ol>
        </section>
      )}

      <MethodSteps />

      {cases.length > 0 && (
        <section className="container-prose mt-20 lg:mt-28" data-testid="subservice-cases">
          <ScrollReveal><span className="eyebrow">{L(PAGE_TEXT.related_cases)}</span></ScrollReveal>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">
            {cases.map((c, i) => <ScrollReveal key={c.slug} delay={i * 90} className="h-full"><CaseCard c={c} testid={`subservice-case-${c.slug}`} /></ScrollReveal>)}
          </div>
        </section>
      )}

      <BookingSection macroSlug={slug} />
      <FaqList macroSlug={slug} />

      <section className="container-prose mt-20 lg:mt-28" data-testid="subservice-others">
        <ScrollReveal><span className="eyebrow">{L(PAGE_TEXT.more_in_area)}</span></ScrollReveal>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {others.map((o) => (
            <Link key={o.slug} to={`/services/${slug}/${o.slug}`} className="group flex items-center justify-between gap-4 border border-white/10 bg-navy-900 p-5 hover:border-chrome-200/60 transition-colors" data-testid={`subservice-other-${o.slug}`}>
              <span className="text-white">{L(o.title)}</span>
              <ArrowRight className="w-4 h-4 text-chrome-300 group-hover:text-white rtl:rotate-180" />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
