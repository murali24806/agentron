import { useEffect, useState } from 'react';
import { updateForms } from '../lib/data';
import type { BoardDoc } from '../lib/types';
import { useAction } from '../components/ui';

const isWebLink = (v: string) => /^https:\/\/[^\s]+\.[^\s]+$/i.test(v.trim());

export function Submissions({ board, isAdmin }: { board: BoardDoc | null; isAdmin: boolean }) {
  const { run, busy } = useAction();
  const [ppt, setPpt] = useState(board?.forms.ppt ?? '');
  const [final, setFinal] = useState(board?.forms.final ?? '');
  useEffect(() => {
    setPpt(board?.forms.ppt ?? '');
    setFinal(board?.forms.final ?? '');
  }, [board?.forms.ppt, board?.forms.final]);

  if (!board) return <div className="empty">Create the live board in Setup first.</div>;

  const dirty = ppt.trim() !== board.forms.ppt || final.trim() !== board.forms.final;
  const save = () => {
    for (const [label, v] of [['Round 1 form', ppt], ['Round 2 form', final]] as const) {
      if (v.trim() && !isWebLink(v)) return run(async () => Promise.reject(new Error(`${label}: paste the form's https:// link.`)));
    }
    return run(() => updateForms({ ppt: ppt.trim(), final: final.trim() }), 'Form links saved; teams see them now');
  };

  const rows = [
    { label: 'Round 1 form (idea deck)', value: ppt, set: setPpt, locked: board.locks.pptSubmissionLocked || board.locks.submissionsLocked },
    { label: 'Round 2 form (final prototype)', value: final, set: setFinal, locked: board.locks.finalSubmissionLocked || board.locks.submissionsLocked },
  ];

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Submissions</h1>
          <p className="sub">
            Teams submit through the organisers' Round 1 and Round 2 forms. The links below appear on every team's Submissions
            page with the deadlines from Setup; the two default links come with printed QR codes. Responses stay with the forms.
          </p>
        </div>
      </div>

      <section className="card" style={{ maxWidth: 760 }}>
        <h2>Form links</h2>
        {!isAdmin && <p className="muted" style={{ marginTop: 0 }}>Only admins can change the form links.</p>}
        <div className="stack">
          {rows.map((r) => (
            <label className="field" key={r.label}>
              <span>
                {r.label}{' '}
                {r.locked ? <span className="pill bad">Locked: hidden from teams</span> : r.value.trim() ? <span className="pill ok">Shown to teams</span> : <span className="pill warn">Not set</span>}
              </span>
              <div className="row">
                <input
                  className="input"
                  style={{ flex: 1, width: 'auto' }}
                  type="url"
                  placeholder="https://forms.gle/…"
                  value={r.value}
                  disabled={!isAdmin}
                  onChange={(e) => r.set(e.target.value)}
                />
                {isWebLink(r.value) && (
                  <a className="btn sm" href={r.value.trim()} target="_blank" rel="noreferrer noopener">
                    Test
                  </a>
                )}
              </div>
            </label>
          ))}
        </div>
        {isAdmin && (
          <button className="btn primary" type="button" style={{ marginTop: 14 }} disabled={!dirty || busy} onClick={save}>
            Save form links
          </button>
        )}
      </section>

      <section className="card" style={{ maxWidth: 760, marginTop: 18 }}>
        <h2>Before the forms open</h2>
        <ul className="muted" style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7 }}>
          <li>Each form should ask for the team code (required). The dashboard tells teams to type it exactly, for example AG-001.</li>
          <li>The QR codes on the dashboard show only for the two default links. If you change a link, printed QR codes still open the old form.</li>
          <li>
            At each cutoff, flip the lock on the Overview <strong>and</strong> close the form itself. The lock only hides the link
            and QR on the dashboard; anyone who saved the link can still submit until the form stops accepting entries.
          </li>
        </ul>
      </section>
    </>
  );
}
