import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { MACRO_CATEGORIES, localized } from '../data/services';
import Reveal from '../components/Reveal';
import SEOHead from '../components/SEOHead';
import { ArrowRight, CalendarCheck } from 'lucide-react';
import { BookingSection } from '../components/service/ServiceExtras';
import { BOOKING_TEXT } from '../data/extras';

export default function ServicesPage() {
  const { t, locale } = useI18n();

  return (
    <main className="pt-32 pb-24" data-testid="services-page">
      <SEOHead
        title={`${t.services.title}${t.meta.suffix}`}
        description={t.services.subtitle}
      />
      <section className="container-prose">
        <Reveal>
          <span className="eyebrow">{t.services.eyebrow}</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-white mt-8 leading-[1.02] max-w-4xl">
            {t.services.title}
          </h1>
        </Reveal>
        <Reveal delay={220}>
          <p className="mt-8 max-w-2xl text-chrome-100 text-lg md:text-xl leading-relaxed">
            {t.services.subtitle}
          </p>
        </Reveal>
        <Reveal delay={300}>
          <a href="#book-call" className="mt-8 btn-primary" data-testid="services-book-call-cta">
            <CalendarCheck className="w-4 h-4" /> {localized(BOOKING_TEXT.cta, locale)}
          </a>
        </Reveal>
      </section>

      <section className="container-prose mt-20 lg:mt-28 space-y-24 lg:space-y-32">
        {MACRO_CATEGORIES.map((m, i) => {
          const Icon = m.icon;
          const reverse = i % 2 === 1;
          return (
            <article
              key={m.slug}
              className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              data-testid={`service-row-${m.slug}`}
            >
              <Reveal className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                <div className="relative aspect-[4/3] overflow-hidden border border-white/10">
                  <img
                    src={m.image}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-navy-900/10 to-transparent" />
                </div>
              </Reveal>

              <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                <Reveal delay={120}>
                  <div className="flex items-center gap-4 mb-6">
                    <Icon className="w-7 h-7 text-chrome-200" strokeWidth={1.4} />
                    <span className="eyebrow">0{i + 1} / {String(MACRO_CATEGORIES.length).padStart(2, '0')}</span>
                  </div>
                </Reveal>
                <Reveal delay={180}>
                  <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white leading-[1.05]">
                    {localized(m.name, locale)}
                  </h2>
                </Reveal>
                <Reveal delay={260}>
                  <p className="mt-6 text-chrome-100 text-lg leading-relaxed">
                    {localized(m.short, locale)}
                  </p>
                </Reveal>

                <Reveal delay={320}>
                  <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-3">
                    {m.services.map((s) => (
                      <li
                        key={s.slug}
                        className="flex items-start gap-3 text-chrome-100"
                        data-testid={`service-bullet-${m.slug}-${s.slug}`}
                      >
                        <span className="mt-2 w-2 h-px bg-chrome-200 flex-shrink-0" />
                        <span>{localized(s.title, locale)}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={400}>
                  <Link
                    to={`/services/${m.slug}`}
                    className="mt-10 inline-flex btn-primary"
                    data-testid={`service-row-cta-${m.slug}`}
                  >
                    {t.services.discover} <ArrowRight className="w-4 h-4" />
                  </Link>
                </Reveal>
              </div>
            </article>
          );
        })}
      </section>

      <BookingSection />
    </main>
  );
}
