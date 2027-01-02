/**
 * Turns every JPG/PNG in public/images into three WebP sizes, prints its average
 * colour for content/photos.ts, then removes the source copy. Full-resolution originals live in assets/.
 *
 *   public/images/photography/hampi.jpg -> hampi-640.webp, hampi-1080.webp, hampi-1600.webp
 */
import { readdir, unlink } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = 'public/images';
const WIDTHS = [640, 1080, 1600];

const entries = await readdir(ROOT, { recursive: true });

for (const entry of entries.filter((name) => /\.(jpe?g|png)$/i.test(name))) {
  const source = path.join(ROOT, entry);
  const base = source.replace(/\.\w+$/, '');

  for (const width of WIDTHS) {
    const { size } = await sharp(source)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 74 })
      .toFile(`${base}-${width}.webp`);
    console.log(`${base}-${width}.webp  ${Math.round(size / 1024)} KB`);
  }

  const [red, green, blue] = await sharp(source).resize(1, 1).removeAlpha().raw().toBuffer();
  console.log(`${base} tint: #${[red, green, blue].map((value) => value.toString(16).padStart(2, '0')).join('')}`);

  await unlink(source);
}
