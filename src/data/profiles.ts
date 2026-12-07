/**
 * Perfils d'esportista. Cada perfil és una intenció de cerca diferent i porta
 * cap al servei que la resol (enllaçat intern orientat a conversió).
 * Textos a t.profiles.items (mateix ordre); el nom del CTA és el del servei.
 */
import type { ImageMetadata } from 'astro';
import compete from '@/assets/images/sport-swim.jpg';
import health from '@/assets/images/sport-running-group.jpg';
import injury from '@/assets/images/physio-hands.jpg';
import youth from '@/assets/images/track-aerial.jpg';

export const PROFILES: { id: string; image: ImageMetadata; service: string }[] = [
  { id: 'competicio', image: compete, service: 'preparacio-fisica' },
  { id: 'popular', image: health, service: 'entrenament-personal' },
  { id: 'lesio', image: injury, service: 'readaptacio-lesions' },
  { id: 'talent', image: youth, service: 'valoracio-rendiment' },
];
