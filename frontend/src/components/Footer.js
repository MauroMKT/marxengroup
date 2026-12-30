import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { localized, MACRO_CATEGORIES } from '../data/services';
import { Mail, MapPin } from 'lucide-react';
import { InstallAppButton } from './InstallAppButton';
import { QUIZ_TEXT } from '../data/isoQuiz';
import { CONSENT_TEXT, SECTORS_TEXT } from '../data/extras';
import { openConsentPreferences } from '../lib/consent';

const LOGO_URL =
  'https://customer-assets.emergentagent.com/job_ad6efc3b-d3b6-480c-9493-bf203d365a7b/artifacts/ufpud4ok_logo-marxen-fase-1.png';

export default function Footer() {
  const { t, locale } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative bg-navy-900 border-t border-white/10 pt-20 pb-10 overflow-hidden"
      data-testid="site-footer"
    >
      <div className="container-prose grid grid-cols-2 md:grid-cols-4 gap-12">
        <div className="col-span-2">
          <Link to="/" className="flex items-center gap-3 mb-6">
            <img src={LOGO_URL} alt="Marxen" className="h-10 w-auto" />
            <span className="text-chrome-100 text-xs tracking-[0.32em] uppercase">
              Marxen Group
            </span>
          </Link>
          <p className="font-display text-2xl md:text-3xl text-white leading-tight max-w-md">
            {t.footer.tagline}
          </p>
          <p className="mt-6 text-chrome-300 text-sm flex items-center gap-2">
            <MapPin className="w-4 h-4 opacity-60" />
            {t.contact.offices_text}
          </p>
          <a
            href="mailto:hello@marxengroup.com"
            className="mt-3 text-chrome-100 text-sm flex items-center gap-2 hover:text-white transition-colors"
            data-testid="footer-email"
          >
            <Mail className="w-4 h-4 opacity-60" />
            hello@marxengroup.com
          </a>
          <InstallAppButton />
        </div>

        <div>
          <p className="text-chrome-200 text-xs uppercase tracking-[0.32em] mb-5">
            {t.footer.nav_title}
          </p>
          <ul className="space-y-3 text-chrome-100 text-sm">
            <li>
              <Link to="/" className="hover:text-white">{t.nav.home}</Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-white">{t.nav.services}</Link>
            </li>
            <li>
              <Link to="/sectors" className="hover:text-white" data-testid="footer-sectors">{localized(SECTORS_TEXT.nav, locale)}</Link>
            </li>
            <li>
              <Link to="/case-studies" className="hover:text-white">{t.nav.cases}</Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-white">{t.nav.blog}</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white">{t.nav.about}</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">{t.nav.contact}</Link>
            </li>
            <li>
              <Link to="/iso-readiness" className="hover:text-white" data-testid="footer-iso-quiz">
                {localized(QUIZ_TEXT.eyebrow, locale)}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-chrome-200 text-xs uppercase tracking-[0.32em] mb-5">
            {t.footer.services_title}
          </p>
          <ul className="space-y-3 text-chrome-100 text-sm">
            {MACRO_CATEGORIES.map((m) => (
              <li key={m.slug}>
                <Link
                  to={`/services/${m.slug}`}
                  className="hover:text-white"
                  data-testid={`footer-service-${m.slug}`}
                >
                  {localized(m.name, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-prose mt-16">
        <div className="hairline" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mt-8 text-xs text-chrome-300">
          <p>© {year} Marxen Group. {t.footer.rights}</p>
          <div className="flex flex-wrap gap-6">
            <Link to="/privacy" className="hover:text-white" data-testid="footer-privacy">{t.footer.privacy}</Link>
            <Link to="/terms" className="hover:text-white" data-testid="footer-terms">{t.footer.terms}</Link>
            <Link to="/cookies" className="hover:text-white" data-testid="footer-cookies">{t.footer.cookies}</Link>
            <button type="button" onClick={openConsentPreferences} className="hover:text-white" data-testid="footer-cookie-prefs">
              {localized(CONSENT_TEXT.prefs, locale)}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
