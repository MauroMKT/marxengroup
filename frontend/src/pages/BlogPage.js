import React from 'react';
import { useI18n } from '../i18n/I18nContext';
import { BLOG_POSTS } from '../data/blog';
import { MACRO_CATEGORIES, localized } from '../data/services';
import Reveal from '../components/Reveal';
import SEOHead from '../components/SEOHead';
import { FilterChips } from '../components/FilterChips';
import { BlogCard } from '../components/BlogCard';
import { PageIntro } from '../components/PageIntro';
import { BlogRow } from '../components/ListRows';

export default function BlogPage() {
  const { t, locale } = useI18n();
  const [filter, setFilter] = React.useState('all');

  const sorted = [...BLOG_POSTS]
    .filter((p) => filter === 'all' || p.macro === filter)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const [featured, ...rest] = sorted;

  const filters = [
    { id: 'all', label: t.blog.filter_all, count: BLOG_POSTS.length },
    ...MACRO_CATEGORIES.map((m) => ({
      id: m.slug,
      label: localized(m.name, locale),
      count: BLOG_POSTS.filter((p) => p.macro === m.slug).length,
    })).filter((f) => f.count > 0),
  ];

  return (
    <main className="bg-navy-950 pt-36 sm:pt-44 pb-24 sm:pb-32 overflow-x-hidden" data-testid="blog-page">
      <SEOHead title={`${t.blog.title}${t.meta.suffix}`} description={t.blog.subtitle} />
      <PageIntro eyebrow={t.blog.eyebrow} title={t.blog.title} subtitle={t.blog.subtitle} />

      <section className="container-prose mt-14 sm:mt-20">
        <FilterChips items={filters} active={filter} onChange={setFilter} testidPrefix="blog" />
      </section>

      <section className="container-prose mt-10">
        {featured && <Reveal><BlogCard p={featured} featured /></Reveal>}
        {rest.length > 0 && (
          <div className="mt-14 border-t border-white/10" data-testid="blog-grid">
            {rest.map((p, i) => <BlogRow key={p.slug} p={p} i={i} />)}
          </div>
        )}
      </section>
    </main>
  );
}
