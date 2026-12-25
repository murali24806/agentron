import React, { useState } from 'react';
import { CheckCircle2, Lock, ShieldAlert } from 'lucide-react';
import {
  selectTeamProblemStatement,
  type AdminLocks,
  type ProblemStatement,
  type TeamRecord,
} from '../../data/adminStore';
import { soundEngine } from '../../utils/soundEngine';

interface TeamProblemStatementsPageProps {
  team: TeamRecord;
  locks: AdminLocks;
  problems: ProblemStatement[];
  released: boolean;
}

const sentenceCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

export const TeamProblemStatementsPage: React.FC<TeamProblemStatementsPageProps> = ({ team, locks, problems, released }) => {
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const selectionLocked = Boolean(locks.problemSelectionLocked);
  const [pending, setPending] = useState<string | null>(null);
  const activePs = problems.find((ps) => ps.id === team.selectedProblemId);

  const handleSelect = async (psId: string) => {
    soundEngine.playUiClick();
    setPending(psId);
    const res = await selectTeamProblemStatement(team.teamCode, psId);
    setPending(null);
    if (!res.ok) {
      setFeedback({ type: 'err', text: res.error });
      return;
    }
    const chosen = problems.find((p) => p.id === psId);
    setFeedback({ type: 'ok', text: `You picked ${chosen?.code ?? psId}: ${chosen?.title ?? ''}.` });
  };

  return (
    <div className="tp-page">
      <style>{`
        .tps-card { display: flex; flex-direction: column; gap: 12px; padding: 20px 24px; transition: border-color 150ms var(--tp-ease); }
        .tps-card.is-selected { border-color: rgba(56, 189, 248, 0.55); }
        .tps-deliv { display: flex; flex-wrap: wrap; gap: 6px; }
        @media (max-width: 640px) { .tps-card { padding: 16px; } }
      `}</style>

      <div>
        <h1 className="tp-title">Problem statements</h1>
        <p className="tp-sub">
          Pick one for your team. Every problem needs a working prototype, a GitHub repo, a deck and a 3-minute live demo.
        </p>
      </div>

      <div className="tp-card tp-pad" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <div className="tp-label">Your pick</div>
          <div className="tp-value">
            {activePs ? `${activePs.code} · ${activePs.title}` : team.selectedProblemId ?? 'None yet'}
          </div>
        </div>
        <span className={`tp-pill ${selectionLocked ? 'is-negative' : 'is-plain'}`}>
          {selectionLocked ? 'Locked by the organisers' : 'You can switch until the organisers lock picks'}
        </span>
      </div>

      {feedback && (
        <div
          role={feedback.type === 'err' ? 'alert' : 'status'}
          className={`tp-notice ${feedback.type === 'ok' ? 'is-positive' : 'is-negative'}`}
        >
          {feedback.type === 'ok' ? <CheckCircle2 size={16} /> : <ShieldAlert size={16} />}
          <span>{feedback.text}</span>
        </div>
      )}

      {!released && (
        <div className="tp-card tp-pad tp-empty">
          The problem statements are revealed at the kickoff on Dec 29. They will appear here the moment the organisers release them.
        </div>
      )}

      <div className="tp-grid-2">
        {problems.map((ps, index) => {
          const isSelected = team.selectedProblemId === ps.id;
          return (
            <article
              key={ps.id}
              className={`tp-card tps-card tp-rise ${isSelected ? 'is-selected' : ''}`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span className="tp-code">{ps.code}</span>
                <span className="tp-meta">{sentenceCase(ps.difficulty.replace('-', ' to '))}</span>
              </div>
              <h2 className="tp-h2">{ps.title}</h2>
              <p className="tp-muted">{ps.description}</p>
              <div className="tps-deliv" aria-label="Deliverables">
                {ps.deliverables.map((d) => (
                  <span key={d} className="tp-pill is-plain">
                    {d}
                  </span>
                ))}
              </div>
              <div style={{ marginTop: 'auto', paddingTop: 4 }}>
                {isSelected ? (
                  <span className="tp-pill is-accent">Your pick</span>
                ) : (
                  <button
                    type="button"
                    className="tp-btn"
                    disabled={selectionLocked || pending !== null}
                    onClick={() => handleSelect(ps.id)}
                  >
                    {selectionLocked && <Lock size={14} />}
                    <span>
                      {selectionLocked ? 'Locked' : pending === ps.id ? 'Saving…' : activePs ? 'Switch to this' : 'Pick this'}
                    </span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
