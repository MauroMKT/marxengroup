import React from 'react';
import { useI18n } from '../i18n/I18nContext';
import { CASE_STUDIES } from '../data/cases';
import { MACRO_CATEGORIES, localized } from '../data/services';
import SEOHead from '../components/SEOHead';
import { FilterChips } from '../components/FilterChips';
import { PageIntro } from '../components/PageIntro';
import { CaseRow } from '../components/ListRows';
import { HomeFinal } from '../components/home/HomeSections';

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
    <main className="bg-navy-950 pt-36 sm:pt-44 overflow-x-hidden" data-testid="cases-page">
      <SEOHead title={`${t.cases.title}${t.meta.suffix}`} description={t.cases.subtitle} />
      <PageIntro eyebrow={t.cases.eyebrow} title={t.cases.title} subtitle={t.cases.subtitle} />

      <section className="container-prose mt-14 sm:mt-20">
        <FilterChips items={filters} active={filter} onChange={setFilter} testidPrefix="cases" />
      </section>

      <section className="container-prose mt-10 pb-24 sm:pb-32">
        <div className="border-t border-white/10" data-testid="cases-grid">
          {filtered.map((c, i) => <CaseRow key={c.slug} c={c} i={i} testid={`case-card-${c.slug}`} />)}
        </div>
      </section>

      <HomeFinal />
    </main>
  );
}
