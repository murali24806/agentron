import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Cpu,
  ExternalLink,
  IndianRupee,
  Users,
} from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { ChromeTitleText } from '../components/MarvelSectionHeader';
import { soundEngine } from '../utils/soundEngine';

interface RegisterPageProps {
  onBackHome: () => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({ onBackHome }) => {
  const formUrl = EVENT_CONFIG.registrationFormUrl;

  return (
    <section
      id="register-view"
      className="section-shell register-section"
      style={{
        minHeight: 'calc(100vh - var(--nav-height))',
        paddingTop: 'clamp(1.25rem, 3vw, 2.25rem)',
        paddingBottom: 'clamp(3rem, 6vw, 4.75rem)',
      }}
    >
      <style>{`
        .register-stage {
          max-width: 920px;
          margin: 0 auto;
          display: flex;
          flex-direction: row;
          align-items: flex-end;
          justify-content: center;
        }
        .register-hulk-wrap {
          position: relative;
          z-index: 8;
          flex: 0 0 auto;
          width: clamp(165px, 21vw, 228px);
          margin-right: -46px;
          margin-bottom: -4px;
          display: flex;
          flex-direction: column;
          align-items: center;
          pointer-events: none;
        }
        .register-card {
          position: relative;
          z-index: 4;
          flex: 1 1 auto;
          min-width: 0;
          max-width: 660px;
          width: 100%;
          border-radius: 22px;
          padding: clamp(1.35rem, 2.8vw, 1.9rem) clamp(1.3rem, 2.8vw, 1.95rem) clamp(1.35rem, 2.8vw, 1.9rem) clamp(2.8rem, 4.4vw, 3.6rem);
          background: linear-gradient(155deg, rgba(13, 25, 54, 0.96) 0%, rgba(8, 15, 34, 0.98) 100%);
          border: 1.5px solid rgba(74, 222, 128, 0.48);
          box-shadow: 0 20px 44px rgba(6, 12, 28, 0.58), 0 0 28px rgba(74, 222, 128, 0.16);
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
        }
        .hulk-register-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.65rem;
        }
        @media (max-width: 820px) {
          .hulk-register-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .register-hulk-wrap {
            width: clamp(148px, 24vw, 188px);
            margin-right: -36px;
          }
          .register-card {
            padding-left: clamp(2.4rem, 5vw, 3rem);
          }
        }
        @media (max-width: 639px) {
          .register-stage {
            flex-direction: column-reverse;
            align-items: stretch;
          }
          .register-hulk-wrap {
            align-self: flex-start;
            width: 132px;
            margin-right: 0;
            margin-left: 0.25rem;
            margin-top: -48px;
            margin-bottom: 0;
          }
          .register-card {
            max-width: 100%;
            border-radius: 18px;
            padding: 1.2rem 1.05rem 2.75rem;
            gap: 0.95rem;
          }
        }
      `}</style>

      <div className="container">
        {/* Top Back Navigation */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            marginBottom: 'clamp(1.25rem, 3vw, 1.85rem)',
          }}
        >
          <button
            type="button"
            onClick={() => {
              soundEngine.playUiClick();
              onBackHome();
            }}
            onMouseEnter={() => soundEngine.playUiHover()}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.58rem 1.1rem',
              borderRadius: '12px',
              background: 'rgba(13, 27, 56, 0.9)',
              border: '1px solid rgba(125, 211, 252, 0.36)',
              color: '#F8FAFC',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: '0.84rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </button>
        </div>

        {/* Clean Page Header (No Eyebrow Badge) */}
        <div
          className="section-header"
          style={{ marginBottom: 'clamp(1.5rem, 3.2vw, 2.5rem)' }}
        >
          <ChromeTitleText primary="REGISTER YOUR" accent="AVENGERS SQUAD" as="h1" />
          <div
            aria-hidden="true"
            style={{
              width: 'min(240px, 58%)',
              height: '2px',
              margin: '0.2rem auto 0.85rem',
              background:
                'linear-gradient(90deg, transparent 0%, #38BDF8 25%, #FFFFFF 50%, #FACC15 75%, transparent 100%)',
              boxShadow: '0 0 14px rgba(56, 189, 248, 0.5)',
            }}
          />
          <p className="section-subtitle">
            Complete your squad registration for {EVENT_CONFIG.eventName} 2K26.
          </p>
        </div>

        {/* Hulk Standing Beside the Registration Card with One Hand Resting on It */}
        <div data-chibi-clear="true" className="register-stage">
          {/* Hulk Beside Left Edge (Desktop/Tablet) / Bottom-Left Corner Touching Card (Mobile) */}
          <motion.div
            initial={{ opacity: 0, x: -24, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="register-hulk-wrap"
          >
            {/* Subtle Green Gamma Glow */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '14%',
                width: '115%',
                height: '78%',
                borderRadius: '50%',
                background:
                  'radial-gradient(circle, rgba(74, 222, 128, 0.24) 0%, rgba(16, 185, 129, 0.08) 54%, transparent 74%)',
              }}
            />

            {/* Grounded Contact Shadow */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: '3px',
                width: '72%',
                height: '16px',
                borderRadius: '50%',
                background: 'rgba(4, 9, 22, 0.62)',
                filter: 'blur(6px)',
              }}
            />

            <img
              src="/assets/hulk-register.png"
              alt="Hulk standing beside the registration form with his hand on it"
              draggable={false}
              style={{
                position: 'relative',
                zIndex: 2,
                width: '100%',
                height: 'auto',
                display: 'block',
                userSelect: 'none',
              }}
            />
          </motion.div>

          {/* Official Registration Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="register-card"
          >
            <div>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: 'clamp(1.15rem, 2.5vw, 1.5rem)',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.25,
                }}
              >
                {EVENT_CONFIG.eventName} 2K26 — Official Registration
              </h2>
              <p
                style={{
                  margin: '0.35rem 0 0',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: 'clamp(0.84rem, 1.8vw, 0.92rem)',
                  color: '#CBD5E1',
                  lineHeight: 1.48,
                }}
              >
                Open the official Google Form below to register your squad.
              </p>
            </div>

            {/* Key Event Info Row */}
            <div className="hulk-register-stats">
              {[
                { label: 'Event Dates', val: EVENT_CONFIG.eventDatesDisplay, icon: Calendar, color: '#FACC15' },
                { label: 'Squad Size', val: EVENT_CONFIG.teamSizeDisplay, icon: Users, color: '#38BDF8' },
                { label: 'Team Fee', val: EVENT_CONFIG.registrationFeeDisplay, icon: IndianRupee, color: '#4ADE80' },
                { label: 'Core Track', val: EVENT_CONFIG.themeDisplay, icon: Cpu, color: '#FB7185' },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    style={{
                      padding: '0.62rem 0.72rem',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.48rem',
                    }}
                  >
                    <Icon size={15} color={stat.color} style={{ flexShrink: 0 }} />
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                          fontSize: '0.64rem',
                          fontWeight: 600,
                          color: '#94A3B8',
                        }}
                      >
                        {stat.label}
                      </div>
                      <div
                        style={{
                          fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          color: '#F8FAFC',
                        }}
                      >
                        {stat.val}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Primary CTA Opening Official Google Form */}
            <a
              href={formUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playUiClick()}
              onMouseEnter={() => soundEngine.playUiHover()}
              style={{
                height: '48px',
                width: '100%',
                padding: '0 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #22C55E 0%, #15803D 100%)',
                border: '1px solid rgba(255, 255, 255, 0.28)',
                color: '#04140B',
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 'clamp(0.74rem, 2vw, 0.84rem)',
                fontWeight: 800,
                letterSpacing: '0.07em',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                boxShadow: '0 10px 26px rgba(34, 197, 94, 0.35)',
              }}
            >
              <span>OPEN REGISTRATION FORM</span>
              <ExternalLink size={16} style={{ flexShrink: 0 }} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
