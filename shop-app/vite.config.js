import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync, existsSync, mkdirSync } from 'fs';
import { resolve } from 'path';

function copiarWidget() {
  const origen  = resolve(__dirname, '../site-header/dist/site-header.iife.js');
  const destDir = resolve(__dirname, 'public');
  const destino = resolve(destDir, 'site-header.js');

  if (!existsSync(destDir)) mkdirSync(destDir);

  if (existsSync(origen)) {
    copyFileSync(origen, destino);
    console.log('\n✅  site-header.js copiado a public/\n');
  } else {
    console.warn('\n⚠️   Widget no encontrado. Ejecuta primero: npm run widget\n');
  }
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'cargar-site-header',
      buildStart: copiarWidget,

      // Detecta cambios en public/site-header.js y recarga el browser
      configureServer(server) {
        const widgetFile = resolve(__dirname, 'public/site-header.js');
        server.watcher.add(widgetFile);
        server.watcher.on('change', (file) => {
          if (file === widgetFile) {
            server.ws.send({ type: 'full-reload' });
            console.log('🔄 site-header actualizado — recargando browser...');
          }
        });
      },
    },
  ],
});
