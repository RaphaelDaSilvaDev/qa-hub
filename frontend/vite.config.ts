import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
    host: true, // Permite que o servidor seja acessado fora do container
    port: 5173, // Porta padrão do Vite
    watch: {
      usePolling: true, // Necessário para detectar mudanças em volumes Docker no Windows/macOS
    },
    strictPort: true, // Garante que o Vite não tente usar outra porta se a 5173 estiver ocupada
  },
});
