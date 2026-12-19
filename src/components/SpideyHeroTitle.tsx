import React from 'react';
import { CornerWeb } from './SpiderWeb';

/** Comic-book AGENTRON masthead: yellow Bangers letters, ink outline, red offset, a web in the corner. */
export const SpideyHeroTitle: React.FC = () => (
  <div className="sh-title">
    <style>{`
      .sh-title { position: relative; width: 100%; padding: 1.4rem 0 0 1.1rem; }
      .sh-kicker {
        position: relative;
        z-index: 2;
        display: inline-block;
        background: var(--comic-red);
        color: #FFFFFF;
        font-size: clamp(1rem, 1.6vw, 1.25rem);
        transform: rotate(-2deg);
      }
      .sh-word {
        position: relative;
        z-index: 2;
        display: block;
        margin: 0.35rem 0 0;
        font-family: var(--font-comic);
        font-weight: 400;
        font-size: clamp(4rem, 11.5vw, 9.5rem);
        line-height: 0.9;
        letter-spacing: 0.02em;
        color: var(--comic-yellow);
        -webkit-text-stroke: clamp(2px, 0.35vw, 4px) var(--comic-ink);
        paint-order: stroke fill;
        text-shadow: 5px 5px 0 var(--comic-red), 9px 9px 0 var(--comic-ink);
        transform: rotate(-3deg);
        transform-origin: left bottom;
      }
      .sh-sub {
        position: relative;
        z-index: 2;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.6rem;
        margin-top: clamp(0.9rem, 2vh, 1.4rem);
      }
      .sh-year { background: var(--comic-blue); color: #FFFFFF; font-size: clamp(1.2rem, 2.2vw, 1.7rem); transform: rotate(1.5deg); }
      .sh-line {
        font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
        font-size: clamp(0.82rem, 1.3vw, 0.98rem);
        font-weight: 800;
        letter-spacing: 0.06em;
        color: #FFFFFF;
      }
      .sh-web { opacity: 0.85; }
      @media (max-width: 980px) {
        .sh-title { padding-left: 0; text-align: center; }
        .sh-word { transform: rotate(-2deg); transform-origin: center; }
        .sh-sub { justify-content: center; }
        .sh-web { display: none; }
      }
    `}</style>

    <CornerWeb className="sh-web" corner="top-left" size="clamp(110px, 14vw, 170px)" color="rgba(255,255,255,0.7)" style={{ left: '-1.6rem', top: '-0.6rem' }} />

    <h1 style={{ margin: 0, textShadow: 'none' }}>
      <span className="comic-sticker sh-kicker">24 HOURS OF AGENTIC AI</span>
      <span className="sh-word">AGENTRON</span>
      <span className="sh-sub">
        <span className="comic-sticker sh-year">HACKATHON 2K26</span>
        <span className="sh-line">BUILD AGENTS. SAVE THE DAY.</span>
      </span>
    </h1>
  </div>
);
