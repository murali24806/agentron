import React from 'react';
import { ExternalLink, Lock } from 'lucide-react';
import { FORM_QR, type AdminLocks, type SubmissionForms, type TeamRecord } from '../../data/adminStore';
import { soundEngine } from '../../utils/soundEngine';

interface TeamSubmissionsPageProps {
  team: TeamRecord;
  locks: AdminLocks;
  forms: SubmissionForms;
  deadlines: { ppt: string; final: string };
}

const DUE = new Intl.DateTimeFormat('en-IN', {
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  timeZone: 'Asia/Kolkata',
});

function dueText(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : `Due ${DUE.format(d)} IST`;
}

interface Step {
  id: string;
  num: string;
  title: string;
  due: string;
  body: string;
  bring: string[];
  url: string;
  locked: boolean;
}

export const TeamSubmissionsPage: React.FC<TeamSubmissionsPageProps> = ({ team, locks, forms, deadlines }) => {
  const steps: Step[] = [
    {
      id: 'ppt',
      num: '1',
      title: 'Round 1 · Idea deck',
      due: dueText(deadlines.ppt),
      body: 'Your idea deck for evaluation: the problem, your agent architecture and the voice flow.',
      bring: ['Team code', 'Deck as a link or PDF, as the form asks'],
      url: forms.ppt,
      locked: Boolean(locks.submissionsLocked || locks.pptSubmissionLocked),
    },
    {
      id: 'final',
      num: '2',
      title: 'Round 2 · Final prototype',
      due: dueText(deadlines.final),
      body: 'Your working demo and code, ready for the judges.',
      bring: ['Team code', 'Demo video or Drive folder link', 'Public GitHub repository link'],
      url: forms.final,
      locked: Boolean(locks.submissionsLocked || locks.finalSubmissionLocked),
    },
  ];

  return (
    <div className="tp-page" style={{ maxWidth: 760 }}>
      <style>{`
        .ts-step { display: grid; grid-template-columns: 32px minmax(0, 1fr); gap: 16px; padding: 24px; }
        .ts-step + .ts-step { border-top: 1px solid var(--tp-line); }
        .ts-num { width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: var(--tp-mono); font-size: 13px; color: var(--tp-text-2); border: 1px solid var(--tp-line-strong); }
        .ts-bring { margin: 12px 0 16px; padding-left: 18px; display: flex; flex-direction: column; gap: 4px; }
        .ts-code { font-family: var(--tp-mono); color: var(--tp-text); }
        .ts-body { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 20px; align-items: start; }
        .ts-qr { display: flex; flex-direction: column; align-items: center; gap: 6px; }
        .ts-qr img { width: 132px; height: 132px; background: #fff; padding: 6px; border-radius: 8px; border: 3px solid #000; }
        @media (max-width: 640px) { .ts-body { grid-template-columns: 1fr; } .ts-qr { align-items: flex-start; } }
        a.tp-btn { text-decoration: none; }
        @media (max-width: 640px) { .ts-step { grid-template-columns: 1fr; gap: 10px; padding: 16px; } }
      `}</style>

      <div>
        <h1 className="tp-title">Submissions</h1>
        <p className="tp-sub">
          Both hand-ins go through the organisers' submission forms. Open a form here, or scan its QR code on a phone. Enter your team code <span className="ts-code">{team.teamCode}</span>{' '}
          exactly as shown so the judges can match your entry. Set every link so anyone who has it can view.
        </p>
      </div>

      <div className="tp-card tp-rise">
        {steps.map((step) => (
          <section key={step.id} className="ts-step" aria-labelledby={`ts-${step.id}`}>
            <span className="ts-num" aria-hidden="true">{step.num}</span>
            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <h2 id={`ts-${step.id}`} className="tp-h2">{step.title}</h2>
                {step.locked ? (
                  <span className="tp-pill is-negative">Closed</span>
                ) : step.url ? (
                  <span className="tp-pill is-accent">Open</span>
                ) : (
                  <span className="tp-pill">Opens soon</span>
                )}
              </div>
              {step.due && <p className="tp-meta" style={{ marginTop: 2 }}>{step.due}</p>}
              <div className="ts-body">
              <div style={{ minWidth: 0 }}>
              <p className="tp-muted" style={{ marginTop: 8 }}>{step.body}</p>
              <ul className="tp-muted ts-bring" aria-label="Have ready">
                {step.bring.map((b) => <li key={b}>{b}</li>)}
              </ul>
              {step.locked ? (
                <button type="button" className="tp-btn" disabled>
                  <Lock size={14} />
                  <span>Closed by the organisers</span>
                </button>
              ) : step.url ? (
                <a
                  className="tp-btn is-primary"
                  href={step.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEngine.playUiClick()}
                >
                  <span>Open the form</span>
                  <ExternalLink size={14} />
                </a>
              ) : (
                <button type="button" className="tp-btn" disabled>
                  <span>The form link appears here when it opens</span>
                </button>
              )}
              </div>
              {!step.locked && FORM_QR[step.url] && (
                <div className="ts-qr">
                  <img src={FORM_QR[step.url]} alt={`QR code for the ${step.title} form`} width={132} height={132} />
                  <span className="tp-meta">Scan to open</span>
                </div>
              )}
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
