import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: '/Zetra/',
  server: {
    port: 5173,
    open: true
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        models: resolve(__dirname, 'pages/models.html'),
        electric: resolve(__dirname, 'pages/electric.html'),
        configurator: resolve(__dirname, 'pages/configurator.html'),
        contact: resolve(__dirname, 'pages/contact.html'),
        'spare-parts': resolve(__dirname, 'pages/spare-parts.html')
      }
    }
  }
});
