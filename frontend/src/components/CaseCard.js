import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { localized, MACRO_CATEGORIES } from '../data/services';

export const CaseCard = ({ c, testid }) => {
  const { t, locale } = useI18n();
  const macro = MACRO_CATEGORIES.find((m) => m.slug === c.macro);
  const kpi = c.kpis?.[0];
  return (
    <Link to={`/case-studies/${c.slug}`} className="card-uniform group" data-testid={testid || `case-card-${c.slug}`}>
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={c.image} alt="" loading="lazy" className="card-img" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/10 to-transparent" />
        {kpi && (
          <div className="absolute bottom-4 start-5 end-5 flex items-end justify-between gap-3">
            <span dir="ltr" className="font-display text-4xl text-white leading-none">{kpi.value}</span>
            <span className="text-chrome-100 text-xs text-end max-w-[60%]">{localized(kpi.label, locale)}</span>
          </div>
        )}
      </div>
      <div className="flex flex-col flex-1 p-6 sm:p-7">
        {macro && <span className="card-kicker">{localized(macro.name, locale)}</span>}
        <h3 className="font-display text-xl sm:text-2xl text-white leading-snug mt-3 line-clamp-3 break-words">
          {localized(c.title, locale)}
        </h3>
        <p className="text-chrome-300 text-sm leading-relaxed mt-3 line-clamp-2">{localized(c.summary, locale)}</p>
        <div className="mt-auto pt-6 flex items-center justify-between text-sm text-chrome-200">
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4" /> {c.city}, {localized(c.countryLabel, locale)} · {c.year}
          </span>
          <span className="card-arrow" aria-label={t.cta.learn_more}>
            <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
          </span>
        </div>
      </div>
    </Link>
  );
};
