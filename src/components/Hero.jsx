import { Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/assetUrl';
import './Hero.css';

const Hero = () => {
  const industries = ['Education', 'Healthcare', 'Trading', 'Manufacturing', 'Services', 'Corporate'];

  return (
    <section className="hero" id="hero-section">
      <div className="hero-side-tags">
        <span className="hero-side-tag">IDEAS</span>
        <span className="hero-side-tag">TECHNOLOGY</span>
        <span className="hero-side-tag">PEOPLE</span>
        <span className="hero-side-tag">A BRIGHTER</span>
        <span className="hero-side-tag">TOMORROW</span>
      </div>

      <div className="hero-scroll-indicator">
        <span>SCROLL</span>
        <div className="hero-scroll-line"></div>
      </div>

      <div className="hero-content">
        <h1 className="hero-title">
          Power your <br />
          business through <span className="hero-title-ai">AI</span>
        </h1>

        <p className="hero-description">
          NexCrest IT LLP is a software company in Kerala, Kannur,
          Kozhikode and India. We build custom software development,
          websites, mobile apps, ERP, CRM and AI platforms for
          businesses across India, Dubai and the UAE.
        </p>

        <div className="hero-buttons">
          <Link to="/contact" className="btn btn-primary">
            Get Started
          </Link>
          <Link to="/about" className="hero-btn-learn">
            About NexCrest
            <span className="hero-play-icon">
              <Play size={12} fill="currentColor" />
            </span>
          </Link>
        </div>
      </div>

      <div className="hero-visual-area">
        <img
          src={assetUrl('/images/hero-visual.webp')}
          alt="Analytics, automation, AI assistant and growth dashboard"
          className="hero-visual-img"
          width={1600}
          height={808}
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <div className="hero-trusted container" id="industries">
        <p className="hero-trusted-text">Trusted by businesses across industries</p>
        <div className="hero-industries">
          {industries.map((industry, index) => (
            <span key={industry} style={{ display: 'contents' }}>
              <span className="hero-industry-tag">{industry}</span>
              {index < industries.length - 1 && <span className="hero-industry-dot"></span>}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
