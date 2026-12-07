/**
 * Porta d'entrada a la internacionalització des de qualsevol component:
 *
 *   const { t, locale, fmt, path } = useI18n(Astro);
 *   <a href={path('services')}>{t.nav.labels.services}</a>
 *
 * L'idioma es dedueix de la URL: cap component necessita rebre'l per props.
 */
import ca, { type Dict } from './ui/ca';
import es from './ui/es';
import { LOCALE_META, localeFromPath, type Locale } from './config';
import { pagePath, type PageKey } from './routes';
import { createFormat } from '@/lib/format';

export type { Dict } from './ui/ca';
export * from './config';
export * from './routes';

const DICTS: Record<Locale, Dict> = { ca, es };

export const getDict = (locale: Locale): Dict => DICTS[locale];

export function useI18n(astro: { url: URL }) {
  const locale = localeFromPath(astro.url.pathname);
  return {
    locale,
    meta: LOCALE_META[locale],
    t: DICTS[locale],
    fmt: createFormat(locale),
    path: (page: PageKey, sub?: string) => pagePath(locale, page, sub),
  };
}
