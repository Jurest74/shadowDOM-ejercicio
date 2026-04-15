import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: 'src/index.js',
      name: 'CookieConsent',
      formats: ['iife'],
      fileName: () => 'cookie-consent.iife.js',
    },
    minify: false,
  },
});
