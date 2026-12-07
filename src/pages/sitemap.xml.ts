/**
 * sitemap.xml amb alternatives d'idioma (xhtml:link hreflang), generat des del
 * registre de rutes: cada URL indexable de cada idioma, amb les seves
 * equivalències. Les pàgines noindex (legals) en queden fora.
 */
import type { APIRoute } from 'astro';
import { getRoutes, type RouteEntry } from '@/i18n/registry';
import { LOCALE_META, DEFAULT_LOCALE, type Locale } from '@/i18n';

/** Prioritats orientatives segons el valor de negoci de cada pàgina. */
const PRIORITY: Partial<Record<RouteEntry['view'], number>> = { home: 1, visit: 0.9, service: 0.8, services: 0.8 };

export const GET: APIRoute = async ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const lastmod = new Date().toISOString();
  const routes = (await getRoutes()).filter((r) => !r.noindex);

  const urls = routes.map((r) => {
    const alts = Object.entries(r.alternates) as [Locale, string][];
    const links = alts.map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${LOCALE_META[l].hreflang}" href="${u(p)}"/>`);
    const xDefault = r.alternates[DEFAULT_LOCALE];
    if (xDefault) links.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${u(xDefault)}"/>`);
    return [
      '  <url>',
      `    <loc>${u(r.path)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${r.view === 'guide' ? 'monthly' : 'weekly'}</changefreq>`,
      `    <priority>${(PRIORITY[r.view] ?? 0.6).toFixed(1)}</priority>`,
      ...(alts.length > 1 ? links : []),
      '  </url>',
    ].join('\n');
  });

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
