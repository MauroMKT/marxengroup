import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { localized, getMacroBySlug } from '../data/services';
import { getCaseBySlug } from '../data/cases';
import { SECTORS, SECTORS_TEXT, BOOKING_TEXT } from '../data/extras';
import { PAGE_TEXT } from '../data/home';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/Reveal';
import { CaseRow, BlogRow, SectorGrid, SideBlock as Block, NumberedRows } from '../components/ListRows';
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
    <main className="bg-navy-950 pt-36 sm:pt-44 pb-24 overflow-x-hidden" data-testid={`sector-page-${slug}`}>
      <SEOHead
        title={`${name} — ${L(SECTORS_TEXT.nav)}${t.meta.suffix}`}
        description={L(s.intro)}
        image={image}
        jsonLd={breadcrumbSchema({ locale, items: [
          { name: t.nav.home, path: '/' }, { name: L(SECTORS_TEXT.nav), path: '/sectors' }, { name, path: `/sectors/${slug}` },
        ] })}
      />
      <section className="container-prose pb-14 sm:pb-20">
        <Reveal>
          <Link to="/sectors" className="inline-flex items-center gap-2 text-chrome-300 hover:text-white text-xs uppercase tracking-[0.2em]" data-testid="sector-back">
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" /> {L(SECTORS_TEXT.nav)}
          </Link>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white mt-8 leading-[1.04] tracking-tight max-w-4xl break-words hyphens-auto" data-testid="sector-title">{name}</h1>
        </Reveal>
        <Reveal delay={200}><p className="mt-7 max-w-2xl text-chrome-100 text-base sm:text-lg leading-relaxed">{L(s.intro)}</p></Reveal>
        <Reveal delay={300}>
          <a href="#book-call" className="pill mt-10" data-testid="sector-book">{L(BOOKING_TEXT.cta)} <ArrowRight className="w-4 h-4 rtl:rotate-180" /></a>
        </Reveal>
      </section>

      {image && (
        <Reveal className="container-prose">
          <div className="aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden border border-white/10">
            <img src={image} alt="" className="w-full h-full object-cover hero-drift" />
          </div>
        </Reveal>
      )}

      <Block label={L(SECTORS_TEXT.challenges)} testid="sector-challenges">
        <NumberedRows items={s.challenges} render={L} />
      </Block>

      <Block label={L(PAGE_TEXT.sector_services)} testid="sector-services">
        <div className="border-t border-white/10">
          {s.services.map(([macro, svc]) => {
            const m = getMacroBySlug(macro);
            const item = m?.services.find((x) => x.slug === svc);
            return item && (
              <Link key={svc} to={`/services/${macro}/${svc}`} className="group grid grid-cols-12 gap-4 py-6 border-b border-white/10 items-center row-hover" data-testid={`sector-page-service-${svc}`}>
                <span className="col-span-12 lg:col-span-4 text-[0.7rem] uppercase tracking-[0.2em] text-chrome-300 font-semibold">{L(m.name)}</span>
                <span className="col-span-10 lg:col-span-7 font-display text-xl sm:text-2xl text-white leading-snug">{L(item.title)}</span>
                <span className="col-span-2 lg:col-span-1 flex justify-end"><ArrowUpRight className="w-5 h-5 text-chrome-300 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white rtl:-scale-x-100" /></span>
              </Link>
            );
          })}
        </div>
      </Block>

      {cases.length > 0 && (
        <Block label={L(SECTORS_TEXT.cases)} testid="sector-cases">
          <div className="border-t border-white/10">
            {cases.map((c, i) => <CaseRow key={c.slug} c={c} i={i} testid={`sector-page-case-${c.slug}`} />)}
          </div>
        </Block>
      )}

      {posts.length > 0 && (
        <Block label={L(SECTORS_TEXT.articles)} testid="sector-articles">
          <div className="border-t border-white/10">
            {posts.map((p, i) => <BlogRow key={p.slug} p={p} i={i} />)}
          </div>
        </Block>
      )}

      <BookingSection macroSlug={s.services[0][0]} />

      <section className="container-prose mt-20" data-testid="sector-others">
        <Reveal><span className="eyebrow">{L(PAGE_TEXT.other_sectors)}</span></Reveal>
        <div className="mt-8"><SectorGrid exclude={slug} prefix="sector-other" /></div>
      </section>
    </main>
  );
}
