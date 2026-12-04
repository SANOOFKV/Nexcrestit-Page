import { useState } from 'react';
import { Plus } from 'lucide-react';
import './FAQ.css';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: 'What services does Nexcrest IT LLP provide?',
      answer: 'We provide custom software development, ready-to-use business platforms (CRM, HRM, ERP, POS), AI & automation solutions, and long-term support and maintenance services tailored to your industry.',
    },
    {
      question: 'Are your products cloud-based?',
      answer: 'Yes, all our products are cloud-ready and can also be deployed on-premises depending on your preference. We offer flexible deployment options to suit your infrastructure needs.',
    },
    {
      question: 'Do you offer custom software development?',
      answer: 'Absolutely. We specialize in building tailored software solutions from scratch — web applications, mobile apps, and enterprise systems designed to match your unique business workflows.',
    },
    {
      question: 'How can I get started with a project?',
      answer: 'Simply reach out through our contact form or give us a call. We\'ll schedule a free consultation to understand your needs and propose the best solution for your business.',
    },
    {
      question: 'Can you build an ERP, CRM or mobile app for my business?',
      answer: 'Yes. We build custom ERP and CRM systems, Flutter mobile apps, websites and AI chatbots, shaped around how your business already works. We work with clients across Kerala and India, and in Dubai and the UAE.',
    },
    {
      question: 'Can I hire developers to work with my team?',
      answer: 'Yes. Our Flutter, Laravel and React developers can join your project as a dedicated team or take on a complete build from start to finish.',
    },
    {
      question: 'Do you offer SEO and digital marketing?',
      answer: 'Yes. We offer technical and local SEO, Google Business Profile optimisation, and Google and Meta ad campaigns, to help your website bring in enquiries.',
    },
  ];

  return (
    <section className="faq-section section" id="faq-section">
      <div className="container">
        <div className="faq-header">
          <div className="section-label">FAQ</div>
          <h2 className="section-title">Frequently asked questions</h2>
        </div>

        <div className="faq-grid">
          {faqs.map((faq, index) => (
            <div
              className={`faq-item ${activeIndex === index ? 'active' : ''}`}
              key={faq.question}
            >
              <button
                className="faq-question"
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                aria-expanded={activeIndex === index}
                id={`faq-question-${index}`}
              >
                {faq.question}
                <span className="faq-icon">
                  <Plus size={16} />
                </span>
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
