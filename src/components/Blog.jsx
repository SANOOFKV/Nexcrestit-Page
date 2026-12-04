import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/assetUrl';
import './Blog.css';

const Blog = () => {
  const featured = {
    tag: 'Business',
    date: 'Sep 12, 2026',
    title: 'How AI is reshaping business operations',
    image: assetUrl('/images/blog-orb.webp'),
  };

  const posts = [
    {
      tag: 'Business',
      date: 'Aug 28, 2026',
      title: 'Choosing the right software for your growing business',
      image: assetUrl('/images/why-visual.webp'),
    },
    {
      tag: 'Technology',
      date: 'Aug 10, 2026',
      title: 'Building scalable systems for modern teams',
      image: assetUrl('/images/blog-orb.webp'),
    },
  ];

  return (
    <section className="blog-section section" id="blog-section">
      <div className="container">
        <div className="blog-header">
          <div>
            <div className="section-label">Our Blog</div>
            <h2 className="section-title">
              Insights, updates <br />and ideas
            </h2>
          </div>
          <Link to="/about" className="btn-link">
            View all articles <ArrowRight size={14} />
          </Link>
        </div>

        <div className="blog-layout">
          <Link to="/about" className="glass-card blog-featured">
            <img src={featured.image} alt="" className="blog-featured-img" loading="lazy" decoding="async" />
            <div className="blog-featured-overlay">
              <div className="blog-card-meta">
                <span className="blog-card-meta-tag">{featured.tag}</span>
                <span>{featured.date}</span>
              </div>
              <h3 className="blog-featured-title">{featured.title}</h3>
            </div>
          </Link>

          <div className="blog-list">
            {posts.map((post) => (
              <Link to="/about" className="glass-card blog-list-card" key={post.title}>
                <div className="blog-list-body">
                  <div className="blog-card-meta">
                    <span className="blog-card-meta-tag">{post.tag}</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="blog-list-title">{post.title}</h3>
                  <span className="blog-list-link">
                    Read article <ArrowRight size={13} />
                  </span>
                </div>
                <div className="blog-list-thumb">
                  <img src={post.image} alt="" loading="lazy" decoding="async" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
