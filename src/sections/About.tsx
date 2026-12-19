import React from 'react';
import { motion } from 'framer-motion';
import { EVENT_CONFIG } from '../data/eventConfig';
import { soundEngine } from '../utils/soundEngine';
import { pad2, useTimeLeft } from '../components/Countdown';
import { SpiderSquad } from '../components/SpiderSquad';

interface AboutProps {
  onOpenRegister: () => void;
}

// The same four facts the previous About plate showed.
const FACTS = [
  {
    label: 'EVENT DATES',
    value: '29–30 DEC',
    headline: '24-hour live sprint',
    text: '24 non-stop hours of coding, architecture reviews and live final demos on campus.',
  },
  {
    label: 'SQUAD SIZE',
    value: EVENT_CONFIG.teamSizeDisplay.replace(' members', ''),
    headline: 'Assemble your squad',
    text: 'Combine full-stack coders, AI engineers and UI builders into one balanced team.',
  },
  {
    label: 'PER TEAM',
    value: EVENT_CONFIG.registrationFeeDisplay.replace(' per team', ''),
    headline: 'All-inclusive team pass',
    text: 'Covers venue entry, meals, midnight snacks, swag and certificates.',
  },
  {
    label: 'CORE TRACK',
    value: 'AGENTIC AI',
    headline: 'Autonomous intelligence',
    text: 'Build multi-agent systems that reason, use tools, work together and act on their own.',
  },
];

/** Section 3: the yellow comic "mission" panel. */
export const About: React.FC<AboutProps> = ({ onOpenRegister }) => {
  const t = useTimeLeft(30000);
  const countdown = t.isLive ? "WE'RE LIVE!" : `${t.days}D : ${pad2(t.hours)}H : ${pad2(t.minutes)}M`;

  return (
    <section id="about" className="section-shell" aria-labelledby="about-title">
      <style>{`
        .mission-layout {
          display: flex;
          flex-wrap: wrap;
          gap: 1.4rem;
          align-items: stretch;
        }
        .mission-main {
          flex: 1 1 100%;
          min-width: 0;
          background-color: var(--comic-yellow);
          padding: clamp(1.6rem, 4vw, 2.6rem) clamp(1.3rem, 3.5vw, 2.3rem);
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
          box-shadow: 8px 8px 0 var(--comic-ink);
        }
        .mission-top {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1rem;
        }
        .mission-countdown { transform: rotate(1.5deg); }
        @media (prefers-reduced-motion: reduce) { .mission-countdown { transform: none; } }
        .mission-btn {
          display: inline-flex;
          align-items: center;
          min-height: 52px;
          padding: 0 1.5rem;
          border: 3px solid var(--comic-ink);
          box-shadow: 5px 5px 0 var(--comic-ink);
          cursor: pointer;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .mission-btn:hover,
        .mission-btn:focus-visible {
          transform: translate(-2px, -2px);
          box-shadow: 7px 7px 0 var(--comic-ink);
        }
        .mission-facts {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
          gap: 0.9rem;
        }
        .mission-fact {
          background: #FFFFFF;
          border-width: 3px;
          box-shadow: 4px 4px 0 var(--comic-ink);
          padding: 0.8rem 0.9rem 0.9rem;
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
        }
        .mission-fact-label {
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          color: var(--comic-red);
        }
        .mission-fact-value {
          font-size: 2rem;
          line-height: 1;
          color: var(--comic-ink);
        }
        .mission-fact-headline {
          font-size: 0.88rem;
          font-weight: 800;
          color: var(--comic-ink);
          margin-top: 0.15rem;
        }
        .mission-fact-text {
          font-size: 0.8rem;
          font-weight: 500;
          line-height: 1.45;
          color: #333333;
        }
        .mission-btn:active { transform: translate(2px, 2px); box-shadow: 2px 2px 0 var(--comic-ink); }
      `}</style>

      <div className="container">
        <motion.div
          className="mission-layout"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="comic-panel comic-dots mission-main">
            <div className="mission-top">
            <span
              className="comic-sticker"
              style={{
                alignSelf: 'flex-start',
                background: '#FFFFFF',
                color: 'var(--comic-ink)',
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                fontWeight: 800,
                fontSize: '0.82rem',
                letterSpacing: '0.06em',
                padding: '0.3rem 0.8rem',
              }}
            >
              {EVENT_CONFIG.eventDatesBadge} · VIIT, VISAKHAPATNAM
            </span>
            <div
              className="comic-panel mission-countdown"
              style={{ background: 'var(--comic-ink)', padding: '0.7rem 1.1rem', textAlign: 'center' }}
            >
              <div
                className="font-comic"
                style={{ fontSize: 'clamp(2rem, 3.6vw, 2.6rem)', color: 'var(--comic-yellow)', lineHeight: 1.1 }}
                aria-live="off"
              >
                {countdown}
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  color: '#FFFFFF',
                }}
              >
                UNTIL KICK-OFF · {EVENT_CONFIG.eventStartDisplay}
              </div>
            </div>
            </div>

            <h2
              id="about-title"
              className="font-comic"
              style={{
                margin: 0,
                fontSize: 'clamp(3.6rem, 10vw, 7.5rem)',
                lineHeight: 0.9,
                color: 'var(--comic-ink)',
                textShadow: 'none',
              }}
            >
              AGENTRON
            </h2>

            <p
              style={{
                margin: '-0.4rem 0 0',
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                fontSize: '0.95rem',
                fontWeight: 700,
                color: '#2A2A2A',
                textShadow: 'none',
              }}
            >
              {EVENT_CONFIG.institutionTitle} • {EVENT_CONFIG.department}
            </p>

            <p
              style={{
                margin: 0,
                maxWidth: '560px',
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                fontSize: 'clamp(1.05rem, 2vw, 1.3rem)',
                fontWeight: 700,
                lineHeight: 1.45,
                color: 'var(--comic-ink)',
                textShadow: 'none',
              }}
            >
              Assemble your squad of {EVENT_CONFIG.teamSizeDisplay.replace(' members', '')}. You have 24 hours to
              build an AI agent that saves the day.
            </p>

            <div className="mission-facts">
              {FACTS.map((f) => (
                <div key={f.label} className="comic-panel mission-fact">
                  <span className="mission-fact-label">{f.label}</span>
                  <span className="font-comic mission-fact-value">{f.value}</span>
                  <span className="mission-fact-headline">{f.headline}</span>
                  <span className="mission-fact-text">{f.text}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', marginTop: '0.4rem' }}>
              <button
                type="button"
                className="mission-btn font-comic"
                onClick={() => {
                  soundEngine.playUiClick();
                  onOpenRegister();
                }}
                style={{ background: 'var(--comic-red)', color: '#FFFFFF', fontSize: '1.5rem' }}
              >
                JOIN THE MISSION · {EVENT_CONFIG.registrationFeeDisplay.replace(' per team', '')}
              </button>
              <a
                href="#dispatches"
                className="mission-btn"
                onClick={(e) => {
                  e.preventDefault();
                  soundEngine.playUiClick();
                  document.getElementById('dispatches')?.scrollIntoView({ behavior: 'smooth' });
                }}
                style={{
                  background: '#FFFFFF',
                  color: 'var(--comic-ink)',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  fontWeight: 800,
                  fontSize: '1rem',
                  textDecoration: 'none',
                }}
              >
                Mission briefing
              </a>
              <a
                href="#sponsors"
                className="mission-btn"
                onClick={(e) => {
                  e.preventDefault();
                  soundEngine.playUiClick();
                  document.getElementById('sponsors')?.scrollIntoView({ behavior: 'smooth' });
                }}
                style={{
                  background: 'var(--comic-ink)',
                  color: 'var(--comic-yellow)',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  fontWeight: 800,
                  fontSize: '1rem',
                  textDecoration: 'none',
                }}
              >
                Meet sponsors →
              </a>
            </div>
          </div>

        </motion.div>

        <SpiderSquad />
      </div>
    </section>
  );
};
