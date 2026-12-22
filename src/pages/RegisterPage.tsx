import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Wrench } from 'lucide-react';
import { ChromeTitleText } from '../components/MarvelSectionHeader';
import { soundEngine } from '../utils/soundEngine';

interface RegisterPageProps {
  onBackHome: () => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({ onBackHome }) => {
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
          min-height: 250px;
          border-radius: 22px;
          padding: clamp(2rem, 3.6vw, 2.6rem) clamp(1.5rem, 3vw, 2.2rem) clamp(2rem, 3.6vw, 2.6rem) clamp(2.8rem, 4.4vw, 3.6rem);
          background: linear-gradient(155deg, rgba(13, 25, 54, 0.96) 0%, rgba(8, 15, 34, 0.98) 100%);
          border: 1.5px solid rgba(250, 204, 21, 0.48);
          box-shadow: 0 20px 44px rgba(6, 12, 28, 0.58), 0 0 28px rgba(250, 204, 21, 0.14);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 0.9rem;
        }
        .maint-icon-ring {
          width: 58px;
          height: 58px;
          border-radius: 16px;
          background: rgba(250, 204, 21, 0.14);
          border: 1.5px solid rgba(250, 204, 21, 0.48);
          color: #FACC15;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 22px rgba(250, 204, 21, 0.18);
        }
        @media (max-width: 820px) {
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
            padding: 2rem 1.25rem 3rem;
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

        {/* Clean Page Header */}
        <div
          className="section-header"
          style={{ marginBottom: 'clamp(1.5rem, 3.2vw, 2.5rem)' }}
        >
          <ChromeTitleText primary="TEAM" accent="DASHBOARD" as="h1" />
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
        </div>

        {/* Hulk Standing Beside the Under Maintenance Card */}
        <div data-chibi-clear="true" className="register-stage">
          <motion.div
            initial={{ opacity: 0, x: -24, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="register-hulk-wrap"
          >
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
              alt="Hulk standing beside the dashboard maintenance card"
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

          {/* Maintenance Notice Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="register-card"
          >
            <motion.span
              className="maint-icon-ring"
              aria-hidden="true"
              animate={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 2 }}
            >
              <Wrench size={26} strokeWidth={2.2} />
            </motion.span>

            <h2
              style={{
                margin: 0,
                fontFamily: "'Orbitron', 'Plus Jakarta Sans', system-ui, sans-serif",
                fontSize: 'clamp(1.2rem, 2.8vw, 1.65rem)',
                fontWeight: 800,
                letterSpacing: '0.06em',
                color: '#FFFFFF',
                lineHeight: 1.25,
              }}
            >
              UNDER MAINTENANCE
            </h2>

            <p
              style={{
                margin: 0,
                maxWidth: '420px',
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                fontSize: 'clamp(0.92rem, 1.9vw, 1.02rem)',
                fontWeight: 500,
                color: '#CBD5E1',
                lineHeight: 1.6,
              }}
            >
              The site is currently under maintenance for team login access. It will be available to all soon.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
