import { brand, font, motion, radius, space, text, themes, weight, layout, type ColorRoles } from './tokens';

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

function colorBlock(roles: ColorRoles, indent = '  '): string {
  return Object.entries(roles)
    .map(([k, v]) => `${indent}--pj-${kebab(k)}: ${v};`)
    .join('\n');
}

/** Renders tokens.css. Dark is default; light applies via data-theme or OS preference. */
export function renderTokensCss(): string {
  const statics = [
    ...Object.entries(brand).map(([k, v]) => `--pj-brand-${kebab(k)}: ${v};`),
    ...Object.entries(space).map(([k, v]) => `--pj-space-${k}: ${v};`),
    ...Object.entries(radius).map(([k, v]) => `--pj-radius-${k}: ${v};`),
    ...Object.entries(font).map(([k, v]) => `--pj-font-${k}: ${v};`),
    ...Object.entries(text).flatMap(([k, [size, lh]]) => [`--pj-text-${k}: ${size};`, `--pj-leading-${k}: ${lh};`]),
    ...Object.entries(weight).map(([k, v]) => `--pj-weight-${k}: ${v};`),
    ...Object.entries(motion).map(([k, v]) => `--pj-motion-${k}: ${v};`),
    ...Object.entries(layout).map(([k, v]) => `--pj-layout-${kebab(k)}: ${v};`),
  ]
    .map((l) => `  ${l}`)
    .join('\n');

  return `/* Generated from src/tokens.ts by scripts/build.ts. Do not edit by hand. */
:root {
${statics}
  color-scheme: dark;
${colorBlock(themes.dark)}
}
@media (prefers-color-scheme: light) {
  :root:not([data-theme="dark"]) {
    color-scheme: light;
${colorBlock(themes.light, '    ')}
  }
}
:root[data-theme="light"] {
  color-scheme: light;
${colorBlock(themes.light)}
}
:root[data-theme="dark"] {
  color-scheme: dark;
${colorBlock(themes.dark)}
}
@media (prefers-reduced-motion: reduce) {
  :root { --pj-motion-fast: 0ms; --pj-motion-base: 0ms; --pj-motion-slow: 0ms; }
}
`;
}
