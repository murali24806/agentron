import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Check,
  CheckCircle2,
  Cpu,
  Edit3,
  Lock,
  Mail,
  MapPin,
  ShieldAlert,
  ShieldCheck,
  UserCog,
  Users,
  X,
} from 'lucide-react';
import { updateTeammateNames, type TeamRecord } from '../../data/adminStore';
import { soundEngine } from '../../utils/soundEngine';
import {
  TEAM_ACCENT_BLUE,
  TEAM_ACCENT_GREEN,
  TEAM_ACCENT_PURPLE,
  TEAM_ACCENT_RED,
  TEAM_ACCENT_YELLOW,
  TEAM_CARD_BG,
  TEAM_CARD_BORDER,
  TEAM_INNER_BG,
  pageHeadingStyle,
  pageSubtitleStyle,
  solidCardStyle,
  solidInnerBoxStyle,
  solidInputStyle,
} from './teamStyles';

interface TeamProfilePageProps {
  team: TeamRecord;
}

const MEMBER_ACCENTS = [
  TEAM_ACCENT_YELLOW,
  TEAM_ACCENT_BLUE,
  TEAM_ACCENT_GREEN,
  TEAM_ACCENT_PURPLE,
];

export const TeamProfilePage: React.FC<TeamProfilePageProps> = ({ team }) => {
  const [isEditingNames, setIsEditingNames] = useState(false);
  const [draftNames, setDraftNames] = useState<Record<string, string>>({});
  const [editError, setEditError] = useState<string | null>(null);
  const [saveBanner, setSaveBanner] = useState<string | null>(null);

  useEffect(() => {
    const initial: Record<string, string> = {};
    team.members.forEach((m) => {
      initial[m.id] = m.name;
    });
    setDraftNames(initial);
  }, [team.members]);

  const handleStartEdit = () => {
    soundEngine.playUiClick();
    const initial: Record<string, string> = {};
    team.members.forEach((m) => {
      initial[m.id] = m.name;
    });
    setDraftNames(initial);
    setEditError(null);
    setSaveBanner(null);
    setIsEditingNames(true);
  };

  const handleCancelEdit = () => {
    soundEngine.playUiClick();
    const reset: Record<string, string> = {};
    team.members.forEach((m) => {
      reset[m.id] = m.name;
    });
    setDraftNames(reset);
    setEditError(null);
    setIsEditingNames(false);
  };

  const handleSaveNames = () => {
    soundEngine.playUiClick();
    const result = updateTeammateNames(team.teamCode, draftNames);
    if (!result.ok) {
      setEditError(result.error);
      return;
    }
    setEditError(null);
    setIsEditingNames(false);
    setSaveBanner('Profile changes saved. Teammate names updated across your squad.');
    window.setTimeout(() => setSaveBanner(null), 3200);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      <style>{`
        .profile-info-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0.9rem;
        }
        .profile-members-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.05rem;
        }
        .profile-solid-card {
          transition: border-color 0.18s ease;
        }
        .profile-solid-card:hover {
          border-color: #3B5EA6 !important;
        }
        .profile-name-input:focus {
          border-color: ${TEAM_ACCENT_YELLOW} !important;
        }
        @media (max-width: 900px) {
          .profile-info-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 720px) {
          .profile-members-grid,
          .profile-info-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div>
        <h1 style={pageHeadingStyle}>Team Lead Profile</h1>
        <p style={pageSubtitleStyle}>
          Manage your team lead identity, squad details, and edit teammate display names from one dedicated profile workspace.
        </p>
      </div>

      {/* Team Lead Identity Card */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="profile-solid-card"
        style={solidCardStyle}
      >
        <div style={{ height: '4px', width: '100%', backgroundColor: TEAM_ACCENT_YELLOW }} />

        <div style={{ padding: 'clamp(1.2rem, 2.6vw, 1.7rem)' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              marginBottom: '1.25rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '12px',
                  backgroundColor: TEAM_INNER_BG,
                  border: `1px solid ${TEAM_CARD_BORDER}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <UserCog size={26} color={TEAM_ACCENT_YELLOW} />
              </div>
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    flexWrap: 'wrap',
                    marginBottom: '0.2rem',
                  }}
                >
                  <span
                    style={{
                      padding: '0.2rem 0.58rem',
                      borderRadius: '6px',
                      backgroundColor: TEAM_INNER_BG,
                      border: `1px solid ${TEAM_ACCENT_YELLOW}`,
                      color: TEAM_ACCENT_YELLOW,
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.72rem',
                      fontWeight: 800,
                    }}
                  >
                    {team.teamCode}
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.28rem',
                      padding: '0.2rem 0.58rem',
                      borderRadius: '6px',
                      backgroundColor: '#2C220B',
                      border: `1px solid ${TEAM_ACCENT_YELLOW}`,
                      color: '#FDE047',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.7rem',
                      fontWeight: 700,
                    }}
                  >
                    <Lock size={11} />
                    <span>TEAM LEAD</span>
                  </span>
                </div>

                <h2
                  style={{
                    margin: 0,
                    fontFamily: "'Orbitron', 'Plus Jakarta Sans', system-ui, sans-serif",
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    color: '#FFFFFF',
                    textShadow: 'none',
                  }}
                >
                  {team.leadName}
                </h2>
              </div>
            </div>

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.34rem 0.78rem',
                borderRadius: '8px',
                backgroundColor:
                  team.checkInStatus === 'Checked In' ? '#0C2D22' : '#2C220B',
                border: `1px solid ${
                  team.checkInStatus === 'Checked In' ? TEAM_ACCENT_GREEN : TEAM_ACCENT_YELLOW
                }`,
                color: team.checkInStatus === 'Checked In' ? '#86EFAC' : '#FDE047',
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                fontSize: '0.8rem',
                fontWeight: 700,
              }}
            >
              <ShieldCheck size={14} />
              <span>Check-In: {team.checkInStatus}</span>
            </span>
          </div>

          <div className="profile-info-grid">
            {[
              { label: 'Squad Name', val: team.teamName, icon: Users, accent: TEAM_ACCENT_YELLOW },
              { label: 'Lead Email', val: team.leadEmail, icon: Mail, accent: TEAM_ACCENT_BLUE },
              { label: 'Core Track', val: team.track, icon: Cpu, accent: TEAM_ACCENT_GREEN },
              { label: 'Assigned Lab', val: team.room, icon: Building2, accent: TEAM_ACCENT_PURPLE },
              { label: 'Desk Code', val: team.desk, icon: MapPin, accent: TEAM_ACCENT_YELLOW },
              {
                label: 'Total Members',
                val: `${team.members.length} / 4 Builders`,
                icon: Users,
                accent: TEAM_ACCENT_BLUE,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  style={{
                    ...solidInnerBoxStyle,
                    padding: '0.82rem 0.95rem',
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
                    <Icon size={16} color={item.accent} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '0.66rem',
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
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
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

      {/* Teammate Management Card ("Edit Team Names") */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: 0.05 }}
        style={solidCardStyle}
      >
        <div style={{ height: '4px', width: '100%', backgroundColor: TEAM_ACCENT_BLUE }} />

        <div style={{ padding: 'clamp(1.2rem, 2.6vw, 1.7rem)' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.85rem',
              marginBottom: '1.15rem',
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
                Manage Squad Members
              </h2>
              <p
                style={{
                  margin: '0.25rem 0 0',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: '0.85rem',
                  color: '#CBD5E1',
                  textShadow: 'none',
                }}
              >
                Update teammate display names (max 40 characters, non-empty). Team Lead identity stays locked.
              </p>
            </div>

            {!isEditingNames ? (
              <button
                type="button"
                onClick={handleStartEdit}
                onMouseEnter={() => soundEngine.playUiHover()}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.58rem 1.05rem',
                  borderRadius: '9px',
                  border: `1px solid ${TEAM_ACCENT_YELLOW}`,
                  backgroundColor: TEAM_ACCENT_YELLOW,
                  color: '#09132B',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: '0.84rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                <Edit3 size={15} />
                <span>Edit Team Names</span>
              </button>
            ) : (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.38rem',
                    padding: '0.55rem 0.95rem',
                    borderRadius: '9px',
                    border: `1px solid ${TEAM_CARD_BORDER}`,
                    backgroundColor: TEAM_INNER_BG,
                    color: '#E2E8F0',
                    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  <X size={15} />
                  <span>Cancel</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveNames}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.38rem',
                    padding: '0.55rem 1.05rem',
                    borderRadius: '9px',
                    border: `1px solid ${TEAM_ACCENT_GREEN}`,
                    backgroundColor: TEAM_ACCENT_GREEN,
                    color: '#052E16',
                    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                    fontSize: '0.84rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  <Check size={15} />
                  <span>Save</span>
                </button>
              </div>
            )}
          </div>

          {editError && (
            <div
              role="alert"
              style={{
                marginBottom: '1rem',
                padding: '0.72rem 0.95rem',
                borderRadius: '10px',
                backgroundColor: '#2B1018',
                border: `1px solid ${TEAM_ACCENT_RED}`,
                color: '#FECACA',
                display: 'flex',
                alignItems: 'center',
                gap: '0.48rem',
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                fontSize: '0.85rem',
                fontWeight: 600,
              }}
            >
              <ShieldAlert size={16} color={TEAM_ACCENT_RED} />
              <span>{editError}</span>
            </div>
          )}

          {saveBanner && (
            <div
              role="status"
              style={{
                marginBottom: '1rem',
                padding: '0.72rem 0.95rem',
                borderRadius: '10px',
                backgroundColor: '#0C2D22',
                border: `1px solid ${TEAM_ACCENT_GREEN}`,
                color: '#BBF7D0',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                fontSize: '0.85rem',
                fontWeight: 600,
              }}
            >
              <CheckCircle2 size={16} color={TEAM_ACCENT_GREEN} />
              <span>{saveBanner}</span>
            </div>
          )}

          <div className="profile-members-grid">
            {team.members.map((member, index) => {
              const accent = MEMBER_ACCENTS[index % MEMBER_ACCENTS.length];
              const draftVal = draftNames[member.id] ?? member.name;

              return (
                <div
                  key={member.id}
                  style={{
                    ...solidInnerBoxStyle,
                    padding: '1rem',
                    borderTop: `3px solid ${accent}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.95rem',
                  }}
                >
                  <div
                    style={{
                      width: '68px',
                      height: '68px',
                      borderRadius: '10px',
                      backgroundColor: TEAM_CARD_BG,
                      border: `1px solid ${TEAM_CARD_BORDER}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.35rem',
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={member.avatarSrc}
                      alt={`${member.avengerName} — ${member.name}`}
                      draggable={false}
                      style={{
                        maxHeight: '56px',
                        width: 'auto',
                        objectFit: 'contain',
                        display: 'block',
                      }}
                    />
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.4rem',
                        marginBottom: '0.28rem',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          color: member.isLead ? TEAM_ACCENT_YELLOW : accent,
                        }}
                      >
                        {member.isLead ? 'TEAM LEAD' : `MEMBER 0${index + 1}`} ·{' '}
                        {member.avengerName.toUpperCase()}
                      </span>

                      {member.isLead && (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.22rem',
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: '0.64rem',
                            color: '#94A3B8',
                          }}
                        >
                          <Lock size={11} />
                          <span>Locked</span>
                        </span>
                      )}
                    </div>

                    {isEditingNames && !member.isLead ? (
                      <div>
                        <input
                          type="text"
                          value={draftVal}
                          maxLength={40}
                          onChange={(e) => {
                            const val = e.target.value;
                            setDraftNames((prev) => ({ ...prev, [member.id]: val }));
                            if (editError) setEditError(null);
                          }}
                          aria-label={`Edit name for teammate ${index + 1}`}
                          className="profile-name-input"
                          style={{
                            ...solidInputStyle,
                            backgroundColor: TEAM_CARD_BG,
                            padding: '0.48rem 0.68rem',
                            fontSize: '0.88rem',
                            borderColor: !draftVal.trim() ? TEAM_ACCENT_RED : accent,
                          }}
                        />
                        <div
                          style={{
                            marginTop: '0.25rem',
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: '0.65rem',
                            color: !draftVal.trim() ? '#FCA5A5' : '#94A3B8',
                          }}
                        >
                          <span>{!draftVal.trim() ? 'Name required' : 'Teammate name'}</span>
                          <span>{draftVal.trim().length}/40</span>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div
                          style={{
                            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                            fontSize: '0.98rem',
                            fontWeight: 800,
                            color: '#FFFFFF',
                          }}
                        >
                          {member.name}
                        </div>
                        <div
                          style={{
                            marginTop: '0.18rem',
                            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                            fontSize: '0.78rem',
                            color: '#CBD5E1',
                          }}
                        >
                          {member.role}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.section>
    </div>
  );
};
