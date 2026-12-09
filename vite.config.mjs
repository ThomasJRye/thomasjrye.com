import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Entry HTML lives in src/ because the repo root still holds an old committed build.
export default defineConfig({
  root: 'src',
  publicDir: '../public',
  cacheDir: '../node_modules/.vite',
  plugins: [react()],
  build: { outDir: '../build', emptyOutDir: true },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './setupTests.js',
  },
});
