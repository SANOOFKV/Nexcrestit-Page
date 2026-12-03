import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { seoKeywords, seoKeywordsMeta } from '../data/seoKeywords';

const titles = {
  '/': 'NexCrest IT LLP — IT Company in Kerala, Kannur & Kozhikode',
  '/about': 'About NexCrest IT LLP | Software Company in Kerala',
  '/team': 'NexCrest Developers | Our Team',
  '/services': 'NexCrest IT Services | Custom Software, ERP, CRM & AI',
  '/products': 'NexCrest Software Solutions | CRM, ERP & Business Systems',
  '/contact': 'Contact NexCrest IT Kerala, Kannur, Kozhikode & Dubai',
};

const descriptions = {
  '/': 'NexCrest IT LLP is a software company in Kerala, Kannur, Kozhikode and India. Custom software development, websites, mobile apps, ERP, CRM, AI and digital transformation — nexcrestit.com.',
  '/about': 'About NexCrest, NexCrest Technologies and NexCrest Software Solutions — an IT company in Kerala serving Kannur, Kozhikode, Kochi, India, Dubai and the UAE.',
  '/team': 'Meet NexCrest Developers — the team behind NexCrest IT Services, custom software, ERP, CRM and AI solutions.',
  '/services': 'NexCrest IT Services: custom software development, website development, mobile app development, ERP, CRM, AI chatbots, SEO and digital marketing in Kerala and India.',
  '/products': 'NexCrest Software Solutions — CRM, school ERP, trading ERP, service management and custom business software from an IT company in Kerala.',
  '/contact': 'Contact NexCrest IT LLP in Kozhikode, Kannur and Kerala, India. Software development, websites, mobile apps, ERP and CRM for India, Dubai and the Middle East.',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
  name: 'NexCrest IT LLP',
  alternateName: [
    'NexCrest',
    'NexCrest IT',
    'NexCrest Technologies',
    'NexCrest Software Solutions',
    'NexCrest IT Company',
  ],
  url: 'https://nexcrestit.com',
  email: 'info@nexcrest.com',
  telephone: '+91-98765-43210',
  areaServed: [
    'Kannur',
    'Kozhikode',
    'Calicut',
    'Kochi',
    'Kerala',
    'India',
    'Dubai',
    'UAE',
    'Saudi Arabia',
    'Middle East',
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kozhikode',
    addressRegion: 'Kerala',
    addressCountry: 'IN',
  },
  knowsAbout: seoKeywords,
};

const upsertMeta = (name, content, attr = 'name') => {
  let node = document.head.querySelector(`meta[${attr}="${name}"]`);
  if (!node) {
    node = document.createElement('meta');
    node.setAttribute(attr, name);
    document.head.appendChild(node);
  }
  node.setAttribute('content', content);
};

const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = titles[pathname] || titles['/'];
    upsertMeta('description', descriptions[pathname] || descriptions['/']);
    upsertMeta('keywords', seoKeywordsMeta);
    upsertMeta('robots', 'index, follow');
    upsertMeta('og:title', document.title, 'property');
    upsertMeta('og:description', descriptions[pathname] || descriptions['/'], 'property');
    upsertMeta('og:type', 'website', 'property');
    upsertMeta('og:url', `https://nexcrestit.com${pathname === '/' ? '' : pathname}`, 'property');

    let script = document.getElementById('nexcrest-jsonld');
    if (!script) {
      script = document.createElement('script');
      script.id = 'nexcrest-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  }, [pathname]);

  return null;
};

export default Seo;
