import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CornerWeb } from './SpiderWeb';

interface SquadMember {
  id: string;
  src: string;
  alt: string;
  role: string;
  line: string;
  /** object-position for the portrait crop */
  focus: string;
  tilt: number;
  accent: string;
}

const SQUAD: readonly SquadMember[] = [
  { id: 'miles', src: '/assets/verse/miles.jpg', alt: 'Miles Morales mid-swing', role: 'THE ROOKIE', line: 'First hackathon? Take the leap anyway.', focus: '50% 30%', tilt: -2.5, accent: 'var(--comic-red)' },
  { id: 'gwen', src: '/assets/verse/gwen.jpg', alt: 'Gwen Stacy sitting cross-legged', role: 'THE DEMO ACE', line: 'Makes the demo look as good as it works.', focus: '50% 18%', tilt: 2, accent: '#DB2777' },
  { id: 'peter', src: '/assets/verse/peter-b.jpg', alt: 'Peter B. Parker pulling off his mask', role: 'THE VETERAN', line: 'Has debugged at 3 AM more times than he admits.', focus: '72% 40%', tilt: -1.5, accent: 'var(--comic-blue)' },
  { id: 'ham', src: '/assets/verse/spider-ham.jpg', alt: 'Spider-Ham with his hands on his hips', role: 'THE MORALE BOOST', line: 'Keeps spirits up when the build breaks.', focus: '50% 25%', tilt: 2.5, accent: 'var(--comic-red)' },
  { id: 'recruit', src: '/assets/verse/recruit.jpg', alt: 'A Spider-Person in an orange suit and headband', role: 'THE NEW RECRUIT', line: 'Your squad’s next agent builder could be you.', focus: '50% 30%', tilt: -2, accent: '#7C3AED' },
];

/** "Meet the Spider-Squad": five tilted comic portrait panels, one per team archetype. */
export const SpiderSquad: React.FC = () => {
  const reduceMotion = useReducedMotion();
  return (
    <div className="spider-squad">
      <style>{`
        .spider-squad { margin-top: clamp(3rem, 6vw, 4.5rem); }
        .squad-head { text-align: center; margin-bottom: 2rem; }
        .squad-sub {
          margin: 0.5rem auto 0;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 1rem;
          font-weight: 600;
          color: #E2E8F0;
        }
        .squad-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1.6rem 1.25rem;
        }
        .squad-card {
          position: relative;
          flex: 0 1 200px;
          min-width: 0;
          background: #FFFFFF;
          padding: 0.6rem 0.6rem 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
        }
        .squad-photo {
          position: relative;
          aspect-ratio: 3 / 4;
          overflow: hidden;
          border: 3px solid var(--comic-ink);
          background: var(--comic-ink);
        }
        .squad-photo img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.35s ease; }
        .squad-card:hover .squad-photo img { transform: scale(1.06); }
        .squad-role { position: absolute; left: 6px; bottom: 8px; color: #FFFFFF; font-size: 1.05rem; transform: rotate(-3deg); z-index: 2; }
        .squad-line {
          margin: 0;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 0.86rem;
          font-weight: 700;
          line-height: 1.35;
          color: var(--comic-ink);
          text-shadow: none;
        }
        @media (max-width: 520px) {
          .squad-row { gap: 1.2rem 0.85rem; }
          .squad-card { flex-basis: calc(50% - 0.5rem); }
          .squad-role { font-size: 0.92rem; }
          .squad-line { font-size: 0.8rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          .squad-card:hover .squad-photo img { transform: none; }
        }
      `}</style>

      <div className="squad-head">
        <h3
          id="squad-title"
          className="font-comic"
          style={{ margin: 0, fontSize: 'clamp(2rem, 4.4vw, 3rem)', lineHeight: 1, color: 'var(--comic-yellow)', textShadow: '3px 3px 0 var(--comic-ink)' }}
        >
          MEET THE SPIDER-SQUAD
        </h3>
        <p className="squad-sub">Every squad needs a mix. Which one are you?</p>
      </div>

      <div className="squad-row">
        {SQUAD.map((m, i) => (
          <motion.figure
            key={m.id}
            className="comic-panel squad-card"
            style={{ margin: 0 }}
            initial={reduceMotion ? false : { opacity: 0, y: 30, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: m.tilt }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: i * 0.08, ease: [0.34, 1.4, 0.64, 1] }}
          >
            <div className="squad-photo">
              <img src={m.src} alt={m.alt} loading="lazy" style={{ objectPosition: m.focus }} />
              {i === 0 && <CornerWeb corner="top-right" size={56} color="rgba(255,255,255,0.75)" strokeWidth={1.2} style={{ zIndex: 1 }} />}
              <span className="comic-sticker font-comic squad-role" style={{ background: m.accent }}>
                {m.role}
              </span>
            </div>
            <figcaption className="squad-line">{m.line}</figcaption>
          </motion.figure>
        ))}
      </div>
    </div>
  );
};
