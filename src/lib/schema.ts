/**
 * Dades estructurades (JSON-LD, schema.org).
 *
 * Estratègia: un únic @graph per pàgina amb nodes enllaçats per @id
 * (negoci ⇄ web ⇄ pàgina ⇄ breadcrumb ⇄ servei/article/persona).
 * Així Google i els motors d'IA entenen ELEVA com una sola entitat coherent
 * (Knowledge Graph) i no com fragments solts repetits a cada URL.
 *
 * Multiidioma: el negoci, el web i les persones tenen un @id ÚNIC per a tots
 * els idiomes (són la mateixa entitat); pàgines, serveis i articles en tenen
 * un per idioma (són documents diferents), amb inLanguage.
 */
import { SITE } from '@/config/site';
import { getDict, LOCALES, LOCALE_META, DEFAULT_LOCALE, pagePath, type Locale } from '@/i18n';

type Node = Record<string, unknown>;

export const abs = (site: URL, path = '/') => new URL(path, site).href;

export const ids = (site: URL) => ({
  business: abs(site, '/#negoci'),
  website: abs(site, '/#web'),
  logo: abs(site, '/#logo'),
  person: (key: string) => abs(site, `${pagePath(DEFAULT_LOCALE, 'team')}#${key}`),
  service: (href: string) => abs(site, `${href}#servei`),
});

const lang = (locale: Locale) => LOCALE_META[locale].hreflang;

/** El negoci: entitat central del graf (SEO local). */
export function businessNode(site: URL, locale: Locale, services: { href: string; name: string }[] = []): Node {
  const id = ids(site);
  const t = getDict(locale).site;
  const sameAs = Object.values(SITE.social).filter(Boolean);
  return {
    '@type': ['SportsActivityLocation', 'Physiotherapy'],
    '@id': id.business,
    name: SITE.name,
    legalName: SITE.legalName,
    alternateName: `${SITE.name} ${t.tagline}`,
    description: t.description,
    url: abs(site),
    logo: { '@type': 'ImageObject', '@id': id.logo, url: abs(site, '/icon-512.png'), width: 512, height: 512 },
    image: abs(site, '/icon-512.png'),
    telephone: SITE.contact.phone,
    email: SITE.contact.email,
    priceRange: SITE.priceRange,
    foundingDate: SITE.foundingDate,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    hasMap: SITE.mapsUrl,
    openingHoursSpecification: SITE.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: SITE.areaServed.map((name) => ({ '@type': 'City', name })),
    knowsAbout: t.knowsAbout,
    ...(services.length && {
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: t.catalog,
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@id': id.service(s.href), '@type': 'Service', name: s.name },
        })),
      },
    }),
    ...(sameAs.length && { sameAs }),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE.contact.phone,
      email: SITE.contact.email,
      contactType: 'customer service',
      availableLanguage: LOCALES.map(lang),
    },
  };
}

export function websiteNode(site: URL, locale: Locale): Node {
  const id = ids(site);
  return {
    '@type': 'WebSite',
    '@id': id.website,
    url: abs(site),
    name: SITE.name,
    description: getDict(locale).site.description,
    inLanguage: LOCALES.map(lang),
    publisher: { '@id': id.business },
  };
}

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbNode(site: URL, url: string, crumbs: Crumb[]): Node {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(site, c.path),
    })),
  };
}

export function webPageNode(
  site: URL,
  locale: Locale,
  opts: {
    url: string;
    title: string;
    description: string;
    type?: string;
    image?: string;
    hasBreadcrumb?: boolean;
    dateModified?: string;
  },
): Node {
  const id = ids(site);
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${opts.url}#pagina`,
    url: opts.url,
    name: opts.title,
    description: opts.description,
    inLanguage: lang(locale),
    isPartOf: { '@id': id.website },
    about: { '@id': id.business },
    ...(opts.image && { primaryImageOfPage: { '@type': 'ImageObject', url: opts.image } }),
    ...(opts.hasBreadcrumb && { breadcrumb: { '@id': `${opts.url}#breadcrumb` } }),
    ...(opts.dateModified && { dateModified: opts.dateModified }),
  };
}

export function faqNode(url: string, faqs: { q: string; a: string }[]): Node {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function serviceNode(
  site: URL,
  locale: Locale,
  s: { href: string; name: string; description: string; serviceType: string; audience: string[]; image?: string },
): Node {
  const id = ids(site);
  return {
    '@type': 'Service',
    '@id': id.service(s.href),
    name: s.name,
    serviceType: s.serviceType,
    description: s.description,
    url: abs(site, s.href),
    inLanguage: lang(locale),
    provider: { '@id': id.business },
    areaServed: SITE.areaServed.map((name) => ({ '@type': 'City', name })),
    audience: s.audience.map((a) => ({ '@type': 'PeopleAudience', audienceType: a })),
    ...(s.image && { image: s.image }),
  };
}

export function personNode(
  site: URL,
  locale: Locale,
  p: { key: string; name: string; role: string; credentials: string[]; specialties: string[]; image?: string },
): Node {
  const id = ids(site);
  return {
    '@type': 'Person',
    '@id': id.person(p.key),
    name: p.name,
    jobTitle: p.role,
    worksFor: { '@id': id.business },
    knowsAbout: p.specialties,
    hasCredential: p.credentials.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: c })),
    url: abs(site, `${pagePath(locale, 'team')}#${p.key}`),
    ...(p.image && { image: p.image }),
  };
}

export function articleNode(
  site: URL,
  locale: Locale,
  a: {
    url: string;
    title: string;
    description: string;
    image?: string;
    published: Date;
    modified?: Date;
    authorKey: string;
    section: string;
    words: number;
  },
): Node {
  const id = ids(site);
  return {
    '@type': 'Article',
    '@id': `${a.url}#article`,
    headline: a.title,
    description: a.description,
    mainEntityOfPage: { '@id': `${a.url}#pagina` },
    datePublished: a.published.toISOString(),
    dateModified: (a.modified ?? a.published).toISOString(),
    author: { '@id': id.person(a.authorKey) },
    publisher: { '@id': id.business },
    articleSection: a.section,
    wordCount: a.words,
    inLanguage: lang(locale),
    ...(a.image && { image: a.image }),
  };
}

export function itemListNode(url: string, items: { name: string; url: string }[]): Node {
  return {
    '@type': 'ItemList',
    '@id': `${url}#llista`,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: it.url })),
  };
}

/** Serialitza el graf de forma segura per incrustar-lo dins <script>. */
export function serializeGraph(nodes: Node[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
}
