/**
 * Genera totes les icones a partir d'un sol SVG (el símbol d'ELEVA):
 * favicon.svg, favicon.ico (32 px), apple-touch-icon (180), PWA 192/512 i maskable.
 *   npm run icons
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const OUT = fileURLToPath(new URL('../public/', import.meta.url));
const INK = '#1d1d1f';

const mark = (size, { pad = 0, radius = 0.28 } = {}) => {
  const s = 32;
  const inner = s - pad * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${s} ${s}">
  <rect width="${s}" height="${s}" rx="${radius * s}" fill="${INK}"/>
  <g transform="translate(${pad} ${pad}) scale(${inner / s})">
    <path d="M6.5 23.5 11 19.5l3 1.75 4.75-7 3 1.5 3.75-6.25" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="25.5" cy="9.5" r="2.4" fill="#fff"/>
  </g>
</svg>`;
};

const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

await writeFile(`${OUT}favicon.svg`, mark(32));
await writeFile(`${OUT}apple-touch-icon.png`, await png(mark(180, { radius: 0 }), 180));
await writeFile(`${OUT}icon-192.png`, await png(mark(192), 192));
await writeFile(`${OUT}icon-512.png`, await png(mark(512), 512));
await writeFile(`${OUT}icon-maskable-512.png`, await png(mark(512, { pad: 6, radius: 0 }), 512));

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
