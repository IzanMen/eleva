/**
 * Arquitectura de la informació. L'ordre i l'etiqueta de cada entrada són
 * decisions de SEO: els textos d'enllaç intern són senyals de rellevància.
 */
import type { IconName } from '@/components/ui/icons';

export interface NavItem {
  href: string;
  label: string;
  /** Etiqueta curta per a la barra de pestanyes mòbil. */
  short: string;
  icon: IconName;
}

export const PRIMARY_NAV: NavItem[] = [
  { href: '/', label: 'Inici', short: 'Inici', icon: 'home' },
  { href: '/serveis/', label: 'Serveis', short: 'Serveis', icon: 'grid' },
  { href: '/metodologia/', label: 'Metodologia', short: 'Mètode', icon: 'pulse' },
  { href: '/equip-i-centre/', label: 'Equip i centre', short: 'Centre', icon: 'team' },
  { href: '/guies/', label: 'Guies', short: 'Guies', icon: 'book' },
  { href: '/contacte/', label: 'Contacte', short: 'Contacte', icon: 'chat' },
];

/** Barra de pestanyes inferior (mòbil): 4 destinacions + reserva. */
export const TAB_NAV: NavItem[] = PRIMARY_NAV.filter((i) =>
  ['/', '/serveis/', '/metodologia/', '/equip-i-centre/'].includes(i.href),
);

export const CTA_NAV = { href: '/primera-visita/', label: 'Primera visita' } as const;

export const LEGAL_NAV = [
  { href: '/avis-legal/', label: 'Avís legal' },
  { href: '/privacitat/', label: 'Privacitat' },
  { href: '/cookies/', label: 'Cookies' },
];

/** Retorna true si `href` és la secció activa per a `pathname`. */
export function isActive(href: string, pathname: string): boolean {
  if (href === '/') return pathname === '/';
  return pathname.startsWith(href);
}
