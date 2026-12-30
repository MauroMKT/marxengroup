import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { getPostBySlug, getRelatedPosts } from '../data/blog';
import { MACRO_CATEGORIES, localized } from '../data/services';
import Reveal from '../components/Reveal';
import SEOHead from '../components/SEOHead';
import { blogPostingSchema, breadcrumbSchema } from '../lib/jsonld';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { formatDate } from '../components/BlogCard';
import { BlogRow } from '../components/ListRows';

// Lightweight Markdown-ish parser for our blog body.
// Supports: ## h2, ### h3, --- divider, > quote, - bullets, **bold**, *italic*, blank-line paragraphs.
function renderBody(md) {
  if (!md) return null;
  const lines = md.split('\n');
  const blocks = [];
  let buffer = [];
  let inList = false;
  let ordered = false;

  const flush = () => {
    if (!buffer.length) return;
    if (inList) {
      blocks.push({ type: 'list', items: [...buffer], ordered });
    } else {
      blocks.push({ type: 'p', text: buffer.join(' ') });
    }
    buffer = [];
    inList = false;
    ordered = false;
  };

  for (const line of lines) {
    const t = line.trim();
    if (t === '') {
      flush();
      continue;
    }
    if (t.startsWith('## ')) {
      flush();
      blocks.push({ type: 'h2', text: t.slice(3) });
      continue;
    }
    if (t.startsWith('### ')) {
      flush();
      blocks.push({ type: 'h3', text: t.slice(4) });
      continue;
    }
    if (t === '---') {
      flush();
      blocks.push({ type: 'hr' });
      continue;
    }
    if (t.startsWith('> ')) {
      flush();
      blocks.push({ type: 'quote', text: t.slice(2) });
      continue;
    }
    const num = t.match(/^\d+\.\s+(.*)$/);
    if (t.startsWith('- ') || num) {
      if (!inList || ordered !== !!num) {
        flush();
        inList = true;
        ordered = !!num;
      }
      buffer.push(num ? num[1] : t.slice(2));
      continue;
    }
    if (inList) flush();
    buffer.push(t);
  }
  flush();

  // Inline formatting
  const inline = (s) => {
    if (!s) return s;
    // Convert **bold** and *italic* and `code`
    const parts = [];
    let rest = s;
    let key = 0;
    const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/;
    while (rest.length) {
      const m = rest.match(regex);
      if (!m) {
        parts.push(rest);
        break;
      }
      const idx = m.index;
      if (idx > 0) parts.push(rest.slice(0, idx));
      const tok = m[0];
      if (tok.startsWith('**')) {
        parts.push(
          <strong key={`b-${key++}`} className="text-white font-semibold">
            {tok.slice(2, -2)}
          </strong>
        );
      } else if (tok.startsWith('*')) {
        parts.push(
          <em key={`i-${key++}`} className="italic">
            {tok.slice(1, -1)}
          </em>
        );
      } else {
        parts.push(
          <code
            key={`c-${key++}`}
            className="px-1.5 py-0.5 text-[0.85em] bg-white/8 border border-white/10 text-chrome-100 rounded"
          >
            {tok.slice(1, -1)}
          </code>
        );
      }
      rest = rest.slice(idx + tok.length);
    }
    return parts;
  };

  return blocks.map((b, i) => {
    if (b.type === 'h2')
      return (
        <h2
          key={i}
          className="font-display text-3xl md:text-4xl lg:text-[2.6rem] text-white leading-[1.1] mt-16 mb-6 tracking-tight"
        >
          {inline(b.text)}
        </h2>
      );
    if (b.type === 'h3')
      return (
        <h3
          key={i}
          className="font-display text-xl md:text-2xl text-white leading-tight mt-10 mb-4"
        >
          {inline(b.text)}
        </h3>
      );
    if (b.type === 'hr')
      return <div key={i} className="my-12 hairline" />;
    if (b.type === 'quote')
      return (
        <blockquote
          key={i}
          className="my-8 pl-6 border-l-2 border-chrome-200/60 text-chrome-100 italic text-lg leading-relaxed"
        >
          {inline(b.text)}
        </blockquote>
      );
    if (b.type === 'list')
      return (
        <ul key={i} className="my-6 space-y-2.5 list-none">
          {b.items.map((it, j) => (
            <li key={j} className="flex items-start gap-3 text-chrome-100 leading-relaxed">
              {b.ordered
                ? <span className="text-chrome-300 text-sm font-semibold w-6 flex-shrink-0 pt-0.5" dir="ltr">{String(j + 1).padStart(2, '0')}</span>
                : <span className="mt-2.5 w-2 h-px bg-chrome-200 flex-shrink-0" />}
              <span>{inline(it)}</span>
            </li>
          ))}
        </ul>
      );
    return (
      <p key={i} className="my-5 text-chrome-100 leading-[1.75] text-[1.05rem]">
        {inline(b.text)}
      </p>
    );
  });
}

export default function BlogDetailPage() {
  const { slug } = useParams();
  const { t, locale } = useI18n();
  const post = getPostBySlug(slug);
  const [translatedBody, setTranslatedBody] = React.useState(null);
  const [bodyLoading, setBodyLoading] = React.useState(false);

  // Lazy-fetch translated markdown body for non-default locales.
  React.useEffect(() => {
    if (!post) return;
    if (locale === 'it' || locale === 'en') {
      setTranslatedBody(null);
      return;
    }
    let cancelled = false;
    setBodyLoading(true);
    setTranslatedBody(null);
    fetch(`/blog_bodies/${locale}.json`)
      .then((r) => (r.ok ? r.json() : {}))
      .then((map) => {
        if (cancelled) return;
        setTranslatedBody(map && map[post.slug] ? map[post.slug] : null);
      })
      .catch(() => {
        if (!cancelled) setTranslatedBody(null);
      })
      .finally(() => {
        if (!cancelled) setBodyLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [post, locale]);

  if (!post) return <Navigate to="/blog" replace />;

  const macro = MACRO_CATEGORIES.find((m) => m.slug === post.macro);
  const related = getRelatedPosts(post);
  const body =
    locale === 'it'
      ? post.bodyIt
      : locale === 'en'
      ? post.bodyEn
      : translatedBody || post.bodyEn;

  return (
    <main className="bg-navy-950 pt-36 sm:pt-44 pb-24 overflow-x-clip" data-testid={`blog-detail-${slug}`}>
      <SEOHead
        title={`${localized(post.title, locale)}${t.meta.suffix}`}
        description={localized(post.excerpt, locale)}
        image={post.image}
        type="article"
        jsonLd={[
          blogPostingSchema({
            post,
            locale,
            headline: localized(post.title, locale),
            description: localized(post.excerpt, locale),
          }),
          breadcrumbSchema({
            locale,
            items: [
              { name: t.nav.home, path: '/' },
              { name: t.nav.blog, path: '/blog' },
              { name: localized(post.title, locale), path: `/blog/${post.slug}` },
            ],
          }),
        ]}
      />
      <article className="container-prose">
        <Reveal>
          <Link to="/blog" className="inline-flex items-center gap-2 text-chrome-300 hover:text-white text-xs uppercase tracking-[0.2em]" data-testid="blog-detail-back">
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" /> {t.blog.back}
          </Link>
        </Reveal>
        <header className="mt-10 max-w-4xl">
          {macro && <Reveal delay={60}><span className="eyebrow">{localized(macro.name, locale)}</span></Reveal>}
          <Reveal delay={120}>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white mt-6 leading-[1.06] tracking-tight break-words max-sm:hyphens-auto" data-testid="blog-detail-title">
              {localized(post.title, locale)}
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-7 text-chrome-100 text-base sm:text-lg leading-relaxed max-w-3xl">{localized(post.excerpt, locale)}</p>
          </Reveal>
          <Reveal delay={260}>
            <p className="mt-8 text-[0.7rem] uppercase tracking-[0.22em] text-chrome-300 font-semibold" data-testid="blog-detail-meta">
              {formatDate(post.date, locale)} · {post.readMinutes} {t.blog.read_time} · {t.blog.by} {post.author}
            </p>
          </Reveal>
        </header>

        <Reveal delay={300}>
          <div className="mt-12 aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden border border-white/10">
            <img src={post.image} alt="" className="w-full h-full object-cover hero-drift" />
          </div>
        </Reveal>

        <div className="mt-16 grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-8 max-w-prose-narrow">
            <div className="prose-marxen">{renderBody(body)}</div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-32 border-t border-white/10">
              <div className="py-8 border-b border-white/10">
                <span className="eyebrow">{t.contact.eyebrow}</span>
                <p className="font-display text-2xl text-white mt-4 leading-snug">
                  {localized({ it: 'Vuoi parlarne con un nostro partner?', en: 'Want to discuss with one of our partners?' }, locale)}
                </p>
                <Link to={`/contact?interest=${post.macro}`} className="pill mt-6" data-testid="blog-detail-contact-cta">
                  {t.cta.contact} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>
              </div>
              {macro && (
                <Link to={`/services/${macro.slug}`} className="group flex items-center justify-between gap-4 py-6 border-b border-white/10" data-testid="blog-detail-macro-link">
                  <span>
                    <span className="block text-[0.68rem] uppercase tracking-[0.22em] text-chrome-300 font-semibold">{localized({ it: 'Approfondisci l\'area', en: 'Deep dive' }, locale)}</span>
                    <span className="block mt-2 text-white">{localized(macro.name, locale)}</span>
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-chrome-300 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white rtl:-scale-x-100" />
                </Link>
              )}
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="container-prose mt-24" data-testid="blog-detail-related">
          <Reveal><span className="eyebrow">{t.blog.related}</span></Reveal>
          <div className="mt-8 border-t border-white/10">
            {related.map((r, i) => <BlogRow key={r.slug} p={r} i={i} />)}
          </div>
        </section>
      )}
    </main>
  );
}
