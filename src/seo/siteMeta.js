/**
 * Per-route SEO metadata, shared by the client-side <Seo /> component and the
 * build-time prerenderer (scripts/prerender.mjs), so both emit identical tags.
 */
import { company } from '../data/company.js';

export const SITE_URL = company.siteUrl;

// Builds served from a sub-path (the GitHub Pages preview) are a copy of the
// real site, so they must not be indexed. A root build ("/") is indexable.
export const isPreviewBuild = () => (import.meta.env.BASE_URL || '/') !== '/';

export const routes = ['/', '/services', '/products', '/about', '/team', '/contact'];

const pages = {
  '/': {
    title: 'NexCrest IT LLP — IT Company in Kerala, Kannur & Kozhikode',
    description:
      'NexCrest IT builds custom software, websites, mobile apps, ERP, CRM and AI solutions for businesses in Kerala, India and the Middle East. Get a free quote.',
  },
  '/about': {
    title: 'About NexCrest IT LLP | Software Company in Kerala',
    description:
      'NexCrest IT LLP is a software company in Kozhikode, Kerala, building custom software, ERP, CRM and AI systems for businesses in India and the UAE.',
  },
  '/team': {
    title: 'Our Team: Software Developers in Kerala | NexCrest IT',
    description:
      'Meet the NexCrest IT team: the developers, designers and engineers building custom software, ERP, CRM and AI solutions from Kerala.',
  },
  '/services': {
    title: 'NexCrest IT Services | Custom Software, ERP, CRM & AI',
    description:
      'Custom software, website and mobile app development, ERP, CRM, AI chatbots and digital marketing services from NexCrest IT in Kerala, India.',
  },
  '/products': {
    title: 'NexCrest Software Solutions | CRM, ERP & Business Systems',
    description:
      'NexCrest business software: CRM, HRM, school and institute ERP, trading, manufacturing and service management systems for growing companies.',
  },
  '/contact': {
    title: 'Contact NexCrest IT | Kerala, Kannur, Kozhikode & Dubai',
    description:
      'Contact NexCrest IT LLP in Kozhikode, Kerala for custom software, websites, mobile apps, ERP and CRM. Serving India, Dubai and the Middle East.',
  },
};

export const OG_IMAGE_PATH = '/images/og-image.jpg';

export const organizationJsonLd = () => {
  const address = Object.fromEntries(
    Object.entries({ '@type': 'PostalAddress', ...company.address }).filter(([, v]) => v),
  );
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#organization`,
    name: company.legalName,
    alternateName: ['NexCrest', 'NexCrest IT'],
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/images/nexcrest-mark.png`,
    image: `${SITE_URL}${OG_IMAGE_PATH}`,
    description:
      'Custom software, websites, mobile apps, ERP, CRM and AI solutions for businesses in India and the Middle East.',
    email: company.email,
    telephone: company.phone,
    address,
    areaServed: ['Kerala', 'India', 'United Arab Emirates', 'Saudi Arabia'],
    knowsAbout: [
      'Custom software development',
      'Website development',
      'Mobile app development',
      'ERP software',
      'CRM software',
      'AI chatbots',
      'Business process automation',
    ],
    ...(company.sameAs.length ? { sameAs: company.sameAs } : {}),
  };
};

/** Everything the <head> needs for one route. */
export const metaFor = (pathname) => {
  const path = pages[pathname] ? pathname : '/';
  const { title, description } = pages[path];
  const url = `${SITE_URL}${path === '/' ? '/' : path}`;
  return {
    title,
    description,
    canonical: url,
    robots: isPreviewBuild() ? 'noindex, follow' : 'index, follow',
    og: {
      'og:title': title,
      'og:description': description,
      'og:type': 'website',
      'og:url': url,
      'og:site_name': company.legalName,
      'og:image': `${SITE_URL}${OG_IMAGE_PATH}`,
      'og:image:width': '1200',
      'og:image:height': '630',
    },
    twitter: {
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': `${SITE_URL}${OG_IMAGE_PATH}`,
    },
    jsonLd: organizationJsonLd(),
  };
};

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Static <head> markup for the prerenderer. Selectors match <Seo />. */
export const headHtml = (pathname, { robots } = {}) => {
  const m = metaFor(pathname);
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="${esc(robots || m.robots)}" />`,
    `<link rel="canonical" href="${esc(m.canonical)}" />`,
    ...Object.entries(m.og).map(([k, v]) => `<meta property="${k}" content="${esc(v)}" />`),
    ...Object.entries(m.twitter).map(([k, v]) => `<meta name="${k}" content="${esc(v)}" />`),
    `<script type="application/ld+json" id="nexcrest-jsonld">${JSON.stringify(m.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
};
