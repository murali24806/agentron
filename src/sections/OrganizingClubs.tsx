import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { EVENT_CONFIG } from '../data/eventConfig';
import { soundEngine } from '../utils/soundEngine';
import { ComicCameo } from '../components/ComicCameo';

// Short names shown under each logo.
const SHORT_LABEL: Record<string, string> = {
  algozenith: 'AlgoZenith',
  igniters: 'Igniters',
  hackerrank: 'HackerRank',
  'ieee-cis': 'IEEE CIS',
  gdg: 'GDG VIIT',
  gfg: 'GFG VIIT',
  acm: 'ACM VIIT',
};

/** Section 5: the clubs that organise Agentron, as comic logo discs. */
export const OrganizingClubs: React.FC = () => {
  const clubs = EVENT_CONFIG.organizingClubs;
  const [activeIndex, setActiveIndex] = useState(0);
  const active = clubs[activeIndex];

  return (
    <section
      id="organizing-clubs"
      aria-labelledby="clubs-title"
      style={{ padding: '4.5rem 0 5.5rem', position: 'relative', overflowX: 'clip' }}
    >
      <style>{`
        .clubs-cameo { justify-content: center; margin-top: 1.4rem; }
        .clubs-grid {
          --logo-size: clamp(64px, 15vw, 128px);
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: clamp(1rem, 3vw, 2.2rem) clamp(0.6rem, 2.8vw, 2.2rem);
          max-width: 820px;
          margin: 0 auto;
        }
        .club-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.7rem;
          width: clamp(80px, 18vw, 150px);
          padding: 0;
          border: none;
          background: none;
          cursor: pointer;
        }
        .club-disc {
          display: block;
          width: var(--logo-size);
          height: var(--logo-size);
          border-radius: 50%;
          border: 4px solid var(--comic-ink);
          overflow: hidden;
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease;
        }
        .club-disc img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .club-tag {
          font-size: clamp(0.85rem, 1.6vw, 1.05rem);
          white-space: nowrap;
          transition: background-color 0.2s ease;
        }
        @media (prefers-reduced-motion: reduce) {
          .club-disc { transition: none; }
        }
      `}</style>

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45 }}
          style={{ textAlign: 'center', marginBottom: '2.5rem' }}
        >
          <h2
            id="clubs-title"
            className="font-comic"
            style={{
              margin: 0,
              fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
              lineHeight: 1,
              color: 'var(--comic-yellow)',
              textShadow: '3px 3px 0 var(--comic-ink)',
            }}
          >
            ASSOCIATED CLUBS
          </h2>
          <p
            style={{
              margin: '0.6rem auto 0',
              maxWidth: '560px',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: '1rem',
              fontWeight: 600,
              color: '#E2E8F0',
            }}
          >
            The {clubs.length} student clubs at VIIT behind Agentron.
          </p>
          <ComicCameo
            className="clubs-cameo"
            src="/assets/verse/recruit.jpg"
            alt="A Spider-Person in an orange suit and headband"
            name="THE RECRUIT"
            quote="Every hero starts somewhere. Join a club!"
            focus="50% 28%"
            tilt={3}
          />
        </motion.div>

        <div className="clubs-grid">
          {clubs.map((club, index) => {
            const isActive = index === activeIndex;
            return (
              <motion.button
                key={club.id}
                type="button"
                className="club-item"
                aria-label={club.name}
                aria-pressed={isActive}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.38, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => {
                  setActiveIndex(index);
                  soundEngine.playUiClick();
                }}
              >
                <span
                  className="club-disc"
                  style={{
                    backgroundColor: club.frameBg,
                    boxShadow: `${isActive ? 7 : 5}px ${isActive ? 7 : 5}px 0 var(--comic-ink)`,
                    transform: isActive ? 'translate(-2px, -3px) rotate(-3deg)' : 'none',
                  }}
                >
                  <img src={club.logoSrc} alt="" draggable={false} />
                </span>
                <span
                  className="comic-sticker club-tag"
                  style={{
                    background: isActive ? 'var(--comic-yellow)' : '#FFFFFF',
                    color: 'var(--comic-ink)',
                  }}
                >
                  {SHORT_LABEL[club.id] ?? club.name}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Full name of the club in focus */}
        <p
          aria-live="polite"
          style={{
            margin: '2rem auto 0',
            textAlign: 'center',
            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
            fontSize: '0.95rem',
            fontWeight: 700,
            color: '#F8FAFC',
          }}
        >
          {active?.name}
        </p>
      </div>
    </section>
  );
};
