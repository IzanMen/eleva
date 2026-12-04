/**
 * Descarrega les imatges de banc (Unsplash) de la v1 i les converteix a escala de grisos.
 *
 *   npm run images          → descarrega només les que falten
 *   npm run images -- --force → les torna a descarregar totes
 *
 * Les imatges es desen a src/assets/images perquè Astro les processi en build
 * (AVIF/WebP, srcset responsive, dimensions explícites → zero CLS).
 * Quan hi hagi fotografia pròpia del centre, només cal substituir els fitxers
 * mantenint el mateix nom: cap component s'ha de tocar.
 */
import { mkdir, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const OUT = fileURLToPath(new URL('../src/assets/images/', import.meta.url));
const FORCE = process.argv.includes('--force');

/** nom → [id d'Unsplash, amplada màxima] */
const IMAGES = {
  'hero-sprint': ['1461896836934-ffe607ba8211', 2400],
  'track-aerial': ['1502904550040-7534597429ae', 2000],
  'strength-overhead': ['1541534741688-6078c6bfb5c5', 2000],
  'strength-deadlift': ['1517836357463-d25dfeac3438', 2000],
  'strength-squat': ['1574680096145-d05b474e2155', 2000],
  'physio-hands': ['1519824145371-296894a0daa9', 2000],
  'assessment-screen': ['1666214280557-f1b5022eb634', 2000],
  'rehab-mobility': ['1600881333168-2ef49b341f30', 2000],
  'coach-cable': ['1597452485669-2c7bb5fef90d', 2000],
  'sport-cycling': ['1517649763962-0c623066013b', 2000],
  'sport-swim': ['1530549387789-4c1017266635', 2000],
  'sport-running-group': ['1607962837359-5e7e89f86776', 2000],
  'facility-hall': ['1623874514711-0f321325f318', 2400],
  'facility-bright': ['1540497077202-7c8a3999166f', 2000],
  'facility-dark': ['1571902943202-507ec2618e8f', 2000],
  'facility-dumbbells': ['1534438327276-14e5300c3a48', 2000],
  'team-01': ['1472099645785-5658abf4ff4e', 1200],
  'team-02': ['1438761681033-6461ffad8d80', 1200],
  'team-03': ['1507003211169-0a1dd7228f2d', 1200],
  'team-04': ['1544005313-94ddf0286df2', 1200],
  'team-05': ['1500648767791-00dcc994a43e', 1200],
};

await mkdir(OUT, { recursive: true });

const exists = (p) => access(p).then(() => true, () => false);

for (const [name, [id, width]] of Object.entries(IMAGES)) {
  const file = `${OUT}${name}.jpg`;
  if (!FORCE && (await exists(file))) continue;
  const url = `https://images.unsplash.com/photo-${id}?w=${width}&q=90&fm=jpg`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${name}: ${res.status} ${url}`);
  const input = Buffer.from(await res.arrayBuffer());
  const output = await sharp(input)
    .grayscale()
    .normalise({ lower: 1, upper: 99 })
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer();
  await writeFile(file, output);
  console.log(`✓ ${name}.jpg  (${(output.length / 1024).toFixed(0)} KB)`);
}

await writeFile(
  `${OUT}CREDITS.md`,
  `# Crèdits d'imatges (v1, provisionals)\n\nImatges de [Unsplash](https://unsplash.com/license), convertides a escala de grisos.\n\n${Object.entries(IMAGES)
    .map(([n, [id]]) => `- \`${n}.jpg\` — https://unsplash.com/photos/${id}`)
    .join('\n')}\n`,
);
