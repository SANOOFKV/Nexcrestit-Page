import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';
import './ProductShowcase.css';

export const productItems = [
  {
    name: 'CRM',
    tag: 'Sales',
    title: 'Close deals, not tabs',
    desc: 'Pipeline, follow-ups, and relationships in one living workspace.',
    image: '/images/product-crm.webp',
    to: 'https://crm.nexcrestit.com/',
    external: true,
    cta: 'Explore CRM',
  },
  {
    name: 'Institute',
    tag: 'Education',
    title: 'Campus, under control',
    desc: 'Admissions to academics — one system for the whole institution.',
    image: '/images/product-institute.webp',
    to: '/products',
    cta: 'Explore campus OS',
  },
  {
    name: 'HRM',
    tag: 'People',
    title: 'Teams that stay in flow',
    desc: 'Hire, coach, and retain — from the first offer to every review.',
    image: '/images/product-hrm.webp',
    to: '/products',
    cta: 'Explore HRM',
  },
  {
    name: 'Service',
    tag: 'Support',
    title: 'Tickets that actually close',
    desc: 'Assign, track, and resolve before the queue becomes a backlog.',
    image: '/images/product-service.webp',
    to: 'https://nexeraerp.com/',
    external: true,
    cta: 'Explore service desk',
  },
  {
    name: 'Trading ERP',
    tag: 'Commerce',
    title: 'Trade without the tangle',
    desc: 'Purchase, sales, stock, and accounts — one ledger, zero guesswork.',
    image: '/images/product-trading.webp',
    to: '/products',
    cta: 'Explore trading ERP',
  },
  {
    name: 'School',
    tag: 'Schools',
    title: 'Every classroom, connected',
    desc: 'Students, staff, exams, and parents running in one rhythm.',
    image: '/images/product-school.webp',
    to: '/products',
    cta: 'Explore school OS',
  },
  {
    name: 'Manufacturing',
    tag: 'Industry',
    title: 'From plan to product',
    desc: 'Production, inventory, and cost — tight from the shop floor up.',
    image: '/images/product-manufacturing.webp',
    to: '/products',
    cta: 'Explore manufacturing',
  },
  {
    name: 'More products',
    tag: 'Coming soon',
    title: 'Bigger systems, loading',
    desc: 'New products are in the lab. Be first when they go live.',
    image: '/images/product-coming-soon.webp',
    to: '/contact',
    cta: 'Stay in the loop',
    comingSoon: true,
  },
];

/**
 * showHeader: render the section's own H2 heading (home page). On the products
 * page the page H1 is the heading, so the cards become H2s and the first
 * image loads eagerly because it is above the fold.
 */
const ProductShowcase = ({ showHeader = true }) => {
  const CardHeading = showHeader ? 'h3' : 'h2';
  return (
  <section className="showcase section" id="products-section">
    <div className="container">
      {showHeader && (
        <div className="showcase-header">
          <div>
            <div className="section-label">Our Products</div>
            <h2 className="section-title">
              Systems that
              {' '}<br />
              <span className="text-accent">run the business</span>
            </h2>
          </div>
          <div className="showcase-header-right">
            <p>
              Ready-to-use platforms with the polish of a custom build —
              designed to manage, automate, and grow.
            </p>
            <Link to="/products" className="showcase-view-all">
              View all products
              <span>
                <ArrowRight size={16} />
              </span>
            </Link>
          </div>
        </div>
      )}

      <div className="showcase-grid">
        {productItems.map((product, index) => {
          const eager = !showHeader && index === 0;
          const cardClass = `product-card${product.comingSoon ? ' is-soon' : ''}`;
          const cardBody = (
            <>
              <div className="product-card-media">
                <img
                  src={assetUrl(product.image)}
                  alt={product.name}
                  width={1600}
                  height={900}
                  loading={eager ? 'eager' : 'lazy'}
                  fetchPriority={eager ? 'high' : undefined}
                  decoding="async"
                />
                <span className="product-card-tag">{product.tag}</span>
              </div>
              <div className="product-card-body">
                <p className="product-card-name">{product.name}</p>
                <CardHeading>{product.title}</CardHeading>
                <p className="product-card-desc">{product.desc}</p>
                <span className="product-card-cta">
                  {product.cta}
                  <i>
                    <ArrowRight size={14} />
                  </i>
                </span>
              </div>
            </>
          );

          return product.external ? (
            <a
              key={product.name}
              href={product.to}
              className={cardClass}
              target="_blank"
              rel="noreferrer"
            >
              {cardBody}
            </a>
          ) : (
            <Link key={product.name} to={product.to} className={cardClass}>
              {cardBody}
            </Link>
          );
        })}
      </div>
    </div>
  </section>
  );
};

export default ProductShowcase;
