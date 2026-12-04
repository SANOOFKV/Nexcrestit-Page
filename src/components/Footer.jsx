import { Link, useLocation } from 'react-router-dom';
import { Globe, MessageCircle, Share2, Heart } from 'lucide-react';
import Logo from './Logo';
import { company } from '../data/company';
import './Footer.css';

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
                NexCrest IT LLP is a software company in Kerala,
                Kannur, Kozhikode, Kochi and India — custom software
                development, websites, mobile apps, ERP, CRM and AI
                for Dubai, UAE and the Middle East. nexcrestit.com
              </p>
              <div className="footer-socials">
                <a href="#" className="footer-social-link" aria-label="Website">
                  <Globe size={15} />
                </a>
                <a href="#" className="footer-social-link" aria-label="Chat">
                  <MessageCircle size={15} />
                </a>
                <a href="#" className="footer-social-link" aria-label="Share">
                  <Share2 size={15} />
                </a>
                <a href="#" className="footer-social-link" aria-label="Instagram">
                  <Heart size={15} />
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
