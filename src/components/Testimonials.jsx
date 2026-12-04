import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      text: '"Nexcrest helped us streamline our entire academic operations. Their team is professional and responsive."',
      author: 'Dr. Sameer Ali',
      role: 'Director, Learning Hub',
      initials: 'SA',
      stars: 5,
    },
    {
      text: '"The CRM solution has transformed the way we manage our customers. It\'s simple, effective and exactly what we needed."',
      author: 'Priya Menon',
      role: 'Operations Head, Retail Group',
      initials: 'PM',
      stars: 5,
    },
    {
      text: '"Great support and a highly skilled team. They delivered exactly what we envisioned."',
      author: 'Rohit Varma',
      role: 'CEO, TradeMax',
      initials: 'RV',
      stars: 5,
    },
  ];

  return (
    <section className="testimonials section" id="testimonials-section">
      <div className="container">
        <div className="testimonials-header">
          <div>
            <div className="section-label">Testimonials</div>
            <h2 className="section-title">
              Hear what our <br />clients say about us
            </h2>
          </div>
          <div className="testimonials-header-right">
            <p className="testimonials-tagline">Real stories. Real impact.</p>
            <div className="testimonials-nav">
              <button className="testimonials-nav-btn" aria-label="Previous">
                <ChevronLeft size={18} />
              </button>
              <button className="testimonials-nav-btn" aria-label="Next">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div className="glass-card testimonial-card" key={index}>
              <p className="testimonial-text">{testimonial.text}</p>
              <div className="testimonial-footer">
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{testimonial.initials}</div>
                  <div className="testimonial-author-info">
                    <h3>{testimonial.author}</h3>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
                <div className="testimonial-stars">
                  {[...Array(testimonial.stars)].map((_, i) => (
                    <Star key={i} size={14} fill="#FFB800" stroke="#FFB800" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
