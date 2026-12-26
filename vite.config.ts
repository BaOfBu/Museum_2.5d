import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  // no client-side routing: missing files should 404 (like production hosts)
  appType: 'mpa',
  build: {
    target: 'es2020',
  },
});
