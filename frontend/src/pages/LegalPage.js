import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { localized } from '../data/services';
import { LEGAL_DOCS, LEGAL_TEXT, LEGAL_UPDATED } from '../data/legal';
import { formatDate } from '../components/BlogCard';
import SEOHead from '../components/SEOHead';
import { PageIntro } from '../components/PageIntro';

const DOC_BY_PATH = { '/privacy': 'privacy', '/terms': 'terms', '/cookies': 'cookies' };

export default function LegalPage() {
  const { t, locale } = useI18n();
  const { pathname } = useLocation();
  const key = DOC_BY_PATH[pathname] || 'privacy';
  const doc = LEGAL_DOCS[key];
  const L = (f) => localized(f, locale);

  return (
    <main className="pt-28 sm:pt-32 pb-24" data-testid={`legal-page-${key}`}>
      <SEOHead title={`${L(doc.title)}${t.meta.suffix}`} description={L(doc.intro)} />
      <PageIntro eyebrow={L(LEGAL_TEXT.eyebrow)} title={L(doc.title)} subtitle={L(doc.intro)}>
        <p className="mt-6 text-sm text-chrome-300" data-testid="legal-updated">
          {L(LEGAL_TEXT.updated)}: {formatDate(LEGAL_UPDATED, locale)}
        </p>
      </PageIntro>

      <section className="container-prose mt-14 grid lg:grid-cols-12 gap-10 lg:gap-16">
        <aside className="lg:col-span-4 lg:sticky lg:top-28 h-fit space-y-6">
          <nav className="bg-navy-900 border border-white/10 p-6" data-testid="legal-toc">
            <p className="card-kicker">{L(LEGAL_TEXT.toc)}</p>
            <ol className="mt-4 space-y-2.5 text-sm">
              {doc.sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex gap-3 text-chrome-100 hover:text-white transition-colors" data-testid={`legal-toc-${s.id}`}>
                    <span className="text-chrome-300 tabular-nums">{String(i + 1).padStart(2, '0')}</span> {L(s.title)}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="border border-white/10 p-6">
            <p className="card-kicker">{L(LEGAL_TEXT.other)}</p>
            <div className="mt-4 space-y-2.5 text-sm">
              {Object.entries(DOC_BY_PATH).filter(([, k]) => k !== key).map(([path, k]) => (
                <Link key={k} to={path} className="flex items-center gap-2 text-chrome-100 hover:text-white" data-testid={`legal-other-${k}`}>
                  <FileText className="w-4 h-4" /> {L(LEGAL_DOCS[k].title)}
                </Link>
              ))}
            </div>
          </div>
        </aside>

        <article className="lg:col-span-8 space-y-12" data-testid="legal-content">
          {doc.sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              <h2 className="font-display text-2xl sm:text-3xl text-white">
                <span className="text-chrome-300 me-3">{String(i + 1).padStart(2, '0')}</span>{L(s.title)}
              </h2>
              <div className="mt-5 space-y-4 text-chrome-100 text-base leading-relaxed">
                {s.body.map((p, j) => <p key={j}>{L(p)}</p>)}
              </div>
            </section>
          ))}
        </article>
      </section>
    </main>
  );
}
