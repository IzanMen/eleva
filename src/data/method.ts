/** El mètode ELEVA: tres fases que es repeteixen en cicles de 4–6 setmanes. */
import type { IconName } from '@/components/ui/icons';

export const METHOD: { n: string; name: string; title: string; text: string; facts: string[]; icon: IconName }[] = [
  {
    n: '01',
    name: 'Valoració',
    title: 'Mesurem on ets',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.',
    facts: ['90 minuts', 'Força, potència, velocitat i resistència', 'Informe amb prioritats'],
    icon: 'gauge',
  },
  {
    n: '02',
    name: 'Personalització',
    title: 'Dissenyem el teu pla',
    text: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    facts: ['Perioditzat cap a la competició', 'Coordinat entre especialistes', 'Adaptat a la teva agenda'],
    icon: 'layers',
  },
  {
    n: '03',
    name: 'Seguiment',
    title: 'Ajustem cada setmana',
    text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    facts: ['Control diari de recuperació', 'Reavaluació cada 4–6 setmanes', 'Progrés visible en dades'],
    icon: 'loop',
  },
];

/** Passos per començar (procés de client nou). */
export const START_STEPS = [
  { n: '01', title: 'Sol·licita la primera visita', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', time: '2 min' },
  { n: '02', title: 'Et truquem', text: 'Sed do eiusmod tempor incididunt ut labore et dolore.', time: '< 24 h' },
  { n: '03', title: 'Primera valoració', text: 'Ut enim ad minim veniam, quis nostrud exercitation.', time: '90 min' },
  { n: '04', title: 'Comences el teu pla', text: 'Duis aute irure dolor in reprehenderit in voluptate.', time: 'Setmana 1' },
] as const;
