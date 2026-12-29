import { TRACKS, trackTitle, type BoardDoc, type TeamDoc } from '../lib/types';
import { download, toCsv } from '../lib/util';

export function Tracks({ teams, board }: { teams: TeamDoc[]; board: BoardDoc | null }) {
  const active = teams.filter((t) => !t.disabled);
  const inTrack = (id: string) => active.filter((t) => t.trackId === id);
  const unpicked = active.filter((t) => !trackTitle(t.trackId));
  const finalizedCount = active.filter((t) => t.problemStatementFinalized && t.problemStatement).length;
  const locked = board?.locks.trackSelectionLocked === true;

  const deptCount = (trackId: string, dept: string) =>
    active.filter((t) => t.trackId === trackId && t.problemStatement === dept).length;

  const exportCsv = () =>
    download(
      `agentron-tracks-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.csv`,
      toCsv([
        ['Team code', 'Team', 'Lead', 'Lead email', 'Room', 'Desk', 'Track', 'Problem statement', 'Finalized'],
        ...active.map((t) => [
          t.teamCode,
          t.teamName,
          t.leadName,
          t.leadEmail,
          t.room,
          t.desk,
          trackTitle(t.trackId),
          t.problemStatement ?? '',
          t.problemStatementFinalized ? 'Yes' : 'No',
        ]),
      ]),
    );

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Tracks</h1>
          <p className="sub">
            Each lead picks a track, selects a problem statement from that track, and finalizes it on their dashboard.{' '}
            <strong>{finalizedCount} / {active.length}</strong> finalized so far.
          </p>
        </div>
        <div className="row">
          {locked ? <span className="pill bad">Selection locked</span> : <span className="pill ok">Selection open</span>}
          <button className="btn primary" type="button" onClick={exportCsv} disabled={!active.length}>
            Export CSV
          </button>
        </div>
      </div>

      <div className="grid g4">
        {TRACKS.map((t) => (
          <div className="stat" key={t.id} style={{ borderTop: `6px solid ${t.accent}` }}>
            <div className="label">{t.code}</div>
            <div className="n">
              {inTrack(t.id).length} <span className="of">/ {active.length}</span>
            </div>
            <div className="muted" style={{ fontSize: 13 }}>
              {t.title} · {inTrack(t.id).filter((x) => x.problemStatementFinalized).length} finalized
            </div>
          </div>
        ))}
        <div className="stat">
          <div className="label">Not picked</div>
          <div className="n">
            {unpicked.length} <span className="of">/ {active.length}</span>
          </div>
          <div className="muted" style={{ fontSize: 13 }}>Remind these leads before the lock</div>
        </div>
      </div>

      <div className="grid g3" style={{ marginTop: 18 }}>
        {TRACKS.map((t) => (
          <section className="card" key={`${t.id}-depts`} style={{ borderTop: `4px solid ${t.accent}` }}>
            <div className="spread" style={{ marginBottom: 10 }}>
              <div>
                <div className="label">{t.code}</div>
                <h2 style={{ margin: '4px 0 0' }}>{t.title}</h2>
              </div>
              <span className="pill info">{t.departments.length} Problem Statements</span>
            </div>
            <ol style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: 13.5, color: 'var(--text)' }}>
              {t.departments.map((dept) => {
                const n = deptCount(t.id, dept);
                return (
                  <li key={dept}>
                    <div className="spread" style={{ gap: 8 }}>
                      <span>{dept}</span>
                      {n > 0 && <span className="pill ok">{n}</span>}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>

      <div className="grid g2" style={{ marginTop: 18 }}>
        {[...TRACKS.map((t) => ({ key: t.id, title: `${t.code} · ${t.title}`, list: inTrack(t.id) })), { key: 'none', title: 'Not picked yet', list: unpicked }].map(
          (group) => (
            <section className="card" key={group.key}>
              <h2>
                {group.title} <span className="pill">{group.list.length}</span>
              </h2>
              {group.list.length === 0 ? (
                <div className="empty">No teams.</div>
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Code</th>
                        <th>Team</th>
                        <th>Problem statement</th>
                        <th>Room · Desk</th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.list.map((t) => (
                        <tr key={t.teamCode}>
                          <td className="mono">{t.teamCode}</td>
                          <td>
                            <strong>{t.teamName}</strong>
                            <div className="muted" style={{ fontSize: 13 }}>{t.leadName}</div>
                          </td>
                          <td>
                            {t.problemStatement ? (
                              <div>
                                <div>{t.problemStatement}</div>
                                <span className={`pill ${t.problemStatementFinalized ? 'ok' : 'warn'}`} style={{ marginTop: 4 }}>
                                  {t.problemStatementFinalized ? 'Finalized' : 'Draft'}
                                </span>
                              </div>
                            ) : (
                              <span className="muted">—</span>
                            )}
                          </td>
                          <td className="muted">{[t.room, t.desk].filter(Boolean).join(' · ') || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ),
        )}
      </div>
    </>
  );
}
