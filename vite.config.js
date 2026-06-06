import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/old-christians-colonia/',
  root: '.',
  publicDir: 'public',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        socios: resolve(__dirname, 'socios.html'),
        escuelita: resolve(__dirname, 'escuelita.html'),
        noticias: resolve(__dirname, 'noticias.html'),
      },
    },
  },
});
