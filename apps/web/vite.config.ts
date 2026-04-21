import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,      // Força a porta que o Docker está esperando
    host: '0.0.0.0', // Permite que o Windows acesse o container
    watch: {
      usePolling: true, // Essencial para o Windows detectar mudanças de arquivo no Docker
    },
    hmr: {
      clientPort: 5173, // Resolve o erro de ERR_CONNECTION_RESET no navegador
    },
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  }
});