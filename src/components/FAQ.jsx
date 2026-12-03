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
      question: 'How to build an ERP system, CRM system or mobile app for business?',
      answer: 'NexCrest Developers handle custom ERP project development, CRM software development, Flutter app development, website development and AI chatbot development — from Kerala, Kannur and Kozhikode to Dubai and the UAE.',
    },
    {
      question: 'Can I hire Flutter, Laravel or web developers in Kerala?',
      answer: 'Yes. Hire software developers in Kerala, hire Flutter app developers in India, hire Laravel developers in Kerala or hire web developers in India. NexCrest is a Flutter development company, Laravel development company and React JS development company based in Kannur and Kozhikode.',
    },
    {
      question: 'Do you offer SEO and digital marketing in Kerala?',
      answer: 'Yes. We work as an SEO company in Kerala and a digital marketing company in Kerala — local SEO, Google ranking services, Google Ads management, Meta Ads management and website SEO optimization for Kannur, Kozhikode and Calicut.',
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
