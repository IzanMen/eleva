/**
 * Col·leccions de contingut tipades i validades en build.
 * Si falta un camp SEO (títol, descripció, imatge, alt…) el build falla:
 * cap pàgina pot sortir a producció mal optimitzada per descuit.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const faq = z.object({ q: z.string(), a: z.string() });

const WIDGETS = ['force-velocity', 'jump', 'asymmetry', 'return-to-play', 'readiness'] as const;

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: ({ image }) =>
    z.object({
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
      related: z.array(reference('services')).default([]),
    }),
});

const team = defineCollection({
  loader: file('./src/content/team.json'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      image: image(),
      order: z.number(),
      credentials: z.array(z.string()),
      specialties: z.array(z.string()),
      bio: z.string(),
      services: z.array(reference('services')),
    }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      metaTitle: z.string().max(55),
      description: z.string().min(110).max(165),
      category: z.enum(['Rendiment', 'Lesions', 'Planificació', 'Valoració']),
      image: image(),
      imageAlt: z.string(),
      author: reference('team'),
      published: z.coerce.date(),
      updated: z.coerce.date().optional(),
      keywords: z.object({ primary: z.string(), secondary: z.array(z.string()) }),
      services: z.array(reference('services')).default([]),
      draft: z.boolean().default(false),
    }),
});

const faqs = defineCollection({
  loader: file('./src/content/faqs.json'),
  schema: z.object({
    topic: z.enum(['general', 'serveis', 'metodologia', 'reserva', 'centre']),
    q: z.string(),
    a: z.string(),
    /** Apareix a la pàgina d'inici. */
    featured: z.boolean().default(false),
  }),
});

export const collections = { services, team, guides, faqs };
