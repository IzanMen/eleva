/**
 * Arquitectura de la informació. L'ordre i l'etiqueta de cada entrada són
 * decisions de SEO: els textos d'enllaç intern són senyals de rellevància.
 * Les etiquetes surten del diccionari; les URL, del mapa de rutes.
 */
import type { IconName } from '@/components/ui/icons';
import { getDict, pagePath, type Locale, type PageKey } from '@/i18n';

export interface NavItem {
  page: PageKey;
  href: string;
  label: string;
  /** Etiqueta curta per a la barra de pestanyes mòbil. */
  short: string;
  icon: IconName;
}

const PRIMARY: { page: keyof ReturnType<typeof getDict>['nav']['short']; icon: IconName }[] = [
  { page: 'home', icon: 'home' },
  { page: 'services', icon: 'grid' },
  { page: 'method', icon: 'pulse' },
  { page: 'team', icon: 'team' },
  { page: 'guides', icon: 'book' },
  { page: 'contact', icon: 'chat' },
];

/** Barra de pestanyes inferior (mòbil): 4 destinacions + reserva. */
const TABS: PageKey[] = ['home', 'services', 'method', 'team'];

export function getNav(locale: Locale) {
  const t = getDict(locale).nav;
  const primary: NavItem[] = PRIMARY.map(({ page, icon }) => ({
    page,
    icon,
    href: pagePath(locale, page),
    label: t.labels[page],
    short: t.short[page],
  }));
  return {
    primary,
    tabs: primary.filter((i) => TABS.includes(i.page)),
    cta: { href: pagePath(locale, 'visit'), label: t.labels.visit },
    legal: (['legalNotice', 'privacy', 'cookies'] as const).map((page) => ({ href: pagePath(locale, page), label: t.labels[page] })),
  };
}

/** Retorna true si `href` és la secció activa per a `pathname`. */
export function isActive(href: string, pathname: string, home: string): boolean {
  if (href === home) return pathname === home;
  return pathname.startsWith(href);
}
