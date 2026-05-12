import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { BLOG_POSTS } from '../data/blog';
import { MACRO_CATEGORIES, localized } from '../data/services';
import Reveal from '../components/Reveal';
import SEOHead from '../components/SEOHead';
import { ArrowUpRight, Clock, Tag as TagIcon } from 'lucide-react';

const LOCALE_BCP47 = {
  it: 'it-IT', en: 'en-US', es: 'es-ES', fr: 'fr-FR', de: 'de-DE',
  pt: 'pt-PT', ru: 'ru-RU', zh: 'zh-CN', ar: 'ar-SA',
};

function formatDate(dateStr, locale) {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString(LOCALE_BCP47[locale] || 'en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch (e) {
    return dateStr;
  }
}

export default function BlogPage() {
  const { t, locale } = useI18n();
  const [filter, setFilter] = React.useState('all');

  const filtered = filter === 'all' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.macro === filter);
  const sorted = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));

  const filters = [
    { id: 'all', label: t.blog.filter_all },
    ...MACRO_CATEGORIES.map((m) => ({ id: m.slug, label: localized(m.name, locale) })),
  ];

  return (
    <main className="pt-32 pb-24" data-testid="blog-page">
      <SEOHead
        title={`${t.blog.title}${t.meta.suffix}`}
        description={t.blog.subtitle}
      />
      <section className="container-prose">
        <Reveal>
          <span className="eyebrow">{t.blog.eyebrow}</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-white mt-8 leading-[0.98] max-w-4xl tracking-tight">
            {t.blog.title}
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-8 max-w-2xl text-chrome-100 text-lg md:text-xl leading-relaxed">
            {t.blog.subtitle}
          </p>
        </Reveal>

        <Reveal delay={280}>
          <div className="mt-14 flex flex-wrap gap-3" data-testid="blog-filters">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                data-testid={`blog-filter-${f.id}`}
                className={`px-6 py-3 text-[0.7rem] uppercase tracking-[0.28em] font-semibold border transition-all ${
                  filter === f.id
                    ? 'border-white bg-white text-navy-800 shadow-[0_8px_30px_-12px_rgba(192,192,192,0.4)]'
                    : 'border-chrome-200/30 text-chrome-100 hover:border-chrome-200/70 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Editorial list */}
      <section className="container-prose mt-20 space-y-1">
        {sorted.map((p, i) => {
          const macro = MACRO_CATEGORIES.find((m) => m.slug === p.macro);
          return (
            <Reveal key={p.slug} delay={(i % 4) * 80}>
              <Link
                to={`/blog/${p.slug}`}
                data-testid={`blog-card-${p.slug}`}
                className="group relative block border-t border-chrome-200/15 hover:border-chrome-200/60 transition-colors"
              >
                <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 py-10 lg:py-14 items-center">
                  <div className="lg:col-span-2">
                    <p className="text-chrome-200 text-[0.7rem] uppercase tracking-[0.32em] font-semibold mb-2">
                      {formatDate(p.date, locale)}
                    </p>
                    <p className="text-chrome-300 text-[0.7rem] uppercase tracking-[0.3em] flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      {p.readMinutes} {t.blog.read_time}
                    </p>
                  </div>
                  <div className="lg:col-span-6">
                    {macro && (
                      <p className="text-chrome-100 text-[0.7rem] uppercase tracking-[0.32em] font-semibold mb-3">
                        {localized(macro.name, locale)}
                      </p>
                    )}
                    <h2 className="font-display text-2xl md:text-[1.95rem] lg:text-[2.15rem] text-white leading-[1.1] mb-4 tracking-tight">
                      {localized(p.title, locale)}
                    </h2>
                    <p className="text-chrome-100 leading-relaxed text-[0.96rem] line-clamp-2">
                      {localized(p.excerpt, locale)}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-[0.62rem] tracking-[0.24em] uppercase text-chrome-200/80 border border-chrome-200/20 px-2.5 py-1"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-3">
                    <div className="aspect-[4/3] overflow-hidden border border-white/10 relative">
                      <img
                        src={p.image}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-navy-950/40 via-transparent to-transparent" />
                    </div>
                  </div>
                  <div className="lg:col-span-1 flex justify-end">
                    <span className="w-12 h-12 border border-chrome-200/40 flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:border-white transition-all">
                      <ArrowUpRight className="w-5 h-5 text-chrome-100 group-hover:text-navy-800" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          );
        })}
        <div className="border-t border-chrome-200/15" />
      </section>
    </main>
  );
}
