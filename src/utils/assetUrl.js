/**
 * Prefix public asset paths with Vite's BASE_URL so assets resolve cleanly on
 * both root hosts and subpath deployments such as GitHub Pages.
 */
export const assetUrl = (path) => {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
};
