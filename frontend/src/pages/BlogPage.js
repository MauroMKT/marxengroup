import React from 'react';
import { useI18n } from '../i18n/I18nContext';
import { BLOG_POSTS } from '../data/blog';
import { MACRO_CATEGORIES, localized } from '../data/services';
import Reveal from '../components/Reveal';
import SEOHead from '../components/SEOHead';
import { FilterChips } from '../components/FilterChips';
import { BlogCard } from '../components/BlogCard';
import { PageIntro } from '../components/PageIntro';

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
    <main className="pt-28 sm:pt-32 pb-24" data-testid="blog-page">
      <SEOHead title={`${t.blog.title}${t.meta.suffix}`} description={t.blog.subtitle} />
      <PageIntro eyebrow={t.blog.eyebrow} title={t.blog.title} subtitle={t.blog.subtitle} />

      <section className="container-prose mt-10 sm:mt-14">
        <FilterChips items={filters} active={filter} onChange={setFilter} testidPrefix="blog" />
      </section>

      <section className="container-prose mt-8 sm:mt-10 space-y-5 lg:space-y-7">
        {featured && (
          <Reveal>
            <BlogCard p={featured} featured />
          </Reveal>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7" data-testid="blog-grid">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 90} className="h-full">
              <BlogCard p={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
