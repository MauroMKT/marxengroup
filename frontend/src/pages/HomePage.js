import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import SEOHead from '../components/SEOHead';
import WorldMap from '../components/WorldMap';
import Reveal from '../components/Reveal';
import ScrollReveal from '../components/ScrollReveal';
import { CaseCard } from '../components/CaseCard';
import { ShoppingBag, Factory, Wheat, Cpu, HardHat, Hotel, Building2, Shirt, ArrowRight, ArrowUpRight } from 'lucide-react';
import { websiteSchema } from '../lib/jsonld';
import { localized, MACRO_CATEGORIES } from '../data/services';
import { getCaseBySlug } from '../data/cases';
import { HOME_TEXT as H, HOME_V4 as V } from '../data/home';
import { SECTORS } from '../data/extras';

const ICONS = { ShoppingBag, Factory, Wheat, Cpu, HardHat, Hotel, Building2, Shirt };
const FEATURED = ['residenze-batumi-georgia', 'brand-moda-milano-germania', 'meccanica-iso9001-italia'];

const U = (id) => `https://images.unsplash.com/photo-${id}?crop=entropy&cs=srgb&fm=jpg&q=80&w=1920`;
const HERO_SLIDES = [
  { city: 'München', img: U('1595867818082-083862f3d630') },
  { city: 'Luxembourg', img: U('1588336899284-950764f07147') },
  { city: 'Madrid', img: U('1539037116277-4db20889f2d4') },
];
const HERO_IMG = HERO_SLIDES[0].img;
const SLIDE_MS = 6500;

const HeroSlides = () => {
  const [active, setActive] = React.useState(0);
  const [loaded, setLoaded] = React.useState(1);
  React.useEffect(() => setLoaded((l) => Math.max(l, active + 1)), [active]);
  React.useEffect(() => {
    const warm = setTimeout(() => setLoaded(HERO_SLIDES.length), 1500);
    const id = setInterval(() => setActive((a) => (a + 1) % HERO_SLIDES.length), SLIDE_MS);
    return () => { clearTimeout(warm); clearInterval(id); };
  }, []);
  return (
    <>
      {HERO_SLIDES.slice(0, loaded).map((s, i) => (
        <img
          key={s.city}
          src={s.img}
          alt={s.city}
          className={`hero-slide kb-${i} ${i === active ? 'hero-slide-on' : ''}`}
          style={{ animationDuration: `${SLIDE_MS + 2000}ms` }}
          data-testid={`hero-slide-${i}`}
        />
      ))}
      <div className="absolute inset-0 hero-glow pointer-events-none" />
      <div className="absolute inset-0 hero-grain pointer-events-none" />
      <div className="absolute inset-0 hero-shade" />
      <div className="absolute z-[3] top-24 lg:top-28 end-6 lg:end-10 flex items-center gap-3" data-testid="hero-slides-nav">
        {HERO_SLIDES.map((s, i) => (
          <button key={s.city} type="button" onClick={() => setActive(i)} className="group py-3" aria-label={s.city} data-testid={`hero-slide-btn-${i}`}>
            <span className="block w-14 sm:w-20 h-px bg-white/25 overflow-hidden">
              <span key={i === active ? `on-${active}` : 'off'} className={`block h-full bg-white ${i === active ? 'hero-progress' : 'w-0'}`} style={{ animationDuration: `${SLIDE_MS}ms` }} />
            </span>
          </button>
        ))}
      </div>
    </>
  );
};

const Hero = () => {
  const { t, locale } = useI18n();
  return (
    <section className="relative h-[100svh] min-h-[640px] overflow-hidden flex items-end pb-20 sm:pb-24" data-testid="home-hero">
      <HeroSlides />
      <div className="relative z-[1] container-prose w-full">
        <div className="max-w-3xl">
          <Reveal><p className="sl-eyebrow">{t.hero.eyebrow}</p></Reveal>
          <Reveal delay={150}>
            <h1 className="sl-hero mt-4" data-testid="hero-title">
              {t.hero.title_a} <span className="font-display normal-case italic text-chrome-shimmer">{t.hero.title_b}</span>
            </h1>
          </Reveal>
          <Reveal delay={300}><p className="mt-6 text-chrome-100 text-base sm:text-lg leading-relaxed max-w-xl">{t.hero.subtitle}</p></Reveal>
          <Reveal delay={420} className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link to="/services#book-call" className="btn-primary sl-btn" data-testid="hero-primary-cta">{localized(H.final_book, locale)}</Link>
            <Link to="/services" className="btn-secondary sl-btn" data-testid="hero-secondary-cta">{t.nav.services}</Link>
          </Reveal>
        </div>
      </div>
      <a href="#home-services" className="absolute z-[1] bottom-6 inset-x-0 mx-auto w-max hidden md:flex flex-col items-center gap-2 text-chrome-200 text-[0.65rem] uppercase tracking-[0.3em]" data-testid="hero-scroll">
        {localized(H.scroll, locale)} <ArrowDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
};

export default function HomePage() {
  const { t, locale } = useI18n();
  const L = (f) => localized(f, locale);
  const copy = {
    'marketing-digital': [H.macro_1_title, H.macro_1_body],
    'business-development': [H.macro_2_title, H.macro_2_body],
    'sistemi-integrati-gestione': [H.macro_3_title, H.macro_3_body],
  };

  return (
    <main data-testid="home-page" className="overflow-x-hidden bg-navy-950">
      <SEOHead title={`${t.hero.title_a} ${t.hero.title_b}${t.meta.suffix}`} description={t.hero.subtitle} image={HERO_IMG} jsonLd={websiteSchema({ locale })} />
      <Hero />

      <section id="home-services" className="container-prose pt-20 sm:pt-28 scroll-mt-20" data-testid="home-areas">
        <ScrollReveal>
          <h2 className="sl-h2">{L(V.areas_title)}</h2>
          <p className="mt-3 text-chrome-200 text-base sm:text-lg max-w-2xl">{L(V.areas_sub)}</p>
        </ScrollReveal>
        <div className="mt-10 grid md:grid-cols-3 gap-4 lg:gap-6">
          {MACRO_CATEGORIES.map((m, i) => {
            const [title, body] = copy[m.slug];
            return (
              <ScrollReveal key={m.slug} delay={i * 100} className="h-full">
                <article className="sl-card group" data-testid={`home-area-${m.slug}`}>
                  <Link to={`/services/${m.slug}`} className="block aspect-[4/3] overflow-hidden" tabIndex={-1}>
                    <img src={m.image} alt="" loading="lazy" className="card-img" />
                  </Link>
                  <div className="flex flex-col flex-1 p-6 sm:p-7">
                    <p className="text-xs uppercase tracking-[0.12em] text-chrome-300">{L(m.name)}</p>
                    <h3 className="mt-3 text-white text-xl sm:text-2xl font-bold leading-snug">{L(title)}</h3>
                    <p className="mt-3 text-chrome-200 text-sm leading-relaxed">{L(body)}</p>
                    <p className="mt-5 text-sm text-white">{L(V.free_call)}</p>
                    <div className="mt-auto pt-6 flex flex-wrap items-center gap-3">
                      <Link to={`/services/${m.slug}`} className="btn-primary sl-btn-sm" data-testid={`home-area-${m.slug}-primary`}>{L(H.explore)}</Link>
                      <Link to="/services#book-call" className="btn-secondary sl-btn-sm" data-testid={`home-area-${m.slug}-secondary`}>{L(H.book)}</Link>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
        <ScrollReveal className="mt-8 text-chrome-200 text-sm sm:text-base">
          {L(V.help)}{' '}
          <Link to="/iso-readiness" className="text-white underline underline-offset-4 hover:text-chrome-200" data-testid="home-help-link">{L(V.help_link)}</Link>
        </ScrollReveal>
      </section>

      <section className="container-prose pt-20 sm:pt-28" data-testid="home-sectors">
        <ScrollReveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="sl-h2">{L(V.sectors_title)}</h2>
          <Link to="/sectors" className="text-sm text-white inline-flex items-center gap-2 hover:text-chrome-200" data-testid="home-sectors-all">{L(H.sectors_all)} <ArrowRight className="w-4 h-4 rtl:rotate-180" /></Link>
        </ScrollReveal>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
          {SECTORS.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <ScrollReveal key={s.slug} delay={i * 50}>
                <Link to={`/sectors/${s.slug}`} className="sl-tile group" data-testid={`home-sector-${s.slug}`}>
                  <Icon className="w-6 h-6 text-chrome-200 group-hover:text-white transition-colors" strokeWidth={1.4} />
                  <span className="mt-6 text-white text-sm sm:text-base font-semibold leading-snug">{L(s.name)}</span>
                  <ArrowUpRight className="absolute top-4 end-4 w-4 h-4 text-chrome-300 group-hover:text-white rtl:-scale-x-100" />
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      <section className="container-prose pt-20 sm:pt-28" data-testid="home-cases">
        <ScrollReveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="sl-h2">{L(V.cases_title)}</h2>
          <Link to="/case-studies" className="text-sm text-white inline-flex items-center gap-2 hover:text-chrome-200" data-testid="home-cases-all">{L(H.cases_all)} <ArrowRight className="w-4 h-4 rtl:rotate-180" /></Link>
        </ScrollReveal>
        <div className="mt-8 grid md:grid-cols-3 gap-4 lg:gap-6">
          {FEATURED.map(getCaseBySlug).filter(Boolean).map((c, i) => (
            <ScrollReveal key={c.slug} delay={i * 100} className="h-full"><CaseCard c={c} testid={`home-case-${c.slug}`} /></ScrollReveal>
          ))}
        </div>
      </section>

      <section className="container-prose pt-20 sm:pt-28" data-testid="home-map">
        <ScrollReveal>
          <h2 className="sl-h2">{L(H.map_title)}</h2>
          <p className="mt-3 text-chrome-200 text-base sm:text-lg max-w-2xl">{L(H.map_body)}</p>
        </ScrollReveal>
        <ScrollReveal delay={150} className="mt-8 sl-card p-4 sm:p-8"><WorldMap /></ScrollReveal>
      </section>

      <section className="container-prose py-20 sm:py-28" data-testid="home-final">
        <ScrollReveal className="sl-card p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <h2 className="sl-h2">{L(H.final_title)}</h2>
            <p className="mt-3 text-chrome-200 text-base sm:text-lg max-w-xl">{L(H.final_body)}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link to="/services#book-call" className="btn-primary sl-btn" data-testid="home-final-book">{L(H.final_book)}</Link>
            <Link to="/contact" className="btn-secondary sl-btn" data-testid="home-final-contact">{t.cta.contact}</Link>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
