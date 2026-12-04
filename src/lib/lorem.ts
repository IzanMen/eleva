/**
 * Text de farciment per a la v1. Determinista (mateixa entrada → mateix text),
 * així el build és estable. Per trobar tots els marcadors pendents: cerca `lorem(`.
 * Els textos reals d'esborrany són a docs/esborranys-dades.md.
 */
const WORDS =
  'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip commodo'.split(
    ' ',
  );

/** `n` paraules a partir de la posició `from` (cíclic), amb la primera en majúscula. */
export function lorem(n: number, from = 0): string {
  const out = Array.from({ length: n }, (_, i) => WORDS[(from + i) % WORDS.length]).join(' ');
  return out.charAt(0).toUpperCase() + out.slice(1);
}
