/**
 * One-off image optimizer: converts every PNG/JPG in public/images larger than
 * MIN_BYTES to a resized WebP next to the original, then prints the intrinsic
 * size of each result so width/height attributes can be set in components.
 *
 * Usage: node scripts/optimize-images.mjs [--delete-originals]
 */
import { readdirSync, statSync, unlinkSync } from 'node:fs';
import { join, extname, basename, dirname, relative } from 'node:path';
import sharp from 'sharp';

const ROOT = 'public/images';
const MIN_BYTES = 100 * 1024;
const deleteOriginals = process.argv.includes('--delete-originals');

// Max width per folder. Team photos render small; hero art renders up to ~800 CSS px (x2 for retina).
const maxWidthFor = (file) => (file.includes('/members/') ? 800 : 1600);

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name).replaceAll('\\', '/');
    return statSync(full).isDirectory() ? walk(full) : [full];
  });

let before = 0;
let after = 0;
for (const file of walk(ROOT)) {
  const ext = extname(file).toLowerCase();
  if (!['.png', '.jpg', '.jpeg'].includes(ext)) continue;
  const size = statSync(file).size;
  if (size < MIN_BYTES) continue;

  const out = join(dirname(file), `${basename(file, ext)}.webp`).replaceAll('\\', '/');
  const info = await sharp(file)
    .resize({ width: maxWidthFor(file), withoutEnlargement: true })
    .webp({ quality: 80, alphaQuality: 90, effort: 6 })
    .toFile(out);

  before += size;
  after += info.size;
  console.log(
    `${relative(ROOT, file)} ${(size / 1024).toFixed(0)}KB -> ${relative(ROOT, out)} ${(info.size / 1024).toFixed(0)}KB ${info.width}x${info.height}`,
  );
  if (deleteOriginals) unlinkSync(file);
}
console.log(`Total ${(before / 1024 / 1024).toFixed(1)}MB -> ${(after / 1024 / 1024).toFixed(1)}MB`);
