import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Calendar, Cpu, ExternalLink, HelpCircle, IndianRupee, Users } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { soundEngine } from '../utils/soundEngine';
import { ComicCameo } from '../components/ComicCameo';

interface RegisterPageProps {
  onBackHome: () => void;
  onOpenFaq: () => void;
}

const FACTS = [
  { label: 'EVENT DATES', value: EVENT_CONFIG.eventDatesBadge, icon: Calendar },
  { label: 'SQUAD SIZE', value: EVENT_CONFIG.teamSizeDisplay, icon: Users },
  { label: 'TEAM FEE', value: EVENT_CONFIG.registrationFeeDisplay, icon: IndianRupee },
  { label: 'CORE TRACK', value: EVENT_CONFIG.themeDisplay, icon: Cpu },
];

export const RegisterPage: React.FC<RegisterPageProps> = ({ onBackHome, onOpenFaq }) => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="register-view"
      className="section-shell"
      aria-labelledby="register-title"
      style={{
        minHeight: 'calc(100vh - var(--nav-height))',
        paddingTop: 'clamp(1.25rem, 3vw, 2.25rem)',
        paddingBottom: 'clamp(3rem, 6vw, 4.75rem)',
      }}
    >
      <style>{`
        .reg-back {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          min-height: 44px;
          padding: 0 1.1rem;
          border-radius: 9999px;
          border: 3px solid var(--comic-ink);
          box-shadow: 3px 3px 0 var(--comic-ink);
          background: #FFFFFF;
          color: var(--comic-ink);
          font: 800 0.86rem 'Plus Jakarta Sans', system-ui, sans-serif;
          cursor: pointer;
          transition: transform 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
        }
        .reg-back:hover { background: var(--comic-yellow); transform: translate(-2px, -2px); box-shadow: 5px 5px 0 var(--comic-ink); }

        .reg-stage {
          max-width: 940px;
          margin: 0 auto;
          display: flex;
          align-items: flex-start;
          justify-content: center;
        }
        .reg-spidey {
          position: relative;
          z-index: 8;
          flex: 0 0 auto;
          width: clamp(150px, 18vw, 200px);
          margin-right: -34px;
          margin-top: 1.5rem;
          pointer-events: none;
          transform-origin: 50% -300px;
        }
        .reg-spidey img {
          position: relative;
          z-index: 2;
          display: block;
          width: 100%;
          height: auto;
          transform: scaleX(-1);
          user-select: none;
          filter: drop-shadow(-5px 6px 0 rgba(17, 17, 17, 0.5));
        }
        .reg-thread {
          position: absolute;
          left: 50.2%;
          bottom: 99%;
          width: 3px;
          margin-left: -1.5px;
          height: 160px;
          background: linear-gradient(to top, #FFFFFF 60%, rgba(255, 255, 255, 0));
        }
        .reg-bubble {
          position: absolute;
          z-index: 3;
          top: 52%;
          right: 62%;
          padding: 0.35rem 0.8rem;
          background: #FFFFFF;
          border: 3px solid var(--comic-ink);
          border-radius: 18px;
          box-shadow: 3px 3px 0 var(--comic-ink);
          color: var(--comic-ink);
          font-size: 1.25rem;
          white-space: nowrap;
        }
        .reg-bubble::after {
          content: '';
          position: absolute;
          right: 18px;
          bottom: -14px;
          border: 7px solid transparent;
          border-top: 8px solid var(--comic-ink);
          border-left: 8px solid var(--comic-ink);
        }

        .reg-card {
          position: relative;
          z-index: 4;
          flex: 1 1 auto;
          min-width: 0;
          max-width: 680px;
          padding: clamp(1.4rem, 3vw, 2rem) clamp(1.3rem, 3vw, 2rem) clamp(1.4rem, 3vw, 2rem) clamp(2.6rem, 4.4vw, 3.4rem);
          background-color: var(--comic-yellow);
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
        }
        .reg-card h2, .reg-card p { text-shadow: none; }
        .reg-cameo { justify-content: center; margin-top: 0.4rem; padding-bottom: 0.6rem; }
        .reg-tag { background: var(--comic-ink); color: var(--comic-yellow); font-size: 1rem; align-self: flex-start; }
        .reg-facts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; }
        .reg-fact {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          padding: 0.7rem 0.8rem;
          background: #FFFFFF;
          border: 3px solid var(--comic-ink);
          box-shadow: 3px 3px 0 var(--comic-ink);
        }
        .reg-fact-icon {
          flex-shrink: 0;
          width: 36px;
          height: 36px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 2.5px solid var(--comic-ink);
          background: var(--comic-yellow);
          color: var(--comic-ink);
        }
        .reg-fact-label { font: 800 0.66rem 'Plus Jakarta Sans', system-ui, sans-serif; letter-spacing: 0.08em; color: var(--comic-red); }
        .reg-fact-value { font-size: 1.15rem; line-height: 1.1; color: var(--comic-ink); }

        .reg-cta {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          min-height: 58px;
          padding: 0 1.2rem;
          background: var(--comic-red);
          color: #FFFFFF;
          border: 3px solid var(--comic-ink);
          box-shadow: 5px 5px 0 var(--comic-ink);
          font-family: var(--font-comic);
          font-size: clamp(1.35rem, 3.4vw, 1.7rem);
          letter-spacing: 0.06em;
          text-decoration: none;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .reg-cta:hover { transform: translate(-2px, -2px); box-shadow: 7px 7px 0 var(--comic-ink); }
        .reg-cta:active { transform: translate(3px, 3px); box-shadow: 2px 2px 0 var(--comic-ink); }
        .reg-note { margin: -0.4rem 0 0; font: 600 0.82rem 'Plus Jakarta Sans', system-ui, sans-serif; color: #3A3A3A; text-align: center; }
        .reg-faq {
          align-self: center;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          min-height: 40px;
          padding: 0 0.9rem;
          background: none;
          border: none;
          color: var(--comic-ink);
          font: 800 0.88rem 'Plus Jakarta Sans', system-ui, sans-serif;
          text-decoration: underline;
          text-underline-offset: 3px;
          cursor: pointer;
        }

        @media (max-width: 680px) {
          .reg-stage { flex-direction: column-reverse; align-items: stretch; }
          .reg-stage { flex-direction: column; align-items: stretch; }
          .reg-spidey { align-self: flex-end; width: 104px; margin: 0 0.6rem -64px 0; z-index: 8; }
          .reg-thread { height: 44px; }
          .reg-bubble { right: 108%; top: 40%; font-size: 1.1rem; }
          .reg-card { max-width: 100%; padding: 1.25rem 1rem 1.4rem; }
        }
        @media (max-width: 400px) {
          .reg-facts { grid-template-columns: 1fr; }
        }
        @media (prefers-reduced-motion: reduce) {
          .reg-back, .reg-cta { transition: none; }
          .reg-back:hover, .reg-cta:hover { transform: none; }
        }
      `}</style>

      <div className="container">
        <button
          type="button"
          className="reg-back"
          onClick={() => {
            soundEngine.playUiClick();
            onBackHome();
          }}
        >
          <ArrowLeft size={16} strokeWidth={2.8} />
          Back to Home
        </button>

        <div style={{ textAlign: 'center', margin: '1.6rem 0 2.4rem' }}>
          <h1
            id="register-title"
            className="font-comic"
            style={{
              margin: 0,
              fontSize: 'clamp(2.6rem, 7vw, 4.4rem)',
              lineHeight: 1,
              color: 'var(--comic-yellow)',
              textShadow: '4px 4px 0 var(--comic-ink)',
            }}
          >
            REGISTER YOUR SQUAD
          </h1>
          <p
            style={{
              margin: '0.7rem auto 0',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: '1.02rem',
              fontWeight: 600,
              color: '#E2E8F0',
            }}
          >
            Lock in your team for {EVENT_CONFIG.eventName} 2K26.
          </p>
        </div>

        <div data-chibi-clear="true" className="reg-stage">
          <motion.div
            className="reg-spidey"
            initial={reduceMotion ? false : { opacity: 0, y: -420 }}
            animate={{ opacity: 1, y: 0, rotate: reduceMotion ? 0 : [0, 3, -2, 0] }}
            transition={{
              y: { type: 'spring', stiffness: 130, damping: 12, delay: 0.15 },
              opacity: { duration: 0.2, delay: 0.15 },
              rotate: { duration: 1.6, delay: 0.9, ease: 'easeInOut' },
            }}
          >
            <span className="reg-thread" aria-hidden="true" />
            <motion.span
              className="reg-bubble font-comic"
              aria-hidden="true"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.4, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: -6 }}
              transition={{ duration: 0.3, delay: 0.85, ease: [0.34, 1.56, 0.64, 1] }}
            >
              SQUAD UP!
            </motion.span>
            <img src="/assets/spidey-hanging.png" alt="Spider-Man hanging upside down beside the registration card" draggable={false} />
          </motion.div>

          <motion.div
            className="reg-card comic-panel comic-dots"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="comic-sticker reg-tag">OFFICIAL REGISTRATION</span>
            <div>
              <h2
                className="font-comic"
                style={{ margin: 0, fontSize: 'clamp(2rem, 5vw, 2.8rem)', lineHeight: 1, color: 'var(--comic-ink)' }}
              >
                {EVENT_CONFIG.eventName} 2K26
              </h2>
              <p
                style={{
                  margin: '0.45rem 0 0',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: '0.98rem',
                  fontWeight: 600,
                  lineHeight: 1.5,
                  color: '#2A2A2A',
                }}
              >
                Register your whole squad through the official Google Form.
              </p>
            </div>

            <div className="reg-facts">
              {FACTS.map((f) => {
                const Icon = f.icon;
                return (
                  <div key={f.label} className="reg-fact">
                    <span className="reg-fact-icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={2.4} />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div className="reg-fact-label">{f.label}</div>
                      <div className="reg-fact-value font-comic">{f.value}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <a
              className="reg-cta"
              href={EVENT_CONFIG.registrationFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playUiClick()}
            >
              OPEN REGISTRATION FORM
              <ExternalLink size={20} strokeWidth={2.6} style={{ flexShrink: 0 }} />
            </a>
            <p className="reg-note">Opens the Google Form in a new tab.</p>

            <button
              type="button"
              className="reg-faq"
              onClick={() => {
                soundEngine.playUiClick();
                onOpenFaq();
              }}
            >
              <HelpCircle size={16} strokeWidth={2.6} />
              Questions first? Read the FAQs
            </button>

            <ComicCameo
              className="reg-cameo"
              src="/assets/verse/gwen.jpg"
              alt="Gwen Stacy sitting cross-legged"
              name="GWEN"
              quote="My squad's in. Is yours?"
              focus="50% 16%"
              tilt={3}
              size="clamp(84px, 10vw, 110px)"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
