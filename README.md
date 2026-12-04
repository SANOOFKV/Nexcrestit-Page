# NexCrest IT LLP website

React + Vite site, prerendered to static HTML at build time.

## Scripts

- `npm run dev` – local dev server
- `npm run build` – client build, SSR build, then `scripts/prerender.mjs` writes one HTML file per route (`index.html`, `about.html`, …) plus a `404.html` SPA fallback
- `npm run optimize-images` – converts any PNG/JPG over 100 KB in `public/images` to resized WebP (then update paths with `node scripts/use-webp-paths.mjs`)

## SEO

- Per-page titles, descriptions, canonical URLs, Open Graph/Twitter tags and Organization JSON-LD live in `src/seo/siteMeta.js`. Add a new route there and in `routes` so it gets prerendered.
- Contact details (phone, email, address, social profiles) live in `src/data/company.js` and feed the footer, contact page and structured data.
- Indexing is automatic: a build served from a sub-path (the GitHub Pages preview, `/Nexcrestit-Page/`) is `noindex`; a build served from the domain root is `index, follow`. Build for the real domain with `VITE_BASE_PATH=/ npm run build`.
