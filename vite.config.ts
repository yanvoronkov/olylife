import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          bishkek: path.resolve(__dirname, 'bishkek/index.html'),
          kg: path.resolve(__dirname, 'kg/index.html'),
          almaty: path.resolve(__dirname, 'almaty/index.html'),
          astana: path.resolve(__dirname, 'astana/index.html'),
          astanaSaule: path.resolve(__dirname, 'astana-saule/index.html'),
          astanaImidzhpro: path.resolve(__dirname, 'astana-imidzhpro/index.html'),
          bali: path.resolve(__dirname, 'bali/index.html'),
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
