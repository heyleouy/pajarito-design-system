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
  /** Floating liquid layer (sidebar, tab bar, sheets): translucent fill and bright rim. */
  glass: string;
  glassEdge: string;
}

export const themes: Record<ThemeName, ColorRoles> = {
  // Dark is the initial visual reference (brief §4).
  dark: {
    bg: '#0C131B',
    surface: '#142130',
    surfaceRaised: brand.deepOcean,
    surfaceSunken: '#0F1A26',
    surfaceAccent: '#1D3A3C',
    border: '#243342',
    borderStrong: '#5F7988',
    text: brand.seaFoam,
    textMuted: '#A6BDC7',
    textSubtle: '#8FA8B3',
    accent: brand.pacificMint,
    accentHover: '#97D8C6',
    onAccent: '#0C131B',
    accentText: brand.pacificMint,
    brandMark: brand.pacificMint,
    focus: brand.pacificMint,
    warning: '#E6BD66',
    warningSurface: '#3A3326',
    danger: '#E7A8A8',
    dangerSurface: '#3B2D32',
    success: brand.pacificMint,
    successSurface: '#1E3A3A',
    info: '#9CC7DE',
    infoSurface: '#1D3242',
    overlay: 'rgba(6, 10, 14, 0.62)',
    glass: 'rgba(32, 52, 63, 0.58)',
    glassEdge: 'rgba(233, 242, 244, 0.09)',
  },
  // Light roles are derived for contrast; the brand palette itself is unchanged.
  light: {
    bg: brand.seaFoam,
    surface: '#FFFFFF',
    surfaceRaised: '#F5F8F8',
    surfaceSunken: '#F3F7F8',
    surfaceAccent: '#E3F1EE',
    border: '#DDE7EA',
    borderStrong: '#728995',
    text: brand.pacificMidnight,
    textMuted: '#3E5664',
    textSubtle: '#566E7B',
    accent: brand.deepOcean,
    accentHover: brand.pacificMidnight,
    onAccent: '#FFFFFF',
    accentText: '#23705F',
    brandMark: brand.oceanTeal,
    focus: '#23705F',
    warning: '#7E5200',
    warningSurface: '#FBF0D9',
    danger: '#A33A3A',
    dangerSurface: '#FBEAEA',
    success: '#1C6455',
    successSurface: '#E2F2ED',
    info: '#1F5878',
    infoSurface: '#E4F0F7',
    overlay: 'rgba(17, 29, 43, 0.32)',
    glass: 'rgba(255, 255, 255, 0.62)',
    glassEdge: 'rgba(255, 255, 255, 0.9)',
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

export const radius = { sm: '12px', md: '16px', lg: '22px', pill: '999px' } as const;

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
  fast: '120ms',
  base: '180ms',
  slow: '240ms',
  ease: 'cubic-bezier(0.2, 0, 0, 1)',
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
  sidebar: '232px',
  rail: '68px',
  bottomNav: '62px',
  content: '1200px',
  touchTarget: '44px',
} as const;
