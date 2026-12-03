import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/**
 * Copy built index.html to 404.html so client-side routes work on GitHub Pages
 * when users refresh or open deep links directly.
 */
const githubPagesSpaFallback = () => ({
  name: 'github-pages-spa-fallback',
  closeBundle() {
    const outDir = resolve(process.cwd(), 'dist');
    const indexFile = resolve(outDir, 'index.html');
    const fallbackFile = resolve(outDir, '404.html');
    if (existsSync(indexFile)) {
      copyFileSync(indexFile, fallbackFile);
    }
  },
});

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react(), githubPagesSpaFallback()],
  base: process.env.VITE_BASE_PATH ?? (command === 'build' ? '/Nexcrestit-Page/' : '/'),
}));
