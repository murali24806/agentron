import React, { useEffect, useState } from 'react';
import { CheckCircle2, Lock, ShieldAlert } from 'lucide-react';
import {
  isValidHttpUrl,
  submitTeamFinalLinks,
  submitTeamPptLink,
  type AdminLocks,
  type TeamRecord,
} from '../../data/adminStore';
import { soundEngine } from '../../utils/soundEngine';

interface TeamSubmissionsPageProps {
  team: TeamRecord;
  locks: AdminLocks;
}

type Feedback = { type: 'ok' | 'err'; text: string } | null;

const Notice: React.FC<{ feedback: Feedback }> = ({ feedback }) =>
  feedback ? (
    <div
      role={feedback.type === 'err' ? 'alert' : 'status'}
      className={`tp-notice ${feedback.type === 'ok' ? 'is-positive' : 'is-negative'}`}
    >
      {feedback.type === 'ok' ? <CheckCircle2 size={16} /> : <ShieldAlert size={16} />}
      <span>{feedback.text}</span>
    </div>
  ) : null;

const StatusPill: React.FC<{ locked: boolean; done: boolean }> = ({ locked, done }) =>
  locked ? (
    <span className="tp-pill is-negative">Locked</span>
  ) : done ? (
    <span className="tp-pill is-positive">Submitted</span>
  ) : (
    <span className="tp-pill is-accent">To do</span>
  );

export const TeamSubmissionsPage: React.FC<TeamSubmissionsPageProps> = ({ team, locks }) => {
  const [pptUrl, setPptUrl] = useState(team.pptSubmission.url);
  const [driveUrl, setDriveUrl] = useState(team.driveSubmission.url);
  const [githubUrl, setGithubUrl] = useState(team.githubSubmission.url);
  const [pptFeedback, setPptFeedback] = useState<Feedback>(null);
  const [finalFeedback, setFinalFeedback] = useState<Feedback>(null);
  const [saving, setSaving] = useState<'ppt' | 'final' | null>(null);

  useEffect(() => {
    setPptUrl(team.pptSubmission.url);
    setDriveUrl(team.driveSubmission.url);
    setGithubUrl(team.githubSubmission.url);
  }, [team.pptSubmission.url, team.driveSubmission.url, team.githubSubmission.url]);

  const pptLocked = Boolean(locks.submissionsLocked || locks.pptSubmissionLocked);
  const finalLocked = Boolean(locks.submissionsLocked || locks.finalSubmissionLocked);
  const pptDone = team.pptSubmission.status === 'Submitted';
  const finalDone =
    team.driveSubmission.status === 'Submitted' && team.githubSubmission.status === 'Submitted';

  const handlePptSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playUiClick();
    if (!isValidHttpUrl(pptUrl)) {
      setPptFeedback({ type: 'err', text: 'Enter a link that starts with https:// or http://' });
      return;
    }
    setSaving('ppt');
    const res = await submitTeamPptLink(team.teamCode, pptUrl);
    setSaving(null);
    if (!res.ok) {
      setPptFeedback({ type: 'err', text: res.error });
      return;
    }
    setPptFeedback({ type: 'ok', text: res.queued ? 'Saved on this device. It will reach the organisers as soon as you are back online.' : 'Deck link saved.' });
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playUiClick();
    if (!isValidHttpUrl(driveUrl)) {
      setFinalFeedback({ type: 'err', text: 'Enter a Google Drive link that starts with https:// or http://' });
      return;
    }
    if (!isValidHttpUrl(githubUrl)) {
      setFinalFeedback({ type: 'err', text: 'Enter a GitHub link that starts with https:// or http://' });
      return;
    }
    setSaving('final');
    const res = await submitTeamFinalLinks(team.teamCode, driveUrl, githubUrl);
    setSaving(null);
    if (!res.ok) {
      setFinalFeedback({ type: 'err', text: res.error });
      return;
    }
    setFinalFeedback({ type: 'ok', text: res.queued ? 'Saved on this device. It will reach the organisers as soon as you are back online.' : 'Drive and GitHub links saved.' });
  };

  return (
    <div className="tp-page" style={{ maxWidth: 760 }}>
      <style>{`
        .ts-step { display: grid; grid-template-columns: 32px minmax(0, 1fr); gap: 16px; padding: 24px; }
        .ts-step + .ts-step { border-top: 1px solid var(--tp-line); }
        .ts-num { width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: var(--tp-mono); font-size: 13px; color: var(--tp-text-2); border: 1px solid var(--tp-line-strong); }
        .ts-num.is-done { background: var(--tp-positive); border-color: transparent; color: var(--tp-deep); }
        .ts-form { display: flex; flex-direction: column; gap: 14px; margin-top: 16px; }
        .ts-saved { display: flex; flex-direction: column; gap: 4px; padding: 10px 12px; }
        @media (max-width: 640px) { .ts-step { grid-template-columns: 1fr; gap: 10px; padding: 16px; } }
      `}</style>

      <div>
        <h1 className="tp-title">Submissions</h1>
        <p className="tp-sub">
          Two hand-ins. Set each link so anyone who has it can view.
        </p>
      </div>

      <div className="tp-card tp-rise">
        <section className="ts-step" aria-labelledby="ts-ppt">
          <span className={`ts-num ${pptDone ? 'is-done' : ''}`} aria-hidden="true">
            {pptDone ? <CheckCircle2 size={16} /> : '1'}
          </span>
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <h2 id="ts-ppt" className="tp-h2">Round 1 deck</h2>
              <StatusPill locked={pptLocked} done={pptDone} />
            </div>
            <p className="tp-meta" style={{ marginTop: 2 }}>Due Dec 29, 6:00 PM</p>
            <p className="tp-muted" style={{ marginTop: 8 }}>
              A Google Slides, Canva or Drive PDF link that walks through your agent architecture and flow for idea evaluation.
            </p>

            <form onSubmit={handlePptSubmit} className="ts-form">
              <Notice feedback={pptFeedback} />
              <div className="tp-field">
                <label htmlFor="team-ppt-url">Deck link</label>
                <input
                  id="team-ppt-url"
                  type="url"
                  className="tp-input"
                  disabled={pptLocked}
                  value={pptUrl}
                  onChange={(e) => {
                    setPptUrl(e.target.value);
                    if (pptFeedback) setPptFeedback(null);
                  }}
                  placeholder="https://docs.google.com/presentation/…"
                />
              </div>
              {pptDone && team.pptSubmission.url && (
                <div className="tp-inset ts-saved">
                  <span className="tp-meta">Saved {team.pptSubmission.submittedAt}</span>
                  <a className="tp-link" href={team.pptSubmission.url} target="_blank" rel="noopener noreferrer">
                    {team.pptSubmission.url}
                  </a>
                </div>
              )}
              <div>
                <button type="submit" className="tp-btn is-primary" disabled={pptLocked || saving !== null}>
                  {pptLocked && <Lock size={14} />}
                  <span>{pptLocked ? 'Locked by the organisers' : saving === 'ppt' ? 'Saving…' : pptDone ? 'Update deck link' : 'Submit deck link'}</span>
                </button>
              </div>
            </form>
          </div>
        </section>

        <section className="ts-step" aria-labelledby="ts-final">
          <span className={`ts-num ${finalDone ? 'is-done' : ''}`} aria-hidden="true">
            {finalDone ? <CheckCircle2 size={16} /> : '2'}
          </span>
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <h2 id="ts-final" className="tp-h2">Final prototype</h2>
              <StatusPill locked={finalLocked} done={finalDone} />
            </div>
            <p className="tp-meta" style={{ marginTop: 2 }}>Due Dec 30, 5:00 AM</p>
            <p className="tp-muted" style={{ marginTop: 8 }}>
              Your Google Drive folder with the demo and deck, and your public GitHub repository.
            </p>

            <form onSubmit={handleFinalSubmit} className="ts-form">
              <Notice feedback={finalFeedback} />
              <div className="tp-field">
                <label htmlFor="team-drive-url">Google Drive folder</label>
                <input
                  id="team-drive-url"
                  type="url"
                  className="tp-input"
                  disabled={finalLocked}
                  value={driveUrl}
                  onChange={(e) => {
                    setDriveUrl(e.target.value);
                    if (finalFeedback) setFinalFeedback(null);
                  }}
                  placeholder="https://drive.google.com/drive/folders/…"
                />
              </div>
              <div className="tp-field">
                <label htmlFor="team-github-url">GitHub repository</label>
                <input
                  id="team-github-url"
                  type="url"
                  className="tp-input"
                  disabled={finalLocked}
                  value={githubUrl}
                  onChange={(e) => {
                    setGithubUrl(e.target.value);
                    if (finalFeedback) setFinalFeedback(null);
                  }}
                  placeholder="https://github.com/username/project"
                />
              </div>
              {finalDone && (
                <div className="tp-inset ts-saved">
                  <span className="tp-meta">Saved {team.githubSubmission.submittedAt}</span>
                  <a className="tp-link" href={team.driveSubmission.url} target="_blank" rel="noopener noreferrer">
                    {team.driveSubmission.url}
                  </a>
                  <a className="tp-link" href={team.githubSubmission.url} target="_blank" rel="noopener noreferrer">
                    {team.githubSubmission.url}
                  </a>
                </div>
              )}
              <div>
                <button type="submit" className="tp-btn is-primary" disabled={finalLocked || saving !== null}>
                  {finalLocked && <Lock size={14} />}
                  <span>{finalLocked ? 'Locked by the organisers' : saving === 'final' ? 'Saving…' : finalDone ? 'Update final links' : 'Submit final links'}</span>
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};
