import { defineConfig } from 'astro/config';

// Emit CSS and assets as separate files instead of inlining them.
export default defineConfig({
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
