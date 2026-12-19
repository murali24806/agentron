import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ComicCameoProps {
  src: string;
  alt: string;
  /** Speech bubble text; leave out for the photo alone */
  quote?: string;
  /** Small sticker over the photo, e.g. the character's name */
  name: string;
  /** object-position for the square crop */
  focus?: string;
  tilt?: number;
  size?: string;
  className?: string;
}

/** A Spider-Verse cameo: a small tilted photo panel with a speech bubble beside it. */
export const ComicCameo: React.FC<ComicCameoProps> = ({ src, alt, quote, name, focus = '50% 30%', tilt = -3, size = 'clamp(92px, 11vw, 124px)', className }) => {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={`comic-cameo${className ? ` ${className}` : ''}`}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <style>{`
        .comic-cameo { display: flex; align-items: center; gap: 1.1rem; }
        .comic-cameo-photo {
          position: relative;
          flex: 0 0 auto;
          aspect-ratio: 1 / 1;
          border: 4px solid var(--comic-ink);
          box-shadow: 5px 5px 0 var(--comic-ink);
          background: #FFFFFF;
          padding: 4px;
        }
        .comic-cameo-photo img { width: 100%; height: 100%; object-fit: cover; display: block; border: 2px solid var(--comic-ink); box-sizing: border-box; }
        .comic-cameo-name { position: absolute; left: 50%; bottom: -14px; translate: -50% 0; white-space: nowrap; background: var(--comic-yellow); color: var(--comic-ink); font-size: 0.85rem; padding: 0 7px; }
        .comic-cameo-bubble {
          position: relative;
          min-width: 0;
          max-width: 260px;
          padding: 0.6rem 0.85rem;
          background: #FFFFFF;
          border: 3px solid var(--comic-ink);
          border-radius: 18px;
          box-shadow: 3px 3px 0 var(--comic-ink);
          color: var(--comic-ink);
          font-family: var(--font-comic);
          font-size: clamp(1.05rem, 1.6vw, 1.25rem);
          letter-spacing: 0.03em;
          line-height: 1.15;
          text-align: left;
          margin: 0;
          text-shadow: none;
        }
        .comic-cameo-bubble::before,
        .comic-cameo-bubble::after { content: ''; position: absolute; top: 50%; border-style: solid; }
        .comic-cameo-bubble::before { left: -17px; margin-top: -9px; border-width: 9px 17px 9px 0; border-color: transparent var(--comic-ink) transparent transparent; }
        .comic-cameo-bubble::after { left: -11px; margin-top: -6px; border-width: 6px 12px 6px 0; border-color: transparent #FFFFFF transparent transparent; }
      `}</style>
      <div className="comic-cameo-photo" style={{ width: size, rotate: `${tilt}deg` }}>
        <img src={src} alt={alt} loading="lazy" style={{ objectPosition: focus }} />
        <span className="comic-sticker font-comic comic-cameo-name">{name}</span>
      </div>
      {quote && <p className="comic-cameo-bubble">{quote}</p>}
    </motion.div>
  );
};
