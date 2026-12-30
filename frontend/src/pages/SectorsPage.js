import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Factory, Wheat, Cpu, HardHat, Hotel, Building2, Shirt, ArrowRight, Check } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { localized, getMacroBySlug } from '../data/services';
import { getCaseBySlug } from '../data/cases';
import { SECTORS, SECTORS_TEXT } from '../data/extras';
import Reveal from '../components/Reveal';
import SEOHead from '../components/SEOHead';
import { PageIntro } from '../components/PageIntro';
import { CaseCard } from '../components/CaseCard';

const ICONS = { ShoppingBag, Factory, Wheat, Cpu, HardHat, Hotel, Building2, Shirt };

const SectorBlock = ({ s, index }) => {
  const { locale } = useI18n();
  const L = (f) => localized(f, locale);
  const Icon = ICONS[s.icon];
  const cases = s.cases.map(getCaseBySlug).filter(Boolean);
  return (
    <section id={s.slug} className="scroll-mt-28 border-t border-white/10 pt-14 lg:pt-20" data-testid={`sector-${s.slug}`}>
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <div className="flex items-center gap-4">
            <span className="w-12 h-12 border border-chrome-200/40 flex items-center justify-center"><Icon className="w-6 h-6 text-chrome-100" strokeWidth={1.4} /></span>
            <span className="font-display italic text-2xl text-chrome-300">{String(index + 1).padStart(2, '0')}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white mt-6 leading-tight">
            <Link to={`/sectors/${s.slug}`} className="hover:text-chrome-200 transition-colors" data-testid={`sector-link-${s.slug}`}>{L(s.name)}</Link>
          </h2>
          <p className="mt-5 text-chrome-100 text-base sm:text-lg leading-relaxed">{L(s.intro)}</p>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
          <div className="bg-navy-900 border border-white/10 p-6">
            <p className="card-kicker">{L(SECTORS_TEXT.challenges)}</p>
            <ul className="mt-4 space-y-3">
              {s.challenges.map((c, i) => (
                <li key={i} className="flex gap-3 text-sm text-chrome-100 leading-relaxed"><span className="mt-2 w-2 h-px bg-chrome-200 flex-shrink-0" />{L(c)}</li>
              ))}
            </ul>
          </div>
          <div className="bg-navy-900 border border-white/10 p-6">
            <p className="card-kicker">{L(SECTORS_TEXT.how)}</p>
            <ul className="mt-4 space-y-3">
              {s.services.map(([macro, svc]) => {
                const m = getMacroBySlug(macro);
                const item = m?.services.find((x) => x.slug === svc);
                return item ? (
                  <li key={svc}>
                    <Link to={`/services/${macro}/${svc}`} className="flex gap-3 text-sm text-white hover:text-chrome-200 transition-colors" data-testid={`sector-service-${s.slug}-${svc}`}>
                      <Check className="w-4 h-4 mt-0.5 flex-shrink-0 text-chrome-200" />{L(item.title)}
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          </div>
        </Reveal>
      </div>
      {cases.length > 0 && (
        <div className="mt-10">
          <p className="card-kicker">{L(SECTORS_TEXT.cases)}</p>
          <div className="mt-5 grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">
            {cases.map((c, i) => (
              <Reveal key={c.slug} delay={i * 90} className="h-full"><CaseCard c={c} testid={`sector-case-${s.slug}-${c.slug}`} /></Reveal>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default function SectorsPage() {
  const { t, locale } = useI18n();
  const L = (f) => localized(f, locale);
  return (
    <main className="pt-28 sm:pt-32 pb-24" data-testid="sectors-page">
      <SEOHead title={`${L(SECTORS_TEXT.title)}${t.meta.suffix}`} description={L(SECTORS_TEXT.subtitle)} />
      <PageIntro eyebrow={L(SECTORS_TEXT.eyebrow)} title={L(SECTORS_TEXT.title)} subtitle={L(SECTORS_TEXT.subtitle)} />
      <nav className="container-prose mt-10 sm:mt-14 -mx-0 overflow-x-auto no-scrollbar" aria-label={L(SECTORS_TEXT.jump)}>
        <div className="flex gap-2 w-max sm:w-auto sm:flex-wrap">
          {SECTORS.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="chip" data-testid={`sector-jump-${s.slug}`}>{L(s.name)} <ArrowRight className="w-3.5 h-3.5 rotate-90" /></a>
          ))}
        </div>
      </nav>
      <div className="container-prose mt-14 space-y-16 lg:space-y-24">
        {SECTORS.map((s, i) => <SectorBlock key={s.slug} s={s} index={i} />)}
      </div>
    </main>
  );
}
