import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import SEOHead from '../components/SEOHead';
import WorldMap from '../components/WorldMap';
import Marquee from '../components/Marquee';
import Reveal from '../components/Reveal';
import ScrollReveal from '../components/ScrollReveal';
import { Scene } from '../components/home/Scene';
import { websiteSchema } from '../lib/jsonld';
import { localized, MACRO_CATEGORIES } from '../data/services';
import { getCaseBySlug } from '../data/cases';
import { HOME_TEXT as H } from '../data/home';

const CITY_LIST = ['München', 'Luxembourg', 'Miami', 'New York', 'Roma', 'Madrid', 'Buenos Aires', 'Batumi', 'Lima', 'Milano'];
const FINAL_IMG = 'https://images.unsplash.com/photo-1480843669328-3f7e37d196ae?crop=entropy&cs=srgb&fm=jpg&q=80&w=1920';

const U = (id) => `https://images.unsplash.com/photo-${id}?crop=entropy&cs=srgb&fm=jpg&q=80&w=1920`;
const HERO_SLIDES = [
  { city: 'München', img: 'https://images.pexels.com/photos/30766961/pexels-photo-30766961.jpeg?auto=compress&cs=tinysrgb&w=1920' },
  { city: 'Luxembourg', img: U('1588336899284-950764f07147') },
  { city: 'Miami', img: U('1719422244246-93f887d610fc') },
];
const HERO_IMG = HERO_SLIDES[0].img;
const SLIDE_MS = 6500;

const HeroSlides = () => {
  const [active, setActive] = React.useState(0);
  const [loaded, setLoaded] = React.useState(1);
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
          className={`hero-slide ${i === active ? 'hero-slide-on' : ''}`}
          data-testid={`hero-slide-${i}`}
        />
      ))}
      <div className="absolute inset-0 hero-shade" />
      <div className="absolute z-[3] top-24 lg:top-auto lg:bottom-10 inset-x-6 lg:inset-x-auto lg:end-10 flex items-center gap-4" data-testid="hero-slides-nav">
        {HERO_SLIDES.map((s, i) => (
          <button key={s.city} type="button" onClick={() => setActive(i)} className="group flex flex-col items-start gap-2" aria-label={s.city} data-testid={`hero-slide-btn-${i}`}>
            <span className={`text-[0.65rem] uppercase tracking-[0.2em] transition-colors [text-shadow:0_1px_8px_rgba(0,0,0,0.8)] ${i === active ? 'text-white' : 'text-chrome-300 group-hover:text-chrome-100'}`}>{s.city}</span>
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
  const book = { to: '/services#book-call', label: L(H.book) };
  const copy = {
    'marketing-digital': [H.macro_1_title, H.macro_1_body, book],
    'business-development': [H.macro_2_title, H.macro_2_body, book],
    'sistemi-integrati-gestione': [H.macro_3_title, H.macro_3_body, { to: '/iso-readiness', label: L(H.quiz_cta) }],
  };

  return (
    <main data-testid="home-page" className="overflow-x-hidden">
      <SEOHead title={`${t.hero.title_a} ${t.hero.title_b}${t.meta.suffix}`} description={t.hero.subtitle} image={HERO_IMG} jsonLd={websiteSchema({ locale })} />
      <Hero />

      <div id="home-services">
        {MACRO_CATEGORIES.map((m) => {
          const [title, body, second] = copy[m.slug];
          return (
            <Scene
              key={m.slug}
              image={m.image}
              eyebrow={L(m.name)}
              title={L(title)}
              body={L(body)}
              primary={{ to: `/services/${m.slug}`, label: L(H.explore) }}
              secondary={second}
              testid={`home-scene-${m.slug}`}
            />
          );
        })}
      </div>

      <Scene
        image={getCaseBySlug('residenze-batumi-georgia')?.image}
        eyebrow={L(H.sectors_eyebrow)}
        title={L(H.sectors_title)}
        body={L(H.sectors_body)}
        primary={{ to: '/sectors', label: L(H.sectors_all) }}
        secondary={{ to: '/sectors/real-estate', label: 'Real Estate' }}
        testid="home-scene-sectors"
      />
      <Scene
        image={getCaseBySlug('helios-retail-usa')?.image}
        eyebrow={L(H.cases_eyebrow)}
        title={L(H.cases_title)}
        body={L(H.cases_body)}
        primary={{ to: '/case-studies', label: L(H.cases_all) }}
        secondary={{ to: '/blog', label: t.nav.blog }}
        testid="home-scene-cases"
      />

      <section className="py-24 sm:py-32 bg-navy-950" data-testid="home-map">
        <div className="container-prose">
          <ScrollReveal><p className="sl-eyebrow">{L(H.map_eyebrow)}</p></ScrollReveal>
          <ScrollReveal delay={100}><h2 className="scene-title mt-3 max-w-4xl">{L(H.map_title)}</h2></ScrollReveal>
          <ScrollReveal delay={200}><p className="mt-5 text-chrome-100 text-base sm:text-lg max-w-xl">{L(H.map_body)}</p></ScrollReveal>
          <ScrollReveal delay={300} className="mt-12"><WorldMap /></ScrollReveal>
        </div>
      </section>
      <Marquee items={CITY_LIST} />

      <Scene
        image={FINAL_IMG}
        title={L(H.final_title)}
        body={L(H.final_body)}
        primary={{ to: '/services#book-call', label: L(H.final_book) }}
        secondary={{ to: '/contact', label: t.cta.contact }}
        testid="home-final"
      />
    </main>
  );
}
