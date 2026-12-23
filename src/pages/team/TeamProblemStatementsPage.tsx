import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Layers, Lock, ShieldAlert, Target } from 'lucide-react';
import {
  PROBLEM_STATEMENTS,
  selectTeamProblemStatement,
  type AdminLocks,
  type TeamRecord,
} from '../../data/adminStore';
import { soundEngine } from '../../utils/soundEngine';
import {
  TEAM_ACCENT_BLUE,
  TEAM_ACCENT_GREEN,
  TEAM_ACCENT_RED,
  TEAM_ACCENT_YELLOW,
  TEAM_CARD_BORDER,
  TEAM_INNER_BG,
  pageHeadingStyle,
  pageSubtitleStyle,
  solidCardStyle,
  solidInnerBoxStyle,
} from './teamStyles';

interface TeamProblemStatementsPageProps {
  team: TeamRecord;
  locks: AdminLocks;
}

const DIFFICULTY_COLORS: Record<string, string> = {
  'Beginner-Intermediate': TEAM_ACCENT_GREEN,
  Intermediate: TEAM_ACCENT_BLUE,
  Advanced: TEAM_ACCENT_RED,
};

export const TeamProblemStatementsPage: React.FC<TeamProblemStatementsPageProps> = ({
  team,
  locks,
}) => {
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const selectionLocked = Boolean(locks.problemSelectionLocked);
  const activePs = PROBLEM_STATEMENTS.find((ps) => ps.id === team.selectedProblemId);

  const handleSelect = (psId: string) => {
    soundEngine.playUiClick();
    const res = selectTeamProblemStatement(team.teamCode, psId);
    if (!res.ok) {
      setFeedback({ type: 'err', text: res.error });
      return;
    }
    const chosen = PROBLEM_STATEMENTS.find((p) => p.id === psId);
    setFeedback({
      type: 'ok',
      text: `Problem statement set to ${chosen?.code ?? psId}: ${chosen?.title ?? ''}.`,
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <style>{`
        .team-ps-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.2rem;
        }
        .team-ps-card {
          transition: border-color 0.18s ease, transform 0.18s ease;
        }
        .team-ps-card:hover {
          border-color: #3B5EA6 !important;
          transform: translateY(-2px);
        }
        @media (max-width: 820px) {
          .team-ps-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div>
        <h1 style={pageHeadingStyle}>Problem Statements</h1>
        <p style={pageSubtitleStyle}>
          Choose one Agentic AI challenge for your squad. Each problem requires a working prototype, GitHub repository, PPT, and a 3-minute live demo.
        </p>
      </div>

      {/* Status & Admin Lock Banner */}
      <div
        style={{
          ...solidCardStyle,
          borderColor: selectionLocked
            ? TEAM_ACCENT_RED
            : activePs
            ? TEAM_ACCENT_GREEN
            : TEAM_CARD_BORDER,
        }}
      >
        <div
          style={{
            height: '4px',
            width: '100%',
            backgroundColor: selectionLocked
              ? TEAM_ACCENT_RED
              : activePs
              ? TEAM_ACCENT_GREEN
              : TEAM_ACCENT_YELLOW,
          }}
        />
        <div
          style={{
            padding: '1rem 1.2rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.85rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            {selectionLocked ? (
              <Lock size={18} color={TEAM_ACCENT_RED} />
            ) : (
              <Target size={18} color={activePs ? TEAM_ACCENT_GREEN : TEAM_ACCENT_YELLOW} />
            )}
            <div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: '0.94rem',
                  fontWeight: 800,
                  color: '#FFFFFF',
                }}
              >
                {activePs
                  ? `Active Selection: ${activePs.code} — ${activePs.title}`
                  : 'No Problem Statement Selected Yet'}
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: '0.82rem',
                  color: '#CBD5E1',
                }}
              >
                {selectionLocked
                  ? 'Problem statement selection has been locked by the Admin Coordinator.'
                  : 'One selection is permitted per team. You can switch your choice until Admin locks problem selection.'}
              </div>
            </div>
          </div>

          <span
            style={{
              padding: '0.28rem 0.7rem',
              borderRadius: '6px',
              backgroundColor: TEAM_INNER_BG,
              border: `1px solid ${selectionLocked ? TEAM_ACCENT_RED : TEAM_CARD_BORDER}`,
              color: selectionLocked ? '#FCA5A5' : activePs ? '#86EFAC' : TEAM_ACCENT_YELLOW,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.72rem',
              fontWeight: 800,
            }}
          >
            {selectionLocked ? 'ADMIN LOCKED' : '1 SELECTION PER TEAM'}
          </span>
        </div>
      </div>

      {feedback && (
        <div
          role={feedback.type === 'err' ? 'alert' : 'status'}
          style={{
            padding: '0.78rem 1rem',
            borderRadius: '10px',
            backgroundColor: feedback.type === 'ok' ? '#0C2D22' : '#2B1018',
            border: `1px solid ${feedback.type === 'ok' ? TEAM_ACCENT_GREEN : TEAM_ACCENT_RED}`,
            color: feedback.type === 'ok' ? '#BBF7D0' : '#FECACA',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
            fontSize: '0.86rem',
            fontWeight: 600,
          }}
        >
          {feedback.type === 'ok' ? (
            <CheckCircle2 size={16} color={TEAM_ACCENT_GREEN} />
          ) : (
            <ShieldAlert size={16} color={TEAM_ACCENT_RED} />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      <div className="team-ps-grid">
        {PROBLEM_STATEMENTS.map((ps, index) => {
          const isSelected = team.selectedProblemId === ps.id;
          const diffColor = DIFFICULTY_COLORS[ps.difficulty] ?? TEAM_ACCENT_BLUE;

          return (
            <motion.article
              key={ps.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.05 }}
              className="team-ps-card"
              style={{
                ...solidCardStyle,
                borderColor: isSelected ? TEAM_ACCENT_GREEN : TEAM_CARD_BORDER,
              }}
            >
              <div
                style={{
                  height: '4px',
                  width: '100%',
                  backgroundColor: isSelected ? TEAM_ACCENT_GREEN : ps.accent,
                }}
              />

              <div
                style={{
                  padding: '1.3rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.95rem',
                  height: '100%',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <span
                    style={{
                      padding: '0.26rem 0.65rem',
                      borderRadius: '6px',
                      backgroundColor: TEAM_INNER_BG,
                      border: `1px solid ${ps.accent}`,
                      color: ps.accent,
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.75rem',
                      fontWeight: 800,
                    }}
                  >
                    {ps.code}
                  </span>

                  <span
                    style={{
                      padding: '0.24rem 0.62rem',
                      borderRadius: '6px',
                      backgroundColor: TEAM_INNER_BG,
                      border: `1px solid ${TEAM_CARD_BORDER}`,
                      color: diffColor,
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.7rem',
                      fontWeight: 700,
                    }}
                  >
                    Difficulty: {ps.difficulty}
                  </span>
                </div>

                <div>
                  <h2
                    style={{
                      margin: 0,
                      fontFamily: "'Orbitron', 'Plus Jakarta Sans', system-ui, sans-serif",
                      fontSize: '1.12rem',
                      fontWeight: 800,
                      color: '#FFFFFF',
                      textShadow: 'none',
                    }}
                  >
                    {ps.title}
                  </h2>
                  <p
                    style={{
                      margin: '0.5rem 0 0',
                      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                      fontSize: '0.88rem',
                      color: '#CBD5E1',
                      lineHeight: 1.56,
                      textShadow: 'none',
                    }}
                  >
                    {ps.description}
                  </p>
                </div>

                {/* Deliverables Box */}
                <div style={{ ...solidInnerBoxStyle, padding: '0.8rem 0.9rem', marginTop: 'auto' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.38rem',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      color: '#94A3B8',
                      textTransform: 'uppercase',
                      marginBottom: '0.45rem',
                    }}
                  >
                    <Layers size={12} />
                    <span>Required Deliverables</span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {ps.deliverables.map((deliv) => (
                      <span
                        key={deliv}
                        style={{
                          padding: '0.22rem 0.55rem',
                          borderRadius: '6px',
                          backgroundColor: '#0F1D3A',
                          border: `1px solid ${TEAM_CARD_BORDER}`,
                          color: '#E2E8F0',
                          fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                          fontSize: '0.75rem',
                          fontWeight: 600,
                        }}
                      >
                        {deliv}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={selectionLocked}
                  onClick={() => handleSelect(ps.id)}
                  onMouseEnter={() => {
                    if (!selectionLocked) soundEngine.playUiHover();
                  }}
                  style={{
                    height: '42px',
                    width: '100%',
                    borderRadius: '9px',
                    border: `1px solid ${
                      isSelected
                        ? TEAM_ACCENT_GREEN
                        : selectionLocked
                        ? TEAM_CARD_BORDER
                        : TEAM_ACCENT_YELLOW
                    }`,
                    backgroundColor: isSelected
                      ? TEAM_ACCENT_GREEN
                      : selectionLocked
                      ? TEAM_INNER_BG
                      : TEAM_ACCENT_YELLOW,
                    color: isSelected
                      ? '#052E16'
                      : selectionLocked
                      ? '#64748B'
                      : '#09132B',
                    fontFamily: "'Orbitron', 'Plus Jakarta Sans', system-ui, sans-serif",
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    letterSpacing: '0.06em',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.45rem',
                    cursor: selectionLocked ? 'not-allowed' : 'pointer',
                  }}
                >
                  {isSelected ? (
                    <>
                      <CheckCircle2 size={16} />
                      <span>Selected</span>
                    </>
                  ) : selectionLocked ? (
                    <>
                      <Lock size={14} />
                      <span>Selection Locked</span>
                    </>
                  ) : (
                    <span>Select</span>
                  )}
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
};
