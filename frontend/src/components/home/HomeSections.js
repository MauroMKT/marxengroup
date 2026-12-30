import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import Reveal from '../Reveal';
import { localized, MACRO_CATEGORIES } from '../../data/services';
import { CASE_STUDIES } from '../../data/cases';
import { SECTORS } from '../../data/extras';
import { HOME_TEXT, HOME_V4 } from '../../data/home';
import { RE_TEXT, RE_PATH } from '../../data/realEstate';

export const HERO_IMG =
  'https://images.unsplash.com/photo-1645451365229-676df30167f0?crop=entropy&cs=srgb&fm=jpg&w=2400&q=85';

const useL = () => {
  const { locale } = useI18n();
  return (f) => localized(f, locale);
};

const SectionHead = ({ eyebrow, title, body, action }) => (
  <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 lg:mb-16">
    <Reveal className="lg:col-span-7">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white mt-5 leading-[1.08] tracking-tight">{title}</h2>
    </Reveal>
    <Reveal delay={120} className="lg:col-span-5">
      {body && <p className="text-chrome-100 leading-relaxed">{body}</p>}
      {action}
    </Reveal>
  </div>
);

export const HomeHero = () => {
  const { t } = useI18n();
  const L = useL();
  return (
    <section className="relative min-h-[100svh] flex items-end overflow-hidden bg-navy-950" data-testid="hero-section">
      <img src={HERO_IMG} alt="" className="absolute inset-0 w-full h-full object-cover hero-drift" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-navy-950/30" />
      <div className="relative container-prose w-full pb-16 sm:pb-24 pt-40">
        <Reveal><span className="eyebrow text-chrome-200">{t.hero.eyebrow}</span></Reveal>
        <Reveal delay={120}>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white mt-6 leading-[1.04] tracking-tight max-w-4xl" data-testid="hero-title">
            {t.hero.title_a} <span className="text-chrome-shimmer italic">{t.hero.title_b}</span>
          </h1>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-6 max-w-xl text-chrome-100 text-base sm:text-lg leading-relaxed">{t.hero.subtitle}</p>
        </Reveal>
        <Reveal delay={360}>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/contact" className="pill" data-testid="hero-primary-cta">{L(HOME_TEXT.book)}</Link>
            <a href="#areas" className="pill-ghost" data-testid="hero-secondary-cta">{L(HOME_TEXT.services_eyebrow)}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export const HomeNumbers = () => {
  const L = useL();
  const items = [
    { v: '7', l: L(HOME_TEXT.n_markets) },
    { v: String(MACRO_CATEGORIES.length), l: L(HOME_TEXT.n_areas) },
    { v: String(CASE_STUDIES.length), l: L(HOME_TEXT.n_cases) },
    { v: '9', l: L(HOME_TEXT.n_languages) },
  ];
  return (
    <section className="bg-navy-950 border-y border-white/10" data-testid="home-numbers">
      <div className="container-prose grid grid-cols-2 lg:grid-cols-4">
        {items.map((m, i) => (
          <div key={i} className={`py-8 sm:py-10 ${i % 2 ? 'border-s border-white/10 ps-4 sm:ps-6' : 'pe-4'} ${i === 2 ? 'lg:ps-6' : ''} ${i > 1 ? 'border-t lg:border-t-0 border-white/10' : ''} ${i === 2 ? 'lg:border-s' : ''}`} data-testid={`home-number-${i}`}>
            <span className="font-display text-4xl sm:text-5xl text-white" dir="ltr">{m.v}</span>
            <span className="block mt-2 text-[0.68rem] uppercase tracking-[0.22em] text-chrome-300 font-semibold">{m.l}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export const HomeAreas = () => {
  const L = useL();
  return (
    <section id="areas" className="bg-navy-950 py-24 sm:py-32 scroll-mt-20" data-testid="services-overview">
      <div className="container-prose">
        <SectionHead eyebrow={L(HOME_TEXT.services_eyebrow)} title={L(HOME_V4.areas_title)} body={L(HOME_V4.areas_sub)} />
        <div className="border-t border-white/10">
          {MACRO_CATEGORIES.map((m, i) => (
            <Reveal key={m.slug} delay={i * 80}>
              <Link to={`/services/${m.slug}`} className="group grid grid-cols-12 gap-4 lg:gap-10 py-8 lg:py-10 border-b border-white/10 items-start lg:items-center row-hover" data-testid={`macro-card-${m.slug}`}>
                <span className="col-span-2 lg:col-span-1 text-chrome-400 text-sm font-semibold tracking-[0.2em]" dir="ltr">0{i + 1}</span>
                <div className="col-span-10 lg:col-span-5">
                  <h3 className="font-display text-2xl sm:text-3xl text-white leading-tight">{L(m.name)}</h3>
                  {m.slug === 'marketing-digital' && <span className="mt-3 inline-block text-[0.65rem] uppercase tracking-[0.2em] text-chrome-200 border border-chrome-200/40 rounded-full px-3 py-1">{L(RE_TEXT.new_badge)}</span>}
                </div>
                <p className="col-span-10 col-start-3 lg:col-span-5 lg:col-start-auto text-chrome-100 leading-relaxed text-[0.95rem]">{L(m.short)}</p>
                <span className="hidden lg:flex col-span-1 justify-end"><ArrowUpRight className="w-5 h-5 text-chrome-300 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white rtl:-scale-x-100" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export const HomeRealEstate = () => {
  const L = useL();
  const specs = [1, 2, 3, 5, 4].map((n) => [RE_TEXT[`spec_${n}_l`], RE_TEXT[`spec_${n}_v`]]);
  return (
    <section className="bg-navy-900 border-y border-white/10 py-24 sm:py-32" data-testid="real-estate-spotlight-section">
      <div className="container-prose grid lg:grid-cols-12 gap-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <span className="eyebrow">{L(RE_TEXT.spot_eyebrow)}</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white mt-5 leading-[1.08] tracking-tight">{L(RE_TEXT.spot_title)}</h2>
          <p className="mt-6 text-chrome-100 leading-relaxed">{L(RE_TEXT.spot_body)}</p>
          <Link to={RE_PATH} className="pill mt-9" data-testid="real-estate-spotlight-cta">{L(RE_TEXT.spot_cta)} <ArrowRight className="w-4 h-4 rtl:rotate-180" /></Link>
        </Reveal>
        <dl className="lg:col-span-7 border-t border-white/10">
          {specs.map(([l, v], i) => (
            <Reveal key={i} delay={i * 80} className="grid sm:grid-cols-12 gap-2 sm:gap-6 py-6 border-b border-white/10">
              <dt className="sm:col-span-4 text-[0.7rem] uppercase tracking-[0.22em] text-chrome-300 font-semibold pt-1">{L(l)}</dt>
              <dd className="sm:col-span-8 text-white text-lg leading-snug">{L(v)}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
};

export const HomeSectors = () => {
  const L = useL();
  return (
    <section className="bg-navy-950 py-24 sm:py-32" data-testid="home-sectors">
      <div className="container-prose">
        <SectionHead
          eyebrow={L(HOME_TEXT.sectors_eyebrow)}
          title={L(HOME_TEXT.sectors_title)}
          body={L(HOME_TEXT.sectors_body)}
          action={<Link to="/sectors" className="link-chrome mt-5 text-xs uppercase tracking-[0.25em] font-semibold text-chrome-100" data-testid="home-sectors-all">{L(HOME_TEXT.sectors_all)} <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" /></Link>}
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
          {SECTORS.map((s) => (
            <Link key={s.slug} to={`/sectors/${s.slug}`} className="group bg-navy-950 p-6 lg:p-7 flex items-center justify-between gap-4 transition-colors duration-300 hover:bg-navy-900" data-testid={`home-sector-${s.slug}`}>
              <span className="text-white text-[1.05rem]">{L(s.name)}</span>
              <ArrowRight className="w-4 h-4 text-chrome-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white rtl:rotate-180" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

const FEATURED = ['helios-retail-usa', 'residenze-batumi-georgia', 'caucasus-tech-georgia', 'meridian-health-usa', 'andes-ecom-peru'];

export const HomeCases = () => {
  const L = useL();
  const cases = FEATURED.map((s) => CASE_STUDIES.find((c) => c.slug === s)).filter(Boolean);
  return (
    <section className="bg-navy-950 pb-24 sm:pb-32" data-testid="featured-cases">
      <div className="container-prose">
        <SectionHead
          eyebrow={L(HOME_TEXT.cases_eyebrow)}
          title={L(HOME_TEXT.cases_title)}
          body={L(HOME_TEXT.cases_body)}
          action={<Link to="/case-studies" className="link-chrome mt-5 text-xs uppercase tracking-[0.25em] font-semibold text-chrome-100" data-testid="featured-cases-cta">{L(HOME_TEXT.cases_all)} <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" /></Link>}
        />
        <div className="border-t border-white/10">
          {cases.map((c, i) => (
            <Reveal key={c.slug} delay={i * 70}>
              <Link to={`/case-studies/${c.slug}`} className="group grid grid-cols-12 gap-3 lg:gap-8 py-7 border-b border-white/10 items-center row-hover" data-testid={`featured-case-${c.slug}`}>
                <span className="col-span-12 lg:col-span-3 text-[0.7rem] uppercase tracking-[0.22em] text-chrome-300 font-semibold">{c.city} · {L(c.countryLabel)}</span>
                <span className="col-span-12 lg:col-span-6 font-display text-xl sm:text-2xl text-white leading-snug">{L(c.title)}</span>
                {c.kpis?.[0] && (
                  <span className="col-span-10 lg:col-span-2 text-chrome-100 text-sm"><span className="text-white font-semibold text-lg me-2" dir="ltr">{c.kpis[0].value}</span>{L(c.kpis[0].label)}</span>
                )}
                <span className="col-span-2 lg:col-span-1 flex justify-end"><ArrowUpRight className="w-5 h-5 text-chrome-300 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white rtl:-scale-x-100" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export const HomeFinal = () => {
  const L = useL();
  return (
    <section className="bg-navy-950 border-t border-white/10 py-28 sm:py-36" data-testid="home-cta-strip">
      <div className="container-prose text-center">
        <Reveal>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.08] tracking-tight max-w-3xl mx-auto">{L(HOME_TEXT.final_title)}</h2>
        </Reveal>
        <Reveal delay={120}><p className="mt-6 text-chrome-100 leading-relaxed max-w-xl mx-auto">{L(HOME_TEXT.final_body)}</p></Reveal>
        <Reveal delay={220}>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="pill" data-testid="home-strip-cta-primary">{L(HOME_TEXT.final_book)}</Link>
            <Link to="/case-studies" className="pill-ghost" data-testid="home-strip-cta-secondary">{L(HOME_TEXT.cases_all)}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
