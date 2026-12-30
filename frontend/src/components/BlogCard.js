import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { localized, MACRO_CATEGORIES } from '../data/services';

const BCP47 = { it: 'it-IT', en: 'en-US', es: 'es-ES', fr: 'fr-FR', de: 'de-DE', pt: 'pt-PT', ru: 'ru-RU', zh: 'zh-CN', ar: 'ar-SA' };

export const formatDate = (d, locale) =>
  new Date(d).toLocaleDateString(BCP47[locale] || 'en-US', { day: 'numeric', month: 'long', year: 'numeric' });

export const BlogCard = ({ p, featured = false }) => {
  const { t, locale } = useI18n();
  const macro = MACRO_CATEGORIES.find((m) => m.slug === p.macro);
  return (
    <Link
      to={`/blog/${p.slug}`}
      className={`card-uniform group ${featured ? 'lg:grid lg:grid-cols-12' : ''}`}
      data-testid={`blog-card-${p.slug}`}
    >
      <div className={`relative overflow-hidden ${featured ? 'aspect-[16/10] lg:aspect-auto lg:col-span-7 lg:min-h-[26rem]' : 'aspect-[16/10]'}`}>
        <img src={p.image} alt="" loading="lazy" className="card-img lg:absolute lg:inset-0" />
      </div>
      <div className={`flex flex-col flex-1 p-6 sm:p-7 ${featured ? 'lg:col-span-5 lg:p-12 lg:justify-center' : ''}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-chrome-300">
          {macro && <span className="card-kicker">{localized(macro.name, locale)}</span>}
        </div>
        <h3 className={`font-display text-white leading-snug mt-3 ${featured ? 'text-2xl sm:text-3xl lg:text-4xl line-clamp-4' : 'text-xl sm:text-2xl line-clamp-3'}`}>
          {localized(p.title, locale)}
        </h3>
        <p className={`text-chrome-300 text-sm leading-relaxed mt-3 ${featured ? 'sm:text-base line-clamp-4' : 'line-clamp-3'}`}>
          {localized(p.excerpt, locale)}
        </p>
        <div className="mt-auto pt-6 flex items-center justify-between text-sm text-chrome-200">
          <span className="flex items-center gap-3">
            <span>{formatDate(p.date, locale)}</span>
            <span className="flex items-center gap-1.5 text-chrome-300">
              <Clock className="w-3.5 h-3.5" /> {p.readMinutes} {t.blog.read_time}
            </span>
          </span>
          <span className="card-arrow">
            <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
          </span>
        </div>
      </div>
    </Link>
  );
};
