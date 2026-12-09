import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build` gera um site normal em dist/.
// `npm run build:single` gera um único index.html autocontido (usado no preview).
// No GitHub Pages o site fica em /<nome-do-repo>/: o workflow define BASE_PATH.
export default defineConfig(({ mode }) => ({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  build: { outDir: mode === 'single' ? 'dist-single' : 'dist', assetsInlineLimit: mode === 'single' ? 100000000 : 4096 }
}));
