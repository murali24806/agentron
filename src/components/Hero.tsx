import React from 'react';
import { motion } from 'framer-motion';
import { EVENT_CONFIG } from '../data/eventConfig';
import { AvengersHeroTitle } from './AvengersHeroTitle';
import { SpideyWebNotice } from './SpideyWebNotice';
import { Countdown } from './Countdown';
import { ComicDispatches } from './ComicDispatches';
import { soundEngine } from '../utils/soundEngine';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      style={{
        position: 'relative',
        paddingBlock: '0.35rem 3rem',
        overflow: 'hidden',
      }}
    >
      <div className="container">
        {/* Primary Above-the-Fold Command Stage */}
        <div
          style={{
            minHeight: 'calc(100vh - var(--nav-height) - 2rem)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
          }}
        >
          {/* 2-Column Split Hero: Left Avengers Title | Right Iron Man + comic countdown */}
          <div className="hero-poster-grid" style={{ marginTop: 'clamp(0.25rem, 1vh, 0.75rem)' }}>
            {/* LEFT: Clean Avengers: Age of Ultron Hero Lockup */}
            <motion.div
              className="hero-poster-center"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65 }}
              style={{
                position: 'relative',
                zIndex: 4,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                textAlign: 'left',
              }}
            >
              {/* The floating AGENTRON wordmark stays hidden while this title is on screen. */}
              <div id="hero-title" style={{ position: 'relative', zIndex: 4, width: '100%' }}>
                <AvengersHeroTitle />
              </div>
              <SpideyWebNotice />

              {/* When / Where comic caption stickers (replace the old top HUD badges) */}
              <div className="hero-captions">
                <div className="comic-panel comic-dots hero-caption hero-caption--when">
                  <span className="comic-sticker hero-caption-tag" style={{ background: 'var(--comic-ink)', color: 'var(--comic-yellow)' }}>
                    WHEN
                  </span>
                  <span className="font-comic hero-caption-title">{EVENT_CONFIG.eventDatesBadge}</span>
                  <span className="hero-caption-sub">Starts {EVENT_CONFIG.eventStartDisplay}</span>
                </div>
                <a
                  href="#location"
                  className="comic-panel hero-caption hero-caption--where"
                  onClick={(e) => {
                    e.preventDefault();
                    soundEngine.playUiClick();
                    document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span className="comic-sticker hero-caption-tag" style={{ background: 'var(--comic-red)', color: '#FFFFFF' }}>
                    WHERE
                  </span>
                  <span className="font-comic hero-caption-title">VIIT, DUVVADA</span>
                  <span className="hero-caption-sub">Visakhapatnam · See the map →</span>
                </a>
              </div>
            </motion.div>

            {/* RIGHT: Iron Man lands, charges the repulsor, then the countdown pops in */}
            <motion.div
              initial={{ opacity: 0, y: -88, x: 36, scale: 0.84, rotate: 4 }}
              animate={{ opacity: 1, y: 0, x: 0, scale: 1, rotate: 0 }}
              transition={{ duration: 0.92, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: 'relative',
                zIndex: 10,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                willChange: 'transform, opacity',
              }}
            >
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{
                  delay: 1.05,
                  duration: 4.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  position: 'relative',
                  zIndex: 2,
                  display: 'inline-block',
                  lineHeight: 0,
                  willChange: 'transform',
                }}
              >
                <img
                  data-chibi-clear="true"
                  src="/assets/ironman-hero.png"
                  alt="Iron Man projecting the AGENTRON countdown"
                  className="hero-ironman-img"
                  style={{
                    userSelect: 'none',
                  }}
                />

                {/* Stage 1 & Ongoing: Movie-Accurate Spherical Repulsor Plasma Core */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0.85, scale: 0.72 }}
                  animate={{
                    opacity: [0.85, 1, 0.78, 0.95, 0.82],
                    scale: [0.85, 1.32, 0.96, 1.12, 0.98],
                  }}
                  transition={{
                    duration: 2.6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    position: 'absolute',
                    left: '17.9%',
                    top: '25.4%',
                    width: '30%',
                    aspectRatio: '1 / 1',
                    x: '-50%',
                    y: '-50%',
                    borderRadius: '50%',
                    background:
                      'radial-gradient(circle, #FFFFFF 0%, #E0F2FE 24%, rgba(56, 189, 248, 0.72) 48%, rgba(14, 165, 233, 0.22) 64%, transparent 76%)',
                    pointerEvents: 'none',
                    zIndex: 5,
                    willChange: 'transform, opacity',
                  }}
                />

                {/* Stage 2A: MCU Repulsor Focusing Iris Ring Contracting Inward to Charge */}
                <motion.svg
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 1.5, rotate: 0 }}
                  animate={{ opacity: [0, 0.95, 0], scale: [1.5, 0.55, 0.25], rotate: 180 }}
                  transition={{ delay: 0.55, duration: 0.52, ease: 'easeIn' }}
                  style={{
                    position: 'absolute',
                    left: '17.9%',
                    top: '25.4%',
                    width: '26%',
                    aspectRatio: '1 / 1',
                    x: '-50%',
                    y: '-50%',
                    pointerEvents: 'none',
                    zIndex: 7,
                    willChange: 'transform, opacity',
                  }}
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="#BAE6FD"
                    strokeWidth="2.5"
                    strokeDasharray="16 8 6 8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="30"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeDasharray="10 10"
                  />
                </motion.svg>

                {/* Stage 2B: MCU Anamorphic Horizontal Repulsor Cinema Lens Streak */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, scaleX: 0.15, scaleY: 0.6 }}
                  animate={{
                    opacity: [0, 1, 0.95, 0],
                    scaleX: [0.15, 1.35, 1.15, 0.4],
                    scaleY: [0.6, 1.25, 1, 0.5],
                  }}
                  transition={{ delay: 0.85, duration: 0.55, ease: 'easeOut' }}
                  style={{
                    position: 'absolute',
                    left: '17.9%',
                    top: '25.4%',
                    width: '56%',
                    height: '6px',
                    x: '-50%',
                    y: '-50%',
                    borderRadius: '999px',
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(56, 189, 248, 0.8) 25%, #FFFFFF 50%, rgba(56, 189, 248, 0.8) 75%, transparent 100%)',
                    boxShadow: '0 0 18px rgba(125, 211, 252, 0.95)',
                    pointerEvents: 'none',
                    zIndex: 7,
                    willChange: 'transform, opacity',
                  }}
                />

                {/* Stage 2C: shockwave ring */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.25 }}
                  animate={{ opacity: [0, 0.95, 0], scale: [0.25, 1.65, 1.95] }}
                  transition={{ delay: 0.92, duration: 0.58, ease: 'easeOut' }}
                  style={{
                    position: 'absolute',
                    left: '17.9%',
                    top: '25.4%',
                    width: '32%',
                    aspectRatio: '1 / 1',
                    x: '-50%',
                    y: '-50%',
                    borderRadius: '50%',
                    border: '2px solid #BAE6FD',
                    boxShadow: '0 0 16px rgba(56, 189, 248, 0.85)',
                    pointerEvents: 'none',
                    zIndex: 5,
                    willChange: 'transform, opacity',
                  }}
                />
              </motion.div>

              {/* Kick-off countdown as a comic panel under Iron Man (replaces the palm hologram) */}
              {EVENT_CONFIG.showCountdown && (
                <motion.div
                  className="hero-countdown"
                  initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 0.45, delay: 1.28, ease: [0.34, 1.56, 0.64, 1] }}
                >
                  <Countdown />
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Below the fold: announcements as yellow comic panels */}
        <ComicDispatches />
      </div>
    </section>
  );
};
