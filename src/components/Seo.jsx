import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { metaFor } from '../seo/siteMeta';

const upsert = (selector, create, apply) => {
  let node = document.head.querySelector(selector);
  if (!node) {
    node = create();
    document.head.appendChild(node);
  }
  apply(node);
};

const upsertMeta = (key, content, attr = 'name') =>
  upsert(
    `meta[${attr}="${key}"]`,
    () => {
      const node = document.createElement('meta');
      node.setAttribute(attr, key);
      return node;
    },
    (node) => node.setAttribute('content', content),
  );

/**
 * Keeps <head> in sync during client-side navigation. The first load already
 * has the same tags baked in by scripts/prerender.mjs.
 */
const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const m = metaFor(pathname);
    document.title = m.title;
    upsertMeta('description', m.description);
    upsertMeta('robots', m.robots);
    Object.entries(m.og).forEach(([k, v]) => upsertMeta(k, v, 'property'));
    Object.entries(m.twitter).forEach(([k, v]) => upsertMeta(k, v));
    upsert(
      'link[rel="canonical"]',
      () => {
        const link = document.createElement('link');
        link.rel = 'canonical';
        return link;
      },
      (link) => link.setAttribute('href', m.canonical),
    );
    upsert(
      '#nexcrest-jsonld',
      () => {
        const script = document.createElement('script');
        script.id = 'nexcrest-jsonld';
        script.type = 'application/ld+json';
        return script;
      },
      (script) => {
        script.textContent = JSON.stringify(m.jsonLd);
      },
    );
  }, [pathname]);

  return null;
};

export default Seo;
