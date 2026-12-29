import React, { useEffect, useState } from 'react';
import { CheckCircle2, Lock, Search, ShieldAlert, ShieldCheck } from 'lucide-react';
import {
  finalizeProblemStatement,
  selectProblemStatement,
  selectTeamTrack,
  type AdminLocks,
  type TeamRecord,
} from '../../data/adminStore';
import { TRACKS, trackById } from '../../data/tracks';
import { soundEngine } from '../../utils/soundEngine';

interface TeamTracksPageProps {
  team: TeamRecord;
  locks: AdminLocks;
}

export const TeamTracksPage: React.FC<TeamTracksPageProps> = ({ team, locks }) => {
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [pending, setPending] = useState<string | null>(null);
  const [deptSearch, setDeptSearch] = useState('');
  const [selectedProblem, setSelectedProblem] = useState<string>(team.problemStatement ?? '');
  const [confirmingFinalize, setConfirmingFinalize] = useState(false);

  const locked = Boolean(locks.trackSelectionLocked);
  const active = trackById(team.trackId);
  const finalized = Boolean(team.problemStatementFinalized && active && team.problemStatement);
  const needle = deptSearch.trim().toLowerCase();

  useEffect(() => {
    setSelectedProblem(team.problemStatement ?? '');
    setConfirmingFinalize(false);
  }, [team.trackId, team.problemStatement, team.problemStatementFinalized]);

  const handleSelectTrack = async (trackId: string) => {
    soundEngine.playUiClick();
    setPending(trackId);
    setConfirmingFinalize(false);
    const res = await selectTeamTrack(team.teamCode, trackId);
    setPending(null);
    if (!res.ok) {
      setFeedback({ type: 'err', text: res.error });
      return;
    }
    const chosen = trackById(trackId);
    setFeedback({
      type: 'ok',
      text: res.queued
        ? `Saved on this device. ${chosen?.title} reaches the organisers once back online. Now select & finalize your problem statement below.`
        : `Your team is on ${chosen?.code}: ${chosen?.title}. Now select and finalize a problem statement from this track.`,
    });
  };

  const handleSaveDraft = async () => {
    if (!selectedProblem) return;
    soundEngine.playUiClick();
    setPending('draft');
    const res = await selectProblemStatement(team.teamCode, selectedProblem);
    setPending(null);
    if (!res.ok) {
      setFeedback({ type: 'err', text: res.error });
      return;
    }
    setFeedback({
      type: 'ok',
      text: `Saved "${selectedProblem}" as your draft problem statement. Click Finalize when ready.`,
    });
  };

  const handleFinalize = async () => {
    if (!selectedProblem) return;
    soundEngine.playUiClick();
    setPending('finalize');
    const res = await finalizeProblemStatement(team.teamCode, selectedProblem);
    setPending(null);
    setConfirmingFinalize(false);
    if (!res.ok) {
      setFeedback({ type: 'err', text: res.error });
      return;
    }
    setFeedback({
      type: 'ok',
      text: res.queued
        ? `Finalized on this device (${selectedProblem}). It will sync to the organisers as soon as you are online.`
        : `Finalized! "${selectedProblem}" under ${active?.code} is now recorded in the organiser portal.`,
    });
  };

  return (
    <div className="tp-page">
      <style>{`
        .tt-card { display: flex; flex-direction: column; gap: 12px; padding: 20px 24px; border-top: 6px solid var(--tt-accent); transition: border-color 150ms var(--tp-ease); }
        .tt-card.is-selected { outline: 3px solid var(--tt-accent); outline-offset: -3px; }
        .tt-search { position: relative; max-width: 420px; }
        .tt-search svg { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--tp-text-3); pointer-events: none; }
        .tt-search input {
          width: 100%; height: 40px; padding: 0 12px 0 36px; border-radius: 10px;
          border: 1px solid var(--tp-line-strong); background: var(--tp-card); color: var(--tp-text);
          font-family: inherit; font-size: 14px;
        }
        .tt-search input::placeholder { color: var(--tp-text-3); }
        .tt-depts { padding: 12px 14px; display: flex; flex-direction: column; gap: 8px; }
        .tt-depts-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-family: var(--tp-mono); font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--tp-text-3); }
        .tt-dept-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
        .tt-dept-item { display: flex; align-items: baseline; gap: 8px; font-size: 13px; line-height: 1.38; color: var(--tp-text-2); }
        .tt-dept-item.is-match { color: var(--tp-text); font-weight: 600; }
        .tt-dept-num { font-family: var(--tp-mono); font-size: 11px; color: var(--tt-accent); min-width: 22px; flex-shrink: 0; }
        .tt-ps-panel { padding: 20px 24px; display: flex; flex-direction: column; gap: 16px; border-top: 4px solid var(--tt-accent, #38bdf8); }
        .tt-ps-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
        .tt-ps-option {
          display: flex; align-items: flex-start; gap: 10px; width: 100%; text-align: left;
          padding: 11px 13px; border-radius: 10px; border: 1px solid var(--tp-line);
          background: var(--tp-bg); color: var(--tp-text-2); font-family: inherit; font-size: 13.5px; line-height: 1.35;
          cursor: pointer; transition: border-color 140ms var(--tp-ease), background-color 140ms var(--tp-ease), color 140ms var(--tp-ease);
        }
        .tt-ps-option:hover:not(:disabled) { border-color: var(--tp-line-strong); background: var(--tp-raised); color: var(--tp-text); }
        .tt-ps-option.is-picked {
          border-color: var(--tt-accent, #38bdf8);
          background: rgba(56, 189, 248, 0.12);
          color: var(--tp-text);
          font-weight: 600;
        }
        .tt-ps-option:disabled { opacity: 0.65; cursor: not-allowed; }
        .tt-ps-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; padding-top: 4px; }
        .tt-btn-finalize {
          background: var(--tp-yellow); color: #09132b; border-color: #000; font-weight: 700;
        }
        .tt-btn-finalize svg { color: #09132b; }
        .tt-btn-finalize:hover:not(:disabled) { background: #fde047; border-color: #000; }
        @media (max-width: 720px) { .tt-ps-grid { grid-template-columns: 1fr; } }
        @media (max-width: 640px) { .tt-card, .tt-ps-panel { padding: 16px; } }
      `}</style>

      <div>
        <h1 className="tp-title">Tracks &amp; Problem Statement</h1>
        <p className="tp-sub">
          Step 1: Pick your track. Step 2: Select a problem statement from that track and finalize it so the organisers see your final choice.
        </p>
      </div>

      <div className="tp-card tp-pad" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 28px', minWidth: 0 }}>
          <div>
            <div className="tp-label">Step 1 · Your track</div>
            <div className="tp-value">{active ? `${active.code} · ${active.title}` : 'None yet'}</div>
          </div>
          <div>
            <div className="tp-label">Step 2 · Problem statement</div>
            <div className="tp-value">
              {team.problemStatement ? team.problemStatement : active ? 'Choose below' : 'Pick a track first'}
            </div>
          </div>
        </div>
        <span className={`tp-pill ${finalized ? 'is-positive' : locked ? 'is-negative' : 'is-plain'}`}>
          {finalized
            ? 'Finalized & locked'
            : locked
              ? 'Locked by the organisers'
              : active
                ? 'Select & finalize problem statement below'
                : 'Pick a track to unlock problem statements'}
        </span>
      </div>

      {feedback && (
        <div role={feedback.type === 'err' ? 'alert' : 'status'} className={`tp-notice ${feedback.type === 'ok' ? 'is-positive' : 'is-negative'}`}>
          {feedback.type === 'ok' ? <CheckCircle2 size={16} /> : <ShieldAlert size={16} />}
          <span>{feedback.text}</span>
        </div>
      )}

      {active && (
        <section
          className="tp-card tt-ps-panel tp-rise"
          style={{ ['--tt-accent' as string]: active.accent }}
          aria-labelledby="ps-heading"
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <div>
              <span className="tp-code">STEP 2 · {active.code.toUpperCase()}</span>
              <h2 id="ps-heading" className="tp-h2" style={{ marginTop: 4 }}>
                {finalized ? 'Finalized Problem Statement' : `Select Problem Statement from ${active.title}`}
              </h2>
            </div>
            <span className={`tp-pill ${finalized ? 'is-positive' : team.problemStatement ? 'is-accent' : 'is-plain'}`}>
              {finalized
                ? 'Finalized'
                : team.problemStatement
                  ? 'Saved as draft (not finalized)'
                  : `${active.departments.length} problem statements`}
            </span>
          </div>

          {finalized ? (
            <div className="tp-inset" style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--tp-positive)', fontWeight: 700, fontSize: 14 }}>
                <ShieldCheck size={18} />
                <span>Locked &amp; submitted to the Organiser Portal</span>
              </div>
              <div className="tp-value" style={{ fontSize: 16 }}>{team.problemStatement}</div>
              <p className="tp-muted">
                Track: {active.code} · {active.title}. Need an urgent change? Reach out to a coordinator at the help desk to unlock it.
              </p>
            </div>
          ) : (
            <>
              <div className="tt-ps-grid" role="radiogroup" aria-label={`Problem statements for ${active.title}`}>
                {active.departments.map((dept, i) => {
                  const picked = selectedProblem === dept;
                  return (
                    <button
                      key={dept}
                      type="button"
                      role="radio"
                      aria-checked={picked}
                      disabled={locked || pending !== null}
                      onClick={() => {
                        soundEngine.playUiClick();
                        setSelectedProblem(dept);
                        setConfirmingFinalize(false);
                      }}
                      className={`tt-ps-option ${picked ? 'is-picked' : ''}`}
                    >
                      <span className="tt-dept-num">{String(i + 1).padStart(2, '0')}</span>
                      <span>{dept}</span>
                    </button>
                  );
                })}
              </div>

              {!confirmingFinalize ? (
                <div className="tt-ps-actions">
                  <button
                    type="button"
                    className="tp-btn"
                    disabled={locked || pending !== null || !selectedProblem || selectedProblem === team.problemStatement}
                    onClick={handleSaveDraft}
                  >
                    <span>{pending === 'draft' ? 'Saving…' : 'Save draft'}</span>
                  </button>

                  <button
                    type="button"
                    className="tp-btn tt-btn-finalize"
                    disabled={locked || pending !== null || !selectedProblem}
                    onClick={() => {
                      soundEngine.playUiClick();
                      setConfirmingFinalize(true);
                    }}
                  >
                    {locked ? <Lock size={14} /> : <ShieldCheck size={15} />}
                    <span>{locked ? 'Locked by organisers' : 'Finalize problem statement'}</span>
                  </button>
                </div>
              ) : (
                <div className="tp-notice is-positive" style={{ flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }}>
                  <span>
                    Confirm finalizing <strong>{selectedProblem}</strong>? Once finalized, you cannot switch tracks or change this without an organiser.
                  </span>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      className="tp-btn tt-btn-finalize"
                      disabled={pending !== null}
                      onClick={handleFinalize}
                    >
                      <ShieldCheck size={15} />
                      <span>{pending === 'finalize' ? 'Finalizing…' : 'Confirm & Finalize'}</span>
                    </button>
                    <button
                      type="button"
                      className="tp-btn"
                      disabled={pending !== null}
                      onClick={() => setConfirmingFinalize(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </section>
      )}

      <div className="tt-search">
        <Search size={15} />
        <input
          type="search"
          value={deptSearch}
          onChange={(e) => setDeptSearch(e.target.value)}
          placeholder="Search problem statement / department (e.g. Revenue, Energy)…"
          aria-label="Search department"
        />
      </div>

      <div className="tp-grid-3">
        {TRACKS.map((track, index) => {
          const isSelected = team.trackId === track.id;
          const visibleDepartments = track.departments
            .map((name, i) => ({ name, num: i + 1 }))
            .filter((d) => !needle || d.name.toLowerCase().includes(needle));
          return (
            <article
              key={track.id}
              className={`tp-card tt-card tp-rise ${isSelected ? 'is-selected' : ''}`}
              style={{ animationDelay: `${index * 50}ms`, ['--tt-accent' as string]: track.accent }}
            >
              <span className="tp-code">{track.code}</span>
              <h2 className="tp-h2">{track.title}</h2>
              <p className="tp-muted">{track.description}</p>

              <div className="tp-inset tt-depts">
                <div className="tt-depts-head">
                  <span>Problem Statements</span>
                  <span>
                    {needle ? `${visibleDepartments.length} / ${track.departments.length}` : `${track.departments.length} Options`}
                  </span>
                </div>
                {visibleDepartments.length === 0 ? (
                  <p className="tp-meta" style={{ padding: '4px 0' }}>No matching problem statement in this track.</p>
                ) : (
                  <ol className="tt-dept-list">
                    {visibleDepartments.map((d) => (
                      <li key={d.name} className={`tt-dept-item ${needle ? 'is-match' : ''}`}>
                        <span className="tt-dept-num">{String(d.num).padStart(2, '0')}</span>
                        <span>{d.name}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              <div style={{ marginTop: 'auto', paddingTop: 4 }}>
                {isSelected ? (
                  <span className="tp-pill is-accent">{finalized ? 'Your track (Finalized)' : 'Your track'}</span>
                ) : (
                  <button
                    type="button"
                    className="tp-btn"
                    disabled={locked || finalized || pending !== null}
                    onClick={() => handleSelectTrack(track.id)}
                  >
                    {(locked || finalized) && <Lock size={14} />}
                    <span>
                      {finalized
                        ? 'Finalized'
                        : locked
                          ? 'Locked'
                          : pending === track.id
                            ? 'Saving…'
                            : active
                              ? 'Switch to this'
                              : 'Pick this track'}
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
