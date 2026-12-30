import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import LanguageSwitcher from './LanguageSwitcher';
import { Menu, X, ArrowRight } from 'lucide-react';
import { localized } from '../data/services';
import { SECTORS_TEXT } from '../data/extras';

const LOGO_URL =
  'https://customer-assets.emergentagent.com/job_ad6efc3b-d3b6-480c-9493-bf203d365a7b/artifacts/ufpud4ok_logo-marxen-fase-1.png';

export default function Header() {
  const { t, locale } = useI18n();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => setOpen(false), [location.pathname]);
  React.useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const navItems = [
    { to: '/', label: t.nav.home, end: true, testid: 'nav-home' },
    { to: '/services', label: t.nav.services, testid: 'nav-services' },
    { to: '/sectors', label: localized(SECTORS_TEXT.nav, locale), testid: 'nav-sectors' },
    { to: '/case-studies', label: t.nav.cases, testid: 'nav-cases' },
    { to: '/blog', label: t.nav.blog, testid: 'nav-blog' },
    { to: '/about', label: t.nav.about, testid: 'nav-about' },
    { to: '/contact', label: t.nav.contact, testid: 'nav-contact' },
  ];

  return (
    <header
      data-testid="site-header"
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 border-b ${
        scrolled || open ? 'bg-navy-950/95 backdrop-blur-2xl border-white/10' : 'bg-gradient-to-b from-navy-950/80 to-transparent border-transparent'
      }`}
    >
      <div className="container-prose flex items-center h-[4.5rem] lg:h-20">
        <Link to="/" data-testid="header-logo-link" className="flex items-center gap-3.5 shrink-0 me-auto xl:me-14 2xl:me-20 group">
          <img src={LOGO_URL} alt="Marxen Group" className="h-9 lg:h-10 w-auto object-contain" />
          <span className="hidden sm:flex flex-col leading-none border-s border-white/20 ps-3.5">
            <span className="text-white text-[0.8rem] font-bold tracking-[0.22em] uppercase">Marxen</span>
            <span className="text-chrome-300 text-[0.6rem] tracking-[0.3em] uppercase mt-1.5">Group</span>
          </span>
        </Link>

        <nav className="hidden xl:flex items-center gap-1 me-auto" data-testid="primary-nav">
          {navItems.filter((i) => i.to !== '/contact').map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              data-testid={item.testid}
              className={({ isActive }) =>
                `nav-link whitespace-nowrap ${isActive ? 'nav-link-active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden xl:block">
            <LanguageSwitcher id="desktop" />
          </div>
          <Link to="/contact" className="hidden xl:inline-flex whitespace-nowrap pill !py-2.5 !px-5 !text-[0.7rem]" data-testid="header-contact-cta">
            {t.cta.contact}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="xl:hidden w-11 h-11 rounded-full flex items-center justify-center text-white border border-white/20 hover:bg-white/10 transition-colors"
            data-testid="mobile-menu-toggle"
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden h-[calc(100dvh-4.5rem)] lg:h-[calc(100dvh-5rem)] overflow-y-auto bg-navy-950" data-testid="mobile-menu">
          <div className="container-prose py-8 flex flex-col">
            {navItems.map((item, i) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                data-testid={`mobile-${item.testid}`}
                style={{ animationDelay: `${i * 40}ms` }}
                className={({ isActive }) =>
                  `reveal-in flex items-center justify-between py-4 border-b border-white/10 font-display text-3xl sm:text-4xl ${isActive ? 'text-white' : 'text-chrome-100'}`
                }
              >
                {item.label}
                <ArrowRight className="w-5 h-5 text-chrome-300 rtl:rotate-180" />
              </NavLink>
            ))}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-8">
              <LanguageSwitcher id="mobile" />
              <Link to="/contact" className="btn-primary text-xs" data-testid="mobile-contact-cta">
                {t.cta.contact}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
