import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { MACRO_CATEGORIES, localized } from '../data/services';
import Reveal from '../components/Reveal';
import SEOHead from '../components/SEOHead';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BookingSection } from '../components/service/ServiceExtras';
import { BOOKING_TEXT } from '../data/extras';

const AreaRow = ({ m, i }) => {
  const { t, locale } = useI18n();
  const L = (f) => localized(f, locale);
  return (
    <article className="grid lg:grid-cols-12 gap-6 lg:gap-12 py-12 lg:py-16 border-b border-white/10" data-testid={`service-row-${m.slug}`}>
      <Reveal className="lg:col-span-5">
        <span className="text-chrome-400 text-sm font-semibold tracking-[0.2em]" dir="ltr">0{i + 1}</span>
        <h2 className="font-display text-3xl sm:text-4xl text-white mt-4 leading-[1.08] tracking-tight">{L(m.name)}</h2>
        <p className="mt-5 text-chrome-100 leading-relaxed">{L(m.short)}</p>
        <Link to={`/services/${m.slug}`} className="pill mt-8" data-testid={`service-row-cta-${m.slug}`}>
          {t.services.discover} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
        </Link>
      </Reveal>
      <ul className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden self-start">
        {m.services.map((s, idx) => (
          <li key={s.slug} className={`bg-navy-950 ${m.services.length % 2 === 1 && idx === m.services.length - 1 ? 'sm:col-span-2' : ''}`}>
            <Link to={`/services/${m.slug}/${s.slug}`} className="group flex items-center justify-between gap-4 p-5 h-full transition-colors duration-300 hover:bg-navy-900" data-testid={`service-bullet-${m.slug}-${s.slug}`}>
              <span className="text-white text-[0.98rem] leading-snug">{L(s.title)}</span>
              <ArrowUpRight className="w-4 h-4 flex-shrink-0 text-chrome-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-white rtl:-scale-x-100" />
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
};

export default function ServicesPage() {
  const { t, locale } = useI18n();
  return (
    <main className="bg-navy-950 pb-24 overflow-x-hidden" data-testid="services-page">
      <SEOHead title={`${t.services.title}${t.meta.suffix}`} description={t.services.subtitle} />
      <section className="container-prose pt-40 pb-12">
        <Reveal><span className="eyebrow">{t.services.eyebrow}</span></Reveal>
        <Reveal delay={100}>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white mt-6 leading-[1.05] tracking-tight max-w-4xl">{t.services.title}</h1>
        </Reveal>
        <Reveal delay={200}><p className="mt-7 max-w-2xl text-chrome-100 text-base sm:text-lg leading-relaxed">{t.services.subtitle}</p></Reveal>
        <Reveal delay={300}>
          <a href="#book-call" className="pill mt-9" data-testid="services-book-call-cta">{localized(BOOKING_TEXT.cta, locale)}</a>
        </Reveal>
      </section>
      <section className="container-prose">
        <div className="border-t border-white/10">
          {MACRO_CATEGORIES.map((m, i) => <AreaRow key={m.slug} m={m} i={i} />)}
        </div>
      </section>
      <BookingSection />
    </main>
  );
}
