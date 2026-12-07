// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

/**
 * Domini canònic de producció. Tota URL absoluta (canonical, hreflang, Open Graph,
 * JSON-LD, sitemap, robots) en deriva. Canvia'l aquí i només aquí.
 */
const SITE_URL = 'https://www.eleva.cat';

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

  // Multiidioma: català (principal, sense prefix) i castellà (/es/).
  // La font de veritat és src/i18n/config.ts; aquesta llista n'és un reflex.
  // Les rutes, hreflang i el sitemap (src/pages/sitemap.xml.ts) es generen sols.
  i18n: {
    locales: ['ca', 'es'],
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
});
