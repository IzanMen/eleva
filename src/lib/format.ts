/** Format numèric en català: coma decimal, punt de milers (1.720 N · 41,3 cm). */
const cache = new Map<number, Intl.NumberFormat>();

export function num(value: number, decimals = 0): string {
  let f = cache.get(decimals);
  if (!f) {
    f = new Intl.NumberFormat('ca-ES', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      useGrouping: true,
    });
    cache.set(decimals, f);
  }
  // ca-ES no agrupa els nombres de 4 xifres; ho forcem per coherència visual.
  const out = f.format(value);
  return Math.abs(value) >= 1000 && !/\./.test(out) ? out.replace(/^(-?\d+)(\d{3})/, '$1.$2') : out;
}

export function signed(value: number, decimals = 0, unit = ''): string {
  const s = value > 0 ? '+' : value < 0 ? '−' : '';
  return `${s}${num(Math.abs(value), decimals)}${unit}`;
}

export function formatDate(d: Date): string {
  return new Intl.DateTimeFormat('ca-ES', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
}

export function readingTime(text: string): { words: number; minutes: number } {
  const words = text.trim().split(/\s+/).length;
  return { words, minutes: Math.max(1, Math.round(words / 220)) };
}
