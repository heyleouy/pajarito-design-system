# pajarito design system

Pacific design tokens, a framework-free CSS component library and the brand asset sync for **pajarito** · *Me lo contó un pajarito* · *A little bird told me.*

Consumed by `pajarito-platform` (`apps/web`) as `@pajarito/design-system`, linked by relative path. Token values are plain TypeScript, so a future React Native app can import them directly.

## Requirements

- Node.js 22+, pnpm 10.23.0.
- `pajarito-brand-kit` checked out as a sibling directory, or its path in `PAJARITO_BRAND_KIT`. The build reads brand SVGs from it.

```
pajarito/
├─ pajarito-brand-kit/
├─ pajarito-design-system/
└─ pajarito-platform/
```

## Install and build

```sh
pnpm install
pnpm build
```

`pnpm build` runs `scripts/build.ts` and writes `dist/`:

| File | Content |
| --- | --- |
| `dist/tokens.css` | CSS custom properties generated from `src/tokens.ts` |
| `dist/components.css` | Copy of `src/components.css` |
| `dist/shell.css` | Copy of `src/shell.css` (responsive app shell) |
| `dist/pajarito.css` | Bundle: tokens + components + shell |
| `dist/tokens.json` | Token values as JSON |
| `dist/brand/*.svg`, `*.png` | Isotype, logo and app-icon variants copied from `pajarito-brand-kit` **after verifying `CHECKSUMS.sha256`**. The build fails on any mismatch |

`dist/` must exist before `pajarito-platform` builds.

## Scripts

| Script | Command | Purpose |
| --- | --- | --- |
| `pnpm build` | `tsx scripts/build.ts` | Generate `dist/` |
| `pnpm test` | `vitest run` | Palette, contrast and generated-CSS tests |
| `pnpm typecheck` | `tsc --noEmit` | Strict type check of `src/` and `scripts/` |
| `pnpm showcase:dev` | `pnpm build && astro dev --root showcase --port 4410` | Showcase at `http://localhost:4410` |
| `pnpm showcase:build` | `pnpm build && astro build --root showcase` | Static showcase build |
| `pnpm showcase:preview` | `astro preview --root showcase --port 4410` | Preview the built showcase |
| `pnpm check` | typecheck → test → build → showcase:build | Full check |

The showcase lives in `showcase/` and is being built separately.

## Package exports

| Import | Resolves to |
| --- | --- |
| `@pajarito/design-system`, `@pajarito/design-system/tokens` | `src/tokens.ts` |
| `@pajarito/design-system/contrast` | `src/contrast.ts` |
| `@pajarito/design-system/pajarito.css` | `dist/pajarito.css` |
| `@pajarito/design-system/tokens.css` | `dist/tokens.css` |
| `@pajarito/design-system/tokens.json` | `dist/tokens.json` |
| `@pajarito/design-system/brand/*` | `dist/brand/*` |

## Token architecture

`src/tokens.ts` is the single source of truth.

| Layer | Export | Notes |
| --- | --- | --- |
| Brand palette | `brand` | Pacific Midnight `#111D2B`, Deep Ocean `#20343F`, Pacific Mint `#79C9B4`, Ocean Teal `#329783`, Sea Foam `#E9F2F4`. Approved; never edit |
| Semantic colors | `themes.dark`, `themes.light` (`ColorRoles`) | 25 roles: backgrounds and surfaces, borders, text levels, accent and on-accent, brand mark, focus, warning / danger / success / info with surfaces, overlay. Components use roles, never hex values |
| Spacing | `space` | 4 px scale (keys are multiples of 4 px) |
| Shape | `radius` | sm 8, md 12, lg 16, pill |
| Type | `font`, `text`, `weight` | Manrope (brand/headings), Inter (UI), Noto Sans SC (Chinese), system mono; size/line-height pairs xs → 5xl |
| Motion | `motion` | 120 / 180 / 240 ms and one easing curve |
| Layout | `breakpoints`, `layout` | 320 → 1920 px; sidebar 248, rail 76, bottom nav 64, content 1200, touch target 44 |

`src/css.ts` (`renderTokensCss`) turns the object into CSS variables: `--pj-space-4`, `--pj-radius-md`, `--pj-text-base` / `--pj-leading-base`, `--pj-font-ui`, `--pj-motion-fast`, `--pj-layout-sidebar`, `--pj-brand-pacific-mint`, and one variable per color role (`--pj-bg`, `--pj-surface-raised`, `--pj-accent-text`, …).

Fonts are not bundled. Consumers load them from Fontsource packages (`@fontsource-variable/inter`, `@fontsource-variable/manrope`, `@fontsource/noto-sans-sc`).

## Theming

Dark is the default and the visual reference.

```css
:root { /* dark roles */ }
@media (prefers-color-scheme: light) {
  :root:not([data-theme="dark"]) { /* light roles */ }
}
:root[data-theme="light"] { /* light roles */ }
:root[data-theme="dark"]  { /* dark roles */ }
@media (prefers-reduced-motion: reduce) {
  :root { --pj-motion-fast: 0ms; --pj-motion-base: 0ms; --pj-motion-slow: 0ms; }
}
```

- No `data-theme`: follows the OS (`prefers-color-scheme`).
- `data-theme="light"` or `"dark"`: forces a theme.
- Light roles are derived for contrast (for example, the light accent is `#1F6B5C`); the brand palette itself does not change.

## Contrast test

`src/tokens.test.ts`:

- The brand palette equals the five approved values exactly.
- Every pair in `contrastPairs` (25 pairs) meets its minimum in **both** themes: 4.5:1 for text roles on their surfaces, 3:1 for focus ring, strong border and accent (WCAG 1.4.11). Ratios are computed with `src/contrast.ts` (WCAG 2.x relative luminance).
- The generated CSS defines every role for dark, light and the OS-preference block, and includes the `data-theme` and `prefers-color-scheme` selectors.

Run with `pnpm test`.

## Components

`src/components.css` and `src/shell.css` define `pj-` classes: buttons, form controls, segmented choices, cards, badges, chips, tabs, demand cards, comment blocks, stepper, tables, avatars, notices, toasts, states, dialogs, drawers, bottom sheets, skeletons, and the responsive shell (sidebar ≥ 1280, compact sidebar 1024–1279, rail 768–1023, top bar + bottom navigation < 768). The full list and how the web app uses them: `pajarito-platform/docs/COMPONENT-LIBRARY.md`.

## Brand rules

- The name is always lowercase **pajarito**.
- Do not redraw or recolor the bird. Assets come only from `pajarito-brand-kit`, checksum-verified. The current SVG bird and app icons are approximate pending final vectorization (`pajarito-brand-kit/docs/ASSET-STATUS.md`).
