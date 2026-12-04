/** Consultes de contingut reutilitzades (ordre i filtres en un sol lloc). */
import { getCollection } from 'astro:content';
import faqOrder from '@/content/faqs.json';

export async function getServices() {
  return (await getCollection('services')).sort((a, b) => a.data.order - b.data.order);
}

export async function getGuides() {
  return (await getCollection('guides', (g) => import.meta.env.DEV || !g.data.draft)).sort(
    (a, b) => +(b.data.updated ?? b.data.published) - +(a.data.updated ?? a.data.published),
  );
}

type Topic = 'general' | 'serveis' | 'metodologia' | 'reserva' | 'centre';

export async function getFaqs(opts: { topics?: Topic[]; featured?: boolean } = {}) {
  // Ordre editorial = ordre del fitxer JSON (getCollection no el garanteix).
  const pos = new Map(faqOrder.map((f, i) => [f.id, i]));
  const all = (await getCollection('faqs')).sort((a, b) => pos.get(a.id)! - pos.get(b.id)!);
  return all
    .filter((f) => (opts.topics ? opts.topics.includes(f.data.topic) : true))
    .filter((f) => (opts.featured ? f.data.featured : true))
    .map((f) => ({ q: f.data.q, a: f.data.a }));
}
