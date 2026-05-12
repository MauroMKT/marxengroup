import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { getPostBySlug, getRelatedPosts } from '../data/blog';
import { MACRO_CATEGORIES, localized } from '../data/services';
import Reveal from '../components/Reveal';
import SEOHead from '../components/SEOHead';
import { blogPostingSchema, breadcrumbSchema } from '../lib/jsonld';
import { ArrowLeft, ArrowRight, Clock, Calendar, User, ArrowUpRight } from 'lucide-react';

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

// Lightweight Markdown-ish parser for our blog body.
// Supports: ## h2, ### h3, --- divider, > quote, - bullets, **bold**, *italic*, blank-line paragraphs.
function renderBody(md) {
  if (!md) return null;
  const lines = md.split('\n');
  const blocks = [];
  let buffer = [];
  let inList = false;

  const flush = () => {
    if (!buffer.length) return;
    if (inList) {
      blocks.push({ type: 'list', items: [...buffer] });
    } else {
      blocks.push({ type: 'p', text: buffer.join(' ') });
    }
    buffer = [];
    inList = false;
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
    if (t.startsWith('- ')) {
      if (!inList) {
        flush();
        inList = true;
      }
      buffer.push(t.slice(2));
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
              <span className="mt-2.5 w-2 h-px bg-chrome-200 flex-shrink-0" />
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
    <main className="pt-32 pb-24" data-testid={`blog-detail-${slug}`}>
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
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-chrome-200 text-xs uppercase tracking-[0.28em] hover:text-white"
          data-testid="blog-detail-back"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.blog.back}
        </Link>

        <header className="mt-12 max-w-4xl">
          {macro && (
            <Reveal>
              <span className="eyebrow">{localized(macro.name, locale)}</span>
            </Reveal>
          )}
          <Reveal delay={120}>
            <h1 className="font-display text-4xl md:text-5xl lg:text-[4.4rem] text-white mt-7 leading-[1.04] tracking-tight">
              {localized(post.title, locale)}
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-8 text-chrome-100 text-lg md:text-xl leading-relaxed font-light">
              {localized(post.excerpt, locale)}
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 items-center text-chrome-200 text-[0.72rem] uppercase tracking-[0.28em] font-semibold">
              <span className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(post.date, locale)}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" />
                {post.readMinutes} {t.blog.read_time}
              </span>
              <span className="flex items-center gap-2">
                <User className="w-3.5 h-3.5" />
                {t.blog.by} {post.author}
              </span>
            </div>
          </Reveal>
        </header>

        <Reveal delay={400}>
          <div className="mt-14 aspect-[16/9] overflow-hidden border border-white/10 relative">
            <img src={post.image} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/30 via-transparent to-transparent" />
          </div>
        </Reveal>

        <div className="mt-16 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 max-w-prose-narrow">
            <div className="prose-marxen">{renderBody(body)}</div>

            <div className="mt-16 hairline" />

            {/* Tags */}
            <div className="mt-10 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[0.7rem] tracking-[0.28em] uppercase text-chrome-200/80 border border-chrome-200/30 px-3 py-1.5 font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-32 space-y-10">
              <div className="bg-navy-800 border border-white/10 p-7">
                <span className="eyebrow">{t.contact.eyebrow}</span>
                <p className="font-display text-2xl text-white mt-5 leading-snug">
                  {localized(
                    {
                      it: 'Vuoi parlarne con un nostro partner?',
                      en: 'Want to discuss with one of our partners?',
                    },
                    locale
                  )}
                </p>
                <Link
                  to={`/contact?interest=${post.macro}`}
                  className="mt-7 inline-flex btn-primary"
                  data-testid="blog-detail-contact-cta"
                >
                  {t.cta.contact} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {macro && (
                <div>
                  <span className="eyebrow">
                    {localized({ it: 'Approfondisci l\'area', en: 'Deep dive' }, locale)}
                  </span>
                  <Link
                    to={`/services/${macro.slug}`}
                    className="mt-4 link-chrome flex items-center gap-2 text-chrome-100 text-sm tracking-[0.22em] uppercase font-semibold"
                    data-testid="blog-detail-macro-link"
                  >
                    {localized(macro.name, locale)}
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className="container-prose mt-28">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-12 tracking-tight">
              {t.blog.related}
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((r, i) => (
              <Reveal key={r.slug} delay={i * 100}>
                <Link
                  to={`/blog/${r.slug}`}
                  className="group block bg-navy-800 border border-white/10 hover:border-white/30 transition-colors h-full"
                  data-testid={`related-blog-${r.slug}`}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={r.image}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-chrome-200 text-[0.65rem] uppercase tracking-[0.3em] font-semibold mb-3">
                      {formatDate(r.date, locale)} · {r.readMinutes} {t.blog.read_time}
                    </p>
                    <h3 className="font-display text-xl text-white leading-[1.15]">
                      {localized(r.title, locale)}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
