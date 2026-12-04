import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Play,
  X,
} from 'lucide-react';
import ProductShowcase from '../components/ProductShowcase';
import SeoCopy from '../components/SeoCopy';
import { assetUrl } from '../utils/assetUrl';
import './Services.css';

const stats = [
  { value: 250, label: 'Projects Delivered' },
  { value: 100, label: 'Happy Clients' },
  { value: 15, label: 'Industries Served' },
  { value: 8, label: 'Years of Experience' },
];

const customs = [
  {
    title: 'Mobile Application',
    desc: 'Powerful and scalable mobile applications for Android and iOS, tailored to your business needs.',
    image: assetUrl('/images/custom-mobile.webp'),
  },
  {
    title: 'Web Application',
    desc: 'Secure, high-performance web applications designed for seamless user experiences.',
    image: assetUrl('/images/custom-web.webp'),
  },
  {
    title: 'ERP System',
    desc: 'Fully customizable ERP solutions to streamline operations and improve productivity.',
    image: assetUrl('/images/custom-erp.webp'),
  },
  {
    title: 'Customized AI Chatbot',
    desc: 'AI-powered chatbots to enhance customer engagement and automate business processes.',
    image: assetUrl('/images/custom-ai.webp'),
  },
];

const steps = [
  { num: '01', title: 'Understand', desc: 'We analyze your needs and goals.' },
  { num: '02', title: 'Plan', desc: 'We create a tailored strategy and solution.' },
  { num: '03', title: 'Develop', desc: 'Our team builds with best practices.' },
  { num: '04', title: 'Deliver', desc: 'We deploy, test and ensure smooth launch.' },
  { num: '05', title: 'Support', desc: 'Ongoing support for your growth.' },
];

const reasons = [
  { title: 'Industry-focused solutions', image: assetUrl('/images/why-industry.webp') },
  { title: 'Experienced and passionate team', image: assetUrl('/images/why-team.webp') },
  { title: 'Scalable and secure systems', image: assetUrl('/images/why-secure.webp') },
  { title: 'Long-term partnership', image: assetUrl('/images/why-partnership.webp') },
];

const useCountUp = (end) => {
  const [value, setValue] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / 1400, 1);
          const eased = 1 - (1 - progress) ** 3;
          setValue(Math.round(end * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.45 }
    );
    observer.observe(el);
    const fallback = window.setTimeout(() => setValue(end), 1600);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(fallback);
    };
  }, [end]);

  return [value, ref];
};

const StatItem = ({ value, label }) => {
  const [count, ref] = useCountUp(value);
  return (
    <div className="svc-stat" ref={ref}>
      <div className="svc-stat-number">{count}+</div>
      <div className="svc-stat-label">{label}</div>
    </div>
  );
};

const Services = () => {
  const [modal, setModal] = useState(false);

  useEffect(() => {
    if (!modal) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') setModal(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [modal]);

  return (
    <main id="services-page">
      <section className="svc-hero" id="services-hero">
        <div className="container svc-hero-grid">
          <div className="svc-hero-copy">
            <div className="section-label">Our Services</div>
            <h1 className="svc-hero-title">
              Technology
              {' '}<br />
              Solutions for
              {' '}<br />
              a <span>Smarter Tomorrow.</span>
            </h1>
            <p className="svc-hero-desc">
              NexCrest IT Services cover custom software development,
              website development, mobile apps, ERP, CRM, AI chatbots
              and digital transformation for businesses in Kerala,
              Kannur, Kozhikode, India and Dubai.
            </p>
            <div className="svc-hero-actions">
              <Link to="/contact" className="svc-hero-cta">
                Get Started
                <span>
                  <ArrowRight size={16} />
                </span>
              </Link>
              <button type="button" className="svc-hero-video" onClick={() => setModal(true)}>
                <span>
                  <Play size={12} fill="currentColor" />
                </span>
                Watch Video
              </button>
            </div>
          </div>

          <div className="svc-hero-visual">
            <img src={assetUrl('/images/services-hero-monolith.webp')} alt="Solutions that create real impact" width={1229} height={1280} fetchPriority="high" />
            <div className="svc-hero-pills">
              <span>Automate</span>
              <span>Simplify</span>
              <span>Grow</span>
            </div>
            <p className="svc-hero-script">Your Technology Partner</p>
          </div>
        </div>
      </section>

      <section className="svc-stats-wrap">
        <div className="container">
          <div className="svc-stats">
            {stats.map((stat) => (
              <StatItem key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      <ProductShowcase />

      <section className="svc-custom section" id="custom-software">
        <div className="container">
          <div className="svc-custom-header">
            <div>
              <div className="section-label">Custom Software Development</div>
              <h2 className="section-title">
                Tailored Solutions for
                {' '}<br />
                Unique Needs
              </h2>
            </div>
            <div className="svc-custom-right">
              <p>
                We develop custom software solutions, websites, mobile
                apps, ERP, CRM and AI chatbots to help you overcome
                unique business challenges and achieve your goals.
              </p>
              <Link to="/contact" className="btn-link svc-custom-discuss">
                Discuss a project <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="svc-custom-grid">
            {customs.map((item) => (
              <article className="svc-custom-card" key={item.title}>
                <div className="svc-custom-visual">
                  <img src={item.image} alt="" width={470} height={354} loading="lazy" decoding="async" />
                </div>
                <div className="svc-custom-body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <Link to="/contact" className="showcase-link">
                    Ask about {item.title}
                    <span>
                      <ArrowRight size={13} />
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-process section" id="process-section">
        <div className="container">
          <div className="svc-process-header">
            <div>
              <div className="section-label">Our Process</div>
              <h2 className="section-title">How We Work</h2>
            </div>
            <p>
              A simple and transparent process to
              deliver the right solution for your business.
            </p>
          </div>
          <div className="svc-steps">
            {steps.map((step, index) => (
              <div className="svc-step" key={step.num}>
                <div className="svc-step-num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
                {index < steps.length - 1 && <div className="svc-step-line" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-why section" id="why-nexcrest">
        <div className="container">
          <div className="section-label">Why Choose Nexcrest</div>
          <h2 className="section-title">More Than Just Software</h2>
          <div className="svc-why-grid">
            {reasons.map((reason) => (
              <article className="svc-why-card" key={reason.title}>
                <img src={reason.image} alt="" className="svc-why-bg" loading="lazy" decoding="async" />
                <h3>{reason.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section seo-copy-wrap">
        <div className="container">
          <div className="section-label">NexCrest IT Services</div>
          <SeoCopy topics={['web', 'mobile', 'ai', 'automation', 'seo', 'tech']} />
        </div>
      </section>

      <section className="svc-cta-section">
        <div className="container">
          <div className="svc-cta">
            <div>
              <div className="section-label">Let’s Build Together</div>
              <h2>
                Turn your ideas
                {' '}<br />
                into real solutions.
              </h2>
            </div>
            <div className="svc-cta-right">
              <p>Let’s discuss how we can help your business grow with technology.</p>
              <Link to="/contact" className="btn btn-primary">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {modal && (
        <div className="svc-modal" role="presentation" onClick={() => setModal(false)}>
          <div
            className="svc-modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="svc-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className="svc-modal-close" onClick={() => setModal(false)} aria-label="Close">
              <X size={18} />
            </button>
            <div className="svc-modal-media">
              <img src={assetUrl('/images/services-hero-monolith.webp')} alt="" />
            </div>
            <div className="svc-modal-body">
              <p className="section-label" id="svc-modal-title">Our Services</p>
              <h3>Solutions that create real impact.</h3>
              <p>
                See how Nexcrest combines ready-to-use business systems and custom software
                to help organizations operate smarter, faster, and with more control.
              </p>
              <Link to="/contact" className="btn btn-primary" onClick={() => setModal(false)}>
                Talk to our team
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Services;
