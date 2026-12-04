/**
 * robots.txt generat a partir de `site` (astro.config): mai apunta a un
 * domini equivocat. Els crawlers d'IA hi tenen accés explícit: ser citat a
 * respostes d'IA (GEO) és part de l'estratègia de visibilitat.
 */
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('/sitemap-index.xml', site).href;
  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /404',
    '',
    '# Assistents i cercadors d’IA: benvinguts',
    ...['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended'].flatMap(
      (bot) => [`User-agent: ${bot}`, 'Allow: /', ''],
    ),
    `Sitemap: ${sitemap}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
