// Kaynak fotoğraflardan (assets-src/images) public/img altına AVIF + WebP üretir.
// Çalıştırma: npm run images
import sharp from 'sharp';
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'assets-src/images';
const OUT = 'public/img';
const WIDTHS = [320, 480, 640, 960];

await mkdir(OUT, { recursive: true });
const manifest = {};
for (const file of (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f))) {
  const name = path.parse(file).name;
  const img = sharp(path.join(SRC, file));
  const { width, height } = await img.metadata();
  const widths = WIDTHS.filter((w) => w < width).concat(width);
  for (const w of widths) {
    const r = sharp(path.join(SRC, file)).resize({ width: w });
    await r.clone().avif({ quality: 55 }).toFile(`${OUT}/${name}-${w}.avif`);
    await r.clone().webp({ quality: 74 }).toFile(`${OUT}/${name}-${w}.webp`);
  }
  manifest[name] = { width, height, widths };
}
const { writeFile } = await import('node:fs/promises');
await writeFile('src/lib/image-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
console.log(manifest);
