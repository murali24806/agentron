import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Briefcase, Mail, PhoneCall, ShieldCheck, User } from 'lucide-react';
import { COORDINATORS } from '../data/coordinators';
import { EVENT_CONFIG } from '../data/eventConfig';
import { MarvelSectionHeader } from '../components/MarvelSectionHeader';
import { soundEngine } from '../utils/soundEngine';

interface CoordinatorsPageProps {
  onBackHome: () => void;
}

export const CoordinatorsPage: React.FC<CoordinatorsPageProps> = ({ onBackHome }) => {
  return (
    <section
      id="coordinators-view"
      className="section-shell"
      style={{
        minHeight: 'calc(100vh - var(--nav-height))',
        paddingTop: '2.5rem',
        paddingBottom: '5rem',
      }}
    >
      <div className="container">
        {/* Top Back Navigation Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '2.25rem',
          }}
        >
          <button
            type="button"
            onClick={() => {
              soundEngine.playUiClick();
              onBackHome();
            }}
            onMouseEnter={() => soundEngine.playUiHover()}
            className="btn-cyber btn-cyber-cyan"
            style={{ padding: '0.68rem 1.35rem', fontSize: '0.76rem' }}
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </button>

          <div
            className="font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.72rem',
              letterSpacing: '0.14em',
              color: '#F8FAFC',
              padding: '0.42rem 0.9rem',
              background: 'rgba(12, 8, 12, 0.9)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
            }}
          >
            <ShieldCheck size={14} color="#EF4444" />
            <span>COMMAND ROSTER // {COORDINATORS.length} UNITS ONLINE</span>
          </div>
        </div>

        {/* Page Header */}
        <MarvelSectionHeader
          as="h1"
          eyebrow="EVENT LEADERSHIP"
          titlePrimary="ASSEMBLED"
          titleAccent="COORDINATORS"
          subtitle={`Meet the organizing coordinators powering ${EVENT_CONFIG.eventName} at ${EVENT_CONFIG.institutionTitle}.`}
        />

        {/* 6 Futuristic HUD Coordinator Cards */}
        <div className="coordinators-grid">
          {COORDINATORS.map((person, idx) => (
            <motion.article
              key={person.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: idx * 0.06 }}
              whileHover={{ y: -6 }}
              onMouseEnter={() => soundEngine.playUiHover()}
              className="hud-panel"
              style={{
                padding: '1.35rem',
                borderColor: `${person.accent}55`,
                display: 'flex',
                flexDirection: 'column',
                gap: '1.05rem',
              }}
            >
              {/* Top HUD Meta Bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    color: person.accent,
                  }}
                >
                  {person.code}
                </span>

                <span
                  className="font-mono"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.64rem',
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    color: '#E2E8F0',
                    padding: '0.2rem 0.55rem',
                    border: `1px solid ${person.accent}55`,
                    background: `${person.accent}14`,
                  }}
                >
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: person.accent,
                      boxShadow: `0 0 8px ${person.accent}`,
                    }}
                  />
                  <span>PROFILE</span>
                </span>
              </div>

              {/* Styled Photo Placeholder Frame / Avatar Box */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '205px',
                  background:
                    `radial-gradient(circle at 50% 42%, ${person.accent}1E 0%, rgba(10, 8, 13, 0.96) 72%)`,
                  border: `1px solid ${person.accent}55`,
                  clipPath:
                    'polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {/* Subtle HUD Grid Background */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `linear-gradient(${person.accent}12 1px, transparent 1px), linear-gradient(90deg, ${person.accent}12 1px, transparent 1px)`,
                    backgroundSize: '24px 24px',
                    pointerEvents: 'none',
                  }}
                />

                {/* HUD Corner Reticles */}
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '10px',
                    left: '10px',
                    width: '14px',
                    height: '14px',
                    borderTop: `2px solid ${person.accent}`,
                    borderLeft: `2px solid ${person.accent}`,
                    pointerEvents: 'none',
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    width: '14px',
                    height: '14px',
                    borderTop: `2px solid ${person.accent}`,
                    borderRight: `2px solid ${person.accent}`,
                    pointerEvents: 'none',
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: '10px',
                    width: '14px',
                    height: '14px',
                    borderBottom: `2px solid ${person.accent}`,
                    borderLeft: `2px solid ${person.accent}`,
                    pointerEvents: 'none',
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    bottom: '10px',
                    right: '10px',
                    width: '14px',
                    height: '14px',
                    borderBottom: `2px solid ${person.accent}`,
                    borderRight: `2px solid ${person.accent}`,
                    pointerEvents: 'none',
                  }}
                />

                {person.photoSrc ? (
                  <img
                    src={person.photoSrc}
                    alt={person.name}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      position: 'relative',
                      zIndex: 1,
                    }}
                  />
                ) : (
                  <div
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.6rem',
                    }}
                  >
                    <div
                      style={{
                        width: '86px',
                        height: '86px',
                        borderRadius: '50%',
                        border: `1.5px solid ${person.accent}99`,
                        background: `radial-gradient(circle, ${person.accent}22 0%, rgba(6, 12, 22, 0.92) 70%)`,
                        boxShadow: `0 0 24px ${person.accent}33, inset 0 0 18px ${person.accent}22`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.15rem',
                      }}
                    >
                      <User size={26} color={person.accent} />
                      <span
                        className="font-display"
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          letterSpacing: '0.1em',
                          color: '#FFFFFF',
                        }}
                      >
                        {person.initials}
                      </span>
                    </div>

                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.62rem',
                        letterSpacing: '0.14em',
                        color: '#94A3B8',
                        textTransform: 'uppercase',
                      }}
                    >
                      PHOTO PLACEHOLDER
                    </span>
                  </div>
                )}
              </div>

              {/* Name & Role/Designation */}
              <div>
                <h2
                  className="font-display"
                  style={{
                    fontSize: '1.22rem',
                    fontWeight: 800,
                    color: '#FFFFFF',
                    letterSpacing: '0.03em',
                    marginBottom: '0.45rem',
                  }}
                >
                  {person.name}
                </h2>

                <div
                  className="font-mono"
                  style={{
                    display: 'inline-block',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: person.accent,
                    padding: '0.24rem 0.62rem',
                    border: `1px solid ${person.accent}66`,
                    background: `${person.accent}16`,
                    marginBottom: '0.6rem',
                  }}
                >
                  {person.role}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.5rem',
                    fontSize: '0.84rem',
                    color: '#CBD5E1',
                    lineHeight: 1.45,
                  }}
                >
                  <Briefcase
                    size={15}
                    color={person.accent}
                    style={{ flexShrink: 0, marginTop: '3px' }}
                  />
                  <span>{person.designation}</span>
                </div>
              </div>

              {/* Phone & Contact Details */}
              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: '0.85rem',
                  borderTop: `1px solid ${person.accent}2E`,
                  display: 'grid',
                  gap: '0.5rem',
                }}
              >
                <div
                  className="font-mono"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    fontSize: '0.8rem',
                    color: '#F8FAFC',
                    padding: '0.5rem 0.7rem',
                    background: 'rgba(14, 10, 14, 0.82)',
                    border: `1px solid ${person.accent}3D`,
                  }}
                >
                  <PhoneCall size={14} color={person.accent} style={{ flexShrink: 0 }} />
                  <span>{person.phone}</span>
                </div>

                <div
                  className="font-mono"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    fontSize: '0.76rem',
                    color: '#94A3B8',
                    padding: '0.45rem 0.7rem',
                    background: 'rgba(14, 10, 14, 0.62)',
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <Mail size={14} color={person.accent} style={{ flexShrink: 0 }} />
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{person.email}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Back CTA */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem' }}>
          <button
            type="button"
            onClick={() => {
              soundEngine.playUiClick();
              onBackHome();
            }}
            onMouseEnter={() => soundEngine.playUiHover()}
            className="btn-cyber btn-cyber-primary"
          >
            <ArrowLeft size={16} />
            <span>Return to Home</span>
          </button>
        </div>
      </div>
    </section>
  );
};
