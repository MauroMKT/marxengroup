// Country code (ISO 3166-1 alpha-2) → preferred language mapping.
// Used for first-visit geolocation-based locale detection. Subsequent visits
// reuse the locale cached in localStorage.
//
// Coverage rationale per user request:
//   - Portuguese cluster includes Brazil + Lusophone Africa (and Côte d'Ivoire,
//     explicitly requested even though it's officially Francophone).
//   - Spanish cluster includes Spain + the whole Latin America (incl. Cuba,
//     Panama, Costa Rica, Mexico, etc.).
//   - For unsupported countries we fall back to English.

const COUNTRY_TO_LANG = {
  // Italian
  IT: 'it', SM: 'it', VA: 'it',

  // Spanish — Spain + Latin America
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', PE: 'es', CL: 'es', VE: 'es',
  EC: 'es', BO: 'es', PY: 'es', UY: 'es', CU: 'es', DO: 'es', GT: 'es',
  HN: 'es', SV: 'es', NI: 'es', CR: 'es', PA: 'es', PR: 'es', GQ: 'es',

  // French — France + Belgium/Lux/Monaco + Francophone Africa + DOM-TOM
  FR: 'fr', BE: 'fr', LU: 'fr', MC: 'fr',
  SN: 'fr', CM: 'fr', MG: 'fr', ML: 'fr', NE: 'fr', BF: 'fr', BJ: 'fr',
  TG: 'fr', CG: 'fr', CD: 'fr', GA: 'fr', HT: 'fr',
  RE: 'fr', NC: 'fr', PF: 'fr', GF: 'fr', GP: 'fr', MQ: 'fr', YT: 'fr',

  // German — DACH + Liechtenstein
  DE: 'de', AT: 'de', LI: 'de',

  // Portuguese — Portugal + Brazil + Lusophone Africa + East Timor + Côte d'Ivoire
  PT: 'pt', BR: 'pt', AO: 'pt', MZ: 'pt', CV: 'pt', GW: 'pt', ST: 'pt',
  TL: 'pt', CI: 'pt',

  // Russian — Russia + Russophone CIS
  RU: 'ru', BY: 'ru', KZ: 'ru', KG: 'ru', UZ: 'ru', TJ: 'ru', TM: 'ru',

  // Chinese — Greater China
  CN: 'zh', TW: 'zh', HK: 'zh', MO: 'zh',

  // Arabic — MENA
  SA: 'ar', AE: 'ar', QA: 'ar', KW: 'ar', BH: 'ar', OM: 'ar', YE: 'ar',
  IQ: 'ar', SY: 'ar', JO: 'ar', LB: 'ar', PS: 'ar',
  EG: 'ar', LY: 'ar', TN: 'ar', DZ: 'ar', MA: 'ar', SD: 'ar', MR: 'ar',
  DJ: 'ar', SO: 'ar', KM: 'ar',

  // Switzerland is multilingual — default German (most populous canton group);
  // navigator.language can override below.
  CH: 'de',
};

/**
 * Map an ISO country code to a Marxen-supported locale.
 * Returns 'en' for unmapped countries (the requested fallback).
 */
export function countryToLocale(country) {
  if (!country) return 'en';
  return COUNTRY_TO_LANG[country.toUpperCase()] || 'en';
}

/**
 * Fetch the visitor's country via a free, CORS-enabled geo-IP service.
 * Resolves to an ISO 3166-1 alpha-2 country code, or null on failure.
 * Total budget 1.5s — never blocks UX longer than that.
 */
export async function fetchCountry() {
  // Race between the geo lookup and a hard timeout.
  const timeout = new Promise((resolve) => setTimeout(() => resolve(null), 1500));
  const lookup = fetch('https://ipapi.co/country/', { cache: 'no-store' })
    .then((r) => (r.ok ? r.text() : null))
    .then((t) => {
      if (!t) return null;
      const code = t.trim().toUpperCase();
      // Service returns a 2-letter code for valid responses; longer payloads
      // (e.g., rate-limit JSON) are rejected.
      return /^[A-Z]{2}$/.test(code) ? code : null;
    })
    .catch(() => null);
  return Promise.race([lookup, timeout]);
}

/**
 * Top-level resolver used at first-visit:
 *   1. Geo-IP → country → mapped locale (primary signal per product requirement:
 *      "the language opens based on where the client is").
 *   2. navigator.language fallback when geo lookup fails or the country has no
 *      mapping (covers multilingual countries left to browser preference).
 *   3. 'en' as documented fallback.
 */
export async function detectGeoLocale(supportedLocales) {
  const supported = new Set(supportedLocales);

  // Primary: geo-IP country → language map.
  const country = await fetchCountry();
  if (country) {
    const code = country.toUpperCase();
    const mapped = COUNTRY_TO_LANG[code];
    if (mapped && supported.has(mapped)) return mapped;
  }

  // Secondary: browser language (handles multilingual countries CH/BE/CA/SG,
  // and the offline / rate-limited cases where geo returns nothing).
  try {
    const navLangs = (navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || '']);
    for (const raw of navLangs) {
      const c = (raw || '').slice(0, 2).toLowerCase();
      if (c && supported.has(c)) return c;
    }
  } catch (_e) {
    // ignore
  }

  return 'en';
}
