import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Eye, EyeOff, Lock, Mail, ShieldAlert, Sparkles } from 'lucide-react';
import { AgentronLogo } from '../../components/AgentronLogo';
import { ChromeTitleText } from '../../components/MarvelSectionHeader';
import {
  authenticateTeamLead,
  firebaseConfigured,
  signInTeamLeadWithGoogle,
  type LoginResult,
  type TeamRecord,
} from '../../data/adminStore';
import { soundEngine } from '../../utils/soundEngine';
import {
  TEAM_ACCENT_BLUE,
  TEAM_ACCENT_RED,
  TEAM_ACCENT_YELLOW,
  TEAM_CARD_BG,
  TEAM_CARD_BORDER,
  TEAM_INNER_BG,
  solidInputStyle,
} from './teamStyles';

interface TeamLoginPageProps {
  onSuccess: (team: TeamRecord) => void;
  onBackHome: () => void;
}

export const TeamLoginPage: React.FC<TeamLoginPageProps> = ({
  onSuccess,
  onBackHome,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState<'google' | 'password' | null>(null);
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  const finish = (result: LoginResult) => {
    setBusy(null);
    if (!result.ok) {
      setErrorMsg(result.error);
      return;
    }
    setErrorMsg(null);
    onSuccess(result.team);
  };

  const handleGoogle = async () => {
    if (busy) return;
    soundEngine.playUiClick();
    setErrorMsg(null);
    setBusy('google');
    finish(await signInTeamLeadWithGoogle());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    soundEngine.playUiClick();
    setErrorMsg(null);
    setBusy('password');
    finish(await authenticateTeamLead(email, password));
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(1.25rem, 3vw, 2rem) 1rem',
      }}
    >
      <style>{`
        .login-stage {
          width: 100%;
          max-width: 920px;
          margin: 0 auto 1.75rem;
          display: flex;
          flex-direction: row;
          align-items: flex-end;
          justify-content: center;
        }
        .login-thor-wrap {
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
        .login-card-shell {
          position: relative;
          z-index: 4;
          flex: 1 1 auto;
          min-width: 0;
          max-width: 600px;
          width: 100%;
          background-color: ${TEAM_CARD_BG};
          border: 1px solid ${TEAM_CARD_BORDER};
          border-radius: 22px;
          overflow: hidden;
          box-shadow: 0 22px 48px rgba(2, 6, 18, 0.65);
        }
        .login-card-inner {
          padding: clamp(1.65rem, 3.6vw, 2.3rem) clamp(1.5rem, 3.2vw, 2.2rem) clamp(1.65rem, 3.6vw, 2.3rem) clamp(2.8rem, 4.4vw, 3.6rem);
        }
        .team-login-input:focus {
          border-color: ${TEAM_ACCENT_YELLOW} !important;
        }
        .team-login-submit {
          transition: background-color 0.18s ease, transform 0.18s ease;
        }
        .team-login-submit:hover {
          background-color: #EAB308 !important;
          transform: translateY(-1px);
        }
        .team-login-alt {
          display: block;
          width: 100%;
          margin-top: 0.9rem;
          padding: 0.4rem;
          background: none;
          border: none;
          color: #7DD3FC;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 0.84rem;
          font-weight: 600;
          text-decoration: underline;
          text-underline-offset: 3px;
          cursor: pointer;
        }
        .team-login-closed {
          padding: 0.9rem 1rem;
          border-radius: 10px;
          background-color: ${TEAM_INNER_BG};
          border: 1px solid ${TEAM_CARD_BORDER};
          color: #E2E8F0;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 0.9rem;
        }
        .team-login-submit:disabled, .team-back-btn:disabled { opacity: 0.7; }
        .team-back-btn {
          transition: border-color 0.18s ease, background-color 0.18s ease;
        }
        .team-back-btn:hover {
          border-color: ${TEAM_ACCENT_BLUE} !important;
          background-color: #16294F !important;
        }
        @media (max-width: 820px) {
          .login-thor-wrap {
            width: clamp(148px, 24vw, 188px);
            margin-right: -36px;
          }
          .login-card-inner {
            padding-left: clamp(2.4rem, 5vw, 3rem);
          }
        }
        @media (max-width: 639px) {
          .login-stage {
            flex-direction: column-reverse;
            align-items: stretch;
            margin: 0.75rem auto 1.25rem;
          }
          .login-thor-wrap {
            align-self: flex-start;
            width: 138px;
            margin-right: 0;
            margin-left: 0.25rem;
            margin-top: -48px;
            margin-bottom: 0;
          }
          .login-card-shell {
            max-width: 100%;
            border-radius: 18px;
          }
          .login-card-inner {
            padding: 1.5rem 1.25rem 3rem;
          }
        }
      `}</style>

      {/* Top Bar */}
      <div
        style={{
          width: '100%',
          maxWidth: '1120px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            soundEngine.playUiClick();
            onBackHome();
          }}
          aria-label="Back to AGENTRON Main Site"
        >
          <AgentronLogo size="sm" />
        </a>

        <button
          type="button"
          onClick={() => {
            soundEngine.playUiClick();
            onBackHome();
          }}
          onMouseEnter={() => soundEngine.playUiHover()}
          className="team-back-btn"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.55rem 1rem',
            borderRadius: '10px',
            backgroundColor: TEAM_CARD_BG,
            border: `1px solid ${TEAM_CARD_BORDER}`,
            color: '#F8FAFC',
            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
            fontSize: '0.84rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          <ArrowLeft size={16} />
          <span>Main Dashboard</span>
        </button>
      </div>

      {/* Centered Page Header Matching Registration UI */}
      <div
        className="section-header"
        style={{
          marginTop: 'clamp(0.75rem, 2vw, 1.25rem)',
          marginBottom: 'clamp(1.1rem, 2.6vw, 1.85rem)',
        }}
      >
        <ChromeTitleText primary="TEAM" accent="DASHBOARD" as="h2" />
        <div
          aria-hidden="true"
          style={{
            width: 'min(240px, 58%)',
            height: '2px',
            margin: '0.2rem auto 0.5rem',
            background:
              'linear-gradient(90deg, transparent 0%, #38BDF8 25%, #FFFFFF 50%, #FACC15 75%, transparent 100%)',
            boxShadow: '0 0 14px rgba(56, 189, 248, 0.5)',
          }}
        />
      </div>

      {/* Thor Standing Beside the Solid Team Lead Login Card */}
      <div className="login-stage">
        <motion.div
          initial={{ opacity: 0, x: -24, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="login-thor-wrap"
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '3px',
              width: '72%',
              height: '16px',
              borderRadius: '50%',
              backgroundColor: 'rgba(4, 9, 22, 0.65)',
              filter: 'blur(6px)',
            }}
          />

          <img
            src="/assets/hulk-register.png"
            alt="Hulk standing beside Team Lead Login"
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

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="login-card-shell"
        >
          {/* Solid Top Accent Stripe */}
          <div
            aria-hidden="true"
            style={{
              height: '4px',
              width: '100%',
              backgroundColor: TEAM_ACCENT_YELLOW,
            }}
          />

          <div className="login-card-inner">
          {/* Solid Label Pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.3rem 0.72rem',
              borderRadius: '9999px',
              backgroundColor: TEAM_INNER_BG,
              border: `1px solid ${TEAM_CARD_BORDER}`,
              color: TEAM_ACCENT_BLUE,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.68rem',
              fontWeight: 700,
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              marginBottom: '0.9rem',
            }}
          >
            <Sparkles size={13} />
            <span>AGENTRON 2K26 · TEAM PORTAL</span>
          </div>

          <h1
            style={{
              margin: 0,
              fontFamily: "'Orbitron', 'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: 'clamp(1.45rem, 3vw, 1.75rem)',
              fontWeight: 800,
              letterSpacing: '0.04em',
              color: '#FFFFFF',
              textShadow: 'none',
            }}
          >
            Team Lead Login
          </h1>

          <p
            style={{
              margin: '0.45rem 0 1.5rem',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: '0.9rem',
              color: '#CBD5E1',
              lineHeight: 1.5,
              textShadow: 'none',
            }}
          >
            Sign in with the Google account of the team lead email you registered with. From here you manage your squad, your track, the submission forms and help queries.
          </p>

          {errorMsg && (
            <div
              role="alert"
              style={{
                marginBottom: '1.15rem',
                padding: '0.78rem 0.9rem',
                borderRadius: '10px',
                backgroundColor: '#2B1018',
                border: `1px solid ${TEAM_ACCENT_RED}`,
                color: '#FECACA',
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                fontSize: '0.85rem',
                fontWeight: 600,
              }}
            >
              <ShieldAlert size={17} color={TEAM_ACCENT_RED} style={{ flexShrink: 0 }} />
              <span>{errorMsg}</span>
            </div>
          )}

          {!firebaseConfigured ? (
            <div role="status" className="team-login-closed">
              Team login opens closer to the event. Your registered team lead email will be your login.
            </div>
          ) : (
          <>
          <button
            type="button"
            onClick={handleGoogle}
            onMouseEnter={() => soundEngine.playUiHover()}
            className="team-login-submit"
            disabled={busy !== null}
            style={{
              width: '100%',
              height: '46px',
              borderRadius: '10px',
              border: 'none',
              backgroundColor: TEAM_ACCENT_YELLOW,
              color: '#09132B',
              fontFamily: "'Orbitron', 'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: '0.88rem',
              fontWeight: 800,
              letterSpacing: '0.07em',
              cursor: busy ? 'wait' : 'pointer',
            }}
          >
            {busy === 'google' ? 'Checking your team…' : 'Continue with Google'}
          </button>

          {!showPasswordForm ? (
            <button
              type="button"
              className="team-login-alt"
              onClick={() => {
                soundEngine.playUiClick();
                setShowPasswordForm(true);
              }}
            >
              No Google account? Use the password from the organisers
            </button>
          ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem', marginTop: '1.25rem' }}>
            <div>
              <label
                htmlFor="team-lead-email"
                style={{
                  display: 'block',
                  marginBottom: '0.42rem',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: '#E2E8F0',
                }}
              >
                Team Lead Email
              </label>
              <div style={{ position: 'relative' }}>
                <Mail
                  size={16}
                  color="#94A3B8"
                  style={{
                    position: 'absolute',
                    left: '0.85rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    pointerEvents: 'none',
                  }}
                />
                <input
                  id="team-lead-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="lead@gmail.com"
                  className="team-login-input"
                  style={{
                    ...solidInputStyle,
                    paddingLeft: '2.5rem',
                  }}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="team-lead-password"
                style={{
                  display: 'block',
                  marginBottom: '0.42rem',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: '#E2E8F0',
                }}
              >
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock
                  size={16}
                  color="#94A3B8"
                  style={{
                    position: 'absolute',
                    left: '0.85rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    pointerEvents: 'none',
                  }}
                />
                <input
                  id="team-lead-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="Enter password"
                  className="team-login-input"
                  style={{
                    ...solidInputStyle,
                    paddingLeft: '2.5rem',
                    paddingRight: '2.65rem',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  style={{
                    position: 'absolute',
                    right: '0.6rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'transparent',
                    border: 'none',
                    color: '#94A3B8',
                    width: '32px',
                    height: '32px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              onMouseEnter={() => soundEngine.playUiHover()}
              className="team-back-btn"
              disabled={busy !== null}
              style={{
                marginTop: '0.35rem',
                width: '100%',
                height: '46px',
                borderRadius: '10px',
                border: `1px solid ${TEAM_CARD_BORDER}`,
                backgroundColor: TEAM_INNER_BG,
                color: '#F8FAFC',
                fontFamily: "'Orbitron', 'Plus Jakarta Sans', system-ui, sans-serif",
                fontSize: '0.88rem',
                fontWeight: 800,
                letterSpacing: '0.07em',
                cursor: 'pointer',
              }}
            >
              {busy === 'password' ? 'Signing in…' : 'Sign in with password'}
            </button>
          </form>
          )}
          </>
          )}

          <p
            style={{
              margin: '1.15rem 0 0',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: '0.78rem',
              color: '#94A3B8',
              textAlign: 'center',
              textShadow: 'none',
            }}
          >
            Team leads only · Wrong email or locked out? Find a coordinator at the help desk.
          </p>
        </div>
        </motion.div>
      </div>

      <div
        style={{
          textAlign: 'center',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.72rem',
          color: '#94A3B8',
        }}
      >
        AGENTRON 2K26 · DEC 29–30 · AGENTIC AI HACKATHON
      </div>
    </div>
  );
};
