import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { requestApi } from './server/requests.mjs';

export default defineConfig({
  base: './',
  plugins: [react(), {
    name: 'apex-requests',
    configureServer(server) { server.middlewares.use(requestApi()); },
    configurePreviewServer(server) { server.middlewares.use(requestApi()); },
  }],
  server: {
    watch: { ignored: ['**/.apex/**', '**/reference/**'] },
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.apex/**', '**/*.sqlite*'] },
    port: 5173,
    strictPort: false,
  },
  build: {
    target: 'es2022',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber', '@react-three/drei'],
          gsap: ['gsap'],
        },
      },
    },
  },
});
