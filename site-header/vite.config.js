import { defineConfig } from 'vite';
import { copyFileSync, existsSync } from 'fs';
import { resolve } from 'path';

export default defineConfig({
  plugins: [
    {
      name: 'copy-to-shop-app',
      // Se ejecuta después de cada build, incluyendo los del modo watch
      closeBundle() {
        const dest = resolve(__dirname, '../shop-app/public/site-header.js');
        const src  = resolve(__dirname, 'dist/site-header.iife.js');
        if (existsSync(src)) {
          copyFileSync(src, dest);
          console.log('✅ site-header.js copiado a shop-app/public/');
        }
      },
    },
  ],
  build: {
    lib: {
      entry: 'src/index.js',
      name: 'SiteHeader',
      formats: ['iife'],
      fileName: () => 'site-header.iife.js',
    },
    minify: false,
  },
});
