import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  // Relative base: the build runs under /game-theory/ on GitHub Pages or any other sub-path.
  // Routing is hash-based, so deep links survive a refresh without server rewrites.
  base: './',
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { port: 5195, strictPort: true },
  test: { include: ['tests/**/*.test.ts'], environment: 'node' },
});
