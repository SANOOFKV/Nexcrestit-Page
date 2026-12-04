import { Link, useLocation } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import Logo from './Logo';
import { company } from '../data/company';
import './Footer.css';

// lucide-react v1 has no brand icons, so these two are inline SVGs.
const LinkedInIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
  </svg>
);

const Footer = () => {
  const { pathname } = useLocation();
  const showNewsletter = !['/about', '/services', '/contact', '/team'].includes(pathname);
  const columns = [
    {
      title: 'Solutions',
      links: [
        { label: 'Custom Software Development', path: '/services' },
        { label: 'AI & Automation', path: '/services' },
        { label: 'System Integration', path: '/services' },
        { label: 'Cloud Solutions', path: '/services' },
      ],
    },
    {
      title: 'Products',
      links: [
        { label: 'CRM', path: 'https://crm.nexcrestit.com/', external: true },
        { label: 'Institute Management System', path: '/products' },
        { label: 'School Management System', path: '/products' },
        { label: 'Service Management System', path: 'https://nexeraerp.com/', external: true },
        { label: 'Trading ERP', path: '/products' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About us', path: '/about' },
        { label: 'Our Team', path: '/team' },
        { label: 'Careers', path: '/about' },
        { label: 'Blog', path: '/about' },
        { label: 'Contact', path: '/contact' },
      ],
    },
  ];

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <>
      {showNewsletter && (
        <section className="newsletter" id="newsletter-section">
          <div className="container">
            <div className="newsletter-inner">
              <div className="newsletter-content">
                <h3>Subscribe to our weekly newsletter</h3>
                <p>Get the latest insights, product updates and tech stories.</p>
              </div>
              <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                <input
                  type="email"
                  className="newsletter-input"
                  placeholder="Enter your email"
                  id="newsletter-email"
                  aria-label="Email address"
                />
                <button type="submit" className="newsletter-btn" id="newsletter-submit">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </section>
      )}

      <footer className="footer" id="main-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Logo className="footer-logo" variant="lockup" />
              <p className="footer-brand-desc">
                NexCrest IT LLP builds custom software, websites,
                mobile apps, ERP, CRM and AI solutions for businesses
                in India and the Middle East.
              </p>
              <div className="footer-socials">
                <a href={company.social.linkedin} className="footer-social-link" aria-label="NexCrest IT on LinkedIn" target="_blank" rel="noopener noreferrer">
                  <LinkedInIcon />
                </a>
                <a href={company.social.instagram} className="footer-social-link" aria-label="NexCrest IT on Instagram" target="_blank" rel="noopener noreferrer">
                  <InstagramIcon />
                </a>
                <a href={company.social.googleBusiness} className="footer-social-link" aria-label="NexCrest IT on Google Maps" target="_blank" rel="noopener noreferrer">
                  <MapPin size={15} />
                </a>
              </div>
            </div>

            {columns.map((column) => (
              <div className="footer-column" key={column.title}>
                <h4>{column.title}</h4>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a href={link.path} target="_blank" rel="noreferrer">
                          {link.label}
                        </a>
                      ) : (
                        <Link to={link.path}>{link.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="footer-column">
              <h4>Contact</h4>
              <ul>
                <li><Link to="/contact">Kozhikode, Kerala, India</Link></li>
                <li><a href={`tel:${company.phone}`}>{company.phoneDisplay}</a></li>
                <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2026 Nexcrest IT LLP. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms & Conditions</a>
            </div>
            <p className="footer-tagline">Built for a smarter tomorrow</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
