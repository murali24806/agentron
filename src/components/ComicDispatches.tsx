import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Lock, RotateCcw } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { soundEngine } from '../utils/soundEngine';

type Phase = 'idle' | 'walking' | 'windup' | 'hit' | 'broken';

const SHARDS = [
  { x: -140, y: -90, r: -48, w: 38, h: 28, clip: 'polygon(0 0, 100% 18%, 72% 100%, 8% 82%)' },
  { x: 160, y: -86, r: 52, w: 42, h: 26, clip: 'polygon(14% 0, 100% 10%, 84% 100%, 0 78%)' },
  { x: -110, y: 30, r: -64, w: 32, h: 34, clip: 'polygon(0 20%, 92% 0, 100% 85%, 18% 100%)' },
  { x: 190, y: 24, r: 68, w: 34, h: 32, clip: 'polygon(12% 0, 100% 28%, 78% 100%, 0 88%)' },
  { x: -80, y: 110, r: -35, w: 44, h: 24, clip: 'polygon(0 12%, 88% 0, 100% 92%, 12% 100%)' },
  { x: 130, y: 112, r: 42, w: 40, h: 26, clip: 'polygon(18% 0, 100% 15%, 85% 100%, 0 80%)' },
  { x: 20, y: -130, r: -28, w: 28, h: 26, clip: 'polygon(10% 0, 100% 35%, 68% 100%, 0 70%)' },
  { x: 50, y: 128, r: 34, w: 30, h: 24, clip: 'polygon(0 0, 95% 20%, 82% 100%, 22% 90%)' },
];

const HAZARD = 'repeating-linear-gradient(to bottom, #FFD400 0px, #FFD400 12px, #111111 12px, #111111 24px)';

/**
 * Announcements board. Chibi Thor (40%) walks up and smashes the sealed board
 * (60%) open to reveal yellow comic panels, two per row, newest first.
 * EVENT_CONFIG.announcements is newest-first: add new items at the top.
 */
export const ComicDispatches: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const items = EVENT_CONFIG.announcements;

  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { amount: 0.45 });
  const anyVisible = useInView(sectionRef, { amount: 0.02 });

  const [phase, setPhase] = useState<Phase>(reduceMotion ? 'broken' : 'idle');
  const [runId, setRunId] = useState(0);
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  const startSequence = useCallback(() => {
    clearTimers();
    if (reduceMotion) {
      setPhase('broken');
      return;
    }
    setRunId((n) => n + 1);
    setPhase('walking');
    timers.current.push(
      window.setTimeout(() => setPhase('windup'), 1120),
      window.setTimeout(() => {
        setPhase('hit');
        soundEngine.playEnergyCharge();
      }, 1420),
      window.setTimeout(() => setPhase('broken'), 1640)
    );
  }, [clearTimers, reduceMotion]);

  useEffect(() => {
    if (inView && phase === 'idle') startSequence();
    else if (!anyVisible && phase !== 'idle' && !reduceMotion) {
      clearTimers();
      setPhase('idle');
    }
  }, [inView, anyVisible, phase, startSequence, clearTimers, reduceMotion]);

  useEffect(() => clearTimers, [clearTimers]);

  const sealed = phase !== 'broken';

  return (
    <section ref={sectionRef} id="dispatches" aria-labelledby="dispatches-title" className="comic-dispatches">
      <style>{`
        .comic-dispatches { margin-top: 3.25rem; padding-block: 1rem 0.5rem; }
        .comic-dispatch-head {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 0.8rem;
          margin-bottom: 1.4rem;
        }
        .comic-dispatch-layout { display: flex; align-items: flex-end; gap: 1.25rem; }
        .comic-thor-lane {
          flex: 4 1 0;
          min-width: 0;
          display: flex;
          justify-content: flex-end;
          position: relative;
          z-index: 3;
          pointer-events: none;
        }
        .comic-thor {
          position: relative;
          width: min(100%, 460px);
          aspect-ratio: 1 / 1;
          margin-bottom: -6px;
        }
        .comic-thor img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          user-select: none;
        }
        .comic-board {
          flex: 6 1 0;
          min-width: 0;
          position: relative;
          overflow: hidden;
          background: var(--comic-paper);
          padding: 1.5rem 1.25rem 1.5rem 1.5rem;
        }
        .comic-board-scroll {
          max-height: clamp(380px, 62vh, 500px);
          overflow-y: auto;
          padding: 1.1rem 0.9rem 0.6rem 0.2rem;
          scrollbar-color: var(--comic-ink) transparent;
          scrollbar-width: thin;
          outline: none;
        }
        .comic-board-scroll:focus-visible { box-shadow: inset 0 0 0 3px var(--comic-blue); }
        .comic-dispatch-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.6rem 1.4rem; }
        .comic-dispatch {
          position: relative;
          background-color: var(--comic-yellow);
          padding: 1.35rem 1.4rem 1.2rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .comic-door {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 50.5%;
          background: #2B2B2B;
          z-index: 6;
          display: flex;
          align-items: center;
        }
        @media (max-width: 680px) {
          .comic-dispatch-layout { flex-direction: column; align-items: center; }
          .comic-thor-lane { flex: none; width: min(60%, 240px); justify-content: center; margin-bottom: -18px; }
          /* flex: none, or the column layout squashes the board to zero height */
          .comic-board { flex: none; width: 100%; box-sizing: border-box; padding: 1.2rem 0.9rem; }
          .comic-dispatch-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="comic-dispatch-head">
        <h2
          id="dispatches-title"
          className="font-comic"
          style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
            color: 'var(--comic-yellow)',
            textShadow: '3px 3px 0 var(--comic-ink)',
            margin: 0,
            lineHeight: 1,
          }}
        >
          LATEST DISPATCHES
        </h2>
        {!reduceMotion && (
          <button
            type="button"
            className="comic-replay"
            onClick={() => {
              soundEngine.playUiClick();
              startSequence();
            }}
          >
            <RotateCcw size={14} strokeWidth={3} />
            REPLAY SMASH
          </button>
        )}
      </div>

      <div className="comic-dispatch-layout">
        {/* Thor: walks in, winds up, hits the board */}
        <div className="comic-thor-lane" aria-hidden="true">
          <motion.div
            key={`thor-${runId}`}
            className="comic-thor"
            initial={reduceMotion ? false : { x: -160, opacity: 0 }}
            animate={
              reduceMotion || phase === 'broken'
                ? { x: 0, opacity: 1, y: 0, rotate: 0 }
                : phase === 'idle'
                ? { x: -160, opacity: 0 }
                : phase === 'walking'
                ? { x: 0, opacity: 1, y: [0, -12, 0, -12, 0, -9, 0], rotate: [-4, 4, -4, 4, -3, 3, 0] }
                : phase === 'windup'
                ? { x: -8, opacity: 1, y: -4, rotate: -7 }
                : { x: 26, opacity: 1, y: 0, rotate: 9 }
            }
            transition={
              phase === 'walking'
                ? { duration: 1.1, ease: 'easeOut', opacity: { duration: 0.25 } }
                : { duration: 0.16, ease: 'easeOut' }
            }
          >
            <motion.img
              src="/assets/thor-chibi-hammer.png"
              alt=""
              style={{ transformOrigin: '67% 62%' }}
              animate={{ rotate: phase === 'windup' ? -78 : phase === 'hit' ? 32 : 0 }}
              transition={{ duration: phase === 'hit' ? 0.14 : 0.25, ease: phase === 'hit' ? [0.4, 0, 1, 1] : 'easeOut' }}
            />
            <img src="/assets/thor-chibi-body.png" alt="" />

            {phase === 'hit' && (
              <motion.svg
                viewBox="0 0 80 80"
                initial={{ scale: 0.4, opacity: 1 }}
                animate={{ scale: 1.9, opacity: 0 }}
                transition={{ duration: 0.34, ease: 'easeOut' }}
                style={{ position: 'absolute', right: '-14%', top: '48%', width: '90px', height: '90px', marginTop: '-45px' }}
              >
                <polygon
                  points="40,4 48,28 74,24 54,42 70,66 44,54 32,76 28,50 4,50 26,34 14,12 36,24"
                  fill="#FFD400"
                  stroke="#111111"
                  strokeWidth="2.5"
                />
              </motion.svg>
            )}
          </motion.div>
        </div>

        {/* The board: sealed doors over the scrollable cards */}
        <motion.div
          key={`board-${runId}`}
          className="comic-panel comic-board"
          animate={phase === 'hit' ? { x: [0, 9, -7, 5, -3, 0], y: [0, 3, -3, 2, 0] } : { x: 0, y: 0 }}
          transition={{ duration: 0.26 }}
        >
          <motion.div
            className="comic-board-scroll"
            tabIndex={0}
            role="region"
            aria-label="Announcements, newest first"
            animate={{ opacity: sealed ? 0.15 : 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="comic-dispatch-grid">
              {items.map((item, idx) => (
                <article key={item.id} className="comic-panel comic-dots comic-dispatch">
                  {idx === 0 && (
                    <span
                      className="comic-sticker"
                      style={{
                        position: 'absolute',
                        top: '-16px',
                        right: '14px',
                        background: 'var(--comic-red)',
                        color: '#FFFFFF',
                        fontSize: '1.15rem',
                        transform: 'rotate(4deg)',
                      }}
                    >
                      NEW!
                    </span>
                  )}
                  <span className="font-comic" style={{ fontSize: '1rem', color: '#3A3A3A' }}>
                    #{String(items.length - idx).padStart(2, '0')}
                  </span>
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      lineHeight: 1.25,
                      color: 'var(--comic-ink)',
                      textShadow: 'none',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                      fontSize: '0.96rem',
                      fontWeight: 500,
                      lineHeight: 1.5,
                      color: '#222222',
                      textShadow: 'none',
                    }}
                  >
                    {item.summary}
                  </p>
                  <span
                    className="comic-sticker"
                    style={{ alignSelf: 'flex-start', marginTop: '0.35rem', background: '#FFFFFF', color: 'var(--comic-ink)', fontSize: '1rem' }}
                  >
                    {item.meta}
                  </span>
                </article>
              ))}
            </div>
          </motion.div>

          {/* Sealed double doors */}
          <motion.div
            aria-hidden="true"
            className="comic-door"
            style={{ left: 0, borderRight: '3px solid var(--comic-ink)', justifyContent: 'flex-start', paddingLeft: '1rem', pointerEvents: sealed ? 'auto' : 'none' }}
            initial={false}
            animate={sealed ? { x: '0%', rotate: 0, opacity: 1 } : { x: '-115%', rotate: -10, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ width: '10px', height: '62%', background: HAZARD, border: '2px solid var(--comic-ink)' }} />
          </motion.div>
          <motion.div
            aria-hidden="true"
            className="comic-door"
            style={{ right: 0, borderLeft: '3px solid var(--comic-ink)', justifyContent: 'flex-end', paddingRight: '1rem', pointerEvents: sealed ? 'auto' : 'none' }}
            initial={false}
            animate={sealed ? { x: '0%', rotate: 0, opacity: 1 } : { x: '115%', rotate: 10, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ width: '10px', height: '62%', background: HAZARD, border: '2px solid var(--comic-ink)' }} />
          </motion.div>

          {/* Lock seal in the middle */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={sealed ? { scale: phase === 'hit' ? 1.24 : 1, opacity: 1 } : { scale: 1.65, opacity: 0 }}
            transition={{ duration: 0.24 }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              x: '-50%',
              y: '-50%',
              zIndex: 7,
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.7rem 1.3rem',
              background: 'var(--comic-yellow)',
              border: '3px solid var(--comic-ink)',
              boxShadow: '4px 4px 0 var(--comic-ink)',
              pointerEvents: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            <Lock size={20} color="#111111" strokeWidth={2.6} />
            <span className="font-comic" style={{ fontSize: '1.5rem', color: 'var(--comic-ink)' }}>
              DISPATCHES SEALED
            </span>
          </motion.div>

          {/* Shards when the doors break */}
          {phase === 'broken' &&
            !reduceMotion &&
            SHARDS.map((s, i) => (
              <motion.div
                key={`shard-${runId}-${i}`}
                aria-hidden="true"
                initial={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }}
                animate={{ x: s.x, y: s.y, rotate: s.r, opacity: 0, scale: 0.4 }}
                transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: `${s.w}px`,
                  height: `${s.h}px`,
                  background: '#9CA3AF',
                  border: '2px solid #111111',
                  clipPath: s.clip,
                  pointerEvents: 'none',
                  zIndex: 8,
                }}
              />
            ))}
        </motion.div>
      </div>
    </section>
  );
};
