/** Manifest PWA: icona i nom quan l'usuari afegeix ELEVA a la pantalla d'inici. */
import type { APIRoute } from 'astro';
import { SITE } from '@/config/site';
import { getDict, LOCALE_META, DEFAULT_LOCALE } from '@/i18n';

const t = getDict(DEFAULT_LOCALE);

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: `${SITE.name} · ${t.site.tagline}`,
      short_name: SITE.name,
      description: t.site.description,
      lang: LOCALE_META[DEFAULT_LOCALE].hreflang,
      start_url: '/',
      scope: '/',
      display: 'standalone',
      background_color: '#000000',
      theme_color: '#f3f4f1',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    }),
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
