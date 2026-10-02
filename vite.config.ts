import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  server: {
    port: 3000,
    host: true,
  },
  build: {
    // On isole les bibliothèques lourdes : elles ne changent pas à chaque
    // déploiement, donc elles restent bien en cache navigateur.
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['motion/react'],
          icons: ['lucide-react'],
        },
      },
    },
    // Le chunk d'entrée regroupe le Layout et la Home, volontairement riches ;
    // tout le reste est découpé par page. On plafonne l'alerte à 350 kB.
    chunkSizeWarningLimit: 350,
  },
});
