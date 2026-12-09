/**
 * pajarito Pacific design tokens — the single source of truth.
 * `scripts/build.ts` generates `dist/tokens.css` from this file; React Native
 * consumes the same object directly.
 */

/** Approved brand palette. Never edit these values (see pajarito-brand-kit). */
export const brand = {
  pacificMidnight: '#111D2B',
  deepOcean: '#20343F',
  pacificMint: '#79C9B4',
  oceanTeal: '#329783',
  seaFoam: '#E9F2F4',
} as const;

export type ThemeName = 'dark' | 'light';

/** Semantic color roles. Components reference these, never raw hex values. */
export interface ColorRoles {
  bg: string;
  surface: string;
  surfaceRaised: string;
  surfaceSunken: string;
  surfaceAccent: string;
  border: string;
  borderStrong: string;
  text: string;
  textMuted: string;
  textSubtle: string;
  accent: string;
  accentHover: string;
  onAccent: string;
  accentText: string;
  brandMark: string;
  focus: string;
  warning: string;
  warningSurface: string;
  danger: string;
  dangerSurface: string;
  success: string;
  successSurface: string;
  info: string;
  infoSurface: string;
  overlay: string;
  /** Liquid Glass chrome: translucent fills (chrome only), solid fallback and edges. */
  glass: string;
  glassStrong: string;
  glassSolid: string;
  glassEdge: string;
  glassHi: string;
  /** Near-opaque content card fill. */
  card: string;
  shadow: string;
  /** Ambient background mesh colors. */
  meshA: string;
  meshB: string;
  meshC: string;
  /** Property-type hues (text and icon on surfaces). */
  tApartment: string;
  tHouse: string;
  tLand: string;
  tOffice: string;
  tCommercial: string;
  tBuilding: string;
}

export const themes: Record<ThemeName, ColorRoles> = {
  // Azul (Liquid Glass). Dark is the default theme.
  dark: {
    bg: '#060D1A',
    surface: '#0D1729',
    surfaceRaised: '#1A2A48',
    surfaceSunken: '#0A1322',
    surfaceAccent: '#17294A',
    border: 'rgba(234, 240, 250, 0.10)',
    borderStrong: '#5C7196',
    text: '#EAF0FA',
    textMuted: '#AAB9D1',
    textSubtle: '#8696B2',
    accent: '#82B4FF',
    accentHover: '#A3C8FF',
    onAccent: '#06142B',
    accentText: '#82B4FF',
    brandMark: '#82B4FF',
    focus: '#82B4FF',
    warning: '#F4C46B',
    warningSurface: '#33291A',
    danger: '#FF9A8A',
    dangerSurface: '#3A1F27',
    success: '#62D9A2',
    successSurface: '#123A33',
    info: '#6FD6E8',
    infoSurface: '#0F3140',
    overlay: 'rgba(0, 0, 0, 0.5)',
    glass: 'rgba(14, 26, 48, 0.55)',
    glassStrong: 'rgba(9, 18, 36, 0.74)',
    glassSolid: '#101C33',
    glassEdge: 'rgba(255, 255, 255, 0.14)',
    glassHi: 'rgba(255, 255, 255, 0.12)',
    card: 'rgba(13, 23, 41, 0.86)',
    shadow: '0 1px 0 rgba(255, 255, 255, 0.04) inset, 0 18px 40px -24px rgba(0, 0, 0, 0.7)',
    meshA: 'rgba(70, 130, 255, 0.26)',
    meshB: 'rgba(20, 52, 125, 0.55)',
    meshC: 'rgba(130, 180, 255, 0.10)',
    tApartment: '#82B4FF',
    tHouse: '#F2B56B',
    tLand: '#B4DC78',
    tOffice: '#6FD6E8',
    tCommercial: '#FF9A8A',
    tBuilding: '#C4B0FF',
  },
  light: {
    bg: '#EDF2F9',
    surface: '#FFFFFF',
    surfaceRaised: '#F4F7FC',
    surfaceSunken: '#F4F7FC',
    surfaceAccent: '#DFE9F9',
    border: 'rgba(11, 22, 40, 0.10)',
    borderStrong: '#74869F',
    text: '#0B1628',
    textMuted: '#3A4A63',
    textSubtle: '#56657D',
    accent: '#184EA6',
    accentHover: '#123F8A',
    onAccent: '#FFFFFF',
    accentText: '#1D5BC0',
    brandMark: '#1D5BC0',
    focus: '#1D5BC0',
    warning: '#8A5A00',
    warningSurface: '#FBF0D9',
    danger: '#B3261E',
    dangerSurface: '#FBEAE8',
    success: '#0A7356',
    successSurface: '#DFF3EC',
    info: '#0B6A80',
    infoSurface: '#DFF1F6',
    overlay: 'rgba(11, 22, 40, 0.42)',
    glass: 'rgba(255, 255, 255, 0.52)',
    glassStrong: 'rgba(255, 255, 255, 0.74)',
    glassSolid: '#FFFFFF',
    glassEdge: 'rgba(255, 255, 255, 0.75)',
    glassHi: 'rgba(255, 255, 255, 0.90)',
    card: 'rgba(255, 255, 255, 0.88)',
    shadow: '0 1px 0 rgba(255, 255, 255, 0.8) inset, 0 18px 40px -26px rgba(15, 40, 90, 0.35)',
    meshA: 'rgba(110, 165, 255, 0.40)',
    meshB: 'rgba(150, 200, 245, 0.36)',
    meshC: 'rgba(24, 78, 166, 0.12)',
    tApartment: '#1D5BC0',
    tHouse: '#94560A',
    tLand: '#4C6B12',
    tOffice: '#0B6A80',
    tCommercial: '#B0381F',
    tBuilding: '#5A3FB8',
  },
};

/** Text/background pairs that must meet WCAG 2.2 AA. Checked by tests. */
export const contrastPairs: Array<[keyof ColorRoles, keyof ColorRoles, number]> = [
  ['text', 'bg', 4.5],
  ['text', 'surface', 4.5],
  ['text', 'surfaceRaised', 4.5],
  ['text', 'surfaceSunken', 4.5],
  ['text', 'surfaceAccent', 4.5],
  ['textMuted', 'bg', 4.5],
  ['textMuted', 'surface', 4.5],
  ['textMuted', 'surfaceRaised', 4.5],
  ['textSubtle', 'bg', 4.5],
  ['textSubtle', 'surface', 4.5],
  ['accentText', 'bg', 4.5],
  ['accentText', 'surface', 4.5],
  ['accentText', 'surfaceAccent', 4.5],
  ['onAccent', 'accent', 4.5],
  ['onAccent', 'accentHover', 4.5],
  ['warning', 'warningSurface', 4.5],
  ['danger', 'dangerSurface', 4.5],
  ['success', 'successSurface', 4.5],
  ['info', 'infoSurface', 4.5],
  ['warning', 'surface', 4.5],
  ['danger', 'surface', 4.5],
  // Non-text UI (WCAG 1.4.11): focus rings and control borders need 3:1.
  ['focus', 'bg', 3],
  ['focus', 'surface', 3],
  ['borderStrong', 'surface', 3],
  ['accent', 'surface', 3],
  // Glass chrome falls back to glassSolid; text must hold on it in both themes.
  ['text', 'glassSolid', 4.5],
  ['textMuted', 'glassSolid', 4.5],
  ['textSubtle', 'glassSolid', 4.5],
  ['accentText', 'glassSolid', 4.5],
  ['accentText', 'surfaceRaised', 4.5],
  ['textMuted', 'surfaceAccent', 4.5],
  ['tApartment', 'surface', 4.5],
  ['tHouse', 'surface', 4.5],
  ['tLand', 'surface', 4.5],
  ['tOffice', 'surface', 4.5],
  ['tCommercial', 'surface', 4.5],
  ['tBuilding', 'surface', 4.5],
];

/** 4px base spacing scale. Keys are multiples of 4px. */
export const space = {
  0: '0',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
  20: '80px',
} as const;

/** Azul: controls 14, cards 22, glass panels 28. */
export const radius = { sm: '14px', md: '22px', lg: '28px', xl: '32px', pill: '999px' } as const;

export const font = {
  brand: "'Manrope Variable', Manrope, 'Inter Variable', Inter, system-ui, sans-serif",
  ui: "'Inter Variable', Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  zh: "'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif",
  mono: "ui-monospace, 'SF Mono', Menlo, Consolas, monospace",
} as const;

/** Type scale: [font-size, line-height]. Avoid sizes outside this scale. */
export const text = {
  xs: ['12px', '16px'],
  sm: ['13px', '20px'],
  base: ['15px', '24px'],
  md: ['16px', '24px'],
  lg: ['18px', '28px'],
  xl: ['20px', '28px'],
  '2xl': ['24px', '32px'],
  '3xl': ['30px', '36px'],
  '4xl': ['38px', '44px'],
  '5xl': ['52px', '56px'],
} as const;

export const weight = { regular: 400, medium: 500, semibold: 600, bold: 700 } as const;

export const motion = {
  fast: '150ms',
  base: '200ms',
  slow: '280ms',
  ease: 'cubic-bezier(0.23, 1, 0.32, 1)',
} as const;

export const breakpoints = {
  mobileSm: 320,
  mobile: 390,
  mobileLg: 430,
  tablet: 768,
  laptop: 1024,
  desktop: 1280,
  desktopLg: 1440,
  wide: 1920,
} as const;

export const layout = {
  sidebar: '248px',
  rail: '76px',
  bottomNav: '68px',
  content: '1200px',
  touchTarget: '44px',
} as const;
