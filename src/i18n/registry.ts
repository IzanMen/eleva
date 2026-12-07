/**
 * Registre de TOTES les URL del web, en tots els idiomes, amb les seves
 * equivalències (alternates). D'aquí surten:
 *   - les pàgines generades (src/pages/[...path].astro)
 *   - els <link hreflang> de cada pàgina
 *   - el selector d'idioma
 *   - el sitemap
 */
import { LOCALES, type Locale } from './config';
import { PAGES, LEGAL_PAGES, NOINDEX_PAGES, pagePath, homePaths, type LegalKey, type PageKey } from './routes';
import { getServices, getGuides, getServiceAlternates, getGuideAlternates } from '@/lib/content';

export type View = 'home' | 'services' | 'service' | 'method' | 'team' | 'guides' | 'guide' | 'contact' | 'visit' | 'legal';

export interface RouteEntry {
  path: string;
  locale: Locale;
  view: View;
  /** URL equivalent a cada idioma (només els idiomes on existeix). */
  alternates: Partial<Record<Locale, string>>;
  /** Clau del contingut (servei o guia). */
  key?: string;
  legal?: LegalKey;
  noindex: boolean;
}

const STATIC_VIEWS: Partial<Record<PageKey, View>> = {
  home: 'home',
  services: 'services',
  method: 'method',
  team: 'team',
  guides: 'guides',
  contact: 'contact',
  visit: 'visit',
};

let cache: Promise<RouteEntry[]> | undefined;

export function getRoutes(): Promise<RouteEntry[]> {
  cache ??= (async () => {
    const routes: RouteEntry[] = [];

    for (const page of Object.keys(PAGES) as PageKey[]) {
      const alternates = Object.fromEntries(LOCALES.map((l) => [l, pagePath(l, page)]));
      const legal = (LEGAL_PAGES as readonly PageKey[]).includes(page) ? (page as LegalKey) : undefined;
      for (const locale of LOCALES) {
        routes.push({
          path: pagePath(locale, page),
          locale,
          view: legal ? 'legal' : STATIC_VIEWS[page]!,
          alternates,
          legal,
          noindex: NOINDEX_PAGES.includes(page),
        });
      }
    }

    for (const locale of LOCALES) {
      for (const s of await getServices(locale))
        routes.push({ path: s.href, locale, view: 'service', key: s.key, alternates: await getServiceAlternates(s.key), noindex: false });
      for (const g of await getGuides(locale))
        routes.push({ path: g.href, locale, view: 'guide', key: g.key, alternates: await getGuideAlternates(g.key), noindex: false });
    }

    const seen = new Set<string>();
    for (const r of routes) {
      if (seen.has(r.path)) throw new Error(`[i18n] URL duplicada: ${r.path}`);
      seen.add(r.path);
    }
    return routes;
  })();
  return cache;
}

/** Equivalències d'una URL. Si no és al registre (p. ex. 404), apunta a les portades. */
export async function getAlternates(pathname: string): Promise<Partial<Record<Locale, string>>> {
  const route = (await getRoutes()).find((r) => r.path === pathname);
  return route?.alternates ?? homePaths();
}
