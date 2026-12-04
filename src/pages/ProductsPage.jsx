import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductShowcase from '../components/ProductShowcase';
import SeoCopy from '../components/SeoCopy';
import './Pages.css';

const ProductsPage = () => (
  <main id="products-page">
    <div className="page-header">
      <div className="container">
        <div className="section-label">Our Products</div>
        <h1 className="section-title">
          Systems that
          {' '}<br />
          run the business
        </h1>
        <p className="section-subtitle">
          Ready-to-use CRM, HRM, school ERP, trading ERP and service
          management software, built by NexCrest IT and tailored to
          the way your business works.
        </p>
      </div>
    </div>

    <ProductShowcase showHeader={false} />

    <section className="section seo-copy-wrap">
      <div className="container">
        <div className="section-label">Business systems</div>
        <SeoCopy topics={['erp', 'crm', 'accounting', 'education', 'industry']} />
      </div>
    </section>

    <section className="cta-section">
      <div className="container">
        <div className="glass-card cta-box" style={{ borderRadius: 'var(--radius-2xl)' }}>
          <h3>Need a custom product?</h3>
          <p>We build tailored solutions. Let’s discuss what your business needs.</p>
          <Link to="/contact" className="btn btn-primary">
            Contact Us <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  </main>
);

export default ProductsPage;
