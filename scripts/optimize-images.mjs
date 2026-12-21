// Kaynak fotoğraflardan (assets-src/images) public/img altına AVIF + WebP üretir.
// Çalıştırma: npm run images
import sharp from 'sharp';
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'assets-src/images';
const OUT = 'public/img';
const WIDTHS = [320, 480, 640, 960];
// Ürün görsellerinin alt şeridindeki "AYVACIK'IN DOĞASI" yazısı kırpılır (600×600 → 600×480).
const CROP = {
  product_petek: { left: 0, top: 0, width: 600, height: 480 },
  product_suzme: { left: 0, top: 0, width: 600, height: 480 },
  product_suzme_petek: { left: 0, top: 0, width: 600, height: 480 },
};
const load = (file, name) => {
  const s = sharp(path.join(SRC, file));
  return CROP[name] ? s.extract(CROP[name]) : s;
};

await mkdir(OUT, { recursive: true });
const manifest = {};
for (const file of (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f))) {
  const name = path.parse(file).name;
  const meta = await sharp(path.join(SRC, file)).metadata();
  const width = CROP[name]?.width ?? meta.width;
  const height = CROP[name]?.height ?? meta.height;
  const widths = WIDTHS.filter((w) => w < width).concat(width);
  for (const w of widths) {
    const r = load(file, name).resize({ width: w });
    await r.clone().avif({ quality: 55 }).toFile(`${OUT}/${name}-${w}.avif`);
    await r.clone().webp({ quality: 74 }).toFile(`${OUT}/${name}-${w}.webp`);
  }
  manifest[name] = { width, height, widths };
}
const { writeFile } = await import('node:fs/promises');
await writeFile('src/lib/image-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
// Favicon / apple-touch-icon (logo, beyaz zemin)
await load('logo.jpg', 'logo').extract({ left: 120, top: 20, width: 350, height: 350 }).resize(192).png().toFile('src/app/icon.png');
await load('logo.jpg', 'logo').extract({ left: 120, top: 20, width: 350, height: 350 }).resize(180).png().toFile('src/app/apple-icon.png');
console.log(manifest);
