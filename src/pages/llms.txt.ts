/**
 * llms.txt (https://llmstxt.org): resum estructurat del web per a models de
 * llenguatge. Ajuda que ChatGPT, Claude, Perplexity o Gemini entenguin què és
 * ELEVA i citin la URL correcta per a cada pregunta. Es genera en l'idioma
 * principal i enllaça les versions en altres idiomes.
 */
import type { APIRoute } from 'astro';
import { SITE, fullAddress } from '@/config/site';
import { getGuides, getServices } from '@/lib/content';
import { getDict, pagePath, LOCALES, LOCALE_META, DEFAULT_LOCALE } from '@/i18n';

export const GET: APIRoute = async ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const locale = DEFAULT_LOCALE;
  const t = getDict(locale);
  const path = (page: Parameters<typeof pagePath>[1]) => u(pagePath(locale, page));
  const services = await getServices(locale);
  const guides = await getGuides(locale);
  const others = LOCALES.filter((l) => l !== locale);
  const body = `# ${SITE.name}

> ${t.site.description}

${SITE.name} és un ${t.site.tagline.toLowerCase()} a ${SITE.address.locality} (${fullAddress}). Treballa amb valoració objectiva (plataformes de força, encoder lineal, cèl·lules fotoelèctriques, analitzador de gasos), planificació cap a la data de competició i reavaluació cada 4–6 setmanes. Telèfon: ${SITE.contact.phone}. Correu: ${SITE.contact.email}.

## Serveis
${services.map((s) => `- [${s.data.h1}](${u(s.href)}): ${s.data.summary}`).join('\n')}

## Pàgines principals
- [${t.nav.labels.method}](${path('method')}): com es valora, planifica i fa el seguiment.
- [${t.nav.labels.team}](${path('team')}): professionals, instal·lacions i ubicació.
- [${t.nav.labels.visit}](${path('visit')}): com reservar la primera valoració.
- [${t.nav.labels.contact}](${path('contact')}): telèfon, horaris i com arribar.

## Guies
${guides.map((g) => `- [${g.data.title}](${u(g.href)}): ${g.data.description}`).join('\n')}

## Altres idiomes
${others.map((l) => `- [${LOCALE_META[l].name}](${u(pagePath(l, 'home'))})`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
