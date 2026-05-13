import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { LOCALES, RTL_LOCALES, getDict } from './translations';
import { detectGeoLocale } from '../lib/geoLocale';

const I18nContext = createContext(null);

const SUPPORTED = LOCALES.map((l) => l.code);
const LS_LOCALE = 'marxen.locale';        // explicit user choice (highest precedence after URL)
const LS_GEO_LOCALE = 'marxen.geo_locale'; // cached geo-detected locale (skips fetch next time)

function readUrlLang() {
  if (typeof window === 'undefined') return null;
  try {
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    return urlLang && SUPPORTED.includes(urlLang) ? urlLang : null;
  } catch (e) {
    return null;
  }
}

function detectInitialLocale() {
  if (typeof window === 'undefined') return 'it';
  // Priority 1: ?lang=xx URL param (so search engines / shared links land on the right locale)
  const url = readUrlLang();
  if (url) return url;
  // Priority 2: previously saved explicit choice (returning user)
  const stored = window.localStorage.getItem(LS_LOCALE);
  if (stored && SUPPORTED.includes(stored)) return stored;
  // Priority 3: previously geo-detected locale (cached to skip the network call)
  const geoCached = window.localStorage.getItem(LS_GEO_LOCALE);
  if (geoCached && SUPPORTED.includes(geoCached)) return geoCached;
  // Priority 4: documented default — bare URL `/` is the Italian canonical in the
  // sitemap. The async geo-detect effect below may still override this for first
  // visitors based on their IP/country.
  return 'it';
}

const DEFAULT_LOCALE = 'it';

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(detectInitialLocale);

  const setLocale = useCallback((code) => {
    setLocaleState(code);
    try {
      window.localStorage.setItem(LS_LOCALE, code);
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

  // First-visit geo detection. Skipped when:
  //   - URL has ?lang= (visitor explicitly requested a language)
  //   - User has previously chosen a locale (marxen.locale)
  //   - We already cached a geo-detected locale (marxen.geo_locale)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (readUrlLang()) return;
    try {
      if (window.localStorage.getItem(LS_LOCALE)) return;
      if (window.localStorage.getItem(LS_GEO_LOCALE)) return;
    } catch (e) {
      return;
    }
    let cancelled = false;
    detectGeoLocale(SUPPORTED).then((detected) => {
      if (cancelled || !detected) return;
      try {
        window.localStorage.setItem(LS_GEO_LOCALE, detected);
      } catch (e) {
        // ignore
      }
      if (detected !== DEFAULT_LOCALE) setLocaleState(detected);
    });
    return () => {
      cancelled = true;
    };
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
