import React from 'react';
import { useI18n } from '../i18n/I18nContext';
import { CASE_STUDIES } from '../data/cases';
import { MACRO_CATEGORIES, localized } from '../data/services';
import Reveal from '../components/Reveal';
import SEOHead from '../components/SEOHead';
import { FilterChips } from '../components/FilterChips';
import { CaseCard } from '../components/CaseCard';
import { PageHero } from '../components/PageHero';
import { HOME_TEXT } from '../data/home';

export default function CasesPage() {
  const { t, locale } = useI18n();
  const [filter, setFilter] = React.useState('all');
  const filtered = filter === 'all' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.macro === filter);

  const filters = [
    { id: 'all', label: t.cases.filter_all, count: CASE_STUDIES.length },
    ...MACRO_CATEGORIES.map((m) => ({
      id: m.slug,
      label: localized(m.name, locale),
      count: CASE_STUDIES.filter((c) => c.macro === m.slug).length,
    })),
  ];

  return (
    <main className="pb-24" data-testid="cases-page">
      <SEOHead title={`${t.cases.title}${t.meta.suffix}`} description={t.cases.subtitle} />
      <PageHero
        image="https://images.unsplash.com/photo-1539037116277-4db20889f2d4?crop=entropy&cs=srgb&fm=jpg&q=80&w=1920"
        eyebrow={t.cases.eyebrow}
        title={t.cases.title}
        subtitle={t.cases.subtitle}
        actions={[{ href: '#cases-list', label: localized(HOME_TEXT.cases_all, locale) }, { to: '/services#book-call', label: t.cta.contact }]}
        tall={false}
        testid="cases-hero"
      />

      <section id="cases-list" className="container-prose mt-14 sm:mt-20 scroll-mt-28">
        <FilterChips items={filters} active={filter} onChange={setFilter} testidPrefix="cases" />
      </section>

      <section className="container-prose mt-8 sm:mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7" data-testid="cases-grid">
          {filtered.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 90} className="h-full">
              <CaseCard c={c} />
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
