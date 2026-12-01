import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// En Docker el backend se llama "api"; fuera de Docker, localhost.
const apiTarget = process.env.VITE_API_PROXY_TARGET ?? 'http://localhost:3000';
const hmrPort = process.env.VITE_HMR_PORT ? Number(process.env.VITE_HMR_PORT) : undefined;

// El paquete compartido se toma directamente de su código fuente:
// así Vite lo compila como módulo moderno y los cambios se ven al instante.
const typesSource = fileURLToPath(new URL('../../packages/types/src/index.ts', import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@okisdl/types': typesSource },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': { target: apiTarget, changeOrigin: true },
    },
    // En Windows, la recarga automática necesita vigilar los archivos activamente.
    watch: { usePolling: Boolean(process.env.CHOKIDAR_USEPOLLING) },
    // El navegador abre el puerto publicado (8080), no el 5173 interno.
    hmr: hmrPort ? { clientPort: hmrPort } : undefined,
  },
});
