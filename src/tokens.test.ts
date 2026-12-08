import { describe, expect, it } from 'vitest';
import { brand, contrastPairs, themes, type ThemeName } from './tokens';
import { contrast } from './contrast';
import { renderTokensCss } from './css';

describe('brand palette', () => {
  it('matches the approved Pacific palette exactly', () => {
    expect(brand).toEqual({
      pacificMidnight: '#111D2B',
      deepOcean: '#20343F',
      pacificMint: '#79C9B4',
      oceanTeal: '#329783',
      seaFoam: '#E9F2F4',
    });
  });
});

describe.each(['dark', 'light'] as ThemeName[])('%s theme contrast', (theme) => {
  it.each(contrastPairs)('%s on %s ≥ %s:1', (fg, bg, min) => {
    const ratio = contrast(themes[theme][fg], themes[theme][bg]);
    expect(ratio, `${theme}: ${fg} ${themes[theme][fg]} on ${bg} ${themes[theme][bg]} = ${ratio.toFixed(2)}`).toBeGreaterThanOrEqual(min);
  });
});

describe('generated CSS', () => {
  const css = renderTokensCss();
  it('defines every semantic role for both themes', () => {
    for (const role of Object.keys(themes.dark)) {
      const name = `--pj-${role.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`;
      expect(css.split(`${name}:`).length - 1).toBeGreaterThanOrEqual(3);
    }
  });
  it('honours an explicit light theme and the OS preference', () => {
    expect(css).toContain(':root[data-theme="light"]');
    expect(css).toContain('@media (prefers-color-scheme: light)');
  });
});
