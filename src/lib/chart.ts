/**
 * Utilitats mínimes de gràfics. Tot es calcula en build i surt com a SVG
 * estàtic: cap llibreria de gràfics, cap byte de JavaScript al navegador.
 */

export const scale =
  (d0: number, d1: number, r0: number, r1: number) =>
  (v: number): number =>
    r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);

const r = (n: number) => Math.round(n * 100) / 100;

/** Polilínia recta. */
export function linePath(pts: [number, number][]): string {
  return pts.map(([x, y], i) => `${i ? 'L' : 'M'}${r(x)} ${r(y)}`).join('');
}

/**
 * Corba suau que passa exactament pels punts (Catmull-Rom → Bézier).
 * `tension` 0 = recta, 1 = molt arrodonida.
 */
export function smoothPath(pts: [number, number][], tension = 0.5): string {
  if (pts.length < 3) return linePath(pts);
  let d = `M${r(pts[0][0])} ${r(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const t = tension / 3;
    const c1x = p1[0] + (p2[0] - p0[0]) * t;
    const c1y = p1[1] + (p2[1] - p0[1]) * t;
    const c2x = p2[0] - (p3[0] - p1[0]) * t;
    const c2y = p2[1] - (p3[1] - p1[1]) * t;
    d += `C${r(c1x)} ${r(c1y)} ${r(c2x)} ${r(c2y)} ${r(p2[0])} ${r(p2[1])}`;
  }
  return d;
}

/** Tanca una línia cap a la base per obtenir una àrea. */
export function areaPath(line: string, x0: number, x1: number, base: number): string {
  return `${line}L${r(x1)} ${r(base)}L${r(x0)} ${r(base)}Z`;
}

/** Arc d'anell (per a gràfics circulars). Angles en graus, 0 = a dalt. */
export function arcPath(cx: number, cy: number, radius: number, startDeg: number, endDeg: number): string {
  const rad = (d: number) => ((d - 90) * Math.PI) / 180;
  const sx = cx + radius * Math.cos(rad(startDeg));
  const sy = cy + radius * Math.sin(rad(startDeg));
  const ex = cx + radius * Math.cos(rad(endDeg));
  const ey = cy + radius * Math.sin(rad(endDeg));
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M${r(sx)} ${r(sy)}A${radius} ${radius} 0 ${large} 1 ${r(ex)} ${r(ey)}`;
}

/** Reducció de punts per a sèries llargues (manté la forma, menys bytes). */
export function decimate<T>(arr: T[], every: number): T[] {
  return arr.filter((_, i) => i % every === 0 || i === arr.length - 1);
}
