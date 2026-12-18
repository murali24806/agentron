import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PhoneCall } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { MarvelSectionHeader } from '../components/MarvelSectionHeader';
import { soundEngine } from '../utils/soundEngine';

function formatReadablePhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return raw;
}

interface PassStyle {
  code: string;
  accent: string;
  accentDeep: string;
  badgeText: string;
  btnText: string;
  focusArea: string;
}

const PASS_STYLES: PassStyle[] = [
  {
    code: 'PASS // FAC-01',
    accent: '#F43F5E',
    accentDeep: '#9F1239',
    badgeText: '#FECDD3',
    btnText: '#FFFFFF',
    focusArea: 'Faculty Guidance & Approvals',
  },
  {
    code: 'PASS // STU-02',
    accent: '#FBBF24',
    accentDeep: '#B45309',
    badgeText: '#FEF3C7',
    btnText: '#0F172A',
    focusArea: 'Registrations & Squad Support',
  },
  {
    code: 'PASS // STU-03',
    accent: '#38BDF8',
    accentDeep: '#0369A1',
    badgeText: '#E0F2FE',
    btnText: '#082F49',
    focusArea: 'Campus Logistics & Queries',
  },
];

export const Contact: React.FC = () => {
  const [tiltState, setTiltState] = useState<{
    id: string;
    rx: number;
    ry: number;
    gx: number;
    gy: number;
  } | null>(null);

  return (
    <section id="contact" className="section-shell">
      <div className="container">
        <MarvelSectionHeader
          eyebrow="COMMAND COMMS"
          titlePrimary="CONNECT WITH"
          titleAccent="COMMAND"
          subtitle="Tap any pass below to reach our coordinators directly for registrations, event details, or campus help."
        />

        <div className="contact-grid" style={{ perspective: '1200px' }}>
          {EVENT_CONFIG.contacts.map((person, idx) => {
            const pass = PASS_STYLES[idx % PASS_STYLES.length];
            const isHovered = tiltState?.id === person.id;
            const displayPhone = formatReadablePhone(person.phone);

            const transformValue = isHovered
              ? `rotateX(${tiltState.rx.toFixed(2)}deg) rotateY(${tiltState.ry.toFixed(2)}deg) translateY(-6px)`
              : 'rotateX(0deg) rotateY(0deg) translateY(0px)';

            return (
              <motion.article
                key={person.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.22 }}
                transition={{ duration: 0.44, delay: idx * 0.08 }}
                onMouseEnter={(e) => {
                  soundEngine.playUiHover();
                  const rect = e.currentTarget.getBoundingClientRect();
                  const nx = (e.clientX - rect.left) / rect.width - 0.5;
                  const ny = (e.clientY - rect.top) / rect.height - 0.5;
                  setTiltState({
                    id: person.id,
                    rx: -ny * 9,
                    ry: nx * 10,
                    gx: (nx + 0.5) * 100,
                    gy: (ny + 0.5) * 100,
                  });
                }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const nx = (e.clientX - rect.left) / rect.width - 0.5;
                  const ny = (e.clientY - rect.top) / rect.height - 0.5;
                  setTiltState({
                    id: person.id,
                    rx: -ny * 9,
                    ry: nx * 10,
                    gx: (nx + 0.5) * 100,
                    gy: (ny + 0.5) * 100,
                  });
                }}
                onMouseLeave={() => setTiltState(null)}
                style={{
                  position: 'relative',
                  borderRadius: '22px',
                  background:
                    'linear-gradient(165deg, #131B2E 0%, #0C1220 55%, #090D18 100%)',
                  border: `1.5px solid ${isHovered ? `${pass.accent}88` : 'rgba(255, 255, 255, 0.12)'}`,
                  boxShadow: isHovered
                    ? `0 22px 42px rgba(0, 0, 0, 0.58), 0 0 28px ${pass.accent}24`
                    : '0 12px 28px rgba(0, 0, 0, 0.4)',
                  transform: transformValue,
                  transformStyle: 'preserve-3d',
                  transition: isHovered
                    ? 'transform 0.12s ease-out, border-color 0.25s ease, box-shadow 0.25s ease'
                    : 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                }}
              >
                {/* Foil Light Glint Sweeping on Mouse Move */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: isHovered
                      ? `radial-gradient(320px circle at ${tiltState.gx}% ${tiltState.gy}%, rgba(255,255,255,0.11) 0%, ${pass.accent}12 35%, transparent 70%)`
                      : 'none',
                    pointerEvents: 'none',
                    zIndex: 3,
                  }}
                />

                {/* Left Spine Metallic Color Strip */}
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: 0,
                    width: '6px',
                    background: `linear-gradient(180deg, ${pass.accent} 0%, ${pass.accentDeep} 100%)`,
                  }}
                />

                {/* Upper Pass Section */}
                <div
                  style={{
                    position: 'relative',
                    padding: '1.35rem 1.4rem 1.35rem 1.65rem',
                    flex: 1,
                    overflow: 'hidden',
                  }}
                >
                  {/* Role Tag Pill */}
                  <div style={{ marginBottom: '0.55rem' }}>
                    <span
                      style={{
                        display: 'inline-block',
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: pass.badgeText,
                        padding: '0.24rem 0.72rem',
                        borderRadius: '9999px',
                        background: `${pass.accent}1E`,
                        border: `1px solid ${pass.accent}45`,
                      }}
                    >
                      {person.category}
                    </span>
                  </div>

                  {/* Coordinator Name & Details */}
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: '1.28rem',
                      fontWeight: 800,
                      color: '#F8FAFC',
                      letterSpacing: '-0.015em',
                      lineHeight: 1.24,
                      position: 'relative',
                      zIndex: 1,
                    }}
                  >
                    {person.name}
                  </h3>
                  <p
                    style={{
                      margin: '0.35rem 0 0',
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: '0.86rem',
                      fontWeight: 500,
                      color: '#CBD5E1',
                      lineHeight: 1.4,
                      position: 'relative',
                      zIndex: 1,
                    }}
                  >
                    {person.designation}
                  </p>
                  <p
                    style={{
                      margin: '0.22rem 0 0',
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: '0.78rem',
                      color: '#94A3B8',
                      position: 'relative',
                      zIndex: 1,
                    }}
                  >
                    {pass.focusArea}
                  </p>
                </div>

                {/* Perforated Ticket Waist with Semicircle Side Notches */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'relative',
                    height: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    paddingLeft: '1.4rem',
                    paddingRight: '1.4rem',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      left: '-10px',
                      width: '20px',
                      height: '20px',
                      borderRadius: '9999px',
                      backgroundColor: '#000000',
                      borderRight: `1.5px solid ${isHovered ? `${pass.accent}77` : 'rgba(255, 255, 255, 0.14)'}`,
                      zIndex: 2,
                    }}
                  />
                  <div
                    style={{
                      width: '100%',
                      borderTop: '1.5px dashed rgba(255, 255, 255, 0.16)',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      right: '-10px',
                      width: '20px',
                      height: '20px',
                      borderRadius: '9999px',
                      backgroundColor: '#000000',
                      borderLeft: `1.5px solid ${isHovered ? `${pass.accent}77` : 'rgba(255, 255, 255, 0.14)'}`,
                      zIndex: 2,
                    }}
                  />
                </div>

                {/* Bottom Tear-Off Stub: Phone + Copy + Call */}
                <div
                  style={{
                    padding: '0.85rem 1.4rem 1.25rem 1.65rem',
                    background: 'rgba(5, 8, 16, 0.55)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.7rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <span
                      style={{
                        display: 'block',
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: '0.68rem',
                        fontWeight: 600,
                        color: '#94A3B8',
                      }}
                    >
                      Direct Line
                    </span>
                    <span
                      style={{
                        display: 'block',
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: '0.96rem',
                        fontWeight: 700,
                        fontVariantNumeric: 'tabular-nums',
                        color: '#FFFFFF',
                        marginTop: '1px',
                      }}
                    >
                      {displayPhone}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <a
                      href={person.telHref}
                      onClick={() => soundEngine.playUiClick()}
                      style={{
                        height: '36px',
                        padding: '0 0.95rem',
                        borderRadius: '10px',
                        background: `linear-gradient(135deg, ${pass.accent} 0%, ${pass.accentDeep} 100%)`,
                        color: pass.btnText,
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.38rem',
                        boxShadow: `0 6px 16px ${pass.accent}35`,
                      }}
                    >
                      <PhoneCall size={14} />
                      <span>Call</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
