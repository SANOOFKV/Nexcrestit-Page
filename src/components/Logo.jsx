import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/assetUrl';

const Logo = ({ className = '', variant = 'split' }) => {
  if (variant === 'lockup') {
    return (
      <Link to="/" className={`brand-logo brand-logo-lockup ${className}`.trim()} aria-label="Nexcrest home">
        <img src={assetUrl('/images/nexcrest-lockup.png?v=2')} alt="Nexcrest" loading="lazy" decoding="async" />
      </Link>
    );
  }

  return (
    <Link to="/" className={`brand-logo ${className}`.trim()} aria-label="Nexcrest home">
      <span className="brand-logo-mark-wrap">
        <img src={assetUrl('/images/nexcrest-mark.png?v=2')} alt="" className="brand-logo-mark" />
      </span>
      <span className="brand-logo-word" aria-hidden="true">
        <span className="brand-nex">NEX</span>
        <span className="brand-crest">CREST</span>
      </span>
    </Link>
  );
};

export default Logo;
