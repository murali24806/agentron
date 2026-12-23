import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Calendar,
  Clock,
  Cpu,
  Lock,
  MapPin,
  ShieldCheck,
  Target,
  UserCog,
  Users,
} from 'lucide-react';
import {
  PROBLEM_STATEMENTS,
  TEAM_TIMELINE_MILESTONES,
  type TeamRecord,
} from '../../data/adminStore';
import { soundEngine } from '../../utils/soundEngine';
import {
  TEAM_ACCENT_BLUE,
  TEAM_ACCENT_GREEN,
  TEAM_ACCENT_PURPLE,
  TEAM_ACCENT_YELLOW,
  TEAM_CARD_BG,
  TEAM_CARD_BORDER,
  TEAM_INNER_BG,
  pageHeadingStyle,
  pageSubtitleStyle,
  solidCardStyle,
  solidInnerBoxStyle,
} from './teamStyles';

interface TeamDetailsPageProps {
  team: TeamRecord;
  onOpenProfile?: () => void;
}

const MEMBER_ACCENTS = [
  TEAM_ACCENT_YELLOW,
  TEAM_ACCENT_BLUE,
  TEAM_ACCENT_GREEN,
  TEAM_ACCENT_PURPLE,
];

export const TeamDetailsPage: React.FC<TeamDetailsPageProps> = ({
  team,
  onOpenProfile,
}) => {
  const selectedProblem = PROBLEM_STATEMENTS.find(
    (ps) => ps.id === team.selectedProblemId
  );

  const day1Milestones = TEAM_TIMELINE_MILESTONES.filter((m) => m.day === 'Dec 29');
  const day2Milestones = TEAM_TIMELINE_MILESTONES.filter((m) => m.day === 'Dec 30');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      <style>{`
        .team-summary-meta-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.85rem;
        }
        .team-members-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1rem;
        }
        .team-timeline-cols {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.25rem;
        }
        .team-solid-card {
          transition: border-color 0.18s ease, transform 0.18s ease;
        }
        .team-solid-card:hover {
          border-color: #3B5EA6 !important;
        }
        .team-profile-shortcut:hover {
          border-color: ${TEAM_ACCENT_YELLOW} !important;
          background-color: #16294F !important;
        }
        @media (max-width: 1024px) {
          .team-members-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .team-summary-meta-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 720px) {
          .team-timeline-cols {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 560px) {
          .team-members-grid,
          .team-summary-meta-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Page Heading */}
      <div>
        <h1 style={pageHeadingStyle}>Team Details</h1>
        <p style={pageSubtitleStyle}>
          Squad summary, Avenger member roster, and official 24-hour sprint timeline.
        </p>
      </div>

      {/* Team Summary Card */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        style={solidCardStyle}
      >
        <div style={{ height: '4px', width: '100%', backgroundColor: TEAM_ACCENT_YELLOW }} />

        <div style={{ padding: 'clamp(1.15rem, 2.5vw, 1.65rem)' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.85rem',
              marginBottom: '1.25rem',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  flexWrap: 'wrap',
                  marginBottom: '0.35rem',
                }}
              >
                <span
                  style={{
                    padding: '0.25rem 0.65rem',
                    borderRadius: '6px',
                    backgroundColor: TEAM_INNER_BG,
                    border: `1px solid ${TEAM_ACCENT_YELLOW}`,
                    color: TEAM_ACCENT_YELLOW,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.75rem',
                    fontWeight: 800,
                  }}
                >
                  {team.teamCode}
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.32rem',
                    padding: '0.25rem 0.65rem',
                    borderRadius: '6px',
                    backgroundColor:
                      team.checkInStatus === 'Checked In' ? '#0C2D22' : '#2C220B',
                    border: `1px solid ${
                      team.checkInStatus === 'Checked In'
                        ? TEAM_ACCENT_GREEN
                        : TEAM_ACCENT_YELLOW
                    }`,
                    color: team.checkInStatus === 'Checked In' ? '#86EFAC' : '#FDE047',
                    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                    fontSize: '0.75rem',
                    fontWeight: 700,
                  }}
                >
                  <ShieldCheck size={13} />
                  <span>Check-In: {team.checkInStatus}</span>
                </span>
              </div>

              <h2
                style={{
                  margin: 0,
                  fontFamily: "'Orbitron', 'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: 'clamp(1.25rem, 2.5vw, 1.55rem)',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  textShadow: 'none',
                }}
              >
                {team.teamName}
              </h2>
              <p
                style={{
                  margin: '0.2rem 0 0',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: '0.88rem',
                  color: '#CBD5E1',
                  textShadow: 'none',
                }}
              >
                Team Lead: <strong style={{ color: '#FFFFFF' }}>{team.leadName}</strong> (
                {team.leadEmail})
              </p>
            </div>

            {/* Active Problem Statement Label */}
            <div
              style={{
                ...solidInnerBoxStyle,
                padding: '0.65rem 0.95rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
              }}
            >
              <Target
                size={16}
                color={selectedProblem ? TEAM_ACCENT_GREEN : TEAM_ACCENT_YELLOW}
              />
              <div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.66rem',
                    color: '#94A3B8',
                    textTransform: 'uppercase',
                  }}
                >
                  Selected Problem
                </div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    color: selectedProblem ? '#FFFFFF' : TEAM_ACCENT_YELLOW,
                  }}
                >
                  {selectedProblem
                    ? `${selectedProblem.code}: ${selectedProblem.title}`
                    : 'Not Selected Yet'}
                </div>
              </div>
            </div>
          </div>

          <div className="team-summary-meta-grid">
            {[
              { label: 'Track', val: team.track, icon: Cpu, accent: TEAM_ACCENT_BLUE },
              {
                label: 'Assigned Room',
                val: team.room,
                icon: Building2,
                accent: TEAM_ACCENT_PURPLE,
              },
              { label: 'Lab Desk', val: team.desk, icon: MapPin, accent: TEAM_ACCENT_YELLOW },
              {
                label: 'Squad Size',
                val: `${team.members.length} / 4 Members`,
                icon: Users,
                accent: TEAM_ACCENT_GREEN,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  style={{
                    ...solidInnerBoxStyle,
                    padding: '0.8rem 0.95rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.68rem',
                  }}
                >
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '8px',
                      backgroundColor: TEAM_CARD_BG,
                      border: `1px solid ${TEAM_CARD_BORDER}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={17} color={item.accent} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '0.68rem',
                        color: '#94A3B8',
                        textTransform: 'uppercase',
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                        fontSize: '0.88rem',
                        fontWeight: 700,
                        color: '#FFFFFF',
                      }}
                    >
                      {item.val}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* Read-Only Squad Roster Member Cards */}
      <section aria-label="Squad Members">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.85rem',
            marginBottom: '1rem',
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                fontFamily: "'Orbitron', 'Plus Jakarta Sans', system-ui, sans-serif",
                fontSize: '1.1rem',
                fontWeight: 800,
                color: '#FFFFFF',
                textShadow: 'none',
              }}
            >
              Squad Roster ({team.members.length} Members)
            </h2>
            <p
              style={{
                margin: '0.2rem 0 0',
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                fontSize: '0.84rem',
                color: '#94A3B8',
                textShadow: 'none',
              }}
            >
              Teammate updates and squad profile edits are managed from your Team Lead Profile.
            </p>
          </div>

          {onOpenProfile && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playUiClick();
                onOpenProfile();
              }}
              onMouseEnter={() => soundEngine.playUiHover()}
              className="team-profile-shortcut"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.52rem 0.95rem',
                borderRadius: '9px',
                border: `1px solid ${TEAM_CARD_BORDER}`,
                backgroundColor: TEAM_CARD_BG,
                color: '#E2E8F0',
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'border-color 0.16s ease, background-color 0.16s ease',
              }}
            >
              <UserCog size={15} color={TEAM_ACCENT_YELLOW} />
              <span>Manage in Profile</span>
            </button>
          )}
        </div>

        <div className="team-members-grid">
          {team.members.map((member, index) => {
            const accent = MEMBER_ACCENTS[index % MEMBER_ACCENTS.length];
            return (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: index * 0.05 }}
                className="team-solid-card"
                style={solidCardStyle}
              >
                <div style={{ height: '4px', width: '100%', backgroundColor: accent }} />

                <div
                  style={{
                    padding: '1.1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                  }}
                >
                  <div
                    style={{
                      ...solidInnerBoxStyle,
                      height: '136px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.65rem',
                      position: 'relative',
                    }}
                  >
                    <img
                      src={member.avatarSrc}
                      alt={`${member.avengerName} — ${member.name}`}
                      draggable={false}
                      style={{
                        maxHeight: '112px',
                        width: 'auto',
                        objectFit: 'contain',
                        display: 'block',
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: '0.5rem',
                        left: '0.5rem',
                        padding: '0.18rem 0.5rem',
                        borderRadius: '6px',
                        backgroundColor: TEAM_CARD_BG,
                        border: `1px solid ${TEAM_CARD_BORDER}`,
                        color: accent,
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '0.64rem',
                        fontWeight: 700,
                      }}
                    >
                      {member.avengerName.toUpperCase()}
                    </span>
                  </div>

                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.4rem',
                        marginBottom: '0.35rem',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          color: member.isLead ? TEAM_ACCENT_YELLOW : '#94A3B8',
                          textTransform: 'uppercase',
                        }}
                      >
                        {member.isLead ? 'TEAM LEAD' : `MEMBER 0${index + 1}`}
                      </span>

                      {member.isLead && (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: '0.64rem',
                            color: '#94A3B8',
                          }}
                        >
                          <Lock size={11} />
                          <span>Lead</span>
                        </span>
                      )}
                    </div>

                    <h3
                      style={{
                        margin: 0,
                        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                        fontSize: '1.02rem',
                        fontWeight: 800,
                        color: '#FFFFFF',
                        textShadow: 'none',
                      }}
                    >
                      {member.name}
                    </h3>

                    <p
                      style={{
                        margin: '0.28rem 0 0',
                        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                        fontSize: '0.8rem',
                        color: '#CBD5E1',
                        textShadow: 'none',
                      }}
                    >
                      {member.role}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Hackathon Schedule Timeline */}
      <section aria-label="Sprint Timeline">
        <div style={{ marginBottom: '1rem' }}>
          <h2
            style={{
              margin: 0,
              fontFamily: "'Orbitron', 'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: '1.1rem',
              fontWeight: 800,
              color: '#FFFFFF',
              textShadow: 'none',
            }}
          >
            Official 24-Hour Mission Timeline
          </h2>
          <p
            style={{
              margin: '0.2rem 0 0',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: '0.84rem',
              color: '#94A3B8',
              textShadow: 'none',
            }}
          >
            Key checkpoints for December 29–30, 2026.
          </p>
        </div>

        <div className="team-timeline-cols">
          {[
            { dayLabel: 'Dec 29 — Day 01', items: day1Milestones, topAccent: TEAM_ACCENT_BLUE },
            { dayLabel: 'Dec 30 — Day 02', items: day2Milestones, topAccent: TEAM_ACCENT_YELLOW },
          ].map((col) => (
            <div key={col.dayLabel} className="team-solid-card" style={solidCardStyle}>
              <div style={{ height: '4px', width: '100%', backgroundColor: col.topAccent }} />
              <div style={{ padding: '1.2rem' }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    marginBottom: '1rem',
                    padding: '0.32rem 0.72rem',
                    borderRadius: '8px',
                    backgroundColor: TEAM_INNER_BG,
                    border: `1px solid ${TEAM_CARD_BORDER}`,
                    color: col.topAccent,
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: '0.78rem',
                    fontWeight: 800,
                  }}
                >
                  <Calendar size={14} />
                  <span>{col.dayLabel}</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {col.items.map((m) => (
                    <div
                      key={`${m.day}-${m.time}`}
                      style={{
                        ...solidInnerBoxStyle,
                        padding: '0.85rem 0.95rem',
                        borderLeft: `4px solid ${m.accent}`,
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          marginBottom: '0.28rem',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                            fontSize: '0.95rem',
                            fontWeight: 800,
                            color: '#FFFFFF',
                          }}
                        >
                          {m.title}
                        </span>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            padding: '0.18rem 0.52rem',
                            borderRadius: '6px',
                            backgroundColor: TEAM_CARD_BG,
                            border: `1px solid ${TEAM_CARD_BORDER}`,
                            color: m.accent,
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            flexShrink: 0,
                          }}
                        >
                          <Clock size={11} />
                          <span>{m.time}</span>
                        </span>
                      </div>
                      <p
                        style={{
                          margin: 0,
                          fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                          fontSize: '0.82rem',
                          color: '#CBD5E1',
                          lineHeight: 1.48,
                          textShadow: 'none',
                        }}
                      >
                        {m.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
