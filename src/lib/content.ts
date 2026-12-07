/**
 * Consultes de contingut per idioma (ordre, filtres i validació en un sol lloc).
 *
 * Cada entrada localitzada porta:
 *   key  → clau estable entre idiomes (nom del fitxer / id del JSON)
 *   slug → segment d'URL en aquest idioma
 *   href → URL completa en aquest idioma
 * Les referències entre continguts (related, services, author) usen `key`.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { DEFAULT_LOCALE, LOCALES, type Locale } from '@/i18n/config';
import { pagePath } from '@/i18n/routes';
import faqOrder from '@/content/faqs.json';
import type { FAQ_TOPICS } from '@/content.config';

type Localized<C extends 'services' | 'guides'> = CollectionEntry<C> & { key: string; slug: string; locale: Locale; href: string };
export type Service = Localized<'services'>;
export type Guide = Localized<'guides'>;

function split(id: string): [Locale, string] {
  const [locale, key] = id.split('/') as [Locale, string];
  return [locale, key];
}

/* ------------------------------------------------------------------ Serveis */
let servicesCache: Promise<Service[]> | undefined;

async function allServices(): Promise<Service[]> {
  servicesCache ??= (async () => {
    const list = (await getCollection('services')).map((e) => {
      const [locale, key] = split(e.id);
      const slug = e.data.slug ?? key;
      return { ...e, key, slug, locale, href: pagePath(locale, 'services', slug) };
    });
    // Tot servei ha d'existir a tots els idiomes, i les relacions han d'apuntar a serveis reals.
    const keys = new Set(list.filter((s) => s.locale === DEFAULT_LOCALE).map((s) => s.key));
    for (const l of LOCALES) {
      const inLocale = new Set(list.filter((s) => s.locale === l).map((s) => s.key));
      const missing = [...keys].filter((k) => !inLocale.has(k));
      if (missing.length) throw new Error(`[i18n] Falten serveis a "${l}": ${missing.join(', ')} (src/content/services/${l}/)`);
    }
    for (const s of list)
      for (const r of s.data.related)
        if (!keys.has(r)) throw new Error(`[content] ${s.id}: servei relacionat desconegut "${r}"`);
    return list;
  })();
  return servicesCache;
}

export async function getServices(locale: Locale): Promise<Service[]> {
  return (await allServices()).filter((s) => s.locale === locale).sort((a, b) => a.data.order - b.data.order);
}

/** Mapa clau → servei en un idioma (per resoldre referències). */
export async function getServiceMap(locale: Locale): Promise<Map<string, Service>> {
  return new Map((await getServices(locale)).map((s) => [s.key, s]));
}

export async function getServiceAlternates(key: string): Promise<Partial<Record<Locale, string>>> {
  return Object.fromEntries((await allServices()).filter((s) => s.key === key).map((s) => [s.locale, s.href]));
}

/* ------------------------------------------------------------------- Guies */
let guidesCache: Promise<Guide[]> | undefined;

async function allGuides(): Promise<Guide[]> {
  guidesCache ??= (async () => {
    const team = new Set((await getCollection('team')).map((t) => t.id));
    const services = new Set((await allServices()).map((s) => s.key));
    return (await getCollection('guides', (g) => import.meta.env.DEV || !g.data.draft)).map((e) => {
      const [locale, key] = split(e.id);
      if (!team.has(e.data.author)) throw new Error(`[content] ${e.id}: autor desconegut "${e.data.author}"`);
      for (const s of e.data.services) if (!services.has(s)) throw new Error(`[content] ${e.id}: servei desconegut "${s}"`);
      const slug = e.data.slug ?? key;
      return { ...e, key, slug, locale, href: pagePath(locale, 'guides', slug) };
    });
  })();
  return guidesCache;
}

/** Guies d'un idioma, de la més recent a la més antiga. Una guia pot no existir en tots els idiomes. */
export async function getGuides(locale: Locale): Promise<Guide[]> {
  return (await allGuides())
    .filter((g) => g.locale === locale)
    .sort((a, b) => +(b.data.updated ?? b.data.published) - +(a.data.updated ?? a.data.published));
}

export async function getGuideAlternates(key: string): Promise<Partial<Record<Locale, string>>> {
  return Object.fromEntries((await allGuides()).filter((g) => g.key === key).map((g) => [g.locale, g.href]));
}

/* ------------------------------------------------------------------- Equip */
export async function getTeam(locale: Locale) {
  return (await getCollection('team'))
    .sort((a, b) => a.data.order - b.data.order)
    .map((t) => ({ key: t.id, name: t.data.name, image: t.data.image, services: t.data.services, ...t.data[locale] }));
}
export type TeamMember = Awaited<ReturnType<typeof getTeam>>[number];

/* --------------------------------------------------------------------- FAQ */
type Topic = (typeof FAQ_TOPICS)[number];

export async function getFaqs(locale: Locale, opts: { topics?: Topic[]; featured?: boolean } = {}) {
  // Ordre editorial = ordre del fitxer JSON (getCollection no el garanteix).
  const pos = new Map(faqOrder.map((f, i) => [f.id, i]));
  return (await getCollection('faqs'))
    .sort((a, b) => pos.get(a.id)! - pos.get(b.id)!)
    .filter((f) => (opts.topics ? opts.topics.includes(f.data.topic) : true))
    .filter((f) => (opts.featured ? f.data.featured : true))
    .map((f) => f.data[locale]);
}
