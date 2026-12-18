import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, PhoneCall, Shield, UserCheck } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { MarvelSectionHeader } from '../components/MarvelSectionHeader';
import { soundEngine } from '../utils/soundEngine';

export const Contact: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, phone: string) => {
    soundEngine.playUiClick();
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <section id="contact" className="section-shell">
      <div className="container">
        <MarvelSectionHeader
          eyebrow="COMMAND COMMS"
          titlePrimary="CONNECT WITH"
          titleAccent="COMMAND"
          subtitle="Contact our Faculty and Student Coordinators directly for event details, participation queries, or campus assistance."
        />

        <div className="contact-grid">
          {EVENT_CONFIG.contacts.map((person, idx) => {
            const isFaculty = person.category === 'Faculty Coordinator';
            const accent = isFaculty ? '#EF4444' : idx === 1 ? '#FACC15' : '#E2E8F0';
            return (
              <motion.article
                key={person.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.22 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                onMouseEnter={() => soundEngine.playUiHover()}
                className="hud-panel"
                style={{
                  padding: '1.65rem',
                  borderColor: `${accent}55`,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.1rem',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1rem',
                    }}
                  >
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        letterSpacing: '0.12em',
                        color: accent,
                        padding: '0.28rem 0.65rem',
                        border: `1px solid ${accent}66`,
                        background: `${accent}18`,
                      }}
                    >
                      {person.category.toUpperCase()}
                    </span>

                    <span
                      style={{
                        width: '40px',
                        height: '40px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: `1px solid ${accent}66`,
                        background: `${accent}1A`,
                      }}
                    >
                      {isFaculty ? (
                        <Shield size={19} color={accent} />
                      ) : (
                        <UserCheck size={19} color={accent} />
                      )}
                    </span>
                  </div>

                  <h3
                    className="font-display"
                    style={{ fontSize: '1.18rem', fontWeight: 700, color: '#FFFFFF' }}
                  >
                    {person.name}
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: '#CBD5E1', marginTop: '0.3rem' }}>
                    {person.designation}
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <a
                    href={person.telHref}
                    onClick={() => soundEngine.playUiClick()}
                    className={`btn-cyber ${isFaculty ? 'btn-cyber-red' : 'btn-cyber-primary'}`}
                    style={{
                      flex: 1,
                      padding: '0.72rem 1.35rem',
                      fontSize: '0.76rem',
                      letterSpacing: '0.04em',
                    }}
                  >
                    <PhoneCall size={15} />
                    <span>{person.phone}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(person.id, person.phone)}
                    title="Copy phone number"
                    aria-label={`Copy phone number for ${person.name}`}
                    style={{
                      width: '42px',
                      height: '42px',
                      background: 'rgba(14, 10, 14, 0.9)',
                      border: `1px solid ${accent}55`,
                      color: copiedId === person.id ? '#39FF14' : '#E2E8F0',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {copiedId === person.id ? <Check size={16} /> : <Copy size={15} />}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
