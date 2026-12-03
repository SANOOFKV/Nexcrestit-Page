import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { leadership, members } from '../data/members';
import './Team.css';
import './TeamMembersZoom.css';

const roster = [...leadership, ...members];

const LinkedInIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zM8.5 8.5h3.8v2.1h.05c.53-1 1.84-2.1 3.79-2.1 4.05 0 4.8 2.67 4.8 6.14V24h-4v-7.7c0-1.84-.03-4.2-2.56-4.2-2.56 0-2.95 2-2.95 4.06V24h-4V8.5z" />
  </svg>
);

const MemberCard = ({ member, priority = false, onOpen }) => (
  <article className="team-card">
    <button
      type="button"
      className="team-card-photo"
      onClick={() => onOpen(member)}
      aria-label={`View ${member.name}`}
    >
      <img
        src={member.photo}
        alt={member.name}
        width={1200}
        height={1600}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={{ '--photo-scale': member.scale ?? 1 }}
      />
    </button>
    <div className="team-card-info">
      <div>
        <h2>{member.name}</h2>
        {member.role ? <p>{member.role}</p> : null}
      </div>
      <div className="team-card-actions">
        <a
          href="https://www.linkedin.com"
          className="team-card-btn"
          aria-label={`${member.name} on LinkedIn`}
          target="_blank"
          rel="noreferrer"
        >
          <LinkedInIcon />
        </a>
        <button
          type="button"
          className="team-card-btn"
          onClick={() => onOpen(member)}
          aria-label={`View ${member.name}`}
        >
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  </article>
);

const Team = () => {
  const [active, setActive] = useState(null);

  const showRelative = (step) => {
    setActive((current) => {
      if (!current) return current;
      const index = roster.findIndex((person) => person.name === current.name);
      if (index < 0) return current;
      return roster[(index + step + roster.length) % roster.length];
    });
  };

  useEffect(() => {
    if (!active) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') setActive(null);
      if (event.key === 'ArrowRight') showRelative(1);
      if (event.key === 'ArrowLeft') showRelative(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [active]);

  return (
    <main id="team-page">
      <section className="team-hero">
        <div className="container team-shell">
          <Link to="/about#about-team" className="team-back">
            <ArrowLeft size={16} />
            Back to About
          </Link>
          <div className="team-kicker">/ OUR TEAM</div>
          <h1 className="team-title">
            Meet Our <span>Members</span>
          </h1>
          <p className="team-lead">
            NexCrest Developers — the leadership and makers behind
            NexCrest IT Services, custom software development, ERP,
            CRM and AI solutions from Kerala, Kannur and Kozhikode.
          </p>
        </div>
      </section>

      <section className="team-grid-section" id="leadership">
        <div className="container team-shell">
          <div className="team-section-head">
            <div>
              <div className="team-kicker">/ LEADERSHIP</div>
              <h2 className="team-section-title">Leadership team</h2>
            </div>
            <p>The same people showcased on About Us.</p>
          </div>
          <div className="team-grid team-grid-lead">
            {leadership.map((member) => (
              <MemberCard
                key={member.name}
                member={member}
                priority
                onOpen={setActive}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="team-grid-section team-grid-section-members" id="members">
        <div className="container team-shell">
          <div className="team-section-head">
            <div>
              <div className="team-kicker">/ MEMBERS</div>
              <h2 className="team-section-title">The full team</h2>
            </div>
            <p>Click a portrait for a larger view.</p>

          </div>
          <div className="team-grid team-grid-members">
            {members.map((member, index) => (
              <MemberCard
                key={member.name}
                member={member}
                priority={index < 3}
                onOpen={setActive}
              />
            ))}
          </div>
        </div>
      </section>

      {active ? (
        <div className="team-preview" onClick={() => setActive(null)} role="presentation">
          <button
            type="button"
            className="team-preview-nav team-preview-prev"
            onClick={(event) => {
              event.stopPropagation();
              showRelative(-1);
            }}
            aria-label="Previous member"
          >
            <ArrowLeft size={18} />
          </button>
          <div
            className="team-preview-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={active.name}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="team-preview-close"
              onClick={() => setActive(null)}
              aria-label="Close photo"
            >
              <X size={18} />
            </button>
            <img
              src={active.photo}
              alt={active.name}
              width={1200}
              height={1600}
              style={{ '--photo-scale': active.scale ?? 1 }}
            />
            <div className="team-preview-meta">
              <h2>{active.name}</h2>
              {active.role ? <p>{active.role}</p> : null}
            </div>
          </div>
          <button
            type="button"
            className="team-preview-nav team-preview-next"
            onClick={(event) => {
              event.stopPropagation();
              showRelative(1);
            }}
            aria-label="Next member"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      ) : null}
    </main>
  );
};

export default Team;
