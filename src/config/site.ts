/**
 * Font única de veritat del negoci (NAP: Name, Address, Phone).
 *
 * El SEO local depèn que aquestes dades siguin idèntiques a tot arreu: capçalera,
 * peu, pàgina de contacte, JSON-LD i fitxa de Google Business Profile.
 * Per això ningú les escriu a mà en cap component: tots les llegeixen d'aquí.
 *
 * Aquí només hi ha dades que no depenen de l'idioma; els textos (eslògan,
 * descripció, horari llegible) són als diccionaris: t.site.
 *
 * ⚠️ Valors marcats amb TODO són provisionals (v1).
 */

export const SITE = {
  name: 'ELEVA',
  legalName: 'ELEVA Centre de Rendiment Esportiu', // TODO: raó social real
  /** Fragment que s'afegeix al <title> de totes les pàgines interiors. */
  titleSuffix: 'ELEVA',
  foundingDate: '2026', // TODO
  priceRange: '€€',

  contact: {
    phone: '+34 600 000 000', // TODO
    phoneDisplay: '600 000 000',
    whatsapp: '34600000000', // TODO: només dígits, format wa.me
    email: 'hola@eleva.cat', // TODO
  },

  address: {
    street: 'Carrer d’Exemple, 00', // TODO
    locality: 'Barcelona',
    region: 'Catalunya',
    postalCode: '08000', // TODO
    country: 'ES',
  },

  /** Coordenades del portal (Google Maps → clic dret → copiar). */
  geo: { lat: 41.3874, lng: 2.1686 }, // TODO
  mapsUrl: 'https://maps.google.com/?q=41.3874,2.1686', // TODO: URL de la fitxa de Google Business Profile
  // TODO: quan hi hagi fitxa, substituir per l'URL d'inserció de la fitxa (Google Maps → Compartir → Insereix un mapa).
  mapsEmbed: 'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s41.3874,2.1686!6i16!3m1!1sca!5m1!1sca',

  /** Horari en format schema.org (OpeningHoursSpecification). Text llegible: t.site.hours. */
  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '22:00' },
    { days: ['Saturday'], opens: '09:00', closes: '14:00' },
  ],

  /** Zones a les quals es dona servei (SEO local: areaServed). */
  areaServed: ['Barcelona', "L'Hospitalet de Llobregat", 'Sant Cugat del Vallès', 'Badalona', 'Esplugues de Llobregat'],

  social: {
    instagram: 'https://www.instagram.com/eleva', // TODO
    linkedin: 'https://www.linkedin.com/company/eleva', // TODO
    youtube: '', // buit = no es mostra
    tiktok: '',
  },

  /**
   * On s'envien els formularis. Mentre no hi hagi backend, es queda en blanc
   * i el formulari obre el client de correu (mailto) com a alternativa.
   */
  forms: {
    visitEndpoint: '', // TODO: endpoint (Formspree, Netlify Forms, API pròpia…)
    contactEndpoint: '', // TODO
  },
} as const;

export type Site = typeof SITE;

export const telHref = `tel:${SITE.contact.phone.replace(/\s+/g, '')}`;
export const mailHref = `mailto:${SITE.contact.email}`;
export const whatsappHref = `https://wa.me/${SITE.contact.whatsapp}`;
export const fullAddress = `${SITE.address.street}, ${SITE.address.postalCode} ${SITE.address.locality}`;
