import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { LOCALES, RTL_LOCALES, getDict } from './translations';

const I18nContext = createContext(null);

function detectInitialLocale() {
  if (typeof window === 'undefined') return 'it';
  // Priority 1: ?lang=xx URL param (so search engines / shared links land on the right locale)
  try {
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    if (urlLang && LOCALES.find((l) => l.code === urlLang)) return urlLang;
  } catch (e) {
    // ignore malformed URL
  }
  // Priority 2: previously saved choice (returning user)
  const stored = window.localStorage.getItem('marxen.locale');
  if (stored && LOCALES.find((l) => l.code === stored)) return stored;
  // Priority 3: documented default — keeps SEO consistent with sitemap.xml,
  // which declares the bare path as the Italian canonical. First-time visitors
  // can still switch via the dropdown.
  return 'it';
}

const DEFAULT_LOCALE = 'it';

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(detectInitialLocale);

  const setLocale = useCallback((code) => {
    setLocaleState(code);
    try {
      window.localStorage.setItem('marxen.locale', code);
    } catch (e) {
      // ignore
    }
    // Reflect the choice in the URL so back/forward and shared links keep it.
    try {
      const url = new URL(window.location.href);
      if (code === DEFAULT_LOCALE) {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', code);
      }
      window.history.replaceState({}, '', url.toString());
    } catch (e) {
      // ignore
    }
  }, []);

  useEffect(() => {
    const isRtl = RTL_LOCALES.includes(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [locale]);

  const dict = useMemo(() => getDict(locale), [locale]);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: dict,
      locales: LOCALES,
      isRtl: RTL_LOCALES.includes(locale),
    }),
    [locale, setLocale, dict]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
