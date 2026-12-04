import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Play,
  MessageCircle,
  Users,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  Clock,
  User,
  ChevronDown,
  Send,
  Plus,
  X,
  Award,
  Heart,
  Network,
  Rocket,
} from 'lucide-react';
import SeoCopy from '../components/SeoCopy';
import { assetUrl } from '../utils/assetUrl';
import { company } from '../data/company';
import './Contact.css';

const highlights = [
  { icon: MessageCircle, title: 'Quick Response', desc: 'We reply within 24 hours' },
  { icon: Users, title: 'Expert Consultation', desc: 'Get the right guidance' },
  { icon: ShieldCheck, title: 'Tailored Solutions', desc: 'Built for your needs' },
];

const inquiryTypes = [
  'Custom Software',
  'Ready-to-Use Products',
  'AI & Automation',
  'Partnership',
  'Support',
  'Other',
];

const channels = [
  {
    icon: Phone,
    title: 'Call Us',
    lines: [company.phoneDisplay, '+91 4935 123456'],
    href: `tel:${company.phone}`,
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: [company.email, company.supportEmail],
    href: `mailto:${company.email}`,
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['Kozhikode & Kannur, Kerala, India', 'Also Dubai & UAE'],
    href: 'https://maps.google.com/?q=Kozhikode,+Kerala,+India',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    lines: ['Mon - Sat | 9:00 AM - 6:00 PM', '(Except Public Holidays)'],
  },
];

const stats = [
  { value: 250, label: 'Projects Delivered', icon: Rocket },
  { value: 100, label: 'Happy Clients', icon: Heart },
  { value: 15, label: 'Industries Served', icon: Network },
  { value: 8, label: 'Years of Experience', icon: Award },
];

const faqs = [
  {
    q: 'How quickly can I get a response?',
    a: 'We typically reply within 24 hours on business days. Urgent requests are prioritized by our team as soon as they come in.',
  },
  {
    q: 'Do you provide free consultation?',
    a: 'Yes. We offer a free discovery call to understand your goals and recommend the right product or custom solution.',
  },
  {
    q: 'Can I request a demo before purchase?',
    a: 'Absolutely. We can walk you through a live demo of our ready-to-use systems so you can see the workflow before you decide.',
  },
  {
    q: 'What industries do you serve?',
    a: 'We work with education, healthcare, trading, manufacturing, services, and corporate teams across Kerala and beyond.',
  },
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
          setValue(Math.round(end * (1 - (1 - progress) ** 3)));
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

const StatItem = ({ value, label, icon: Icon }) => {
  const [count, ref] = useCountUp(value);
  return (
    <div className="ct-stat" ref={ref}>
      <div className="ct-stat-icon">
        <Icon size={18} />
      </div>
      <div>
        <div className="ct-stat-number">{count}+</div>
        <div className="ct-stat-label">{label}</div>
      </div>
    </div>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiry: '',
    message: '',
  });
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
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

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
    setFormData({ name: '', email: '', phone: '', inquiry: '', message: '' });
  };

  const scrollToForm = () => {
    document.getElementById('contact-form-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main id="contact-page">
      <section className="ct-hero">
        <div className="container ct-hero-grid">
          <div className="ct-hero-copy">
            <div className="section-label">Contact Us</div>
            <h1 className="ct-hero-title">
              Let’s Start
              {' '}<br />
              a <span>Conversation.</span>
            </h1>
            <p className="ct-hero-desc">
              Have a project in mind or want to learn more about our solutions?
              We’re here to listen, guide, and help you turn your ideas into
              real solutions.
            </p>
            <div className="ct-hero-actions">
              <button type="button" className="ct-hero-cta" onClick={scrollToForm}>
                Get in Touch
                <span>
                  <ArrowRight size={16} />
                </span>
              </button>
              <button type="button" className="ct-hero-video" onClick={() => setModal(true)}>
                <span>
                  <Play size={12} fill="currentColor" />
                </span>
                Watch Our Story
              </button>
            </div>
            <div className="ct-hero-highlights">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <article className="ct-highlight" key={item.title}>
                    <div className="ct-highlight-icon">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="ct-highlight-title">{item.title}</p>
                      <p>{item.desc}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="ct-hero-visual">
            <img src={assetUrl('/images/contact-hero.webp')} alt="Let’s connect with Nexcrest" width={1280} height={720} fetchPriority="high" />
            <div className="ct-hero-chips">
              <a href={`mailto:${company.email}`}><Mail size={13} /> Email Us</a>
              <a href={`tel:${company.phone}`}><Phone size={13} /> Call Us</a>
              <a href="https://maps.google.com/?q=Kozhikode,+Kerala" target="_blank" rel="noreferrer">
                <MapPin size={13} /> Visit Us
              </a>
              <button type="button" onClick={scrollToForm}>
                <Send size={13} /> Let’s Talk
              </button>
            </div>
            <div className="ct-hero-side">
              <p>IDEAS <br />PEOPLE <br />TECHNOLOGY <br />GROWTH</p>
              <span />
              <strong>YOUR <br />TECHNOLOGY <br />PARTNER</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="ct-main section" id="contact-form-section">
        <div className="container ct-main-grid">
          <div>
            <div className="section-label">Send Us a Message</div>
            <h2 className="section-title">Get in Touch</h2>
            <p className="ct-main-sub">Fill out the form and our team will get back to you shortly.</p>

            <form className="ct-form" onSubmit={handleSubmit}>
              <div className="ct-form-row">
                <label className="ct-field">
                  <User size={16} />
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </label>
                <label className="ct-field">
                  <Mail size={16} />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email *"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>
              <div className="ct-form-row">
                <label className="ct-field">
                  <Phone size={16} />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </label>
                <label className="ct-field">
                  <ChevronDown size={16} className="ct-select-icon" />
                  <select
                    name="inquiry"
                    value={formData.inquiry}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Inquiry Type</option>
                    {inquiryTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="ct-field ct-field-area">
                <Send size={16} />
                <textarea
                  name="message"
                  placeholder="Your Message *"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </label>
              <button type="submit" className="ct-submit">
                {sent ? 'Message Sent' : 'Send Message'}
                <span>
                  <ArrowRight size={16} />
                </span>
              </button>
            </form>
          </div>

          <div>
            <div className="section-label">Our Contact Info</div>
            <h2 className="section-title">Let’s Talk</h2>
            <p className="ct-main-sub">Reach out to us through any of the following channels.</p>
            <div className="ct-channels">
              {channels.map((channel) => {
                const Icon = channel.icon;
                const inner = (
                  <>
                    <div className="ct-channel-icon">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3>{channel.title}</h3>
                      {channel.lines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                    <span className="ct-channel-arrow">
                      <ArrowRight size={14} />
                    </span>
                  </>
                );
                return channel.href ? (
                  <a
                    className="ct-channel"
                    key={channel.title}
                    href={channel.href}
                    target={channel.href.startsWith('http') ? '_blank' : undefined}
                    rel={channel.href.startsWith('http') ? 'noreferrer' : undefined}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="ct-channel" key={channel.title}>{inner}</div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="ct-location section">
        <div className="container ct-location-grid">
          <div className="ct-map">
            <iframe
              title="Nexcrest office in Kozhikode"
              src="https://maps.google.com/maps?q=Kozhikode,+Kerala,+India&z=13&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="ct-map-pin">
              <MapPin size={16} />
              <div>
                <strong>NEXCREST IT LLP</strong>
                <span>Kozhikode, Kerala</span>
              </div>
            </div>
          </div>
          <div className="ct-location-copy">
            <div className="section-label">Our Location</div>
            <h2 className="section-title">Find Us Here</h2>
            <p>
              We’re located in the heart of Kozhikode, easily
              accessible and always ready to welcome you.
            </p>
            <a
              className="ct-maps-btn"
              href="https://www.google.com/maps/search/?api=1&query=Nexcrest+IT+LLP+Kozhikode+Kerala"
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps
              <span>
                <ArrowRight size={16} />
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="ct-stats-wrap">
        <div className="container">
          <div className="ct-stats">
            {stats.map((stat) => (
              <StatItem key={stat.label} value={stat.value} label={stat.label} icon={stat.icon} />
            ))}
          </div>
        </div>
      </section>

      <section className="ct-faq section" id="contact-faq">
        <div className="container ct-faq-grid">
          <div>
            <div className="section-label">FAQ</div>
            <h2 className="section-title">
              Frequently
              {' '}<br />
              Asked Questions
            </h2>
            <p className="ct-main-sub">
              Quick answers to common questions.
              Can’t find what you’re looking for?
              Feel free to contact us.
            </p>
            <button
              type="button"
              className="btn-link"
              onClick={() => setOpenFaq('all')}
            >
              View all FAQs <ArrowRight size={14} />
            </button>
          </div>
          <div className="ct-faq-list">
            {faqs.map((faq, index) => (
              <article className={`ct-faq-item ${openFaq === 'all' || openFaq === index ? 'open' : ''}`} key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  aria-expanded={openFaq === 'all' || openFaq === index}
                >
                  {faq.q}
                  <Plus size={16} />
                </button>
                <p>{faq.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section seo-copy-wrap">
        <div className="container">
          <div className="section-label">Where we work</div>
          <SeoCopy topics={['locations', 'hire']} />
        </div>
      </section>

      <section className="ct-cta-section">
        <div className="container">
          <div className="ct-cta">
            <div>
              <div className="section-label">Let’s Start a Conversation</div>
              <h2>
                Turn your ideas
                {' '}<br />
                into real solutions.
              </h2>
            </div>
            <div className="ct-cta-right">
              <p>We’re here to help you grow with technology. Let’s create something amazing together.</p>
              <button type="button" className="btn btn-primary" onClick={scrollToForm}>
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      </section>

      {modal && (
        <div className="ct-modal" role="presentation" onClick={() => setModal(false)}>
          <div
            className="ct-modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ct-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className="ct-modal-close" onClick={() => setModal(false)} aria-label="Close">
              <X size={18} />
            </button>
            <div className="ct-modal-media">
              <img src={assetUrl('/images/contact-hero.webp')} alt="" />
            </div>
            <div className="ct-modal-body">
              <p className="section-label" id="ct-modal-title">Our Story</p>
              <h3>Let’s start a conversation.</h3>
              <p>
                Nexcrest helps businesses turn ideas into working software — from ready-to-use
                systems to fully custom products, with a team that stays with you after launch.
              </p>
              <button type="button" className="btn btn-primary" onClick={() => { setModal(false); scrollToForm(); }}>
                Talk to our team
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Contact;
