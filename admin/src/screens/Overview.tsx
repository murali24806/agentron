import { updateLocks } from '../lib/data';
import type { BoardDoc, Locks, QueryDoc, TeamDoc } from '../lib/types';
import { Toggle, useAction } from '../components/ui';

const LOCK_ROWS: { key: keyof Locks; title: string; detail: string }[] = [
  { key: 'problemSelectionLocked', title: 'Problem selection', detail: 'Teams can no longer pick or switch a problem statement.' },
  { key: 'pptSubmissionLocked', title: 'Round 1 deck', detail: 'Close the PPT link at the 6:00 PM cutoff on Dec 29.' },
  { key: 'finalSubmissionLocked', title: 'Final prototype', detail: 'Close Drive and GitHub links at 5:00 AM on Dec 30.' },
  { key: 'submissionsLocked', title: 'All submissions', detail: 'Emergency stop for every submission at once.' },
];

const IST = new Intl.DateTimeFormat('en-IN', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' });

export function Overview({
  teams,
  board,
  queries,
  isAdmin,
  onGo,
}: {
  teams: TeamDoc[];
  board: BoardDoc | null;
  queries: QueryDoc[];
  isAdmin: boolean;
  onGo: (id: 'checkin' | 'queries' | 'submissions' | 'teams') => void;
}) {
  const { run, busy } = useAction();
  const active = teams.filter((t) => !t.disabled);
  const total = active.length;
  const checkedIn = active.filter((t) => t.checkInStatus === 'Checked In').length;
  const picked = active.filter((t) => t.selectedProblemId).length;
  const decks = active.filter((t) => t.pptSubmission?.status === 'Submitted').length;
  const finals = active.filter((t) => t.driveSubmission?.status === 'Submitted' && t.githubSubmission?.status === 'Submitted').length;
  const open = queries.filter((q) => q.status !== 'Resolved');
  const urgent = open.filter((q) => q.priority === 'Urgent').length;

  const stats = [
    { label: 'Checked in', n: checkedIn, of: total, go: 'checkin' as const },
    { label: 'Problem picked', n: picked, of: total, go: 'teams' as const },
    { label: 'Round 1 decks', n: decks, of: total, go: 'submissions' as const },
    { label: 'Final links', n: finals, of: total, go: 'submissions' as const },
  ];

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Overview</h1>
          <p className="sub">
            {total} active team{total === 1 ? '' : 's'}
            {teams.length > total ? ` · ${teams.length - total} paused` : ''}. Numbers update live.
          </p>
        </div>
        <button className="btn" type="button" onClick={() => onGo('queries')}>
          {open.length} open quer{open.length === 1 ? 'y' : 'ies'}
          {urgent > 0 && <span className="pill bad">{urgent} urgent</span>}
        </button>
      </div>

      <div className="grid g4">
        {stats.map((s) => (
          <button key={s.label} type="button" className="stat" style={{ textAlign: 'left', cursor: 'pointer', color: 'inherit' }} onClick={() => onGo(s.go)}>
            <div className="label">{s.label}</div>
            <div className="n">
              {s.n} <span className="of">/ {s.of}</span>
            </div>
            <div className="bar">
              <span style={{ width: `${s.of ? Math.round((s.n / s.of) * 100) : 0}%` }} />
            </div>
          </button>
        ))}
      </div>

      <div className="grid g2" style={{ marginTop: 18 }}>
        <section className="card">
          <h2>Locks</h2>
          {!board ? (
            <p className="muted">Create the live board in Setup first.</p>
          ) : (
            <>
              {!isAdmin && <p className="muted" style={{ marginTop: 0 }}>Only admins can change locks.</p>}
              {LOCK_ROWS.map((row) => (
                <div className="switch" key={row.key}>
                  <div>
                    <h3>
                      {row.title}{' '}
                      {board.locks[row.key] ? <span className="pill bad">Locked</span> : <span className="pill ok">Open</span>}
                    </h3>
                    <div className="muted" style={{ fontSize: 13 }}>{row.detail}</div>
                  </div>
                  <Toggle
                    label={`Lock ${row.title}`}
                    checked={board.locks[row.key]}
                    disabled={!isAdmin || busy}
                    onChange={(next) => run(() => updateLocks({ [row.key]: next }), `${row.title} ${next ? 'locked' : 'opened'}`)}
                  />
                </div>
              ))}
            </>
          )}
        </section>

        <section className="card">
          <h2>Deadlines</h2>
          {board ? (
            <dl className="kv">
              <dt>Round 1 deck</dt>
              <dd>{IST.format(new Date(board.deadlines.ppt))} IST</dd>
              <dt>Final links</dt>
              <dd>{IST.format(new Date(board.deadlines.final))} IST</dd>
              <dt>Problems</dt>
              <dd>
                {board.problemsReleased ? (
                  <span className="pill ok">Released · {board.problemStatements.length}</span>
                ) : (
                  <span className="pill warn">Not released</span>
                )}
              </dd>
              <dt>Posts</dt>
              <dd>{board.announcements.filter((a) => a.published).length} live announcements</dd>
            </dl>
          ) : (
            <p className="muted">No board yet.</p>
          )}
          <p className="muted" style={{ fontSize: 13, marginBottom: 0, marginTop: 14 }}>
            Locks are not automatic. Flip them at each cutoff; late submissions are flagged against these times.
          </p>
        </section>
      </div>
    </>
  );
}
