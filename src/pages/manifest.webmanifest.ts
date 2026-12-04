/** Manifest PWA: icona i nom quan l'usuari afegeix ELEVA a la pantalla d'inici. */
import type { APIRoute } from 'astro';
import { SITE } from '@/config/site';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: `${SITE.name} · ${SITE.tagline}`,
      short_name: SITE.name,
      description: SITE.description,
      lang: SITE.locale,
      start_url: '/',
      scope: '/',
      display: 'standalone',
      background_color: '#f2f2f4',
      theme_color: '#f2f2f4',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    }),
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
