import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { LOCALES, RTL_LOCALES, getDict } from './translations';

const I18nContext = createContext(null);

function detectInitialLocale() {
  if (typeof window === 'undefined') return 'it';
  const stored = window.localStorage.getItem('marxen.locale');
  if (stored && LOCALES.find((l) => l.code === stored)) return stored;
  const nav = (navigator.language || 'it').slice(0, 2).toLowerCase();
  return LOCALES.find((l) => l.code === nav) ? nav : 'it';
}

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(detectInitialLocale);

  const setLocale = useCallback((code) => {
    setLocaleState(code);
    try {
      window.localStorage.setItem('marxen.locale', code);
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
