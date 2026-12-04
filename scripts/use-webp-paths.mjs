/**
 * Rewrites image paths in src/ from .png/.jpg (with optional ?v=N cache buster)
 * to the .webp file in public/images when one exists.
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = `${dir}/${name}`;
    return statSync(full).isDirectory() ? walk(full) : [full];
  });

const webps = new Set(
  walk('public/images')
    .filter((f) => f.endsWith('.webp'))
    .map((f) => f.slice('public'.length)),
);

let count = 0;
for (const file of walk('src').filter((f) => /\.(jsx?|css)$/.test(f))) {
  const src = readFileSync(file, 'utf8');
  const next = src.replace(/(\/images\/[\w/-]+)\.(?:png|jpe?g)(?:\?v=\d+)?/g, (match, stem) => {
    const webp = `${stem}.webp`;
    if (!webps.has(webp)) return match;
    count += 1;
    return webp;
  });
  if (next !== src) writeFileSync(file, next);
}
console.log(`Rewrote ${count} image paths`);
