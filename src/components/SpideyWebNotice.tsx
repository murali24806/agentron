import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Spidey's speech bubble in the hero. On wide screens its tail points right,
 * toward the hanging Spider-Man beside the title.
 */
export const SpideyWebNotice: React.FC = () => {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      data-chibi-clear="true"
      className="spidey-notice"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.6, rotate: -4 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.4, delay: 1.35, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <style>{`
        .spidey-notice {
          position: relative;
          z-index: 12;
          max-width: 460px;
          margin-top: clamp(1.4rem, 3vh, 2.1rem);
          transform-origin: right center;
        }
        .spidey-bubble {
          position: relative;
          background: #FFFFFF;
          border: 4px solid var(--comic-ink);
          border-radius: 26px;
          box-shadow: 6px 6px 0 var(--comic-ink);
          padding: 1.35rem 1.4rem 1.05rem;
          text-align: left;
        }
        /* Tail: an ink triangle with a white one inside it */
        .spidey-bubble::before,
        .spidey-bubble::after {
          content: '';
          position: absolute;
          top: 34%;
          border-style: solid;
        }
        .spidey-bubble::before { right: -30px; border-width: 14px 0 14px 30px; border-color: transparent transparent transparent var(--comic-ink); }
        .spidey-bubble::after { right: -21px; margin-top: 5px; border-width: 9px 0 9px 20px; border-color: transparent transparent transparent #FFFFFF; }
        .spidey-bubble-tag {
          position: absolute;
          top: -17px;
          left: 18px;
          background: var(--comic-red);
          color: #FFFFFF;
          font-size: 1.05rem;
          transform: rotate(-2deg);
        }
        .spidey-bubble-text {
          margin: 0;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: clamp(0.92rem, 1.3vw, 1.02rem);
          font-weight: 700;
          line-height: 1.45;
          color: var(--comic-ink);
          text-shadow: none;
        }
        .spidey-bubble-text strong { font-family: var(--font-comic); font-weight: 400; font-size: 1.2em; letter-spacing: 0.03em; color: var(--comic-red); }
        @media (max-width: 980px) {
          .spidey-notice { margin-inline: auto; transform-origin: center bottom; }
          .spidey-bubble::before { right: auto; top: auto; left: 50%; bottom: -26px; margin-left: -13px; border-width: 26px 13px 0 13px; border-color: var(--comic-ink) transparent transparent transparent; }
          .spidey-bubble::after { right: auto; top: auto; left: 50%; bottom: -16px; margin: 0 0 0 -8px; border-width: 17px 8px 0 8px; border-color: #FFFFFF transparent transparent transparent; }
        }
      `}</style>
      <div className="spidey-bubble">
        <span className="comic-sticker spidey-bubble-tag">SPIDER-SENSE: TINGLING!</span>
        <p className="spidey-bubble-text">
          <strong>Problem statements drop soon!</strong> Keep checking this site — they'll be posted here first.
        </p>
      </div>
    </motion.div>
  );
};
