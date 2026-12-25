import { useMemo, useState } from 'react';
import type { BoardDoc, LinkSubmission, TeamDoc } from '../lib/types';
import { DEFAULT_DEADLINES } from '../lib/types';
import { download, formatStamp, isLate, toCsv, toDate } from '../lib/util';

type View = 'all' | 'missing-deck' | 'missing-final' | 'late';

export function Submissions({ teams, board }: { teams: TeamDoc[]; board: BoardDoc | null }) {
  const [view, setView] = useState<View>('all');
  const deadlines = board?.deadlines ?? DEFAULT_DEADLINES;
  const problemCode = (id: string | null) => board?.problemStatements.find((p) => p.id === id)?.code ?? id ?? '';

  const active = teams.filter((t) => !t.disabled);
  const lateDeck = (t: TeamDoc) => isLate(t.pptSubmission?.submittedAt, deadlines.ppt);
  const lateFinal = (t: TeamDoc) =>
    isLate(t.driveSubmission?.submittedAt, deadlines.final) || isLate(t.githubSubmission?.submittedAt, deadlines.final);

  const rows = useMemo(
    () =>
      active.filter((t) => {
        if (view === 'missing-deck') return t.pptSubmission?.status !== 'Submitted';
        if (view === 'missing-final') return t.githubSubmission?.status !== 'Submitted' || t.driveSubmission?.status !== 'Submitted';
        if (view === 'late') return lateDeck(t) || lateFinal(t);
        return true;
      }),
    [active, view, deadlines],
  );

  const exportCsv = () => {
    const iso = (s?: LinkSubmission) => toDate(s?.submittedAt)?.toISOString() ?? '';
    download(
      `agentron-submissions-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.csv`,
      toCsv([
        ['Team code', 'Team', 'Lead', 'Lead email', 'Room', 'Desk', 'Problem', 'Deck URL', 'Deck at', 'Deck late', 'Drive URL', 'GitHub URL', 'Final at', 'Final late'],
        ...active.map((t) => [
          t.teamCode,
          t.teamName,
          t.leadName,
          t.leadEmail,
          t.room,
          t.desk,
          problemCode(t.selectedProblemId),
          t.pptSubmission?.url,
          iso(t.pptSubmission),
          lateDeck(t) ? 'yes' : '',
          t.driveSubmission?.url,
          t.githubSubmission?.url,
          iso(t.githubSubmission),
          lateFinal(t) ? 'yes' : '',
        ]),
      ]),
    );
  };

  const count = (pred: (t: TeamDoc) => boolean) => active.filter(pred).length;

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Submissions</h1>
          <p className="sub">
            Links teams submitted from their dashboard. Times are recorded by the server; anything after the deadline is flagged late.
          </p>
        </div>
        <button className="btn primary" type="button" onClick={exportCsv} disabled={!active.length}>
          Export CSV for judges
        </button>
      </div>

      <div className="row" style={{ marginBottom: 14 }}>
        {(
          [
            ['all', `All · ${active.length}`],
            ['missing-deck', `No deck · ${count((t) => t.pptSubmission?.status !== 'Submitted')}`],
            ['missing-final', `No final · ${count((t) => t.githubSubmission?.status !== 'Submitted' || t.driveSubmission?.status !== 'Submitted')}`],
            ['late', `Late · ${count((t) => lateDeck(t) || lateFinal(t))}`],
          ] as [View, string][]
        ).map(([id, label]) => (
          <button key={id} type="button" className={`btn sm${view === id ? ' primary' : ''}`} onClick={() => setView(id)}>
            {label}
          </button>
        ))}
      </div>

      <section className="card">
        {rows.length === 0 ? (
          <div className="empty">Nothing here.</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Team</th>
                  <th>Problem</th>
                  <th>Round 1 deck</th>
                  <th>Drive</th>
                  <th>GitHub</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((t) => (
                  <tr key={t.teamCode}>
                    <td>
                      <span className="mono">{t.teamCode}</span>
                      <div>
                        <strong>{t.teamName}</strong>
                      </div>
                    </td>
                    <td className="mono">{problemCode(t.selectedProblemId) || '—'}</td>
                    <td><LinkCell sub={t.pptSubmission} late={lateDeck(t)} /></td>
                    <td><LinkCell sub={t.driveSubmission} late={isLate(t.driveSubmission?.submittedAt, deadlines.final)} /></td>
                    <td><LinkCell sub={t.githubSubmission} late={isLate(t.githubSubmission?.submittedAt, deadlines.final)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

function LinkCell({ sub, late }: { sub?: LinkSubmission; late: boolean }) {
  if (!sub || sub.status !== 'Submitted' || !sub.url) return <span className="pill">Missing</span>;
  const safe = /^https?:\/\//i.test(sub.url);
  return (
    <div>
      {safe ? (
        <a className="link-cell" href={sub.url} target="_blank" rel="noreferrer noopener">{sub.url}</a>
      ) : (
        <span className="link-cell mono">{sub.url}</span>
      )}
      <div className="muted" style={{ fontSize: 12 }}>
        {formatStamp(sub.submittedAt)} {late && <span className="pill bad">Late</span>}
      </div>
    </div>
  );
}
