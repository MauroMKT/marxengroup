import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { localized } from '../data/services';
import Reveal from '../components/Reveal';
import SEOHead from '../components/SEOHead';
import WorldMap from '../components/WorldMap';
import { HomeNumbers, HomeFinal } from '../components/home/HomeSections';
import { aboutPageSchema } from '../lib/jsonld';
import { ArrowRight } from 'lucide-react';

const ABOUT_IMG =
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=85';

const STORY = [
  {
    it: 'Marxen Group nasce dall\'incontro tra esperienze internazionali in marketing, sviluppo aziendale e sistemi integrati di gestione. Quando le tre discipline dialogano davvero, i risultati cambiano scala.',
    en: 'Marxen Group was born from the intersection of international experiences in marketing, business development and integrated management. When the three disciplines truly speak to each other, results change scale.',
  },
  {
    it: 'Il nostro impegno: portare la stessa cura e lo stesso linguaggio ai nostri clienti, in ognuna delle nove lingue di servizio, in qualunque mercato.',
    en: 'Our commitment: bring the same care and the same language to our clients, in each of our nine service languages, across any market.',
  },
];

export default function AboutPage() {
  const { t, locale } = useI18n();
  const pillars = [
    [t.manifesto.pillar_1_title, t.manifesto.pillar_1_body],
    [t.manifesto.pillar_2_title, t.manifesto.pillar_2_body],
    [t.manifesto.pillar_3_title, t.manifesto.pillar_3_body],
  ];

  return (
    <main className="bg-navy-950 overflow-x-hidden" data-testid="about-page">
      <SEOHead
        title={`${t.manifesto.title_a} ${t.manifesto.title_b}${t.meta.suffix}`}
        description={t.manifesto.body}
        image={ABOUT_IMG}
        jsonLd={aboutPageSchema({ locale, name: `${t.manifesto.title_a} ${t.manifesto.title_b}`, description: t.manifesto.body })}
      />
      <section className="container-prose pt-40 pb-16 sm:pb-20">
        <Reveal><span className="eyebrow">{t.manifesto.eyebrow}</span></Reveal>
        <Reveal delay={100}>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white mt-6 leading-[1.04] tracking-tight max-w-4xl break-words" data-testid="about-title">
            {t.manifesto.title_a} <span className="text-chrome-shimmer italic">{t.manifesto.title_b}</span>
          </h1>
        </Reveal>
        <Reveal delay={200}><p className="mt-7 max-w-2xl text-chrome-100 text-base sm:text-lg leading-relaxed">{t.manifesto.body}</p></Reveal>
      </section>

      <Reveal className="container-prose">
        <div className="aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden border border-white/10">
          <img src={ABOUT_IMG} alt="" className="w-full h-full object-cover hero-drift" />
        </div>
      </Reveal>

      <section className="container-prose py-24 sm:py-32 grid lg:grid-cols-12 gap-10" data-testid="about-story">
        <Reveal className="lg:col-span-4"><span className="eyebrow">Marxen Group</span></Reveal>
        <div className="lg:col-span-8 space-y-7">
          {STORY.map((p, i) => (
            <Reveal key={i} delay={i * 100}><p className="text-white text-lg sm:text-xl leading-relaxed">{localized(p, locale)}</p></Reveal>
          ))}
          <Reveal delay={220}>
            <Link to="/services" className="pill-ghost mt-3" data-testid="about-services-cta">{t.cta.explore} <ArrowRight className="w-4 h-4 rtl:rotate-180" /></Link>
          </Reveal>
        </div>
      </section>

      <HomeNumbers />

      <section className="container-prose py-24 sm:py-32" data-testid="about-pillars">
        <div className="border-t border-white/10">
          {pillars.map(([title, body], i) => (
            <Reveal key={i} delay={i * 90} className="grid grid-cols-12 gap-4 lg:gap-10 py-8 lg:py-10 border-b border-white/10">
              <span className="col-span-2 lg:col-span-1 text-chrome-400 text-sm font-semibold tracking-[0.2em] pt-2" dir="ltr">0{i + 1}</span>
              <h3 className="col-span-10 lg:col-span-5 font-display text-2xl sm:text-3xl text-white leading-tight break-words hyphens-auto">{title}</h3>
              <p className="col-span-10 col-start-3 lg:col-span-6 lg:col-start-auto text-chrome-100 leading-relaxed">{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 py-20 sm:py-28" data-testid="about-map">
        <WorldMap />
      </section>

      <HomeFinal />
    </main>
  );
}
