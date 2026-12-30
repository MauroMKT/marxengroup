import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { localized, getMacroBySlug } from '../data/services';
import { getCaseBySlug } from '../data/cases';
import { SECTORS, SECTORS_TEXT, BOOKING_TEXT } from '../data/extras';
import { PAGE_TEXT } from '../data/home';
import SEOHead from '../components/SEOHead';
import ScrollReveal from '../components/ScrollReveal';
import { CaseCard } from '../components/CaseCard';
import { BlogCard } from '../components/BlogCard';
import { getPostBySlug } from '../data/blog';
import { BookingSection } from '../components/service/ServiceExtras';
import { breadcrumbSchema } from '../lib/jsonld';

export default function SectorDetailPage() {
  const { slug } = useParams();
  const { t, locale } = useI18n();
  const L = (f) => localized(f, locale);
  const s = SECTORS.find((x) => x.slug === slug);
  if (!s) return <Navigate to="/sectors" replace />;
  const cases = s.cases.map(getCaseBySlug).filter(Boolean);
  const image = cases[0]?.image;
  const posts = (s.posts || []).map(getPostBySlug).filter(Boolean);
  const name = L(s.name);

  return (
    <main className="pb-24" data-testid={`sector-page-${slug}`}>
      <SEOHead
        title={`${name} — ${L(SECTORS_TEXT.nav)}${t.meta.suffix}`}
        description={L(s.intro)}
        image={image}
        jsonLd={breadcrumbSchema({ locale, items: [
          { name: t.nav.home, path: '/' }, { name: L(SECTORS_TEXT.nav), path: '/sectors' }, { name, path: `/sectors/${slug}` },
        ] })}
      />
      <section className="relative min-h-[80svh] flex items-end pt-32 pb-16 sm:pb-20 overflow-hidden">
        <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-shade" />
        <div className="relative container-prose w-full">
          <Link to="/sectors" className="inline-flex items-center gap-2 text-chrome-200 hover:text-white text-xs uppercase tracking-[0.2em]" data-testid="sector-back">
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" /> {L(SECTORS_TEXT.nav)}
          </Link>
          <h1 className="scene-title mt-8 max-w-5xl" data-testid="sector-title">{name}</h1>
          <p className="mt-6 max-w-2xl text-chrome-100 text-base sm:text-lg md:text-xl leading-relaxed">{L(s.intro)}</p>
          <a href="#book-call" className="mt-10 btn-primary" data-testid="sector-book">{L(BOOKING_TEXT.cta)} <ArrowRight className="w-4 h-4 rtl:rotate-180" /></a>
        </div>
      </section>

      <section className="container-prose mt-20 lg:mt-28 grid lg:grid-cols-2 gap-5">
        <ScrollReveal className="bg-navy-900 border border-white/10 p-6 sm:p-10" data-testid="sector-challenges">
          <span className="eyebrow">{L(SECTORS_TEXT.challenges)}</span>
          <ul className="mt-8 space-y-5">
            {s.challenges.map((c, i) => (
              <li key={i} className="flex gap-4 text-white text-lg sm:text-xl leading-snug"><span className="font-display text-chrome">0{i + 1}</span>{L(c)}</li>
            ))}
          </ul>
        </ScrollReveal>
        <ScrollReveal delay={120} className="bg-navy-900 border border-white/10 p-6 sm:p-10" data-testid="sector-services">
          <span className="eyebrow">{L(PAGE_TEXT.sector_services)}</span>
          <ul className="mt-8 space-y-4">
            {s.services.map(([macro, svc]) => {
              const item = getMacroBySlug(macro)?.services.find((x) => x.slug === svc);
              return item && (
                <li key={svc}>
                  <Link to={`/services/${macro}/${svc}`} className="flex items-start gap-3 text-white text-lg hover:text-chrome-200 transition-colors" data-testid={`sector-page-service-${svc}`}>
                    <Check className="w-5 h-5 mt-1 text-chrome-200 flex-shrink-0" /> {L(item.title)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </ScrollReveal>
      </section>

      {cases.length > 0 && (
        <section className="container-prose mt-20 lg:mt-28" data-testid="sector-cases">
          <ScrollReveal><span className="eyebrow">{L(SECTORS_TEXT.cases)}</span></ScrollReveal>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">
            {cases.map((c, i) => <ScrollReveal key={c.slug} delay={i * 90} className="h-full"><CaseCard c={c} testid={`sector-page-case-${c.slug}`} /></ScrollReveal>)}
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="container-prose mt-20 lg:mt-28" data-testid="sector-articles">
          <ScrollReveal><span className="eyebrow">{L(SECTORS_TEXT.articles)}</span></ScrollReveal>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">
            {posts.map((p, i) => <ScrollReveal key={p.slug} delay={i * 90} className="h-full"><BlogCard p={p} /></ScrollReveal>)}
          </div>
        </section>
      )}

      <BookingSection macroSlug={s.services[0][0]} />

      <section className="container-prose mt-20" data-testid="sector-others">
        <ScrollReveal><span className="eyebrow">{L(PAGE_TEXT.other_sectors)}</span></ScrollReveal>
        <div className="mt-8 flex flex-wrap gap-2">
          {SECTORS.filter((x) => x.slug !== slug).map((x) => (
            <Link key={x.slug} to={`/sectors/${x.slug}`} className="chip" data-testid={`sector-other-${x.slug}`}>{L(x.name)}</Link>
          ))}
        </div>
      </section>
    </main>
  );
}
