/**
 * Builds dist/: tokens.css (generated), components.css + shell.css (copied),
 * pajarito.css (bundle), tokens.json, and brand/ (synced from pajarito-brand-kit
 * after verifying its checksums).
 */
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderTokensCss } from '../src/css';
import * as tokens from '../src/tokens';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
mkdirSync(join(dist, 'brand'), { recursive: true });

const tokensCss = renderTokensCss();
const components = readFileSync(join(root, 'src/components.css'), 'utf8');
const shell = readFileSync(join(root, 'src/shell.css'), 'utf8');
const glass = readFileSync(join(root, 'src/glass.css'), 'utf8');
writeFileSync(join(dist, 'tokens.css'), tokensCss);
writeFileSync(join(dist, 'components.css'), components);
writeFileSync(join(dist, 'shell.css'), shell);
writeFileSync(join(dist, 'glass.css'), glass);
writeFileSync(join(dist, 'pajarito.css'), `${tokensCss}\n${components}\n${shell}\n${glass}`);
writeFileSync(
  join(dist, 'tokens.json'),
  JSON.stringify({ brand: tokens.brand, themes: tokens.themes, space: tokens.space, radius: tokens.radius, font: tokens.font, text: tokens.text, motion: tokens.motion, breakpoints: tokens.breakpoints }, null, 2),
);

// Brand assets: copy only checksum-verified files from the brand kit.
const brandKit = resolve(process.env.PAJARITO_BRAND_KIT ?? join(root, '../pajarito-brand-kit'));
const manifest = join(brandKit, 'CHECKSUMS.sha256');
if (!existsSync(manifest)) {
  console.error(`Brand kit not found at ${brandKit}. Set PAJARITO_BRAND_KIT.`);
  process.exit(1);
}
const wanted = /assets\/svg\/(isotype-(primary|light|inverse|monochrome)-transparent|logo-(primary|light)-transparent|app-icon-(primary|light)-background)\.svg$|assets\/png\/app-icon-primary-background\.png$/;
let copied = 0;
for (const line of readFileSync(manifest, 'utf8').trim().split('\n')) {
  const [hash, rel] = line.split(/\s+/) as [string, string];
  if (!wanted.test(rel)) continue;
  const src = join(brandKit, rel);
  const actual = createHash('sha256').update(readFileSync(src)).digest('hex');
  if (actual !== hash) throw new Error(`Checksum mismatch for ${rel}`);
  copyFileSync(src, join(dist, 'brand', rel.split('/').pop()!));
  copied++;
}
console.log(`dist/ built: tokens, components, shell, bundle, ${copied} brand assets`);
