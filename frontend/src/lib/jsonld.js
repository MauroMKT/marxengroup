// schema.org JSON-LD builders used by SEOHead.
// All builders return plain JSON objects (no @context); SEOHead wraps them.

const SITE = 'https://marxen-transform.preview.emergentagent.com';
const DEFAULT_LOCALE = 'it';
const ORG_ID = `${SITE}/#organization`;
const LOGO = 'https://customer-assets.emergentagent.com/job_ad6efc3b-d3b6-480c-9493-bf203d365a7b/artifacts/ufpud4ok_logo-marxen-fase-1.png';

export function urlFor(path, locale) {
  if (locale === DEFAULT_LOCALE) return SITE + path;
  const sep = path.includes('?') ? '&' : '?';
  return `${SITE}${path}${sep}lang=${locale}`;
}

const LOCALE_BCP47 = {
  it: 'it-IT', en: 'en-US', es: 'es-ES', fr: 'fr-FR', de: 'de-DE',
  pt: 'pt-PT', ru: 'ru-RU', zh: 'zh-CN', ar: 'ar-SA',
};

export function bcp47(locale) {
  return LOCALE_BCP47[locale] || 'en-US';
}

// WebSite — emit on Home only.
export function websiteSchema({ name = 'Marxen Group', locale }) {
  return {
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    url: SITE,
    name,
    inLanguage: bcp47(locale),
    publisher: { '@id': ORG_ID },
  };
}

// BlogPosting / Article / NewsArticle
export function blogPostingSchema({ post, locale, headline, description }) {
  const url = urlFor(`/blog/${post.slug}`, locale);
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#blogposting`,
    headline,
    description,
    image: post.image,
    inLanguage: bcp47(locale),
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: post.author || 'Marxen Editorial' },
    publisher: { '@id': ORG_ID, '@type': 'Organization', name: 'Marxen Group', logo: { '@type': 'ImageObject', url: LOGO } },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    keywords: Array.isArray(post.tags) ? post.tags.join(', ') : undefined,
  };
}

export function caseStudyArticleSchema({ caseItem, locale, headline, description }) {
  const url = urlFor(`/case-studies/${caseItem.slug}`, locale);
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline,
    description,
    image: caseItem.image,
    inLanguage: bcp47(locale),
    datePublished: `${caseItem.year}-01-01`,
    author: { '@id': ORG_ID, '@type': 'Organization', name: 'Marxen Group' },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    about: caseItem.client,
    locationCreated: caseItem.city
      ? { '@type': 'Place', name: `${caseItem.city}, ${caseItem.country || ''}`.trim() }
      : undefined,
  };
}

export function serviceSchema({ macro, locale, name, description, path }) {
  return {
    '@type': 'Service',
    '@id': `${urlFor(path || `/services/${macro.slug}`, locale)}#service`,
    name,
    description,
    image: macro.image,
    serviceType: name,
    provider: { '@id': ORG_ID, '@type': 'Organization', name: 'Marxen Group' },
    areaServed: ['Italy', 'Spain', 'United States', 'Germany', 'Peru', 'Argentina', 'Georgia'],
    availableLanguage: ['Italian', 'English', 'Spanish', 'French', 'German', 'Portuguese', 'Russian', 'Chinese', 'Arabic'],
  };
}

export function aboutPageSchema({ locale, name, description }) {
  return {
    '@type': 'AboutPage',
    '@id': `${urlFor('/about', locale)}#aboutpage`,
    name,
    description,
    inLanguage: bcp47(locale),
    about: { '@id': ORG_ID },
  };
}

export function contactPageSchema({ locale, name, description }) {
  return {
    '@type': 'ContactPage',
    '@id': `${urlFor('/contact', locale)}#contactpage`,
    name,
    description,
    inLanguage: bcp47(locale),
    about: { '@id': ORG_ID },
  };
}

// items: [{ name, path }] (last item is the current page)
export function breadcrumbSchema({ items, locale }) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: urlFor(it.path, locale),
    })),
  };
}

export function faqSchema({ items }) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
