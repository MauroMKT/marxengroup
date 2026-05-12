import React from 'react';
import { useLocation } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { LOCALES } from '../i18n/translations';

// Production site URL — used to build absolute hreflang URLs.
// Falls back to the runtime origin so dev/preview also produce sensible links.
const SITE_ORIGIN = (typeof window !== 'undefined' && window.location.origin) || '';
const DEFAULT_LOCALE = 'it';

function setMeta(name, content, isProperty = false) {
  if (!content) return;
  const attr = isProperty ? 'property' : 'name';
  let el = document.head.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel, href, hreflang) {
  if (!href) return;
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function clearAllHreflangs() {
  document.head
    .querySelectorAll('link[rel="alternate"][hreflang]')
    .forEach((n) => n.remove());
}

function clearJsonLd() {
  document.head
    .querySelectorAll('script[type="application/ld+json"][data-marxen]')
    .forEach((n) => n.remove());
}

function addJsonLd(obj) {
  if (!obj) return;
  const s = document.createElement('script');
  s.type = 'application/ld+json';
  s.setAttribute('data-marxen', '1');
  s.textContent = JSON.stringify(obj);
  document.head.appendChild(s);
}

// Sitewide Organization payload — emitted on every page.
const ORG_NODE = {
  '@type': 'Organization',
  '@id': 'https://marxen-transform.preview.emergentagent.com/#organization',
  name: 'Marxen Group',
  url: 'https://marxen-transform.preview.emergentagent.com/',
  logo: 'https://customer-assets.emergentagent.com/job_ad6efc3b-d3b6-480c-9493-bf203d365a7b/artifacts/ufpud4ok_logo-marxen-fase-1.png',
  sameAs: [],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: 'hello@marxengroup.com',
      availableLanguage: ['Italian', 'English', 'Spanish', 'French', 'German', 'Portuguese', 'Russian', 'Chinese', 'Arabic'],
    },
  ],
  address: [
    { '@type': 'PostalAddress', addressLocality: 'Roma', addressCountry: 'IT' },
    { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' },
    { '@type': 'PostalAddress', addressLocality: 'New York', addressCountry: 'US' },
    { '@type': 'PostalAddress', addressLocality: 'Buenos Aires', addressCountry: 'AR' },
    { '@type': 'PostalAddress', addressLocality: 'Tbilisi', addressCountry: 'GE' },
  ],
};

function buildLocaleUrl(pathname, code) {
  const url = new URL(pathname, SITE_ORIGIN || 'https://marxen-transform.preview.emergentagent.com');
  if (code === DEFAULT_LOCALE) {
    url.searchParams.delete('lang');
  } else {
    url.searchParams.set('lang', code);
  }
  return url.toString();
}

/**
 * SEOHead — declarative per-page SEO meta injector.
 *
 * Props:
 *   title       string — full <title> (already includes brand suffix or not)
 *   description string — meta description (≤160 chars recommended)
 *   image       string — absolute OG image URL (optional)
 *   type        string — og:type, default 'website' (use 'article' on blog detail)
 *   noindex     bool   — when true, sets robots noindex (e.g., 404)
 *   jsonLd      object | array — page-specific schema.org node(s). Organization
 *                                is always emitted in addition.
 */
export default function SEOHead({
  title,
  description,
  image,
  type = 'website',
  noindex = false,
  jsonLd = null,
}) {
  const { locale, isRtl } = useI18n();
  const location = useLocation();

  React.useEffect(() => {
    if (typeof document === 'undefined') return;
    if (title) document.title = title;

    setMeta('description', description);
    setMeta('robots', noindex ? 'noindex,nofollow' : 'index,follow');

    // Open Graph
    setMeta('og:title', title, true);
    setMeta('og:description', description, true);
    setMeta('og:type', type, true);
    setMeta('og:locale', locale, true);
    setMeta('og:site_name', 'Marxen Group', true);
    if (image) setMeta('og:image', image, true);
    setMeta('og:url', buildLocaleUrl(location.pathname + location.search, locale), true);

    // Twitter card
    setMeta('twitter:card', image ? 'summary_large_image' : 'summary');
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    if (image) setMeta('twitter:image', image);

    // Canonical for the current locale
    setLink('canonical', buildLocaleUrl(location.pathname, locale));

    // hreflang alternates — strip any prior set, then re-add for all 9 locales.
    clearAllHreflangs();
    LOCALES.forEach((l) => {
      setLink('alternate', buildLocaleUrl(location.pathname, l.code), l.code);
    });
    setLink('alternate', buildLocaleUrl(location.pathname, DEFAULT_LOCALE), 'x-default');

    // schema.org JSON-LD: sitewide Organization + page-specific node(s).
    clearJsonLd();
    addJsonLd({ '@context': 'https://schema.org', ...ORG_NODE });
    if (jsonLd) {
      const nodes = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
      nodes.forEach((n) => {
        if (!n) return;
        addJsonLd(n['@context'] ? n : { '@context': 'https://schema.org', ...n });
      });
    }

    // Document language & direction
    document.documentElement.lang = locale;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [title, description, image, type, noindex, jsonLd, locale, location.pathname, location.search, isRtl]);

  return null;
}
