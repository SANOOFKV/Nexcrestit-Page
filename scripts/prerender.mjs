/**
 * Build-time prerendering. Runs after `vite build` (client) and
 * `vite build --ssr` (server bundle in dist-ssr/), and writes one static HTML
 * file per route so crawlers that do not execute JavaScript still get the full
 * page content and per-page <head> tags.
 *
 *   /          -> dist/index.html
 *   /about     -> dist/about.html   (served at /about on GitHub Pages and most static hosts)
 *   unknown    -> dist/404.html     (empty SPA shell, noindex, client-side routing)
 */
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = resolve('dist');
const ssrEntry = resolve('dist-ssr/entry-server.js');
const template = readFileSync(resolve(dist, 'index.html'), 'utf8');

if (!template.includes('<!--seo-head-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html is missing the <!--seo-head--> placeholder or the empty #root');
}

const { render, routes, headHtml } = await import(pathToFileURL(ssrEntry).href);

const page = (head, body) =>
  template.replace('<!--seo-head-->', head).replace('<div id="root"></div>', `<div id="root">${body}</div>`);

for (const route of routes) {
  const html = page(headHtml(route), render(route));
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  writeFileSync(resolve(dist, file), html);
  console.log(`prerendered ${route.padEnd(10)} -> dist/${file} (${(html.length / 1024).toFixed(0)} KB)`);
}

writeFileSync(resolve(dist, '404.html'), page(headHtml('/', { robots: 'noindex' }), ''));
console.log('wrote SPA fallback   -> dist/404.html');

rmSync(resolve('dist-ssr'), { recursive: true, force: true });
