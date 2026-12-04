import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/assetUrl';
import './Solutions.css';

const Solutions = () => {
  const hotspots = [
    { title: 'Custom Software Development', path: '/services' },
    { title: 'Ready-to-Use Business Products', path: '/products' },
    { title: 'AI & Automation', path: '/services' },
    { title: 'Support & Growth', path: '/contact' },
  ];

  return (
    <section className="solutions section" id="solutions-section">
      <div className="container">
        <div className="solutions-header">
          <div>
            <div className="section-label">What We Do</div>
            <h2 className="section-title">
              Solutions for <br />a smarter tomorrow
            </h2>
            <p className="section-subtitle">
              From custom software development and website development
              to mobile apps, ERP, CRM and AI automation, NexCrest IT
              Services help businesses in Kerala and India grow.
            </p>
          </div>
          <div className="solutions-header-right">
            <Link to="/contact" className="btn btn-primary">
              Get Started
            </Link>
            <Link to="/services" className="btn-link">
              Explore all solutions <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="solutions-visual-wrap">
          <img
            src={assetUrl('/images/solutions-visual.webp')}
            alt="Custom software, business products, AI automation, and support solutions"
            className="solutions-visual-img"
            width={1600}
            height={577}
            loading="lazy"
            decoding="async"
          />
          <div className="solutions-hotspots">
            {hotspots.map((spot) => (
              <Link
                key={spot.title}
                to={spot.path}
                className="solutions-hotspot"
                aria-label={spot.title}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
