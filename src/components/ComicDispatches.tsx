import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Lock, RotateCcw } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { soundEngine } from '../utils/soundEngine';
import { CornerWeb } from './SpiderWeb';

type Phase = 'idle' | 'walking' | 'windup' | 'hit' | 'broken';

/** Where Spidey's free hand sits in the flipped hanging image (fractions of its box). */
const HAND = { x: 0.87, y: 0.69 };

interface WebLine { x1: number; y1: number; x2: number; y2: number }

const HAZARD = 'repeating-linear-gradient(to bottom, #FFD400 0px, #FFD400 12px, #111111 12px, #111111 24px)';

/**
 * Announcements board. Spider-Man (40%) drops in on a web line, shoots a web at
 * the lock on the sealed board (60%) and yanks it off, so the doors fly open to
 * reveal yellow comic panels, two per row, newest first.
 * Phases: walking = drop in, windup = aim, hit = web shot, broken = yanked open.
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

  const layoutRef = useRef<HTMLDivElement | null>(null);
  const spideyRef = useRef<HTMLImageElement | null>(null);
  const lockRef = useRef<HTMLDivElement | null>(null);
  const [web, setWeb] = useState<WebLine | null>(null);

  // Measure hand → lock once Spidey has stopped moving, and again on resize.
  const measureWeb = useCallback(() => {
    const layout = layoutRef.current?.getBoundingClientRect();
    const sp = spideyRef.current?.getBoundingClientRect();
    const lock = lockRef.current?.getBoundingClientRect();
    if (!layout || !sp || !lock) return;
    setWeb({
      x1: sp.left + sp.width * HAND.x - layout.left,
      y1: sp.top + sp.height * HAND.y - layout.top,
      x2: lock.left + lock.width / 2 - layout.left,
      y2: lock.top + lock.height / 2 - layout.top,
    });
  }, []);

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
      }, 1400),
      window.setTimeout(() => setPhase('broken'), 1760)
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

  useLayoutEffect(() => {
    if (phase !== 'windup') return;
    measureWeb();
    window.addEventListener('resize', measureWeb);
    return () => window.removeEventListener('resize', measureWeb);
  }, [phase, measureWeb]);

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
        .comic-dispatch-layout { position: relative; }
        .comic-spidey-lane {
          flex: 4 1 0;
          min-width: 0;
          align-self: stretch;
          display: flex;
          justify-content: center;
          position: relative;
          z-index: 3;
          pointer-events: none;
          /* Clip only the top, so his web line starts at the lane edge, under the heading */
          clip-path: inset(0 -200px -200px -200px);
        }
        .comic-spidey {
          position: relative;
          width: min(62%, 250px);
          margin-top: 1.5rem;
          transform-origin: 50% -200px;
        }
        .comic-spidey img {
          display: block;
          width: 100%;
          height: auto;
          transform: scaleX(-1);
          user-select: none;
          filter: drop-shadow(-5px 6px 0 rgba(17, 17, 17, 0.5));
        }
        .comic-spidey-thread {
          position: absolute;
          left: 50.2%;
          bottom: 99%;
          width: 3px;
          height: 220px;
          margin-left: -1.5px;
          background: linear-gradient(to top, #FFFFFF 70%, rgba(255, 255, 255, 0));
        }
        .comic-web-shot {
          position: absolute;
          height: 4px;
          margin-top: -2px;
          transform-origin: 0 50%;
          pointer-events: none;
          z-index: 9;
        }
        .comic-web-shot > span {
          display: block;
          width: 100%;
          height: 100%;
          transform-origin: 0 50%;
          background: #FFFFFF;
          border-radius: 2px;
          box-shadow: 0 0 0 1.5px var(--comic-ink);
        }
        .comic-thwip {
          position: absolute;
          z-index: 10;
          background: #FFFFFF;
          color: var(--comic-red);
          font-size: 1.6rem;
          box-shadow: 4px 4px 0 var(--comic-ink);
          pointer-events: none;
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
          .comic-spidey-lane { flex: none; align-self: center; width: min(60%, 240px); margin-bottom: 0.4rem; }
          .comic-spidey { width: 130px; margin-top: 0.4rem; }
          .comic-spidey-thread { height: 140px; }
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
            REPLAY THWIP
          </button>
        )}
      </div>

      <div ref={layoutRef} className="comic-dispatch-layout">
        {/* Spidey: drops in on a web line, aims, then webs the lock */}
        <div className="comic-spidey-lane" aria-hidden="true">
          <motion.div
            key={`spidey-${runId}`}
            className="comic-spidey"
            initial={reduceMotion ? false : { y: -700, opacity: 0 }}
            animate={
              reduceMotion || phase === 'broken'
                ? { y: 0, opacity: 1, rotate: phase === 'broken' && !reduceMotion ? [-7, 4, -2, 0] : 0 }
                : phase === 'idle'
                ? { y: -700, opacity: 0 }
                : phase === 'walking'
                ? { y: 0, opacity: 1, rotate: 0 }
                : phase === 'windup'
                ? { y: -6, opacity: 1, rotate: 4 }
                : { y: 0, opacity: 1, rotate: -3 }
            }
            transition={
              phase === 'walking'
                ? { type: 'spring', stiffness: 140, damping: 13, opacity: { duration: 0.2 } }
                : phase === 'broken'
                ? { duration: 0.7, ease: 'easeOut' }
                : { duration: 0.18, ease: 'easeOut' }
            }
          >
            <span className="comic-spidey-thread" />
            <img ref={spideyRef} src="/assets/spidey-hanging.png" alt="" draggable={false} />
          </motion.div>
        </div>

        {/* The web shot from Spidey's hand to the lock */}
        {web && (phase === 'hit' || phase === 'broken') && !reduceMotion && (
          <span
            className="comic-web-shot"
            aria-hidden="true"
            style={{
              left: web.x1,
              top: web.y1,
              width: Math.hypot(web.x2 - web.x1, web.y2 - web.y1),
              transform: `rotate(${Math.atan2(web.y2 - web.y1, web.x2 - web.x1)}rad)`,
            }}
          >
            <motion.span
              key={`web-${runId}`}
              initial={{ scaleX: 0, opacity: 1 }}
              animate={phase === 'hit' ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
              transition={phase === 'hit' ? { duration: 0.2, ease: 'easeOut' } : { duration: 0.35, ease: 'easeIn' }}
            />
          </span>
        )}
        {web && phase === 'hit' && !reduceMotion && (
          <motion.span
            className="comic-sticker font-comic comic-thwip"
            aria-hidden="true"
            style={{ left: (web.x1 + web.x2) / 2 - 50, top: Math.min(web.y1, web.y2) - 52 }}
            initial={{ scale: 0.3, opacity: 0, rotate: -16 }}
            animate={{ scale: 1, opacity: 1, rotate: -8 }}
            transition={{ duration: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
          >
            THWIP!
          </motion.span>
        )}

        {/* The board: sealed doors over the scrollable cards */}
        <motion.div
          key={`board-${runId}`}
          className="comic-panel comic-board"
          animate={phase === 'broken' && !reduceMotion ? { x: [0, -9, 6, -3, 0] } : { x: 0 }}
          transition={{ duration: 0.3 }}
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

          {/* Lock seal in the middle: Spidey yanks it off toward himself */}
          <motion.div
            ref={lockRef}
            aria-hidden="true"
            initial={false}
            animate={
              sealed
                ? { x: '-50%', scale: phase === 'hit' ? 1.12 : 1, rotate: phase === 'hit' ? -4 : 0, opacity: 1 }
                : { x: '-260%', scale: 0.6, rotate: -40, opacity: 0 }
            }
            transition={{ duration: sealed ? 0.18 : 0.45, ease: sealed ? 'easeOut' : [0.55, 0, 0.9, 0.4] }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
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

          <CornerWeb corner="top-right" size={84} color="rgba(17,17,17,0.55)" style={{ zIndex: 5 }} />
        </motion.div>
      </div>
    </section>
  );
};
