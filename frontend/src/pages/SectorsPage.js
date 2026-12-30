import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { localized, getMacroBySlug } from '../data/services';
import { SECTORS, SECTORS_TEXT } from '../data/extras';
import Reveal from '../components/Reveal';
import SEOHead from '../components/SEOHead';
import { PageIntro } from '../components/PageIntro';
import { HomeFinal } from '../components/home/HomeSections';

const SectorRow = ({ s, i }) => {
  const { locale } = useI18n();
  const L = (f) => localized(f, locale);
  const services = s.services
    .map(([macro, svc]) => getMacroBySlug(macro)?.services.find((x) => x.slug === svc))
    .filter(Boolean)
    .slice(0, 3);
  return (
    <Reveal delay={(i % 5) * 60}>
      <Link id={s.slug} to={`/sectors/${s.slug}`} className="group scroll-mt-28 grid grid-cols-12 gap-3 lg:gap-8 py-9 lg:py-10 border-b border-white/10 items-start row-hover" data-testid={`sector-${s.slug}`}>
        <span className="col-span-2 lg:col-span-1 text-chrome-400 text-sm font-semibold tracking-[0.2em] pt-2" dir="ltr">{String(i + 1).padStart(2, '0')}</span>
        <span className="col-span-10 lg:col-span-4 font-display text-2xl sm:text-3xl text-white leading-tight break-words hyphens-auto" data-testid={`sector-link-${s.slug}`}>{L(s.name)}</span>
        <span className="col-span-10 col-start-3 lg:col-span-6 lg:col-start-auto">
          <span className="block text-chrome-100 leading-relaxed">{L(s.intro)}</span>
          <span className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[0.7rem] uppercase tracking-[0.16em] text-chrome-300">
            {services.map((x) => <span key={x.slug}>{L(x.title)}</span>)}
          </span>
        </span>
        <span className="col-span-12 lg:col-span-1 flex justify-end pt-2">
          <ArrowUpRight className="w-5 h-5 text-chrome-300 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white rtl:-scale-x-100" />
        </span>
      </Link>
    </Reveal>
  );
};

export default function SectorsPage() {
  const { t, locale } = useI18n();
  const L = (f) => localized(f, locale);
  return (
    <main className="bg-navy-950 pt-36 sm:pt-44 overflow-x-hidden" data-testid="sectors-page">
      <SEOHead title={`${L(SECTORS_TEXT.title)}${t.meta.suffix}`} description={L(SECTORS_TEXT.subtitle)} />
      <PageIntro eyebrow={L(SECTORS_TEXT.eyebrow)} title={L(SECTORS_TEXT.title)} subtitle={L(SECTORS_TEXT.subtitle)} />
      <section className="container-prose mt-16 sm:mt-24 pb-24 sm:pb-32">
        <div className="border-t border-white/10">
          {SECTORS.map((s, i) => <SectorRow key={s.slug} s={s} i={i} />)}
        </div>
      </section>
      <HomeFinal />
    </main>
  );
}
