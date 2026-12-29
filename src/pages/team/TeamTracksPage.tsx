import React, { useState } from 'react';
import { CheckCircle2, Lock, Search, ShieldAlert } from 'lucide-react';
import { selectTeamTrack, type AdminLocks, type TeamRecord } from '../../data/adminStore';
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
  const locked = Boolean(locks.trackSelectionLocked);
  const active = trackById(team.trackId);
  const needle = deptSearch.trim().toLowerCase();

  const handleSelect = async (trackId: string) => {
    soundEngine.playUiClick();
    setPending(trackId);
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
        ? `Saved on this device. ${chosen?.title} reaches the organisers as soon as you are back online.`
        : `Your team is on ${chosen?.code}: ${chosen?.title}.`,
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
        @media (max-width: 640px) { .tt-card { padding: 16px; } }
      `}</style>

      <div>
        <h1 className="tp-title">Tracks</h1>
        <p className="tp-sub">
          Build a natural Telugu and English (Tenglish) voice AI agent for a real government workflow. Pick the track your
          department fits.
        </p>
      </div>

      <div className="tp-card tp-pad" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <div className="tp-label">Your track</div>
          <div className="tp-value">{active ? `${active.code} · ${active.title}` : 'None yet'}</div>
        </div>
        <span className={`tp-pill ${locked ? 'is-negative' : 'is-plain'}`}>
          {locked ? 'Locked by the organisers' : 'You can switch until the organisers lock tracks'}
        </span>
      </div>

      <div className="tt-search">
        <Search size={15} />
        <input
          type="search"
          value={deptSearch}
          onChange={(e) => setDeptSearch(e.target.value)}
          placeholder="Search department (e.g. Revenue, Energy, Tribal)…"
          aria-label="Search department"
        />
      </div>

      {feedback && (
        <div role={feedback.type === 'err' ? 'alert' : 'status'} className={`tp-notice ${feedback.type === 'ok' ? 'is-positive' : 'is-negative'}`}>
          {feedback.type === 'ok' ? <CheckCircle2 size={16} /> : <ShieldAlert size={16} />}
          <span>{feedback.text}</span>
        </div>
      )}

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
                  <span>Departments</span>
                  <span>
                    {needle ? `${visibleDepartments.length} / ${track.departments.length}` : `${track.departments.length} Departments`}
                  </span>
                </div>
                {visibleDepartments.length === 0 ? (
                  <p className="tp-meta" style={{ padding: '4px 0' }}>No matching department in this track.</p>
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
                  <span className="tp-pill is-accent">Your track</span>
                ) : (
                  <button type="button" className="tp-btn" disabled={locked || pending !== null} onClick={() => handleSelect(track.id)}>
                    {locked && <Lock size={14} />}
                    <span>{locked ? 'Locked' : pending === track.id ? 'Saving…' : active ? 'Switch to this' : 'Pick this track'}</span>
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
