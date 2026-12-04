import { assetUrl } from '../utils/assetUrl';
import './Clients.css';

const logos = [
  { src: '/images/clients/magnus.png', alt: 'Magnus Institute of Technology' },
  { src: '/images/clients/grandis.png', alt: 'Grandis Technology' },
  { src: '/images/clients/merchx.png', alt: 'MERCHX' },
  { src: '/images/clients/lyfe.png', alt: 'LyFe' },
  { src: '/images/clients/alims.png', alt: 'ALIMS' },
  { src: '/images/clients/mpk.png', alt: 'MPK Foods' },
  { src: '/images/clients/magnus-care.png', alt: 'Magnus Care' },
  { src: '/images/clients/aider.png', alt: 'Aider Magnus' },
  { src: '/images/clients/temple.png', alt: 'Sree Thirumandhamkunnu Bhagavathi Temple' },
  { src: '/images/clients/hu.png', alt: 'HU Store' },
  { src: '/images/clients/eyecare.png', alt: 'Eye Care Optical' },
  { src: '/images/clients/md.png', alt: 'M&D Innovations' },
  { src: '/images/clients/blue-yarn.png', alt: 'Blue Yarn' },
  { src: '/images/clients/mel.png', alt: 'MEL Islamic School' },
  { src: '/images/clients/m-kitchen.png', alt: 'Magic Malabar' },
  { src: '/images/clients/s-mark.png', alt: 'Partner' },
];

const Clients = () => {
  const loop = [...logos, ...logos];

  return (
    <section className="clients" id="clients" aria-label="Clients">
      <div className="clients-kicker">
        <span />
        Trusted partners
      </div>
      <div className="clients-frame">
        <div className="clients-row">
          <div className="clients-track">
            {loop.map((item, index) => (
              <div
                className="clients-logo"
                key={`${item.alt}-${index}`}
                aria-hidden={index >= logos.length}
              >
                <img
                  src={assetUrl(item.src)}
                  alt={index >= logos.length ? '' : item.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;
