const KEY = 'marxen_consent';
const VERSION = 1;
const EVENT = 'marxen:consent';

export function getConsent() {
  try {
    const c = JSON.parse(localStorage.getItem(KEY));
    return c && c.version === VERSION ? c : null;
  } catch {
    return null;
  }
}

export function saveConsent({ analytics, marketing }) {
  const c = { version: VERSION, necessary: true, analytics: !!analytics, marketing: !!marketing, ts: new Date().toISOString() };
  localStorage.setItem(KEY, JSON.stringify(c));
  window.dispatchEvent(new CustomEvent(EVENT, { detail: c }));
  return c;
}

export const hasConsent = (category) => !!getConsent()?.[category];

// Run cb once the given category is granted (now or later). Use it to load analytics/marketing scripts.
export function onConsent(category, cb) {
  if (hasConsent(category)) return cb();
  const handler = (e) => {
    if (e.detail?.[category]) {
      window.removeEventListener(EVENT, handler);
      cb();
    }
  };
  window.addEventListener(EVENT, handler);
}

export const openConsentPreferences = () => window.dispatchEvent(new Event('marxen:consent-open'));
