// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Domini canònic de producció. Tota URL absoluta (canonical, hreflang, Open Graph,
 * JSON-LD, sitemap, robots) en deriva. Canvia'l aquí i només aquí.
 */
const SITE_URL = 'https://www.eleva.cat';

/** Rutes que existeixen però no han d'aparèixer al sitemap (noindex). */
const NOINDEX = ['/avis-legal/', '/privacitat/', '/cookies/', '/404'];

export default defineConfig({
  site: SITE_URL,

  // Una sola forma per URL: sempre amb barra final, sempre carpeta/index.html.
  // Evita contingut duplicat (/serveis vs /serveis/) i redireccions innecessàries.
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // CSS crític sempre inline: zero peticions bloquejants de render.
    inlineStylesheets: 'always',
  },

  compressHTML: true,

  // Preparat per a multiidioma: avui només català; afegir 'es' / 'en' aquí
  // i a src/i18n/locales.ts activa hreflang i sitemap alternatius.
  i18n: {
    locales: ['ca'],
    defaultLocale: 'ca',
    routing: { prefixDefaultLocale: false },
  },

  image: {
    layout: 'constrained',
    responsiveStyles: false,
    breakpoints: [360, 480, 640, 768, 960, 1200, 1440, 1920, 2400],
  },

  // Tipografia autoallotjada (cap petició a tercers) amb fallback mètric
  // calculat automàticament per eliminar el salt de layout en carregar.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-inter',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/InterVariable-latin.woff2'],
            weight: '100 900',
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
  ],

  integrations: [
    sitemap({
      filter: (page) => !NOINDEX.some((path) => page.endsWith(path)),
      i18n: { defaultLocale: 'ca', locales: { ca: 'ca-ES' } },
      serialize(item) {
        // Prioritats orientatives segons valor de negoci de cada pàgina.
        const path = new URL(item.url).pathname;
        item.changefreq = /** @type {any} */ (path.startsWith('/guies/') ? 'monthly' : 'weekly');
        item.priority =
          path === '/' ? 1 : path === '/primera-visita/' ? 0.9 : path.startsWith('/serveis/') ? 0.8 : 0.6;
        item.lastmod = new Date().toISOString();
        return item;
      },
    }),
  ],
});
