/**
 * Col·leccions de contingut tipades i validades en build.
 * Si falta un camp SEO (títol, descripció, imatge, alt…) o una traducció
 * obligatòria, el build falla: cap pàgina pot sortir a producció a mitges.
 *
 * Multiidioma:
 * - services/ i guides/ tenen una carpeta per idioma (ca/, es/…). El NOM del
 *   fitxer és la clau estable que uneix les traduccions (i la que fan servir
 *   les referències: related, services, author…). `slug` és la URL traduïda.
 * - team.json i faqs.json tenen un bloc per idioma dins de cada entrada.
 */
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { LOCALES } from '@/i18n/config';

/** Un objecte amb una clau per a cada idioma configurat (cap pot faltar). */
const perLocale = <T extends z.ZodType>(schema: T) =>
  z.object(Object.fromEntries(LOCALES.map((l) => [l, schema])) as Record<(typeof LOCALES)[number], T>);

/** Id = "idioma/clau" (p. ex. "es/preparacio-fisica"), mai el `slug` del frontmatter. */
const generateId = ({ entry }: { entry: string }) => entry.replace(/\.md$/, '');

const slug = z
  .string()
  .regex(/^[a-z0-9-]+$/, 'Slug: només minúscules, números i guions')
  .optional();

const faq = z.object({ q: z.string(), a: z.string() });

const WIDGETS = ['force-velocity', 'jump', 'asymmetry', 'return-to-play', 'readiness'] as const;
export const GUIDE_CATEGORIES = ['performance', 'injuries', 'planning', 'assessment'] as const;
export const FAQ_TOPICS = ['general', 'serveis', 'metodologia', 'reserva', 'centre'] as const;

const services = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/services', generateId }),
  schema: ({ image }) =>
    z.object({
      /** URL traduïda. Si no hi és, s'usa el nom del fitxer. */
      slug,
      /** Nom curt del servei (menús, targetes). */
      name: z.string(),
      /** H1 de la pàgina: nom + intenció de cerca principal. */
      h1: z.string(),
      /** <title>. Sense sufix de marca; s'afegeix automàticament. */
      metaTitle: z.string().max(55),
      description: z.string().min(110).max(165),
      /** Frase curta per a targetes. */
      summary: z.string(),
      /** Tipus de servei per a schema.org (Service.serviceType). */
      serviceType: z.string(),
      order: z.number(),
      icon: z.string(),
      image: image(),
      imageAlt: z.string(),
      /** Paraula clau principal i secundàries (documentació d'estratègia). */
      keywords: z.object({ primary: z.string(), secondary: z.array(z.string()) }),
      audiences: z.array(z.string()),
      includes: z.array(z.object({ title: z.string(), text: z.string() })),
      formats: z.array(z.object({ name: z.string(), detail: z.string(), duration: z.string() })),
      widget: z.enum(WIDGETS),
      faqs: z.array(faq),
      /** Claus d'altres serveis (nom del fitxer). */
      related: z.array(z.string()).default([]),
    }),
});

const guides = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/guides', generateId }),
  schema: ({ image }) =>
    z.object({
      slug,
      title: z.string(),
      metaTitle: z.string().max(55),
      description: z.string().min(110).max(165),
      category: z.enum(GUIDE_CATEGORIES),
      image: image(),
      imageAlt: z.string(),
      /** Clau d'un membre de l'equip (id de team.json). */
      author: z.string(),
      published: z.coerce.date(),
      updated: z.coerce.date().optional(),
      keywords: z.object({ primary: z.string(), secondary: z.array(z.string()) }),
      services: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

const team = defineCollection({
  loader: file('./src/content/team.json'),
  schema: ({ image }) =>
    z
      .object({
        name: z.string(),
        image: image(),
        order: z.number(),
        services: z.array(z.string()),
      })
      .and(
        perLocale(
          z.object({
            role: z.string(),
            credentials: z.array(z.string()),
            specialties: z.array(z.string()),
            bio: z.string(),
          }),
        ),
      ),
});

const faqs = defineCollection({
  loader: file('./src/content/faqs.json'),
  schema: z
    .object({
      topic: z.enum(FAQ_TOPICS),
      /** Apareix a la pàgina d'inici. */
      featured: z.boolean().default(false),
    })
    .and(perLocale(faq)),
});

export const collections = { services, guides, team, faqs };
