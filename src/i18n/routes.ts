/**
 * Mapa d'URL per idioma. Cada pàgina té una clau estable (independent de
 * l'idioma) i un segment traduït: les URL en castellà són en castellà
 * (/es/servicios/), que és el que la gent cerca i el que Google premia.
 */
import { DEFAULT_LOCALE, LOCALES, type Locale } from './config';

export const PAGES = {
  home: { ca: '', es: '' },
  services: { ca: 'serveis', es: 'servicios' },
  method: { ca: 'metodologia', es: 'metodologia' },
  team: { ca: 'equip-i-centre', es: 'equipo-y-centro' },
  guides: { ca: 'guies', es: 'guias' },
  contact: { ca: 'contacte', es: 'contacto' },
  visit: { ca: 'primera-visita', es: 'primera-visita' },
  legalNotice: { ca: 'avis-legal', es: 'aviso-legal' },
  privacy: { ca: 'privacitat', es: 'privacidad' },
  cookies: { ca: 'cookies', es: 'cookies' },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof PAGES;
export const LEGAL_PAGES = ['legalNotice', 'privacy', 'cookies'] as const satisfies PageKey[];
export type LegalKey = (typeof LEGAL_PAGES)[number];

/** Pàgines fora del sitemap i amb noindex. */
export const NOINDEX_PAGES: PageKey[] = [...LEGAL_PAGES];

export const localePrefix = (locale: Locale) => (locale === DEFAULT_LOCALE ? '' : `/${locale}`);

/** URL d'una pàgina (amb barra final): pagePath('es', 'services', 'preparacion-fisica') → /es/servicios/preparacion-fisica/ */
export function pagePath(locale: Locale, page: PageKey, sub?: string): string {
  const parts = [localePrefix(locale), PAGES[page][locale], sub].filter(Boolean).join('/');
  return `/${parts}/`.replace(/\/+/g, '/');
}

/** URL de la portada de cada idioma. */
export const homePaths = () => Object.fromEntries(LOCALES.map((l) => [l, pagePath(l, 'home')])) as Record<Locale, string>;
