import { defineConfig } from 'vite';
import { languagePages } from './scripts/i18n-pages.mjs';

// `base: './'` keeps every asset path relative, so the same build works on
// GitHub Pages (/Dallas/), on Vercel (/) and on any custom domain.
export default defineConfig({
  base: './',
  plugins: [languagePages()],
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
    // a página "como trabalhamos" tem o estilo dela, separado do da inicial
    rollupOptions: { input: { inicio: 'index.html', como: 'como-trabalhamos/index.html' } },
  },
});
