import { defineConfig } from 'astro/config';

/** Static, self-contained showcase of the pajarito design system (no app or backend). */
export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 }, server: { fs: { allow: ['..'] } } },
});
