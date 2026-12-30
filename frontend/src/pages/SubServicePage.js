import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { localized, getMacroBySlug } from '../data/services';
import { getCasesByMacro, CASE_STUDIES } from '../data/cases';
import { SECTORS } from '../data/extras';
import { RE_SUB, RE_IMG } from '../data/realEstate';
import { SERVICE_DETAILS, SERVICE_TEXT, FAQ } from '../data/serviceDetails';
import { SERVICE_DEEP, DEEP_TEXT } from '../data/serviceDeep';
import { PAGE_TEXT, HOME_TEXT } from '../data/home';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/Reveal';
import { CaseRow, SideBlock, NumberedRows } from '../components/ListRows';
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

  const deep = SERVICE_DEEP[sub];
  const includes = SERVICE_DETAILS[slug]?.includes?.[sub] || [];
  const others = macro.services.filter((s) => s.slug !== sub);
  const isRE = sub === RE_SUB;
  const reCases = (SECTORS.find((x) => x.slug === 'real-estate')?.cases || []).map((c) => CASE_STUDIES.find((x) => x.slug === c)).filter(Boolean);
  const cases = (isRE && reCases.length ? reCases : getCasesByMacro(slug)).slice(0, 3);
  const heroImg = isRE ? RE_IMG : macro.image;
  const path = `/services/${slug}/${sub}`;
  const title = L(svc.title);
  const faqs = [...(deep?.faq || []), ...(FAQ[slug] || [])];

  return (
    <main className="bg-navy-950 pt-36 sm:pt-44 pb-24 overflow-x-hidden" data-testid={`subservice-page-${sub}`}>
      <SEOHead
        title={`${title} — ${L(macro.name)}${t.meta.suffix}`}
        description={L(svc.body)}
        image={heroImg}
        jsonLd={[
          serviceSchema({ macro, locale, name: title, description: L(svc.body), path }),
          breadcrumbSchema({ locale, items: [
            { name: t.nav.home, path: '/' }, { name: t.nav.services, path: '/services' },
            { name: L(macro.name), path: `/services/${slug}` }, { name: title, path },
          ] }),
          faqSchema({ items: faqs.map((f) => ({ q: L(f.q), a: L(f.a) })) }),
        ]}
      />
      <section className="container-prose pb-14 sm:pb-20">
        <Reveal>
          <Link to={`/services/${slug}`} className="inline-flex items-center gap-2 text-chrome-300 hover:text-white text-xs uppercase tracking-[0.2em]" data-testid="subservice-back">
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" /> {L(macro.name)}
          </Link>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white mt-8 leading-[1.04] tracking-tight max-w-4xl break-words hyphens-auto" data-testid="subservice-title">{title}</h1>
        </Reveal>
        <Reveal delay={200}><p className="mt-7 max-w-2xl text-chrome-100 text-base sm:text-lg leading-relaxed">{L(svc.body)}</p></Reveal>
        <Reveal delay={300} className="mt-10 flex flex-col sm:flex-row gap-3">
          <a href="#book-call" className="pill" data-testid="subservice-book">{L(SERVICE_TEXT.cta_title)} <ArrowRight className="w-4 h-4 rtl:rotate-180" /></a>
          {slug === 'sistemi-integrati-gestione' && (
            <Link to="/iso-readiness" className="pill-ghost" data-testid="subservice-quiz">{L(HOME_TEXT.quiz_cta)}</Link>
          )}
        </Reveal>
      </section>

      <Reveal className="container-prose">
        <div className="aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden border border-white/10">
          <img src={heroImg} alt="" className="w-full h-full object-cover hero-drift" />
        </div>
      </Reveal>

      {deep && (
        <SideBlock label={L(DEEP_TEXT.overview)} testid="subservice-overview">
          <div className="space-y-6 max-w-3xl">
            {deep.overview.map((p, i) => (
              <Reveal key={i} delay={i * 90}><p className="text-white text-lg sm:text-xl leading-relaxed">{L(p)}</p></Reveal>
            ))}
            <Reveal delay={200}>
              <p className="flex items-start gap-3 text-chrome-200 text-sm pt-2" data-testid="subservice-timing">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" /><span><span className="uppercase tracking-[0.18em] text-[0.68rem] font-semibold me-2">{L(DEEP_TEXT.timing)}</span>{L(deep.timing)}</span>
              </p>
            </Reveal>
          </div>
        </SideBlock>
      )}

      {deep && (
        <SideBlock label={L(DEEP_TEXT.for_who)} testid="subservice-for-who">
          <NumberedRows items={deep.forWho} render={L} />
        </SideBlock>
      )}

      {includes.length > 0 && (
        <SideBlock label={L(SERVICE_TEXT.includes)} testid="subservice-includes">
          <NumberedRows items={includes} render={(it) => <span className="flex gap-3"><Check className="w-5 h-5 mt-1 text-chrome-200 flex-shrink-0" />{L(it)}</span>} />
        </SideBlock>
      )}

      {deep && (
        <SideBlock label={L(DEEP_TEXT.outcomes)} testid="subservice-outcomes">
          <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
            {deep.outcomes.map((o, i) => (
              <Reveal key={i} delay={i * 90} className="border-t border-white/20 pt-6">
                <h3 className="font-display text-xl lg:text-2xl text-white leading-tight break-words hyphens-auto">{L(o.t)}</h3>
                <p className="mt-3 text-chrome-300 leading-relaxed">{L(o.b)}</p>
              </Reveal>
            ))}
          </div>
        </SideBlock>
      )}

      <MethodSteps />

      {cases.length > 0 && (
        <SideBlock label={L(PAGE_TEXT.related_cases)} testid="subservice-cases">
          <div className="border-t border-white/10">
            {cases.map((c, i) => <CaseRow key={c.slug} c={c} i={i} testid={`subservice-case-${c.slug}`} />)}
          </div>
        </SideBlock>
      )}

      <BookingSection macroSlug={slug} />
      <FaqList macroSlug={slug} extra={deep?.faq} />

      <section className="container-prose mt-20 lg:mt-28" data-testid="subservice-others">
        <Reveal><span className="eyebrow">{L(PAGE_TEXT.more_in_area)}</span></Reveal>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
          {others.map((o) => (
            <Link key={o.slug} to={`/services/${slug}/${o.slug}`} className="group flex items-center justify-between gap-4 bg-navy-950 p-6 hover:bg-navy-900 transition-colors duration-300" data-testid={`subservice-other-${o.slug}`}>
              <span className="text-white">{L(o.title)}</span>
              <ArrowRight className="w-4 h-4 text-chrome-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white rtl:rotate-180" />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
