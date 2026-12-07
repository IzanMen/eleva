/**
 * Format numèric i de dates segons l'idioma (ca/es: coma decimal, punt de milers:
 * 1.720 N · 41,3 cm). Es fa servir a través de useI18n(Astro).fmt.
 */
import { LOCALE_META, type Locale } from '@/i18n/config';

const cache = new Map<string, Intl.NumberFormat>();

export function createFormat(locale: Locale) {
  const intl = LOCALE_META[locale].intl;

  function num(value: number, decimals = 0): string {
    const key = `${intl}:${decimals}`;
    let f = cache.get(key);
    if (!f) {
      f = new Intl.NumberFormat(intl, { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: true });
      cache.set(key, f);
    }
    const out = f.format(value);
    // ca-ES i es-ES no agrupen els nombres de 4 xifres; ho forcem per coherència visual.
    const group = f.formatToParts(10000).find((p) => p.type === 'group')?.value ?? '.';
    return Math.abs(value) >= 1000 && !out.includes(group) ? out.replace(/^(-?\d+)(\d{3})/, `$1${group}$2`) : out;
  }

  function signed(value: number, decimals = 0, unit = ''): string {
    const s = value > 0 ? '+' : value < 0 ? '−' : '';
    return `${s}${num(Math.abs(value), decimals)}${unit}`;
  }

  const dateFmt = new Intl.DateTimeFormat(intl, { day: 'numeric', month: 'long', year: 'numeric' });
  const date = (d: Date) => dateFmt.format(d);

  return { num, signed, date };
}

export type Format = ReturnType<typeof createFormat>;

export function readingTime(text: string): { words: number; minutes: number } {
  const words = text.trim().split(/\s+/).length;
  return { words, minutes: Math.max(1, Math.round(words / 220)) };
}
