/**
 * Genera totes les icones a partir d'un sol SVG (el símbol d'ELEVA):
 * favicon.svg, favicon.ico (32 px), apple-touch-icon (180), PWA 192/512 i maskable.
 *   npm run icons
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const OUT = fileURLToPath(new URL('../public/', import.meta.url));
// Isotip oficial: monograma VA negre dins del cercle verd.
//  - round: cercle sobre transparent (favicon, PWA)
//  - full-bleed: fons negre amb el cercle centrat (apple-touch, maskable)
const C = { x: 1214, y: 800 }; // centre del monograma (coordenades de brand.ts)
const R = 360;
const VA = 'M950 642H1011L1068 884L1222 642H1283L1083 958H1024ZM1137 958L1341 642H1400L1478 958H1420L1361 700L1199 958Z';
const GREEN = '#82af76';

const mark = (size, { bleed = false, scale = 1 } = {}) => {
  // Amb fons, el cercle ocupa `scale` del costat (zona segura de les maskable).
  const half = bleed ? R / scale : R;
  const vb = `${C.x - half} ${C.y - half} ${half * 2} ${half * 2}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${vb}">
  ${bleed ? `<rect x="${C.x - half}" y="${C.y - half}" width="${half * 2}" height="${half * 2}" fill="#000"/>` : ''}
  <circle cx="${C.x}" cy="${C.y}" r="${R}" fill="${GREEN}"/>
  <path d="${VA}" fill="#000"/>
</svg>`;
};

const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

await writeFile(`${OUT}favicon.svg`, mark(32));
await writeFile(`${OUT}apple-touch-icon.png`, await png(mark(180, { bleed: true, scale: 0.78 }), 180));
await writeFile(`${OUT}icon-192.png`, await png(mark(192), 192));
await writeFile(`${OUT}icon-512.png`, await png(mark(512), 512));
await writeFile(`${OUT}icon-maskable-512.png`, await png(mark(512, { bleed: true, scale: 0.62 }), 512));

// favicon.ico = contenidor ICO amb un PNG de 32 px a dins.
const ico32 = await png(mark(32), 32);
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reservat
header.writeUInt16LE(1, 2); // tipus: icona
header.writeUInt16LE(1, 4); // nombre d'imatges
header.writeUInt8(32, 6); // amplada
header.writeUInt8(32, 7); // alçada
header.writeUInt8(0, 8);
header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10); // plans
header.writeUInt16LE(32, 12); // bits per píxel
header.writeUInt32LE(ico32.length, 14);
header.writeUInt32LE(22, 18); // offset
await writeFile(`${OUT}favicon.ico`, Buffer.concat([header, ico32]));

console.log('✓ icones generades a public/');
