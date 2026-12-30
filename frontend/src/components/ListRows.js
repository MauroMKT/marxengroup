import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import Reveal from './Reveal';
import { localized, MACRO_CATEGORIES } from '../data/services';
import { SECTORS } from '../data/extras';
import { formatDate } from './BlogCard';

const Arrow = () => (
  <ArrowUpRight className="w-5 h-5 text-chrome-300 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white rtl:-scale-x-100" />
);

export const CaseRow = ({ c, i = 0, testid }) => {
  const { locale } = useI18n();
  const L = (f) => localized(f, locale);
  return (
    <Reveal delay={(i % 6) * 60}>
      <Link to={`/case-studies/${c.slug}`} className="group grid grid-cols-12 gap-3 lg:gap-8 py-7 border-b border-white/10 items-center row-hover" data-testid={testid || `case-row-${c.slug}`}>
        <span className="col-span-12 lg:col-span-3 text-[0.7rem] uppercase tracking-[0.22em] text-chrome-300 font-semibold">{c.city} · {L(c.countryLabel)} · {c.year}</span>
        <span className="col-span-12 lg:col-span-6 font-display text-xl sm:text-2xl text-white leading-snug break-words max-sm:hyphens-auto">{L(c.title)}</span>
        {c.kpis?.[0] && (
          <span className="col-span-10 lg:col-span-2 text-chrome-100 text-sm"><span className="text-white font-semibold text-lg me-2" dir="ltr">{c.kpis[0].value}</span>{L(c.kpis[0].label)}</span>
        )}
        <span className="col-span-2 lg:col-span-1 flex justify-end"><Arrow /></span>
      </Link>
    </Reveal>
  );
};

export const BlogRow = ({ p, i = 0 }) => {
  const { t, locale } = useI18n();
  const L = (f) => localized(f, locale);
  const macro = MACRO_CATEGORIES.find((m) => m.slug === p.macro);
  return (
    <Reveal delay={(i % 6) * 60}>
      <Link to={`/blog/${p.slug}`} className="group grid grid-cols-12 gap-3 lg:gap-8 py-8 border-b border-white/10 items-start row-hover" data-testid={`blog-row-${p.slug}`}>
        <span className="col-span-12 lg:col-span-3 text-[0.7rem] uppercase tracking-[0.22em] text-chrome-300 font-semibold lg:pt-2">
          {formatDate(p.date, locale)} · {p.readMinutes} {t.blog.read_time}
        </span>
        <span className="col-span-10 lg:col-span-8">
          {macro && <span className="block text-[0.68rem] uppercase tracking-[0.2em] text-chrome-200 mb-2">{L(macro.name)}</span>}
          <span className="block font-display text-xl sm:text-2xl text-white leading-snug break-words">{L(p.title)}</span>
          <span className="block mt-3 text-chrome-300 text-sm leading-relaxed line-clamp-2 max-w-3xl">{L(p.excerpt)}</span>
        </span>
        <span className="col-span-2 lg:col-span-1 flex justify-end lg:pt-2"><Arrow /></span>
      </Link>
    </Reveal>
  );
};

export const SectorGrid = ({ exclude, prefix = 'home-sector' }) => {
  const { locale } = useI18n();
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
      {SECTORS.filter((s) => s.slug !== exclude).map((s) => (
        <Link key={s.slug} to={`/sectors/${s.slug}`} className="group bg-navy-950 p-6 lg:p-7 flex items-center justify-between gap-4 transition-colors duration-300 hover:bg-navy-900" data-testid={`${prefix}-${s.slug}`}>
          <span className="text-white text-[1.05rem]">{localized(s.name, locale)}</span>
          <ArrowRight className="w-4 h-4 text-chrome-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white rtl:rotate-180" />
        </Link>
      ))}
    </div>
  );
};

export const SideBlock = ({ label, children, testid }) => (
  <section className="container-prose py-12 sm:py-16 grid lg:grid-cols-12 gap-8 lg:gap-10" data-testid={testid}>
    <Reveal className="lg:col-span-3"><span className="eyebrow">{label}</span></Reveal>
    <div className="lg:col-span-9">{children}</div>
  </section>
);

export const NumberedRows = ({ items, render }) => (
  <div className="border-t border-white/10">
    {items.map((it, i) => (
      <Reveal key={i} delay={i * 70} className="grid grid-cols-12 gap-4 py-6 border-b border-white/10">
        <span className="col-span-2 lg:col-span-1 text-chrome-400 text-sm font-semibold tracking-[0.2em] pt-1" dir="ltr">{String(i + 1).padStart(2, '0')}</span>
        <span className="col-span-10 lg:col-span-11 text-white text-lg sm:text-xl leading-snug">{render(it)}</span>
      </Reveal>
    ))}
  </div>
);
