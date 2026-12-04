/**
 * llms.txt (https://llmstxt.org): resum estructurat del web per a models de
 * llenguatge. Ajuda que ChatGPT, Claude, Perplexity o Gemini entenguin què és
 * ELEVA i citin la URL correcta per a cada pregunta.
 */
import type { APIRoute } from 'astro';
import { SITE, fullAddress } from '@/config/site';
import { getGuides, getServices } from '@/lib/content';

export const GET: APIRoute = async ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const services = await getServices();
  const guides = await getGuides();
  const body = `# ${SITE.name}

> ${SITE.description}

${SITE.name} és un ${SITE.tagline.toLowerCase()} a ${SITE.address.locality} (${fullAddress}). Treballa amb valoració objectiva (plataformes de força, encoder lineal, cèl·lules fotoelèctriques, analitzador de gasos), planificació cap a la data de competició i reavaluació cada 4–6 setmanes. Telèfon: ${SITE.contact.phone}. Correu: ${SITE.contact.email}.

## Serveis
${services.map((s) => `- [${s.data.h1}](${u(`/serveis/${s.id}/`)}): ${s.data.summary}`).join('\n')}

## Pàgines principals
- [Metodologia i tecnologia](${u('/metodologia/')}): com es valora, planifica i fa el seguiment.
- [Equip i centre](${u('/equip-i-centre/')}): professionals, instal·lacions i ubicació.
- [Primera visita](${u('/primera-visita/')}): com reservar la primera valoració.
- [Contacte](${u('/contacte/')}): telèfon, horaris i com arribar.

## Guies
${guides.map((g) => `- [${g.data.title}](${u(`/guies/${g.id}/`)}): ${g.data.description}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
