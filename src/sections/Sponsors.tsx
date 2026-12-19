import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ExternalLink, RotateCcw } from 'lucide-react';
import { EVENT_CONFIG, type SponsorItem } from '../data/eventConfig';
import { soundEngine } from '../utils/soundEngine';

/** Comic burst polygon (16 points) drawn behind Ultron. */
const BURST_POINTS = Array.from({ length: 32 }, (_, i) => {
  const a = (i * Math.PI) / 16 - Math.PI / 2;
  const r = i % 2 === 0 ? 50 : 38;
  return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`;
}).join(' ');

const tierColor = (s: SponsorItem) => (s.hand === 'left' ? 'var(--comic-red)' : 'var(--comic-blue)');

interface OrbProps {
  sponsor: SponsorItem;
  selected: boolean;
  show: boolean;
  onSelect: () => void;
}

/** A sponsor logo held above one of Ultron's palms, as a comic disc. */
const SponsorDisc: React.FC<OrbProps> = ({ sponsor, selected, show, onSelect }) => {
  const isLeft = sponsor.hand === 'left';
  return (
    <motion.button
      type="button"
      className="sponsor-disc"
      onClick={() => {
        soundEngine.playUiClick();
        onSelect();
      }}
      aria-label={`${sponsor.tier}: ${sponsor.name}`}
      aria-pressed={selected}
      initial={false}
      animate={show ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
      transition={{ delay: show ? 1.05 : 0, duration: 0.42, ease: [0.34, 1.56, 0.64, 1] }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      style={{ left: isLeft ? '18.8%' : '81.2%' }}
    >
      <span className={isLeft ? 'sponsor-float-a' : 'sponsor-float-b'} style={{ display: 'block', width: '100%', height: '100%' }}>
        <span
          className="sponsor-disc-face"
          style={{ boxShadow: `${selected ? 8 : 6}px ${selected ? 8 : 6}px 0 var(--comic-ink)`, outline: selected ? '4px solid var(--comic-yellow)' : 'none' }}
        >
          <img src={sponsor.logoSrc} alt="" />
        </span>
        <span className="comic-sticker sponsor-disc-tag" style={{ background: tierColor(sponsor), color: '#FFFFFF' }}>
          {sponsor.tier}
        </span>
      </span>
    </motion.button>
  );
};

export const Sponsors: React.FC = () => {
  const sponsors = EVENT_CONFIG.sponsors;
  const reduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState(sponsors[0]?.id ?? '');
  const [replay, setReplay] = useState(0);
  const [active, setActive] = useState(Boolean(reduceMotion));

  const stageRef = useRef<HTMLDivElement | null>(null);
  const entered = useInView(stageRef, { amount: 0.55 });
  const anyVisible = useInView(stageRef, { amount: 0.02 });

  useEffect(() => {
    if (reduceMotion) return setActive(true);
    if (entered) setActive(true);
    else if (!anyVisible) setActive(false);
  }, [entered, anyVisible, reduceMotion]);

  const selected = sponsors.find((s) => s.id === selectedId) ?? sponsors[0];

  return (
    <section id="sponsors" className="section-shell" aria-labelledby="sponsors-title" style={{ position: 'relative', overflow: 'hidden', paddingBottom: '4.5rem' }}>
      <style>{`
        @keyframes sponsorFloatA { 0%, 100% { transform: translateY(-5px); } 50% { transform: translateY(5px); } }
        @keyframes sponsorFloatB { 0%, 100% { transform: translateY(5px); } 50% { transform: translateY(-5px); } }
        @keyframes ultronIdle { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes ultronCore {
          0%, 100% { opacity: 0.38; transform: translate(-50%, -50%) scale(0.9); }
          50% { opacity: 0.9; transform: translate(-50%, -50%) scale(1.22); }
        }
        @keyframes burstSpin { to { transform: rotate(360deg); } }
        .sponsor-float-a { animation: sponsorFloatA 3.6s ease-in-out infinite; }
        .sponsor-float-b { animation: sponsorFloatB 3.6s ease-in-out infinite; }
        .ultron-idle { animation: ultronIdle 5.2s ease-in-out infinite; }
        .ultron-core { animation: ultronCore 2.1s ease-in-out infinite; }
        .sponsor-burst { animation: burstSpin 60s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .sponsor-float-a, .sponsor-float-b, .ultron-idle, .ultron-core, .sponsor-burst { animation: none; }
        }

        .sponsor-head {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 0.8rem 1.5rem;
          margin-bottom: 0.5rem;
        }
        .ultron-stage {
          position: relative;
          width: 100%;
          max-width: 820px;
          margin: 0.25rem auto 0;
          aspect-ratio: 16 / 9;
        }
        .sponsor-disc {
          position: absolute;
          top: 25%;
          width: clamp(96px, 15vw, 156px);
          aspect-ratio: 1 / 1;
          margin-left: calc(clamp(96px, 15vw, 156px) / -2);
          margin-top: calc(clamp(96px, 15vw, 156px) / -2);
          padding: 0;
          border: none;
          background: none;
          cursor: pointer;
          z-index: 12;
        }
        .sponsor-disc-face {
          display: block;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: #FFFFFF;
          border: 4px solid var(--comic-ink);
          overflow: hidden;
          box-sizing: border-box;
          transition: box-shadow 0.18s ease;
        }
        .sponsor-disc-face img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .sponsor-disc-tag {
          position: absolute;
          left: 50%;
          bottom: -14px;
          transform: translateX(-50%) rotate(-3deg);
          white-space: nowrap;
          font-size: clamp(0.8rem, 1.4vw, 1rem);
        }
        .sponsor-cards {
          position: relative;
          z-index: 14;
          max-width: 760px;
          margin: 1.6rem auto 0;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
          gap: 1.2rem;
        }
        .sponsor-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.1rem;
          text-align: left;
          cursor: pointer;
          font: inherit;
          transition: transform 0.15s ease, background-color 0.15s ease;
        }
        .sponsor-card:hover, .sponsor-card:focus-visible { transform: translate(-2px, -2px); }
        .sponsor-card img {
          width: 64px;
          height: 64px;
          flex-shrink: 0;
          border-radius: 50%;
          border: 3px solid var(--comic-ink);
          object-fit: cover;
          background: #FFFFFF;
        }
        @media (max-width: 768px) {
          .ultron-stage { width: 124%; max-width: none; margin-left: -12%; }
        }
      `}</style>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="sponsor-head">
          <div>
            <h2
              id="sponsors-title"
              className="font-comic"
              style={{ margin: 0, fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', lineHeight: 1, color: 'var(--comic-yellow)', textShadow: '3px 3px 0 var(--comic-ink)' }}
            >
              OUR SPONSORS
            </h2>
            <p style={{ margin: '0.5rem 0 0', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", fontSize: '1rem', fontWeight: 600, color: '#E2E8F0' }}>
              Ultron raises both hands to summon our sponsors. Tap a logo to see who they are.
            </p>
          </div>
          {!reduceMotion && (
            <button
              type="button"
              className="comic-replay"
              onClick={() => {
                soundEngine.playUiClick();
                setActive(true);
                setReplay((n) => n + 1);
              }}
            >
              <RotateCcw size={14} strokeWidth={3} />
              REPLAY SUMMON
            </button>
          )}
        </div>

        {/* Ultron stage: forearms swing up, then the sponsor discs pop in above his palms */}
        <div ref={stageRef} key={replay} data-chibi-clear="true" className="ultron-stage">
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            className="sponsor-burst"
            style={{ position: 'absolute', left: '50%', top: '50%', width: 'min(62%, 520px)', marginLeft: 'calc(min(62%, 520px) / -2)', marginTop: 'calc(min(62%, 520px) / -2)', opacity: active ? 1 : 0, transition: 'opacity 0.4s ease', zIndex: 1 }}
          >
            <defs>
              <pattern id="sponsorDots" width="3" height="3" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="0.55" fill="rgba(17,17,17,0.18)" />
              </pattern>
            </defs>
            <polygon points={BURST_POINTS} fill="#FFD400" stroke="#111111" strokeWidth="1.2" strokeLinejoin="round" />
            <polygon points={BURST_POINTS} fill="url(#sponsorDots)" />
          </svg>

          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            animate={anyVisible || active ? { opacity: 1, y: 0 } : { opacity: 0.92, y: 12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative', width: '100%', height: '100%', zIndex: 6 }}
          >
            <div className={active ? 'ultron-idle' : undefined} style={{ position: 'relative', width: '100%', height: '100%' }}>
              <motion.img
                src="/assets/ultron-left-forearm.png"
                alt=""
                aria-hidden="true"
                initial={{ rotate: reduceMotion ? 0 : -62 }}
                animate={{ rotate: active ? 0 : -62 }}
                transition={{ delay: 0.12, duration: reduceMotion ? 0 : 1.35, ease: [0.22, 1, 0.36, 1] }}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', transformOrigin: '28.1% 79.5%', pointerEvents: 'none', zIndex: 5 }}
              />
              <motion.img
                src="/assets/ultron-right-forearm.png"
                alt=""
                aria-hidden="true"
                initial={{ rotate: reduceMotion ? 0 : 62 }}
                animate={{ rotate: active ? 0 : 62 }}
                transition={{ delay: 0.12, duration: reduceMotion ? 0 : 1.35, ease: [0.22, 1, 0.36, 1] }}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', transformOrigin: '71.9% 79.5%', pointerEvents: 'none', zIndex: 5 }}
              />
              <img
                src="/assets/ultron-body.png"
                alt="Ultron raising both hands, holding the sponsor logos"
                style={{ position: 'relative', width: '100%', height: '100%', objectFit: 'contain', display: 'block', pointerEvents: 'none', zIndex: 6 }}
              />
              <div
                aria-hidden="true"
                className={active ? 'ultron-core' : undefined}
                style={{ position: 'absolute', left: '50%', top: '60.5%', width: '10%', aspectRatio: '1 / 1', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255, 190, 190, 0.85) 0%, rgba(239, 68, 68, 0.52) 42%, transparent 72%)', mixBlendMode: 'screen', pointerEvents: 'none', zIndex: 7 }}
              />
              {sponsors.map((s) => (
                <SponsorDisc key={s.id} sponsor={s} selected={s.id === selectedId} show={active} onSelect={() => setSelectedId(s.id)} />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sponsor cards */}
        <motion.div
          key={`cards-${replay}`}
          className="sponsor-cards"
          initial={false}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ delay: active && !reduceMotion ? 1.3 : 0, duration: 0.4, ease: 'easeOut' }}
        >
          {sponsors.map((s) => {
            const isSel = s.id === selectedId;
            return (
              <button
                key={s.id}
                type="button"
                className="comic-panel sponsor-card"
                aria-pressed={isSel}
                onClick={() => {
                  soundEngine.playUiClick();
                  setSelectedId(s.id);
                }}
                style={{ backgroundColor: isSel ? 'var(--comic-yellow)' : '#FFFFFF' }}
              >
                <img src={s.logoSrc} alt={`${s.name} logo`} />
                <span style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', minWidth: 0 }}>
                  <span className="comic-sticker" style={{ alignSelf: 'flex-start', background: tierColor(s), color: '#FFFFFF', fontSize: '0.95rem' }}>
                    {s.tier}
                  </span>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", fontSize: '1.2rem', fontWeight: 800, color: 'var(--comic-ink)', lineHeight: 1.2 }}>
                    {s.name}
                  </span>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", fontSize: '0.88rem', fontWeight: 600, color: '#333333' }}>
                    {s.tagline}
                  </span>
                </span>
              </button>
            );
          })}
        </motion.div>

        {selected?.websiteUrl && (
          <div style={{ textAlign: 'center', marginTop: '1.4rem' }}>
            <a
              href={selected.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="comic-replay"
              style={{ textDecoration: 'none', background: 'var(--comic-blue)' }}
            >
              VISIT {selected.name.toUpperCase()}
              <ExternalLink size={14} strokeWidth={3} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};
