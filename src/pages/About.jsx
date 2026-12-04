import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Lightbulb,
  ShieldCheck,
  Users,
  TrendingUp,
  Check,
  X,
} from 'lucide-react';
import SeoCopy from '../components/SeoCopy';
import { leadership as team } from '../data/members.js';
import { assetUrl } from '../utils/assetUrl';
import './About.css';

const stats = [
  { value: 250, label: 'Projects Delivered' },
  { value: 100, label: 'Happy Clients' },
  { value: 15, label: 'Industries Served' },
  { value: 8, label: 'Years of Experience' },
];

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    desc: 'We explore new ideas and technologies to solve real-world problems.',
  },
  {
    icon: ShieldCheck,
    title: 'Integrity',
    desc: 'We build trust through transparency, honesty, and accountability.',
  },
  {
    icon: Users,
    title: 'Customer Focus',
    desc: 'Your success is our priority. We listen, adapt, and deliver value.',
  },
  {
    icon: TrendingUp,
    title: 'Long-Term Impact',
    desc: 'We create sustainable solutions that grow with your business.',
  },
];

const reasons = [
  'Industry-focused solutions',
  'Experienced and passionate team',
  'Scalable and secure systems',
  'Long-term partnership',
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
    <div className="about-stat" ref={ref}>
      <div className="about-stat-number">{count}+</div>
      <div className="about-stat-label">{label}</div>
    </div>
  );
};

const LinkedInIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zM8.5 8.5h3.8v2.1h.05c.53-1 1.84-2.1 3.79-2.1 4.05 0 4.8 2.67 4.8 6.14V24h-4v-7.7c0-1.84-.03-4.2-2.56-4.2-2.56 0-2.95 2-2.95 4.06V24h-4V8.5z" />
  </svg>
);

const About = () => {
  const [modal, setModal] = useState(null);
  const teamTrackRef = useRef(null);

  useEffect(() => {
    if (!modal) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (event) => {
      if (event.key === 'Escape') setModal(null);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [modal]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollTeam = (direction) => {
    const track = teamTrackRef.current;
    if (!track) return;
    const amount = Math.min(track.clientWidth * 0.72, 360);
    track.scrollBy({ left: direction * amount, behavior: 'smooth' });
  };

  return (
    <main id="about-page">
      <section className="about-hero" id="about-hero">
        <div className="about-hero-tags">
          <span>PEOPLE</span>
          <span>IDEAS</span>
          <span>TECHNOLOGY</span>
          <span>GROWTH</span>
        </div>
        <p className="about-hero-brighter">A BRIGHTER TOMORROW</p>

        <div className="container about-hero-grid">
          <div className="about-hero-copy">
            <div className="section-label">About Us</div>
            <h1 className="about-hero-title">
              Technology
              {' '}<br />
              with a Purpose.
            </h1>
            <p className="about-hero-desc">
              At NexCrest IT LLP — NexCrest Technologies and
              NexCrest Software Solutions — we build intelligent
              software for businesses in Kerala, Kannur, Kozhikode
              and India, and for teams in Dubai and the UAE.
            </p>
            <div className="about-hero-actions">
              <button
                type="button"
                className="about-hero-story-btn"
                onClick={() => scrollTo('about-story')}
              >
                Our Story
                <span>
                  <ArrowRight size={16} />
                </span>
              </button>
              <button
                type="button"
                className="about-hero-video-btn"
                onClick={() => setModal('story')}
              >
                <span>
                  <Play size={12} fill="currentColor" />
                </span>
                Watch Video
              </button>
            </div>
          </div>

          <div className="about-hero-visual">
            <img
              src={assetUrl('/images/about-hero-monolith.webp')}
              alt="Nexcrest ideas, systems, and impact"
              width={864}
              height={1152}
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="about-stats-wrap" id="about-stats">
        <div className="container">
          <div className="about-stats">
            {stats.map((stat) => (
              <StatItem key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      <section className="about-story section" id="about-story">
        <div className="container about-story-grid">
          <div className="about-story-copy">
            <div className="section-label">Our Story</div>
            <h2 className="section-title">
              From an Idea to
              {' '}<br />
              a Real Impact.
            </h2>
            <p className="section-subtitle">
              NexCrest IT LLP was founded in Kerala with a simple
              belief — that technology should make businesses easier,
              smarter and more human. NexCrest Kannur and NexCrest
              Kozhikode now serve India, Kochi, Dubai and the UAE as
              a trusted software company and technology partner.
            </p>
            <button
              type="button"
              className="btn-link about-story-link"
              onClick={() => scrollTo('about-team')}
            >
              Our Journey <ArrowRight size={14} />
            </button>
          </div>

          <div className="about-story-media">
            <img src={assetUrl('/images/about-story-office.webp')} alt="Nexcrest IT LLP office reception" width={1600} height={900} loading="lazy" decoding="async" />
            <div className="about-story-caption">
              <h3>
                Turning
                {' '}<br />
                ideas into
                {' '}<br />
                opportunities.
              </h3>
              <p>PEOPLE · IDEAS · TECHNOLOGY</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values section" id="about-values">
        <div className="container">
          <div className="section-label">Our Values</div>
          <h2 className="section-title">What Drives Us</h2>
          <div className="about-values-grid">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <article className="about-value-card" key={value.title}>
                  <div className="about-value-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{value.title}</h3>
                  <p>{value.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="about-why section" id="about-why">
        <div className="container about-why-grid">
          <div className="about-why-media">
            <img src={assetUrl('/images/about-workspace.webp')} alt="Nexcrest office interior" loading="lazy" decoding="async" />
            <div className="about-why-brand">
              <div>
                <strong>NEXCREST IT LLP</strong>
                <span>IDEAS · SYSTEMS · IMPACT</span>
              </div>
            </div>
            <button
              type="button"
              className="about-why-tour"
              onClick={() => setModal('tour')}
            >
              <span>
                <Play size={14} fill="currentColor" />
              </span>
              Take a Tour of Our Workspace
            </button>
          </div>

          <div className="about-why-copy">
            <div className="section-label">Why Choose Nexcrest</div>
            <h2 className="section-title">
              More Than Just
              {' '}<br />
              a Software Company
            </h2>
            <p className="section-subtitle">
              We combine industry expertise, technical
              excellence, and a people-first approach to deliver
              solutions that make a real difference.
            </p>
            <ul className="about-why-list">
              {reasons.map((reason) => (
                <li key={reason}>
                  <Check size={14} />
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="about-team section" id="about-team">
        <div className="container">
          <div className="about-team-head">
            <div className="about-team-head-copy">
              <div className="about-team-kicker">/ OUR TEAM</div>
              <h2 className="about-team-title">
                Meet Our <span>Leadership</span> Team
              </h2>
              <p>
                A passionate team of innovators, problem-solvers, and dreamers
                driving technology for a better tomorrow.
              </p>
            </div>

            <div className="about-team-head-aside">
              <div className="about-team-words">
                <i />
                <div>
                  <span>PEOPLE</span>
                  <span>IDEAS</span>
                  <span>TECHNOLOGY</span>
                  <span>TOGETHER</span>
                </div>
              </div>
              <div className="about-team-controls">
                <Link to="/team" className="about-team-view">
                  View All Members
                  <ArrowRight size={16} />
                </Link>
                <div className="about-team-arrows">
                  <button type="button" aria-label="Previous team members" onClick={() => scrollTeam(-1)}>
                    <ChevronLeft size={18} />
                  </button>
                  <button type="button" aria-label="Next team members" onClick={() => scrollTeam(1)}>
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="about-team-grid" ref={teamTrackRef}>
            {team.map((member) => (
              <article className="about-team-card" key={member.name}>
                <img src={member.photo} alt={member.name} />
                <div className="about-team-meta">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
                <div className="about-team-actions">
                  <a
                    href="https://www.linkedin.com"
                    className="about-team-btn"
                    aria-label={`${member.name} on LinkedIn`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <LinkedInIcon />
                  </a>
                  <button type="button" className="about-team-btn" aria-label={`${member.name} profile`}>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section seo-copy-wrap">
        <div className="container">
          <div className="section-label">About NexCrest</div>
          <SeoCopy topics={['brand', 'startups']} />
        </div>
      </section>

      <section className="about-cta-section" id="about-cta">
        <div className="container">
          <div className="about-cta">
            <h2>
              Ready to create
              {' '}<br />
              what’s next?
            </h2>
            <div className="about-cta-right">
              <p>Let’s discuss how we can help your business grow with technology.</p>
              <Link to="/contact" className="btn btn-primary">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {modal && (
        <div className="about-modal" role="presentation" onClick={() => setModal(null)}>
          <div
            className="about-modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="about-modal-close"
              onClick={() => setModal(null)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <div className="about-modal-media">
              <img
                src={assetUrl(modal === 'tour' ? '/images/about-workspace.webp' : '/images/about-hero-monolith.webp')}
                alt=""
              />
            </div>
            <div className="about-modal-body">
              <p className="section-label" id="about-modal-title">
                {modal === 'tour' ? 'Workspace Tour' : 'Our Story'}
              </p>
              <h3>
                {modal === 'tour'
                  ? 'A space built for ideas, systems, and impact.'
                  : 'Technology with a purpose.'}
              </h3>
              <p>
                {modal === 'tour'
                  ? 'Walk through how our team designs, builds, and ships software for growing businesses — from first conversation to long-term partnership.'
                  : 'Nexcrest started with a belief that software should feel human. Watch how that idea became a company helping businesses operate smarter.'}
              </p>
              <Link to="/contact" className="btn btn-primary" onClick={() => setModal(null)}>
                Talk to our team
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default About;
