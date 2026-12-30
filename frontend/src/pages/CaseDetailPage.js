import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { getCaseBySlug, CASE_STUDIES } from '../data/cases';
import { getMacroBySlug, localized } from '../data/services';
import Reveal from '../components/Reveal';
import SEOHead from '../components/SEOHead';
import { CaseRow, SideBlock } from '../components/ListRows';
import { caseStudyArticleSchema, breadcrumbSchema } from '../lib/jsonld';

const Meta = ({ label, value }) => (
  <div className="py-5 border-b border-white/10 sm:border-b-0">
    <span className="block text-[0.68rem] uppercase tracking-[0.22em] text-chrome-300 font-semibold">{label}</span>
    <span className="block mt-2 text-white">{value}</span>
  </div>
);

export default function CaseDetailPage() {
  const { slug } = useParams();
  const { t, locale } = useI18n();
  const L = (f) => localized(f, locale);
  const c = getCaseBySlug(slug);
  if (!c) return <Navigate to="/case-studies" replace />;

  const macro = getMacroBySlug(c.macro);
  const related = CASE_STUDIES.filter((x) => x.macro === c.macro && x.slug !== c.slug).slice(0, 3);
  const title = L(c.title);
  const story = [[t.cases.challenge, c.challenge, 'challenge'], [t.cases.approach, c.approach, 'approach'], [t.cases.outcome, c.outcome, 'outcome']];

  return (
    <main className="bg-navy-950 pt-36 sm:pt-44 pb-24 overflow-x-hidden" data-testid={`case-detail-${slug}`}>
      <SEOHead
        title={`${title}${t.meta.suffix}`}
        description={L(c.summary)}
        image={c.image}
        type="article"
        jsonLd={[
          caseStudyArticleSchema({ caseItem: c, locale, headline: title, description: L(c.summary) }),
          breadcrumbSchema({ locale, items: [
            { name: t.nav.home, path: '/' }, { name: t.nav.cases, path: '/case-studies' }, { name: title, path: `/case-studies/${c.slug}` },
          ] }),
        ]}
      />
      <section className="container-prose">
        <Reveal>
          <Link to="/case-studies" className="inline-flex items-center gap-2 text-chrome-300 hover:text-white text-xs uppercase tracking-[0.2em]" data-testid="case-detail-back">
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" /> {t.cases.eyebrow}
          </Link>
        </Reveal>
        {macro && <Reveal delay={60}><p className="eyebrow mt-10">{L(macro.name)}</p></Reveal>}
        <Reveal delay={120}>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white mt-6 leading-[1.06] tracking-tight max-w-5xl break-words max-sm:hyphens-auto" data-testid="case-detail-title">{title}</h1>
        </Reveal>
        <Reveal delay={200}><p className="mt-7 max-w-3xl text-chrome-100 text-base sm:text-lg leading-relaxed">{L(c.summary)}</p></Reveal>
        <Reveal delay={260} className="mt-12 grid sm:grid-cols-3 sm:gap-8 border-t border-white/10 sm:border-b" >
          <Meta label={t.cases.country} value={`${c.city}, ${L(c.countryLabel)}`} />
          <Meta label={t.cases.year} value={c.year} />
          <Meta label={t.cases.sector} value={L(c.sector)} />
        </Reveal>
      </section>

      <Reveal className="container-prose mt-14">
        <div className="aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden border border-white/10">
          <img src={c.image} alt="" className="w-full h-full object-cover hero-drift" />
        </div>
      </Reveal>

      <section className="container-prose mt-14" data-testid="case-detail-kpis">
        <span className="eyebrow">{t.cases.kpis}</span>
        <div className="mt-6 grid sm:grid-cols-3 border-y border-white/10">
          {c.kpis.map((k, i) => (
            <Reveal key={i} delay={i * 80} className={`py-8 sm:py-10 ${i ? 'border-t sm:border-t-0 sm:border-s border-white/10 sm:ps-8' : ''}`}>
              <span className="font-display text-4xl sm:text-5xl text-white" dir="ltr">{k.value}</span>
              <span className="block mt-3 text-[0.68rem] uppercase tracking-[0.22em] text-chrome-300 font-semibold">{L(k.label)}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {story.map(([label, text, id]) => (
        <SideBlock key={id} label={label} testid={`case-detail-${id}`}>
          <Reveal><p className="text-white text-lg sm:text-xl leading-relaxed max-w-3xl">{L(text)}</p></Reveal>
        </SideBlock>
      ))}

      <section className="container-prose mt-4 flex flex-col sm:flex-row gap-3">
        <Link to={`/contact?interest=${c.macro}`} className="pill" data-testid="case-detail-contact-cta">{t.cta.contact} <ArrowRight className="w-4 h-4 rtl:rotate-180" /></Link>
        {macro && <Link to={`/services/${macro.slug}`} className="pill-ghost" data-testid="case-detail-macro-link">{t.services.discover}</Link>}
      </section>

      {related.length > 0 && (
        <section className="container-prose mt-24" data-testid="case-detail-related">
          <Reveal><span className="eyebrow">{t.cases.related}</span></Reveal>
          <div className="mt-8 border-t border-white/10">
            {related.map((r, i) => <CaseRow key={r.slug} c={r} i={i} testid={`related-case-link-${r.slug}`} />)}
          </div>
        </section>
      )}
    </main>
  );
}
