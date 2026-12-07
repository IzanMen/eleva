/**
 * Idiomes del web. ÚNIC lloc on es declaren.
 *
 * Per afegir un idioma (p. ex. anglès):
 *   1. Afegeix 'en' a LOCALES i les seves dades a LOCALE_META.
 *   2. Crea src/i18n/ui/en.ts (TypeScript obliga a traduir totes les claus).
 *   3. Afegeix el segment traduït de cada pàgina a src/i18n/routes.ts.
 *   4. Tradueix el contingut: src/content/services/en/, src/content/guides/en/
 *      i el bloc `en` de team.json i faqs.json.
 * Rutes, hreflang, sitemap, selector d'idioma i JSON-LD se'n deriven sols.
 * Si falta alguna traducció obligatòria, el build falla (mai es publica a mitges).
 */
export const LOCALES = ['ca', 'es'] as const;
export type Locale = (typeof LOCALES)[number];

/** Idioma principal: sense prefix a la URL (/serveis/). La resta, amb prefix (/es/servicios/). */
export const DEFAULT_LOCALE: Locale = 'ca';

export const LOCALE_META: Record<Locale, { name: string; short: string; hreflang: string; og: string; intl: string }> = {
  ca: { name: 'Català', short: 'CA', hreflang: 'ca', og: 'ca_ES', intl: 'ca-ES' },
  es: { name: 'Español', short: 'ES', hreflang: 'es', og: 'es_ES', intl: 'es-ES' },
};

export const isLocale = (v: unknown): v is Locale => LOCALES.includes(v as Locale);

/** Idioma d'una ruta, a partir del primer segment de la URL. */
export function localeFromPath(pathname: string): Locale {
  const first = pathname.split('/')[1];
  return isLocale(first) && first !== DEFAULT_LOCALE ? first : DEFAULT_LOCALE;
}
