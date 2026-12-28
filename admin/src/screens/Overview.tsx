import { updateLocks } from '../lib/data';
import { trackTitle, type BoardDoc, type Locks, type QueryDoc, type TeamDoc } from '../lib/types';
import { Toggle, useAction } from '../components/ui';

const LOCK_ROWS: { key: keyof Locks; title: string; detail: string }[] = [
  { key: 'trackSelectionLocked', title: 'Track selection', detail: 'Teams can no longer pick or switch their track.' },
  { key: 'pptSubmissionLocked', title: 'Round 1 form', detail: 'Hides the deck form link at the 6:00 PM cutoff on Dec 29. Also close the form itself.' },
  { key: 'finalSubmissionLocked', title: 'Round 2 form', detail: 'Hides the Round 2 form link at 5:00 AM on Dec 30. Also close the form itself.' },
  { key: 'submissionsLocked', title: 'All submission forms', detail: 'Emergency stop: hides both form links at once.' },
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
  onGo: (id: 'checkin' | 'queries' | 'submissions' | 'teams' | 'tracks') => void;
}) {
  const { run, busy } = useAction();
  const active = teams.filter((t) => !t.disabled);
  const total = active.length;
  const checkedIn = active.filter((t) => t.checkInStatus === 'Checked In').length;
  const picked = active.filter((t) => trackTitle(t.trackId)).length;
  const open = queries.filter((q) => q.status !== 'Resolved');
  const urgent = open.filter((q) => q.priority === 'Urgent').length;

  const stats = [
    { label: 'Checked in', n: checkedIn, of: total, go: 'checkin' as const },
    { label: 'Track picked', n: picked, of: total, go: 'tracks' as const },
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

      <div className="grid g2">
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
              <dt>Final prototype</dt>
              <dd>{IST.format(new Date(board.deadlines.final))} IST</dd>
              <dt>Forms</dt>
              <dd>
                <span className={`pill ${board.forms.ppt ? 'ok' : 'warn'}`}>Deck {board.forms.ppt ? 'set' : 'not set'}</span>{' '}
                <span className={`pill ${board.forms.final ? 'ok' : 'warn'}`}>Final {board.forms.final ? 'set' : 'not set'}</span>
              </dd>
              <dt>Posts</dt>
              <dd>{board.announcements.filter((a) => a.published).length} live announcements</dd>
            </dl>
          ) : (
            <p className="muted">No board yet.</p>
          )}
          <p className="muted" style={{ fontSize: 13, marginBottom: 0, marginTop: 14 }}>
            Locks are not automatic. Flip them at each cutoff, and close each form itself at the same time.
          </p>
        </section>
      </div>
    </>
  );
}
