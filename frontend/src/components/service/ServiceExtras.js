import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Plus, AlertCircle } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { localized } from '../../data/services';
import { METHOD, FAQ, SERVICE_DETAILS, SERVICE_TEXT } from '../../data/serviceDetails';
import Reveal from '../Reveal';
import { BOOKING_TEXT } from '../../data/extras';
import { BookingWidget } from '../booking/BookingWidget';

const L = (f, locale) => localized(f, locale);

export const IncludesList = ({ macroSlug, serviceSlug }) => {
  const { locale } = useI18n();
  const items = SERVICE_DETAILS[macroSlug]?.includes?.[serviceSlug];
  if (!items) return null;
  return (
    <div className="mt-6 pt-6 border-t border-white/10">
      <p className="card-kicker">{L(SERVICE_TEXT.includes, locale)}</p>
      <ul className="mt-4 space-y-2.5" data-testid={`service-includes-${serviceSlug}`}>
        {items.map((it, i) => (
          <li key={i} className="flex gap-3 text-sm text-chrome-100 leading-relaxed">
            <Check className="w-4 h-4 mt-0.5 flex-shrink-0 text-chrome-200" /> {L(it, locale)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export const AudienceBlock = ({ macroSlug }) => {
  const { locale } = useI18n();
  const d = SERVICE_DETAILS[macroSlug];
  if (!d) return null;
  return (
    <section className="container-prose mt-20 lg:mt-28" data-testid="service-audience">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 rounded-2xl bg-navy-900 border border-white/10 p-6 sm:p-10 lg:p-14">
        <Reveal className="lg:col-span-7">
          <span className="eyebrow">{L(SERVICE_TEXT.audience_title, locale)}</span>
          <p className="mt-6 font-display text-2xl sm:text-3xl text-white leading-snug">{L(d.audience, locale)}</p>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-5">
          <p className="card-kicker">{L(SERVICE_TEXT.pains_title, locale)}</p>
          <ul className="mt-5 space-y-3">
            {d.pains.map((p, i) => (
              <li key={i} className="flex gap-3 items-start rounded-xl bg-white/[0.04] border border-white/10 p-4 text-chrome-100 text-sm sm:text-base">
                <AlertCircle className="w-5 h-5 flex-shrink-0 text-chrome-200" /> {L(p, locale)}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

export const MethodSteps = () => {
  const { locale } = useI18n();
  return (
    <section className="container-prose mt-20 lg:mt-28" data-testid="service-method">
      <Reveal>
        <span className="eyebrow">{L(SERVICE_TEXT.method_eyebrow, locale)}</span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white mt-6 leading-tight max-w-3xl">
          {L(SERVICE_TEXT.method_title, locale)}
        </h2>
      </Reveal>
      <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
        {METHOD.map((s, i) => (
          <Reveal key={i} delay={i * 90} as="li" className="relative border-t border-white/20 pt-6 h-full">
            <div className="flex items-baseline justify-between">
              <span className="text-chrome-400 text-sm font-semibold tracking-[0.2em]" dir="ltr">0{i + 1}</span>
              <span className="text-xs text-chrome-300">{L(s.time, locale)}</span>
            </div>
            <h3 className="font-display text-xl text-white mt-6">{L(s.title, locale)}</h3>
            <p className="text-chrome-300 text-sm leading-relaxed mt-3">{L(s.body, locale)}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
};

export const FaqList = ({ macroSlug, extra = [] }) => {
  const { locale } = useI18n();
  const items = [...extra, ...(FAQ[macroSlug] || [])];
  if (!items.length) return null;
  return (
    <section className="container-prose mt-20 lg:mt-28 grid lg:grid-cols-12 gap-8 lg:gap-12" data-testid="service-faq">
      <Reveal className="lg:col-span-4">
        <span className="eyebrow">{L(SERVICE_TEXT.faq_eyebrow, locale)}</span>
        <h2 className="font-display text-3xl sm:text-4xl text-white mt-6 leading-tight">{L(SERVICE_TEXT.faq_title, locale)}</h2>
      </Reveal>
      <div className="lg:col-span-8 border-t border-white/10">
        {items.map((f, i) => (
          <details key={i} className="faq group border-b border-white/10" data-testid={`service-faq-item-${i}`}>
            <summary className="flex items-center justify-between gap-6 py-5 sm:py-6 cursor-pointer list-none text-white text-base sm:text-lg font-medium hover:text-chrome-200 transition-colors">
              {L(f.q, locale)}
              <Plus className="w-5 h-5 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="pb-6 text-chrome-300 leading-relaxed max-w-2xl">{L(f.a, locale)}</p>
          </details>
        ))}
      </div>
    </section>
  );
};

export const ServiceCta = ({ macroSlug }) => {
  const { t, locale } = useI18n();
  return (
    <section className="container-prose mt-20 lg:mt-28">
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-navy-900 p-8 sm:p-12 lg:p-16 grid lg:grid-cols-12 gap-8 items-end">
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="lg:col-span-8 relative">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">{L(SERVICE_TEXT.cta_title, locale)}</h2>
          <p className="mt-4 text-chrome-100 text-base sm:text-lg max-w-xl">{L(SERVICE_TEXT.cta_body, locale)}</p>
        </div>
        <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end relative">
          <a href="#book-call" className="btn-primary w-full sm:w-auto" data-testid="service-book-call-cta">
            {L(BOOKING_TEXT.cta, locale)} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </a>
          <Link to={`/contact?interest=${macroSlug}`} className="btn-secondary w-full sm:w-auto" data-testid="service-detail-contact-cta">
            {t.cta.contact}
          </Link>
        </div>
      </div>
    </section>
  );
};

export const BookingSection = ({ macroSlug }) => {
  const { locale } = useI18n();
  return (
    <section id="book-call" className="container-prose mt-20 lg:mt-28 scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12" data-testid="service-booking">
      <Reveal className="lg:col-span-4">
        <span className="eyebrow">{L(BOOKING_TEXT.eyebrow, locale)}</span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white mt-6 leading-tight">{L(BOOKING_TEXT.title, locale)}</h2>
        <p className="mt-5 text-chrome-100 leading-relaxed">{L(BOOKING_TEXT.body, locale)}</p>
      </Reveal>
      <Reveal delay={120} className="lg:col-span-8">
        <BookingWidget interest={macroSlug} />
      </Reveal>
    </section>
  );
};
