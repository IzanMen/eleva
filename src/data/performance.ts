/**
 * Dades de rendiment d'ELEVA (v1 · il·lustratives).
 *
 * Tots els widgets del web expliquen la història d'UN mateix esportista
 * d'exemple, i totes les xifres derivades (1RM estimat, alçada de salt, RSI,
 * asimetria…) es CALCULEN aquí a partir de dades brutes amb les fórmules reals
 * que s'utilitzen al centre. Així el web és coherent fins a l'últim decimal:
 * si canvia una mesura, canvien totes les que en depenen.
 */

import { lorem } from '@/lib/lorem';

const G = 9.81;

/* ---------------------------------------------------------------------------
   Esportista d'exemple
   --------------------------------------------------------------------------- */
export const ATHLETE = {
  code: 'ELV-0427',
  sport: lorem(2),
  goal: lorem(4, 2),
  event: lorem(3, 6),
  bodyMass: 68, // kg
  week: 10,
  totalWeeks: 16,
  daysToCompetition: 42,
} as const;

/* ---------------------------------------------------------------------------
   Macrocicle: 16 setmanes fins al dia D
   Índex de rendiment (base 100 a la valoració inicial). Les setmanes de
   descàrrega (4, 8, 13) baixen lleugerament: així es construeix un pic.
   --------------------------------------------------------------------------- */
export const MACROCYCLE = {
  phases: [
    { name: lorem(1, 0), from: 1, to: 5 },
    { name: lorem(1, 1), from: 6, to: 10 },
    { name: lorem(1, 2), from: 11, to: 14 },
    { name: lorem(1, 3), from: 15, to: 16 },
  ],
  index: [100, 101.2, 102.8, 101.9, 104.0, 105.6, 107.1, 106.3, 108.9, 110.4, 111.8, 113.0, 112.1, 114.6, 116.2, 117.8],
  deloads: [4, 8, 13],
  assessments: [1, 5, 9, 14],
} as const;

export const currentPhase = MACROCYCLE.phases.find((p) => ATHLETE.week >= p.from && ATHLETE.week <= p.to)!;

/* ---------------------------------------------------------------------------
   Perfil força–velocitat (sentadeta, encoder lineal)
   Regressió lineal càrrega → velocitat mitjana propulsiva (VMP).
   1RM estimat = càrrega on la recta talla la velocitat mínima (MVT).
   --------------------------------------------------------------------------- */
export const FV = {
  exercise: lorem(2, 4),
  mvt: 0.3, // m/s, velocitat mínima a l'1RM en sentadeta
  points: [
    { load: 40, v: 1.22 },
    { load: 60, v: 1.03 },
    { load: 80, v: 0.87 },
    { load: 100, v: 0.68 },
    { load: 120, v: 0.53 },
    { load: 140, v: 0.34 },
  ],
};

function linreg(xs: number[], ys: number[]) {
  const n = xs.length;
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  let num = 0;
  let den = 0;
  for (let i = 0; i < n; i++) {
    num += (xs[i] - mx) * (ys[i] - my);
    den += (xs[i] - mx) ** 2;
  }
  const slope = num / den;
  const intercept = my - slope * mx;
  const ssTot = ys.reduce((a, y) => a + (y - my) ** 2, 0);
  const ssRes = ys.reduce((a, y, i) => a + (y - (intercept + slope * xs[i])) ** 2, 0);
  return { slope, intercept, r2: 1 - ssRes / ssTot };
}

const fvFit = linreg(
  FV.points.map((p) => p.load),
  FV.points.map((p) => p.v),
);

export const fvProfile = {
  ...fvFit,
  v0: fvFit.intercept, // velocitat teòrica sense càrrega
  l0: -fvFit.intercept / fvFit.slope, // càrrega teòrica a velocitat 0
  oneRm: (FV.mvt - fvFit.intercept) / fvFit.slope,
  /** Potència màxima: al punt mig de la recta (L0/2, V0/2). */
  pmax: (-fvFit.intercept / fvFit.slope / 2) * G * (fvFit.intercept / 2),
};

/* ---------------------------------------------------------------------------
   Salt amb contramoviment (CMJ) · plataforma de força
   Corba força–temps reconstruïda a partir de punts clau (múltiples del pes
   corporal) amb interpolació cosinus, mostrejada a 200 Hz.
   --------------------------------------------------------------------------- */
const BW = ATHLETE.bodyMass * G;

const CMJ_KEYS: [t: number, bw: number][] = [
  [0, 1], [0.32, 1], [0.42, 0.84], [0.52, 0.44], [0.6, 0.6], [0.7, 1.68], [0.78, 2.34],
  [0.84, 2.27], [0.9, 2.55], [0.95, 1.85], [0.98, 0], [1.56, 0], [1.585, 4.7], [1.625, 2.1],
  [1.69, 1.45], [1.78, 0.86], [1.9, 1.08], [2.0, 1], [2.2, 1],
];

const CMJ_ONSET = 0.32; // inici del moviment
const CMJ_TAKEOFF = 0.98;
const CMJ_LANDING = 1.56;

function cosineInterp(keys: [number, number][], t: number): number {
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, y0] = keys[i];
    const [t1, y1] = keys[i + 1];
    if (t >= t0 && t <= t1) {
      const mu = (1 - Math.cos(((t - t0) / (t1 - t0)) * Math.PI)) / 2;
      return y0 * (1 - mu) + y1 * mu;
    }
  }
  return keys[keys.length - 1][1];
}

export const cmjTrace = Array.from({ length: Math.round(2.2 * 200) + 1 }, (_, i) => {
  const t = i / 200;
  // Microvariació fisiològica en bipedestació (no soroll aleatori: determinista).
  const sway = t < CMJ_ONSET || t > 1.95 ? Math.sin(t * 37) * 0.012 + Math.sin(t * 91) * 0.006 : 0;
  return { t, f: Math.max(0, (cosineInterp(CMJ_KEYS, t) + sway) * BW) };
});

const flightTime = CMJ_LANDING - CMJ_TAKEOFF;
const jumpHeight = (G * flightTime ** 2) / 8; // m
const propulsive = cmjTrace.filter((p) => p.t > 0.62 && p.t < CMJ_TAKEOFF);

export const cmj = {
  bodyWeightN: BW,
  flightTime,
  heightCm: jumpHeight * 100,
  peakForce: Math.max(...propulsive.map((p) => p.f)),
  landingPeak: Math.max(...cmjTrace.filter((p) => p.t > CMJ_LANDING).map((p) => p.f)),
  /** RSI modificat = alçada (m) / temps fins a l'enlairament (s). */
  rsiMod: jumpHeight / (CMJ_TAKEOFF - CMJ_ONSET),
  timeToTakeoff: CMJ_TAKEOFF - CMJ_ONSET,
  phases: { onset: CMJ_ONSET, takeoff: CMJ_TAKEOFF, landing: CMJ_LANDING },
};

/* ---------------------------------------------------------------------------
   Asimetria propulsiva (impuls per cama, % del total)
   --------------------------------------------------------------------------- */
export const ASYMMETRY = { left: 49.0, right: 51.0, threshold: 10 };
export const asymmetryIndex =
  ((Math.max(ASYMMETRY.left, ASYMMETRY.right) - Math.min(ASYMMETRY.left, ASYMMETRY.right)) /
    Math.max(ASYMMETRY.left, ASYMMETRY.right)) *
  100;

/* ---------------------------------------------------------------------------
   Estat de recuperació del dia (anells)
   --------------------------------------------------------------------------- */
export const READINESS = {
  recovery: 86, // %
  hrv: 74, // rMSSD, ms
  hrvBaseline: 68,
  sleepMinutes: 7 * 60 + 42,
  sleepTarget: 8 * 60,
  acwr: 1.12, // ràtio càrrega aguda:crònica
  acwrSweetSpot: [0.8, 1.3] as const,
};

/* ---------------------------------------------------------------------------
   Progrés: valoració inicial (S1) vs reavaluació (S9)
   --------------------------------------------------------------------------- */
export const PROGRESS = [
  { key: 'jump', label: lorem(2, 0), unit: 'cm', before: 38.4, after: cmj.heightCm, decimals: 1, better: 'higher' },
  { key: 'sprint', label: lorem(2, 2), unit: 's', before: 4.21, after: 4.07, decimals: 2, better: 'lower' },
  { key: 'oneRm', label: lorem(3, 4), unit: 'kg', before: 128, after: fvProfile.oneRm, decimals: 0, better: 'higher' },
  { key: 'vo2', label: lorem(1, 7), unit: 'ml/kg/min', before: 54.6, after: 57.9, decimals: 1, better: 'higher' },
  { key: 'asymmetry', label: lorem(2, 8), unit: '%', before: 9.6, after: asymmetryIndex, decimals: 1, better: 'lower' },
] as const;

/* ---------------------------------------------------------------------------
   Readaptació: retorn a l'esport per criteris (no per dates)
   --------------------------------------------------------------------------- */
export const RETURN_TO_PLAY = {
  case: lorem(5, 3),
  week: 22,
  stages: [
    { name: lorem(2, 0), criterion: lorem(3, 10), value: '1/10', status: 'done' },
    { name: lorem(3, 3), criterion: lorem(3, 13), value: '135°', status: 'done' },
    { name: lorem(2, 6), criterion: lorem(3, 16), value: '91 %', status: 'done' },
    { name: lorem(3, 9), criterion: lorem(3, 19), value: '7,8 %', status: 'done' },
    { name: lorem(2, 12), criterion: lorem(3, 22), value: 'En curs', status: 'current' },
    { name: lorem(3, 15), criterion: lorem(3, 25), value: 'Pendent', status: 'next' },
  ],
} as const;

/* ---------------------------------------------------------------------------
   Variables analitzades a la valoració (metodologia)
   --------------------------------------------------------------------------- */
export const VARIABLES = [
  { group: 'Força', items: [lorem(2, 0), lorem(3, 3), lorem(2, 6)] },
  { group: 'Potència', items: [lorem(2, 5), lorem(3, 8), lorem(2, 11)] },
  { group: 'Velocitat', items: [lorem(2, 10), lorem(3, 13), lorem(2, 16)] },
  { group: 'Resistència', items: [lorem(2, 15), lorem(3, 18)] },
  { group: 'Salut', items: [lorem(2, 20), lorem(3, 23), lorem(2, 26)] },
] as const;

export const VARIABLE_COUNT = VARIABLES.reduce((a, g) => a + g.items.length, 0);

/* ---------------------------------------------------------------------------
   Tecnologia del centre
   --------------------------------------------------------------------------- */
export const EQUIPMENT = [
  { name: 'Plataformes de força dobles', spec: lorem(3, 4), measures: lorem(4, 16), icon: 'layers' },
  { name: 'Encoder lineal', spec: lorem(3, 8), measures: lorem(4, 20), icon: 'gauge' },
  { name: 'Cèl·lules fotoelèctriques', spec: lorem(3, 12), measures: lorem(4, 24), icon: 'stopwatch' },
  { name: 'Analitzador de gasos', spec: lorem(3, 16), measures: lorem(4, 28), icon: 'pulse' },
  { name: 'Dinamometria isomètrica', spec: lorem(3, 20), measures: lorem(4, 32), icon: 'barbell' },
  { name: 'Monitor de VFC', spec: lorem(3, 24), measures: lorem(4, 36), icon: 'heart' },
] as const;
