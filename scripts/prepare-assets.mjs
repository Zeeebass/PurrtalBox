import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const assetRoot = path.join(root, 'assets');
const assignments = {
  1: 'backgrounds/dormant-courtyard', 2: 'characters/yuumi/yuumi-welcome',
  3: 'backgrounds/portal-hub', 4: 'characters/yuumi/yuumi-surprised',
  5: 'backgrounds/yuumi-library', 6: 'characters/yuumi/yuumi-curious',
  7: 'backgrounds/morgana-veiled', 8: 'characters/yuumi/yuumi-content',
  9: 'backgrounds/lux-temple', 10: 'characters/morgana/morgana-welcome',
  11: 'backgrounds/morgana-restored', 12: 'characters/morgana/morgana-reveal',
  13: 'backgrounds/lux-restored', 14: 'characters/morgana/morgana-guide',
  15: 'backgrounds/zilean-observatory', 16: 'characters/morgana/morgana-magic',
  17: 'backgrounds/epilogue-terrace', 18: 'characters/lux/lux-welcome',
  19: 'characters/lux/lux-guide', 25: 'characters/zilean/zilean-welcome',
  end: 'backgrounds/yuumi-end-card'
};
const manifest = [];
for (const [number, semantic] of Object.entries(assignments)) {
  const isEndingCard = number === 'end';
  const original = isEndingCard ? 'yuumi-end-card.png' : `ChatGPT Image Sep 20, 2026, 06_30_58 PM (${number}).png`;
  const suppliedOn = isEndingCard ? '2026-09-24' : '2026-09-20';
  const source = isEndingCard ? path.resolve(assetRoot, `${semantic}.png`) : path.resolve(assetRoot, original);
  const target = path.resolve(assetRoot, `${semantic}.png`);
  if (!source.startsWith(assetRoot + path.sep) || !target.startsWith(assetRoot + path.sep)) throw Error('Asset path outside workspace');
  await fs.mkdir(path.dirname(target), { recursive: true });
  try {
    await fs.access(target);
  } catch {
    await fs.rename(source, target);
  }
  const output = path.join(root, 'public/assets', `${semantic}.webp`);
  await fs.mkdir(path.dirname(output), { recursive: true });
  await sharp(target).resize({ width: semantic.startsWith('characters') ? 900 : 1672, withoutEnlargement: true })
    .webp({ quality: 86, alphaQuality: 100 }).toFile(output);
  await fs.writeFile(`${output}.json`, JSON.stringify({ prompt: `Origin: user-supplied artwork, ${original}, ${suppliedOn}. Source: assets/${semantic}.png. Renamed and encoded as WebP; composition unchanged. Original generation prompt was not supplied.` }, null, 2) + '\n');
  manifest.push({ original, source: `assets/${semantic}.png`, web: `/assets/${semantic}.webp`, origin: `User-supplied artwork, ${suppliedOn}; renamed and encoded as WebP, composition unchanged.` });
}
await fs.writeFile(path.join(assetRoot, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`Prepared ${manifest.length} assets; originals organized under assets/, web copies under public/assets/.`);
