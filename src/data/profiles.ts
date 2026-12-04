/**
 * Perfils d'esportista. Cada perfil és una intenció de cerca diferent i porta
 * cap al servei que la resol (enllaçat intern orientat a conversió).
 */
import type { ImageMetadata } from 'astro';
import compete from '@/assets/images/sport-swim.jpg';
import health from '@/assets/images/sport-running-group.jpg';
import injury from '@/assets/images/physio-hands.jpg';
import youth from '@/assets/images/track-aerial.jpg';

export interface Profile {
  id: string;
  title: string;
  label: string;
  image: ImageMetadata;
  alt: string;
  needs: string[];
  service: string;
  cta: string;
}

export const PROFILES: Profile[] = [
  {
    id: 'competicio',
    label: 'Competeixo',
    title: 'Tinc una competició i vull arribar-hi al màxim',
    image: compete,
    alt: 'Nedador fent braça papallona en una piscina de competició',
    needs: ['Planificació cap al dia D', 'Força i potència', 'Control de la fatiga'],
    service: 'preparacio-fisica',
    cta: 'Preparació física',
  },
  {
    id: 'popular',
    label: 'Entreno per millorar',
    title: 'Faig esport per salut i vull fer un salt de nivell',
    image: health,
    alt: 'Grup de corredors populars entrenant a l’aire lliure',
    needs: ['Objectius mesurables', 'Prevenció de lesions', 'Tècnica i constància'],
    service: 'entrenament-personal',
    cta: 'Entrenament personal',
  },
  {
    id: 'lesio',
    label: 'Torno d’una lesió',
    title: 'M’he lesionat i vull tornar més fort que abans',
    image: injury,
    alt: 'Fisioterapeuta tractant l’espatlla d’un esportista',
    needs: ['Readaptació per fases', 'Criteris objectius', 'Coordinació amb el fisio'],
    service: 'readaptacio-lesions',
    cta: 'Readaptació de lesions',
  },
  {
    id: 'talent',
    label: 'Vull saber on soc',
    title: 'Vull conèixer el meu punt de partida amb dades',
    image: youth,
    alt: 'Atletes en una pista d’atletisme vistos des de dalt',
    needs: ['Proves de rendiment', 'Comparativa amb referències', 'Informe amb prioritats'],
    service: 'valoracio-rendiment',
    cta: 'Valoració i proves',
  },
];
