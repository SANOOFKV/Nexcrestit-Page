import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
// The 404.html SPA fallback and the per-route HTML files are written by
// scripts/prerender.mjs after both builds (see the "build" script).
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH ?? (command === 'build' ? '/Nexcrestit-Page/' : '/'),
}));
