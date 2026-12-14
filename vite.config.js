import { defineConfig } from 'vite';
import { pedacos } from './scripts/pedacos.mjs';
import { languagePages } from './scripts/i18n-pages.mjs';

// `base: './'` keeps every asset path relative, so the same build works on
// GitHub Pages (/Dallas/), on Vercel (/) and on any custom domain.
export default defineConfig({
  base: './',
  plugins: [pedacos(), languagePages()],
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
    rollupOptions: { input: { inicio: 'index.html', como: 'como-trabalhamos/index.html', projetos: 'projetos/index.html' } },
  },
});
