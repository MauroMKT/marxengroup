import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { localized } from '../data/services';
import Reveal from '../components/Reveal';
import SEOHead from '../components/SEOHead';
import WorldMap from '../components/WorldMap';
import { aboutPageSchema } from '../lib/jsonld';
import { ArrowRight, Compass, Heart, Globe2 } from 'lucide-react';

const MANIFESTO_IMG =
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85';

export default function AboutPage() {
  const { t, locale } = useI18n();

  return (
    <main className="pt-32 pb-24" data-testid="about-page">
      <SEOHead
        title={`${t.manifesto.title_a} ${t.manifesto.title_b}${t.meta.suffix}`}
        description={t.manifesto.body}
        image={MANIFESTO_IMG}
        jsonLd={aboutPageSchema({
          locale,
          name: `${t.manifesto.title_a} ${t.manifesto.title_b}`,
          description: t.manifesto.body,
        })}
      />
      <section className="container-prose">
        <Reveal>
          <span className="eyebrow">{t.manifesto.eyebrow}</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-display text-5xl md:text-6xl lg:text-8xl text-white mt-8 leading-[0.98] max-w-5xl">
            {t.manifesto.title_a}{' '}
            <span className="text-chrome-shimmer italic">{t.manifesto.title_b}</span>
          </h1>
        </Reveal>
      </section>

      <section className="container-prose mt-20 grid lg:grid-cols-12 gap-12 items-start">
        <Reveal className="lg:col-span-6">
          <div className="aspect-[4/5] overflow-hidden border border-white/10">
            <img src={MANIFESTO_IMG} alt="" className="w-full h-full object-cover" />
          </div>
        </Reveal>
        <Reveal delay={150} className="lg:col-span-6 lg:pt-12 space-y-8">
          <p className="text-chrome-100 text-lg md:text-xl leading-relaxed">
            {t.manifesto.body}
          </p>
          <p className="text-chrome-100 text-lg leading-relaxed">
            {localized(
              {
                it: 'Marxen Group nasce dall\'incontro tra esperienze internazionali in marketing, sviluppo aziendale e sistemi integrati di gestione. Quando le tre discipline dialogano davvero, i risultati cambiano scala.',
                en: 'Marxen Group was born from the intersection of international experiences in marketing, business development and integrated management. When the three disciplines truly speak to each other, results change scale.',
              },
              locale
            )}
          </p>
          <p className="text-chrome-100 text-lg leading-relaxed">
            {localized(
              {
                it: 'Il nostro impegno: portare la stessa cura e lo stesso linguaggio ai nostri clienti, in ognuna delle nove lingue di servizio, in qualunque mercato.',
                en: 'Our commitment: bring the same care and the same language to our clients, in each of our nine service languages, across any market.',
              },
              locale
            )}
          </p>
          <Link to="/services" className="btn-secondary inline-flex" data-testid="about-services-cta">
            {t.cta.explore} <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </section>

      <section className="container-prose mt-28 grid md:grid-cols-3 gap-8">
        {[
          { icon: Heart, t: t.manifesto.pillar_1_title, b: t.manifesto.pillar_1_body },
          { icon: Compass, t: t.manifesto.pillar_2_title, b: t.manifesto.pillar_2_body },
          { icon: Globe2, t: t.manifesto.pillar_3_title, b: t.manifesto.pillar_3_body },
        ].map((p, i) => {
          const Icon = p.icon;
          return (
            <Reveal key={i} delay={i * 120}>
              <div className="bg-navy-800 border border-white/10 p-6 lg:p-10 h-full">
                <Icon className="w-8 h-8 text-chrome-200" strokeWidth={1.4} />
                <p className="mt-6 text-chrome-200 text-xs uppercase tracking-[0.28em]">
                  0{i + 1}
                </p>
                <h3 className="font-display text-2xl lg:text-3xl text-white mt-3 hyphens-auto break-words">{p.t}</h3>
                <p className="mt-4 text-chrome-100 leading-relaxed">{p.b}</p>
              </div>
            </Reveal>
          );
        })}
      </section>

      {/* Global footprint map */}
      <section className="mt-28">
        <Reveal>
          <WorldMap />
        </Reveal>
      </section>

      <section className="container-prose mt-28">
        <div className="border border-white/10 p-10 md:p-16 bg-navy-900 relative overflow-hidden">
          <div className="absolute inset-0 grain pointer-events-none" />
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white leading-tight max-w-3xl">
            {t.contact.title_a}{' '}
            <span className="text-chrome italic">{t.contact.title_b}</span>
          </h2>
          <Link to="/contact" className="mt-8 inline-flex btn-primary" data-testid="about-contact-cta">
            {t.cta.contact} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
