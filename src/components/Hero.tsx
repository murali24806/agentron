import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EVENT_CONFIG } from '../data/eventConfig';
import { SpideyHeroTitle } from './SpideyHeroTitle';
import { SpideyWebNotice } from './SpideyWebNotice';
import { Countdown } from './Countdown';
import { ComicDispatches } from './ComicDispatches';
import { soundEngine } from '../utils/soundEngine';

export const Hero: React.FC = () => {
  const reduceMotion = useReducedMotion();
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
          {/* 2-column hero: comic title on the left, hanging Spidey + countdown on the right */}
          <div className="hero-poster-grid" style={{ marginTop: 'clamp(0.25rem, 1vh, 0.75rem)' }}>
            {/* LEFT: AGENTRON masthead, Spidey's speech bubble, when/where stickers */}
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
                <SpideyHeroTitle />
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

            {/* RIGHT: Spider-Man drops in on a web line and swings above the countdown */}
            <div className="hero-spidey-col">
              <div className="hero-spidey-drop">
                <div className="hero-spidey-swing">
                  <span className="hero-spidey-thread" aria-hidden="true" />
                  <img
                    data-chibi-clear="true"
                    src="/assets/spidey-hanging.png"
                    alt="Spider-Man hanging upside down on his web"
                    className="hero-spidey-img"
                    draggable={false}
                  />
                </div>
                <motion.span
                  className="comic-sticker font-comic hero-thwip"
                  aria-hidden="true"
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.3, rotate: -18 }}
                  animate={{ opacity: 1, scale: 1, rotate: -10 }}
                  transition={{ duration: 0.35, delay: 1.05, ease: [0.34, 1.56, 0.64, 1] }}
                >
                  THWIP!
                </motion.span>
              </div>

              {/* Kick-off countdown, webbed up under Spidey */}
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
            </div>
          </div>
        </div>

        {/* Below the fold: announcements as yellow comic panels */}
        <ComicDispatches />
      </div>
    </section>
  );
};
