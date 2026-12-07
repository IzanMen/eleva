/**
 * Geometria del logotip d'ELEVA, redibuixada en vector a partir dels fitxers
 * de marca (1600 px). Coordenades originals: així es poden revisar contra
 * els PNG sense conversions.
 */
export const BRAND_GREEN = '#82af76';
export const BRAND_BLACK = '#000000';

/** Lletres E-L-E (rectes) */
const E1 = 'M121 642H352V690H179V774H332V821H179V909H358V958H121Z';
const L = 'M403 642H462V909H627V958H403Z';
const E2 = 'M672 642H903V690H731V774H884V821H731V909H909V958H672Z';
/** El monograma "VA": dues diagonals paral·leles que pugen (eleva). */
const V = 'M950 642H1011L1068 884L1222 642H1283L1083 958H1024Z';
const A = 'M1137 958L1341 642H1400L1478 958H1420L1361 700L1199 958Z';

export const WORDMARK = { viewBox: '121 642 1357 316', d: [E1, L, E2, V, A].join('') };
export const MONOGRAM = { viewBox: '950 642 528 316', d: V + A };
/** Monograma dins del cercle, amb les proporcions de l'isotip oficial. */
export const BADGE = { viewBox: '854 440 720 720', cx: 1214, cy: 800, r: 360, d: V + A };
