import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, HelpCircle, MapPin, Navigation, Phone, UserPlus } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { soundEngine } from '../utils/soundEngine';
import { CornerWeb } from './SpiderWeb';
import { ComicCameo } from './ComicCameo';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onOpenRegister: () => void;
  onOpenFaq: () => void;
}

const VENUE_QUERY = "Vignan's Institute of Information Technology, Duvvada, Visakhapatnam";
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(VENUE_QUERY)}`;

// Home-page sections, plus the FAQ page.
const EXPLORE_LINKS = [
  { label: 'Home', target: 'home' },
  { label: 'Event Details', target: 'about' },
  { label: 'Sponsors', target: 'sponsors' },
  { label: 'Associated Clubs', target: 'organizing-clubs' },
  { label: 'Venue Map', target: 'location' },
  { label: 'FAQs', target: 'faq' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigateHome, onOpenRegister, onOpenFaq }) => {
  const reduceMotion = useReducedMotion();
  const letters = Array.from(EVENT_CONFIG.eventName);

  const go = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    soundEngine.playUiClick();
    if (target === 'faq') onOpenFaq();
    else onNavigateHome(target);
  };

  return (
    <footer className="cf" style={{ position: 'relative', zIndex: 1 }}>
      <style>{`
        .cf {
          margin-top: 2rem;
          background-color: #0B1020;
          background-image: radial-gradient(rgba(255, 212, 0, 0.07) 1.4px, transparent 1.6px);
          background-size: 14px 14px;
          border-top: 4px solid var(--comic-ink);
          box-shadow: inset 0 6px 0 var(--comic-yellow);
          color: #E2E8F0;
          overflow: hidden;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
        }
        .cf p, .cf h2, .cf h3 { text-shadow: none; }

        /* ---- Call-to-action panel ---- */
        .cf-cta {
          position: relative;
          margin: 3rem auto 0;
          max-width: 1080px;
          padding: clamp(1.4rem, 3vw, 2rem) clamp(1.2rem, 3vw, 2.2rem);
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1.2rem;
          background-color: var(--comic-yellow);
        }
        .cf-cta-lead { display: flex; align-items: center; gap: 1.3rem; min-width: 0; }
        .cf-cta-title {
          margin: 0;
          font-size: clamp(2rem, 5vw, 3rem);
          line-height: 0.95;
          color: var(--comic-ink);
        }
        .cf-cta-sub { margin: 0.45rem 0 0; font-weight: 700; color: #2A2A2A; font-size: 0.95rem; }
        .cf-cta-actions { display: flex; flex-wrap: wrap; gap: 0.7rem; }
        .cf-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          min-height: 48px;
          padding: 0 1.15rem;
          border: 3px solid var(--comic-ink);
          box-shadow: 3px 3px 0 var(--comic-ink);
          background: #FFFFFF;
          color: var(--comic-ink);
          font: 800 0.9rem 'Plus Jakarta Sans', system-ui, sans-serif;
          text-decoration: none;
          cursor: pointer;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .cf-btn:hover { transform: translate(-2px, -2px); box-shadow: 5px 5px 0 var(--comic-ink); }
        .cf-btn:active { transform: translate(2px, 2px); box-shadow: 1px 1px 0 var(--comic-ink); }
        .cf-btn--red {
          background: var(--comic-red);
          color: #FFFFFF;
          font-family: var(--font-comic);
          font-weight: 400;
          font-size: 1.3rem;
          letter-spacing: 0.06em;
        }
        .cf-pow {
          position: absolute;
          top: -18px;
          right: clamp(10px, 4vw, 40px);
          transform: rotate(6deg);
          background: var(--comic-red);
          color: #FFFFFF;
          font-size: 1.05rem;
        }

        /* ---- Link columns ---- */
        .cf-grid {
          max-width: 1080px;
          margin: 3rem auto 0;
          display: grid;
          grid-template-columns: 1.3fr 1fr 1.2fr 1.2fr;
          gap: 2rem;
        }
        .cf h2.cf-brand {
          margin: 0;
          font-size: 2.3rem;
          line-height: 1;
          color: var(--comic-yellow);
          text-shadow: 3px 3px 0 var(--comic-red);
        }
        .cf-desc { margin: 0.7rem 0 0; font-size: 0.9rem; line-height: 1.6; color: #CBD5E1; max-width: 34ch; }
        .cf-date { margin-top: 0.9rem; background: var(--comic-yellow); color: var(--comic-ink); font-size: 0.95rem; }
        .cf-head {
          display: inline-block;
          margin: 0 0 0.9rem;
          padding: 1px 8px;
          background: #FFFFFF;
          color: var(--comic-ink);
          border: 2.5px solid var(--comic-ink);
          box-shadow: 2px 2px 0 var(--comic-yellow);
          font-size: 1rem;
          font-weight: 400;
        }
        .cf-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.15rem; }
        .cf-link {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          min-height: 36px;
          color: #CBD5E1;
          font-size: 0.92rem;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.15s ease;
        }
        .cf-link:hover { color: var(--comic-yellow); }
        .cf-link-sub { display: block; font-size: 0.72rem; font-weight: 600; color: #94A3B8; }
        .cf-address { margin: 0; font-size: 0.9rem; line-height: 1.55; color: #CBD5E1; }

        /* ---- Bottom bar + wordmark ---- */
        .cf-bar {
          max-width: 1080px;
          margin: 2.5rem auto 0;
          padding-top: 1.1rem;
          border-top: 2px dashed rgba(255, 212, 0, 0.3);
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.8rem;
          font-size: 0.82rem;
          color: #94A3B8;
        }
        .cf-top {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          min-height: 40px;
          padding: 0 0.85rem;
          border: 2.5px solid var(--comic-ink);
          box-shadow: 2px 2px 0 var(--comic-yellow);
          background: #FFFFFF;
          color: var(--comic-ink);
          font: 800 0.8rem 'Plus Jakarta Sans', system-ui, sans-serif;
          cursor: pointer;
        }
        .cf-top:hover { background: var(--comic-yellow); }
        .cf-wordmark {
          display: flex;
          justify-content: center;
          margin-top: 1rem;
          margin-bottom: -0.16em;
          font-size: clamp(3.6rem, 18.5vw, 15rem);
          line-height: 1;
          user-select: none;
          pointer-events: none;
        }
        .cf-wordmark span {
          display: inline-block;
          color: var(--comic-yellow);
          -webkit-text-stroke: clamp(2px, 0.35vw, 4px) var(--comic-ink);
          text-shadow: 0.05em 0.05em 0 var(--comic-red);
        }

        @media (max-width: 900px) {
          .cf-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 560px) {
          .cf-grid { grid-template-columns: 1fr; gap: 1.6rem; }
          .cf-cta-actions { width: 100%; }
          .cf-cta-actions .cf-btn { flex: 1 1 100%; justify-content: center; }
        }
        @media (prefers-reduced-motion: reduce) {
          .cf-btn { transition: none; }
          .cf-btn:hover { transform: none; }
        }
      `}</style>

      <div className="container">
        <div className="cf-cta comic-panel comic-dots">
          <CornerWeb corner="bottom-right" size={110} color="rgba(17,17,17,0.45)" />
          <span className="comic-sticker cf-pow">DEC 29!</span>
          <div className="cf-cta-lead">
            <ComicCameo src="/assets/verse/miles.jpg" alt="Miles Morales mid-swing" name="MILES" focus="50% 28%" tilt={-4} size="clamp(84px, 9vw, 108px)" />
            <div>
            <h2 className="cf-cta-title font-comic">READY TO SUIT UP?</h2>
            <p className="cf-cta-sub">
              {EVENT_CONFIG.eventDatesBadge} • VIIT Duvvada • {EVENT_CONFIG.teamSizeDisplay} •{' '}
              {EVENT_CONFIG.registrationFeeDisplay}
            </p>
            </div>
          </div>
          <div className="cf-cta-actions">
            <button
              type="button"
              className="cf-btn cf-btn--red"
              onClick={() => {
                soundEngine.playUiClick();
                onOpenRegister();
              }}
            >
              <UserPlus size={18} strokeWidth={2.6} />
              REGISTER YOUR SQUAD
            </button>
            <a className="cf-btn" href="#faq" onClick={(e) => go(e, 'faq')}>
              <HelpCircle size={17} strokeWidth={2.6} />
              Read the FAQs
            </a>
          </div>
        </div>

        <div className="cf-grid">
          <div>
            <h2 className="cf-brand font-comic">{EVENT_CONFIG.eventName}</h2>
            <p className="cf-desc">
              A {EVENT_CONFIG.eventTypeTitle.toLowerCase()} on agentic AI, hosted by the{' '}
              {EVENT_CONFIG.department} at {EVENT_CONFIG.institutionTitle}.
            </p>
            <span className="comic-sticker cf-date">{EVENT_CONFIG.eventStartDisplay}</span>
          </div>

          <nav aria-label="Footer">
            <h3 className="cf-head font-comic">EXPLORE</h3>
            <ul className="cf-list">
              {EXPLORE_LINKS.map((l) => (
                <li key={l.target}>
                  <a className="cf-link" href={`#${l.target}`} onClick={(e) => go(e, l.target)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="cf-head font-comic">CALL US</h3>
            <ul className="cf-list">
              {EVENT_CONFIG.contacts.map((c) => (
                <li key={c.id}>
                  <a className="cf-link" href={c.telHref} style={{ alignItems: 'flex-start', padding: '0.2rem 0' }}>
                    <Phone size={15} strokeWidth={2.4} style={{ marginTop: 3, flexShrink: 0 }} />
                    <span>
                      {c.name.replace(/^Mr\.\s+/i, '')} · {c.phone}
                      <span className="cf-link-sub">{c.category}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="cf-head font-comic">VENUE</h3>
            <p className="cf-address" style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start' }}>
              <MapPin size={15} strokeWidth={2.4} style={{ marginTop: 4, flexShrink: 0 }} />
              <span>{EVENT_CONFIG.venueAddress}</span>
            </p>
            <a className="cf-link" href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" style={{ marginTop: '0.5rem' }}>
              <Navigation size={15} strokeWidth={2.4} />
              Get directions
            </a>
          </div>
        </div>

        <div className="cf-bar">
          <span>
            © 2026 {EVENT_CONFIG.eventName} • {EVENT_CONFIG.institutionTitle}
          </span>
          <button
            type="button"
            className="cf-top"
            onClick={() => {
              soundEngine.playUiClick();
              window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
            }}
          >
            <ArrowUp size={15} strokeWidth={2.8} />
            Back to top
          </button>
        </div>
      </div>

      {/* One in-view trigger for the whole word, so every letter always lands. */}
      <motion.div
        className="cf-wordmark font-comic"
        aria-hidden="true"
        initial={reduceMotion ? false : 'hidden'}
        whileInView="shown"
        viewport={{ once: true, amount: 0.1 }}
        transition={{ staggerChildren: 0.06 }}
      >
        {letters.map((ch, i) => (
          <motion.span
            key={`${ch}-${i}`}
            variants={{
              hidden: { opacity: 0, y: 40, rotate: i % 2 ? 6 : -6 },
              shown: { opacity: 1, y: 0, rotate: 0 },
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 16 }}
          >
            {ch}
          </motion.span>
        ))}
      </motion.div>
    </footer>
  );
};
