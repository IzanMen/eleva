/**
 * Textos de farciment de la v1 (Lorem), compartits per tots els idiomes.
 * Els diccionaris (ca.ts, es.ts…) els referencien mentre no hi hagi text real:
 * quan arribi, se substitueix la referència pel text a cada diccionari.
 * Per trobar tots els pendents: cerca `PH.` a src/i18n/ui/.
 * Els esborranys reals de les dades són a docs/esborranys-dades.md.
 */
import { lorem } from '@/lib/lorem';

const lead = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';

export const PH = {
  lead,
  leadLong: `${lead} Ut enim ad minim veniam.`,
  leadXl: `${lead} Ut enim ad minim veniam, quis nostrud exercitation.`,
  short: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
  sentence: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  /** Frases curtes per a targetes (principis, valors, passos…). */
  card: [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.',
    'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut.',
    'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
    'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.',
  ],
  paragraphs: [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  ],
  quotes: [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute.',
    'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint.',
  ],

  /* Etiquetes dels gradients i widgets de dades (esportista d'exemple). */
  athlete: { sport: lorem(2), goal: lorem(4, 2), event: lorem(3, 6) },
  phases: [lorem(1, 0), lorem(1, 1), lorem(1, 2), lorem(1, 3)],
  elevationSub: lorem(3, 3).toLowerCase(),
  fv: { exercise: lorem(2, 4), mvt: lorem(2, 2), metrics: [lorem(1, 0), lorem(1, 1), lorem(1, 2)], points: lorem(1, 5).toLowerCase() },
  jump: {
    bands: [lorem(1, 0), lorem(1, 1), lorem(1, 2), lorem(1, 3), lorem(1, 4)],
    bodyWeight: lorem(2, 5),
    metrics: [lorem(1, 0), lorem(2, 1), lorem(1, 3), lorem(2, 4)],
  },
  asymmetry: { zone: lorem(2), value: lorem(1, 4).toLowerCase() },
  readiness: {
    labels: [lorem(1, 0), lorem(1, 1), lorem(2, 2)],
    subs: [lorem(1, 3), lorem(1, 4), lorem(2, 5)],
    verdict: lorem(2, 6),
    verdictValue: lorem(4, 8).toLowerCase(),
  },
  progress: { jump: lorem(2, 0), sprint: lorem(2, 2), oneRm: lorem(3, 4), vo2: lorem(1, 7), asymmetry: lorem(2, 8) },
  rtp: {
    case: lorem(5, 3),
    stages: [
      { name: lorem(2, 0), criterion: lorem(3, 10) },
      { name: lorem(3, 3), criterion: lorem(3, 13) },
      { name: lorem(2, 6), criterion: lorem(3, 16) },
      { name: lorem(3, 9), criterion: lorem(3, 19) },
      { name: lorem(2, 12), criterion: lorem(3, 22) },
      { name: lorem(3, 15), criterion: lorem(3, 25) },
    ],
  },
  variables: [
    [lorem(2, 0), lorem(3, 3), lorem(2, 6)],
    [lorem(2, 5), lorem(3, 8), lorem(2, 11)],
    [lorem(2, 10), lorem(3, 13), lorem(2, 16)],
    [lorem(2, 15), lorem(3, 18)],
    [lorem(2, 20), lorem(3, 23), lorem(2, 26)],
  ],
  equipment: [
    { spec: lorem(3, 4), measures: lorem(4, 16) },
    { spec: lorem(3, 8), measures: lorem(4, 20) },
    { spec: lorem(3, 12), measures: lorem(4, 24) },
    { spec: lorem(3, 16), measures: lorem(4, 28) },
    { spec: lorem(3, 20), measures: lorem(4, 32) },
    { spec: lorem(3, 24), measures: lorem(4, 36) },
  ],
  decisions: Array.from({ length: 5 }, (_, i) => ({ signal: lorem(9 + (i % 3), i * 5), action: lorem(6 + (i % 2) * 2, i * 5 + 13) })),
};
