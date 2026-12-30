import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { localized, MACRO_CATEGORIES } from '../../data/services';
import { SECTORS, SECTORS_TEXT } from '../../data/extras';
import { HOME_TEXT } from '../../data/home';
import { RE_TEXT, RE_PATH } from '../../data/realEstate';

export const useMenus = () => {
  const { t, locale } = useI18n();
  const L = (f) => localized(f, locale);
  return [
    { key: 'home', to: '/', label: t.nav.home, end: true },
    {
      key: 'services', to: '/services', label: t.nav.services, desc: t.services.subtitle,
      groups: MACRO_CATEGORIES.map((m) => ({
        title: L(m.name), to: `/services/${m.slug}`,
        links: m.services.map((s) => ({ label: L(s.title), to: `/services/${m.slug}/${s.slug}` })),
      })),
      feature: { eyebrow: L(RE_TEXT.new_badge), title: L(RE_TEXT.spot_title), body: L(RE_TEXT.spot_body), to: RE_PATH, cta: L(RE_TEXT.spot_cta) },
    },
    {
      key: 'sectors', to: '/sectors', label: L(SECTORS_TEXT.nav), desc: L(HOME_TEXT.sectors_body),
      groups: [{ title: L(HOME_TEXT.sectors_title), to: '/sectors', links: SECTORS.map((s) => ({ label: L(s.name), to: `/sectors/${s.slug}` })), wide: true }],
    },
    { key: 'cases', to: '/case-studies', label: t.nav.cases },
    { key: 'blog', to: '/blog', label: t.nav.blog },
    { key: 'about', to: '/about', label: t.nav.about },
  ];
};

export const MegaPanel = ({ menu, onClose }) => (
    <div className="absolute inset-x-0 top-full bg-navy-950/[0.97] backdrop-blur-2xl border-b border-white/10 mega-in max-h-[calc(100dvh-5rem)] overflow-y-auto" data-testid={`mega-panel-${menu.key}`}>
      <div className="container-prose py-12 grid grid-cols-12 gap-10">
        <div className="col-span-3">
          <Link to={menu.to} onClick={onClose} className="group font-display text-3xl text-white leading-tight inline-flex items-center gap-3" data-testid={`mega-${menu.key}-all`}>
            {menu.label}
            <ArrowRight className="w-5 h-5 text-chrome-300 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180" />
          </Link>
          <p className="mt-4 text-chrome-300 text-sm leading-relaxed">{menu.desc}</p>
        </div>
        <div className={`${menu.feature ? 'col-span-6 grid-cols-3' : 'col-span-9 grid-cols-1'} grid gap-8`}>
          {menu.groups.map((g) => (
            <div key={g.to + g.title} className="min-w-0">
              <Link to={g.to} onClick={onClose} className="text-[0.68rem] uppercase tracking-[0.22em] text-chrome-300 font-semibold hover:text-white transition-colors">{g.title}</Link>
              <ul className={`mt-4 ${g.wide ? 'grid grid-cols-3 gap-x-8' : ''}`}>
                {g.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} onClick={onClose} className="block py-1.5 text-[0.92rem] text-chrome-100 hover:text-white transition-colors hyphens-auto break-words" data-testid={`mega-link-${l.to.split('/').pop()}`}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {menu.feature && (
          <Link to={menu.feature.to} onClick={onClose} className="group col-span-3 min-w-0 self-start rounded-2xl border border-white/10 bg-navy-900 p-7 flex flex-col transition-colors duration-300 hover:border-chrome-200/50" data-testid="mega-feature">
            <span className="text-[0.62rem] uppercase tracking-[0.2em] text-chrome-200">{menu.feature.eyebrow}</span>
            <span className="font-display text-2xl text-white mt-4 hyphens-auto break-words">{menu.feature.title}</span>
            <span className="mt-3 text-chrome-300 text-sm leading-relaxed line-clamp-4">{menu.feature.body}</span>
            <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white font-semibold">{menu.feature.cta} <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" /></span>
          </Link>
        )}
      </div>
    </div>
);

export const MobileItem = ({ menu, i, onNavigate }) => {
  const [open, setOpen] = React.useState(false);
  const cls = 'flex items-center justify-between w-full py-4 font-display text-3xl sm:text-4xl text-chrome-100 hover:text-white transition-colors';
  if (!menu.groups) {
    return (
      <Link to={menu.to} onClick={onNavigate} className={`${cls} reveal-in border-b border-white/10`} style={{ animationDelay: `${i * 40}ms` }} data-testid={`mobile-nav-${menu.key}`}>
        {menu.label}<ArrowRight className="w-5 h-5 text-chrome-300 rtl:rotate-180" />
      </Link>
    );
  }
  return (
    <div className="reveal-in border-b border-white/10" style={{ animationDelay: `${i * 40}ms` }}>
      <button type="button" onClick={() => setOpen((v) => !v)} className={cls} aria-expanded={open} data-testid={`mobile-nav-${menu.key}`}>
        {menu.label}<ChevronDown className={`w-5 h-5 text-chrome-300 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="pb-6 space-y-6 mega-in" data-testid={`mobile-sub-${menu.key}`}>
          <Link to={menu.to} onClick={onNavigate} data-testid={`mobile-sub-${menu.key}-all`} className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white font-semibold">{menu.label} <ArrowRight className="w-4 h-4 rtl:rotate-180" /></Link>
          {menu.groups.map((g) => (
            <div key={g.to + g.title}>
              <Link to={g.to} onClick={onNavigate} className="text-[0.68rem] uppercase tracking-[0.22em] text-chrome-300 font-semibold">{g.title}</Link>
              <ul className="mt-2">
                {g.links.map((l) => (
                  <li key={l.to}><Link to={l.to} onClick={onNavigate} data-testid={`mobile-link-${l.to.split('/').pop()}`} className="block py-2 text-chrome-100 hover:text-white">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
