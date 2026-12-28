import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { ChromeTitleText } from '../components/MarvelSectionHeader';
import { soundEngine } from '../utils/soundEngine';

interface EventFact {
  id: string;
  hero: string;
  label: string;
  figure: string;
  line: string;
  characterSrc: string;
}

const EVENT_FACTS: EventFact[] = [
  {
    id: 'dates',
    hero: 'Iron Man',
    label: 'Dates',
    figure: '29–30 Dec',
    line: '24 non-stop hours on campus: building, architecture reviews and live demos.',
    characterSrc: '/assets/chibi/ironman.png',
  },
  {
    id: 'squad',
    hero: 'Captain America',
    label: 'Team size',
    figure: '2–4',
    line: 'Mix coders, AI engineers and UI builders into one balanced team.',
    characterSrc: '/assets/chibi/cap.png',
  },
  {
    id: 'fee',
    hero: 'Hulk',
    label: 'Per team',
    figure: '₹1,000',
    line: 'Covers venue entry, meals, midnight snacks, swag and certificates for everyone.',
    characterSrc: '/assets/chibi/hulk.png',
  },
  {
    id: 'theme',
    hero: 'Doctor Strange',
    label: 'Tracks',
    figure: '3 tracks',
    line: 'Telugu + English voice AI agents for citizen governance and frontline public departments, plus an open wildcard.',
    characterSrc: '/assets/chibi/strange.png',
  },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="section-shell" style={{ position: 'relative' }}>
      <style>{`
        .pass-panel {
          max-width: 1040px;
          margin-inline: auto;
          background: #0d1220;
          border: 3px solid #000;
          border-radius: 14px;
          box-shadow: 8px 8px 0 #000;
          overflow: hidden;
        }
        .pass-head {
          display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between;
          gap: 8px 24px;
          padding: 24px 32px;
          border-bottom: 1px solid rgba(238, 240, 245, 0.1);
        }
        .pass-head h3 {
          margin: 0;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 22px; line-height: 1.2; font-weight: 700;
          color: #eef0f5;
          text-shadow: none;
        }
        .pass-head p { margin: 0; font-size: 14px; color: #a3a9b8; text-shadow: none; }
        .pass-facts { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
        .pass-fact {
          position: relative;
          padding: 24px 24px 28px;
          display: flex; flex-direction: column; gap: 6px;
          min-width: 0;
        }
        .pass-fact + .pass-fact { border-left: 1px solid rgba(238, 240, 245, 0.1); }
        .pass-fact img {
          width: 76px; height: 76px; object-fit: contain;
          margin-bottom: 10px;
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .pass-fact:hover img { transform: translateY(-4px) rotate(-3deg); }
        .pass-label { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; font-size: 13px; color: #a3a9b8; }
        .pass-figure {
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 30px; line-height: 1.05; font-weight: 700;
          letter-spacing: -0.02em;
          color: #eef0f5;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }
        .pass-line { margin: 4px 0 0; font-size: 14px; line-height: 20px; color: #a3a9b8; text-shadow: none; }
        .pass-foot {
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
          gap: 16px;
          padding: 20px 32px;
          border-top: 1px solid rgba(238, 240, 245, 0.1);
          background: #0a0e19;
        }
        .pass-foot p { margin: 0; font-size: 14px; color: #a3a9b8; text-shadow: none; }
        .pass-cta {
          display: inline-flex; align-items: center; gap: 8px;
          height: 46px; padding: 0 20px;
          background: #facc15; color: #0b0d14;
          border: 3px solid #000; border-radius: 8px;
          box-shadow: 4px 4px 0 #000;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 15px; font-weight: 700;
          cursor: pointer;
          transition: transform 150ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 150ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .pass-cta:hover { transform: translate(-1px, -1px); box-shadow: 5px 5px 0 #000; }
        .pass-cta:active { transform: translate(2px, 2px); box-shadow: 2px 2px 0 #000; }
        @media (max-width: 860px) {
          .pass-facts { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .pass-fact:nth-child(3) { border-left: 0; }
          .pass-fact:nth-child(n + 3) { border-top: 1px solid rgba(238, 240, 245, 0.1); }
        }
        @media (max-width: 520px) {
          .pass-head, .pass-foot { padding: 20px; }
          .pass-facts { grid-template-columns: 1fr; }
          .pass-fact { padding: 20px; display: grid; grid-template-columns: 64px minmax(0, 1fr); column-gap: 16px; row-gap: 2px; }
          .pass-fact + .pass-fact { border-left: 0; border-top: 1px solid rgba(238, 240, 245, 0.1); }
          .pass-fact img { width: 64px; height: 64px; margin: 0; grid-row: 1 / span 3; }
          .pass-figure { font-size: 26px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .pass-fact img, .pass-cta { transition: none; }
        }
      `}</style>

      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '820px', marginInline: 'auto', marginBottom: '2.25rem' }}>
          <ChromeTitleText
            primary="Assemble in the"
            accent="Age of Agentron"
            style={{
              fontSize: 'clamp(2rem, 4.1vw, 3.35rem)',
              lineHeight: 1.12,
              letterSpacing: '0.06em',
              marginBottom: '0.75rem',
            }}
          />
          <p
            style={{
              margin: 0,
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: '1rem',
              color: '#CBD5E1',
            }}
          >
            {EVENT_CONFIG.institutionTitle}, {EVENT_CONFIG.department}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="pass-panel"
        >
          <div className="pass-head">
            <h3>All-inclusive squad pass</h3>
            <p>Four things to know before you register</p>
          </div>

          <div className="pass-facts">
            {EVENT_FACTS.map((fact) => (
              <div key={fact.id} className="pass-fact">
                <img src={fact.characterSrc} alt={fact.hero} draggable={false} loading="lazy" />
                <span className="pass-label">{fact.label}</span>
                <span className="pass-figure">{fact.figure}</span>
                <p className="pass-line">{fact.line}</p>
              </div>
            ))}
          </div>

          <div className="pass-foot">
            <p>Registration is per team, not per person.</p>
            <button
              type="button"
              className="pass-cta"
              onClick={() => {
                soundEngine.playUiClick();
                document.getElementById('sponsors')?.scrollIntoView({ behavior: 'smooth' });
              }}
              onMouseEnter={() => soundEngine.playUiHover()}
            >
              <span>Meet the sponsors</span>
              <ArrowRight size={16} strokeWidth={2.25} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
