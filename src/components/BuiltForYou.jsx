import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';
import './BuiltForYou.css';

const BuiltForYou = () => {
  const features = [
    'Industry-focused solutions',
    'Experienced and passionate team',
    'End-to-end support',
    'Scalable and secure systems',
    'Long-term partnership',
  ];

  return (
    <section className="built-for-you section" id="built-for-you-section">
      <div className="container">
        <div className="built-for-you-inner">
          <div className="bfy-content">
            <div className="section-label">Why Nexcrest</div>
            <h2 className="section-title">
              Built for the way <br />you work
            </h2>
            <p className="section-subtitle">
              We combine technology, industry expertise
              and a passion for innovation to deliver
              solutions that create real impact.
            </p>

            <div className="bfy-features">
              {features.map((feature) => (
                <div className="bfy-feature" key={feature}>
                  <span className="bfy-feature-check">
                    <Check size={11} strokeWidth={3} />
                  </span>
                  {feature}
                </div>
              ))}
            </div>

            <Link to="/about" className="btn btn-primary" style={{ width: 'fit-content' }}>
              About NexCrest
            </Link>
          </div>

          <div className="bfy-visual glass-card">
            <img src={assetUrl('/images/why-visual.webp')} alt="" className="bfy-visual-img" loading="lazy" decoding="async" />

            <div className="bfy-float-tags">
              <span className="bfy-float-tag">SIMPLE</span>
              <span className="bfy-float-tag">SCALABLE</span>
              <span className="bfy-float-tag">SECURE</span>
            </div>

            <div className="bfy-overlay-card bfy-overlay-card-1">
              <div className="bfy-overlay-check-item">
                <span className="bfy-overlay-check-icon"><Check size={10} /></span>
                Industry-focused solutions
              </div>
              <div className="bfy-overlay-check-item">
                <span className="bfy-overlay-check-icon"><Check size={10} /></span>
                Experienced and passionate team
              </div>
            </div>

            <div className="bfy-overlay-card bfy-overlay-card-2">
              <div className="bfy-overlay-check-item">
                <span className="bfy-overlay-check-icon"><Check size={10} /></span>
                End-to-end support
              </div>
              <div className="bfy-overlay-check-item">
                <span className="bfy-overlay-check-icon"><Check size={10} /></span>
                Scalable and secure systems
              </div>
              <div className="bfy-overlay-check-item">
                <span className="bfy-overlay-check-icon"><Check size={10} /></span>
                Long-term partnership
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BuiltForYou;
