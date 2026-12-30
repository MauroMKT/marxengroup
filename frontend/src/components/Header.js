import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import LanguageSwitcher from './LanguageSwitcher';
import { Menu, X } from 'lucide-react';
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
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-navy-900/85 backdrop-blur-2xl border-b border-chrome-200/15'
          : 'bg-gradient-to-b from-navy-950/40 to-transparent'
      }`}
    >
      <div className="container-prose flex items-center justify-between h-20 lg:h-24">
        <Link to="/" data-testid="header-logo-link" className="flex items-center gap-3 group shrink-0">
          <img
            src={LOGO_URL}
            alt="Marxen Group"
            className="h-10 lg:h-12 w-auto object-contain transition-transform duration-500 group-hover:scale-[1.05]"
          />
          <div className="hidden sm:flex xl:hidden 2xl:flex flex-col leading-none">
            <span className="text-white text-sm font-semibold tracking-[0.32em] uppercase">
              Marxen
            </span>
            <span className="text-chrome-200 text-[0.6rem] tracking-[0.4em] uppercase mt-1">
              Group
            </span>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-6 2xl:gap-8 whitespace-nowrap min-w-0" data-testid="primary-nav">
          {navItems.filter((item) => item.to !== '/contact').map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              data-testid={item.testid}
              className={({ isActive }) =>
                `relative text-[0.8rem] 2xl:text-sm tracking-[0.12em] 2xl:tracking-[0.16em] uppercase transition-colors ${
                  isActive ? 'text-white' : 'text-chrome-100 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    className={`absolute -bottom-2 left-0 h-px bg-chrome-200 transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden xl:block">
            <LanguageSwitcher id="desktop" />
          </div>
          <Link
            to="/contact"
            className="hidden xl:inline-flex whitespace-nowrap btn-primary text-xs"
            data-testid="header-contact-cta"
          >
            {t.cta.contact}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="xl:hidden p-2 text-white border border-white/15"
            data-testid="mobile-menu-toggle"
            aria-label="Menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="xl:hidden bg-navy-900/95 backdrop-blur-xl border-t border-white/10" data-testid="mobile-menu">
          <div className="container-prose py-8 flex flex-col gap-6">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                data-testid={`mobile-${item.testid}`}
                className={({ isActive }) =>
                  `text-lg tracking-[0.18em] uppercase ${
                    isActive ? 'text-white' : 'text-chrome-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="flex items-center justify-between pt-6 border-t border-white/10">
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
