import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/Reveal';
import { BookingSection } from '../components/service/ServiceExtras';
import { CASE_STUDIES } from '../data/cases';
import { SECTORS } from '../data/extras';
import { RE_TEXT as T, RE_IMG } from '../data/realEstate';
import { useL, Head, Problems, Pillars, Specs, Process, Packages, Faq, BriefForm } from '../components/realEstate/OfferSections';

const OfferHero = () => {
  const L = useL();
  return (
    <section className="relative min-h-[100svh] flex items-end overflow-hidden" data-testid="offer-hero">
      <img src={RE_IMG} alt="" className="absolute inset-0 w-full h-full object-cover hero-drift" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/30" />
      <div className="relative container-prose w-full pb-16 sm:pb-24 pt-40">
        <Reveal><span className="inline-block text-[0.65rem] uppercase tracking-[0.22em] text-white border border-white/40 rounded-full px-4 py-1.5 backdrop-blur-md bg-navy-950/30">{L(T.offer_badge)}</span></Reveal>
        <Reveal delay={120}>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white mt-7 leading-[1.05] tracking-tight max-w-4xl" data-testid="offer-title">
            {L(T.offer_title_a)} <span className="text-chrome-shimmer italic">{L(T.offer_title_b)}</span>
          </h1>
        </Reveal>
        <Reveal delay={240}><p className="mt-6 max-w-2xl text-chrome-100 text-base sm:text-lg leading-relaxed">{L(T.offer_sub)}</p></Reveal>
        <Reveal delay={360}>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#re-brief" className="pill" data-testid="offer-hero-cta">{L(T.offer_cta)}</a>
            <a href="#book-call" className="pill-ghost" data-testid="offer-hero-book">{L(T.offer_cta_2)}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

const Proof = () => {
  const L = useL();
  const slugs = SECTORS.find((s) => s.slug === 'real-estate')?.cases || [];
  const cases = slugs.map((s) => CASE_STUDIES.find((c) => c.slug === s)).filter(Boolean);
  return (
    <section className="container-prose py-24 sm:py-32" data-testid="offer-proof">
      <Head eyebrow={L(T.proof_eyebrow)} title={L(T.proof_title)} />
      <div className="border-t border-white/10">
        {cases.map((c) => (
          <Link key={c.slug} to={`/case-studies/${c.slug}`} className="group grid grid-cols-12 gap-3 lg:gap-8 py-7 border-b border-white/10 items-center row-hover" data-testid={`offer-case-${c.slug}`}>
            <span className="col-span-12 lg:col-span-3 text-[0.7rem] uppercase tracking-[0.22em] text-chrome-300 font-semibold">{c.city} · {L(c.countryLabel)}</span>
            <span className="col-span-12 lg:col-span-6 font-display text-xl sm:text-2xl text-white leading-snug">{L(c.title)}</span>
            {c.kpis?.[0] && <span className="col-span-10 lg:col-span-2 text-chrome-100 text-sm"><span className="text-white font-semibold text-lg me-2" dir="ltr">{c.kpis[0].value}</span>{L(c.kpis[0].label)}</span>}
            <span className="col-span-2 lg:col-span-1 flex justify-end"><ArrowUpRight className="w-5 h-5 text-chrome-300 group-hover:text-white rtl:-scale-x-100" /></span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default function RealEstateSalesPage() {
  const L = useL();
  return (
    <main className="bg-navy-950 overflow-x-hidden" data-testid="real-estate-offer-page">
      <SEOHead title={`${L(T.offer_meta_title)} | Marxen Group`} description={L(T.offer_sub)} image={RE_IMG} noindex />
      <OfferHero />
      <Problems />
      <Pillars />
      <Specs />
      <Process />
      <Packages />
      <Proof />
      <BriefForm />
      <div className="pb-24"><BookingSection macroSlug="marketing-digital" /></div>
      <Faq />
    </main>
  );
}
