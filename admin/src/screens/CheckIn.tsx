import { useMemo, useRef, useState } from 'react';
import { setCheckIn } from '../lib/data';
import type { TeamDoc } from '../lib/types';
import { formatStamp } from '../lib/util';
import { Loading, useAction } from '../components/ui';

type StatusFilter = 'all' | 'pending' | 'checked';

export function CheckIn({ teams, loading }: { teams: TeamDoc[]; loading: boolean }) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [room, setRoom] = useState('');
  const [busyCode, setBusyCode] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { run } = useAction();

  const active = useMemo(() => teams.filter((t) => !t.disabled), [teams]);
  const done = active.filter((t) => t.checkInStatus === 'Checked In').length;

  const rooms = useMemo(
    () => Array.from(new Set(active.map((t) => t.room.trim()).filter(Boolean))).sort(),
    [active],
  );

  const matches = useMemo(() => {
    const q = search.trim().toLowerCase();
    return active.filter((t) => {
      if (status === 'pending' && t.checkInStatus === 'Checked In') return false;
      if (status === 'checked' && t.checkInStatus !== 'Checked In') return false;
      if (room && t.room.trim() !== room) return false;
      if (!q) return true;
      return [t.teamCode, t.teamName, t.leadName, t.leadEmail, t.room, t.desk, ...t.members.map((m) => m.name)]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [active, search, status, room]);

  const shown = search.trim() || room ? matches.slice(0, 30) : matches.slice(0, 15);

  const toggle = async (t: TeamDoc) => {
    const next = t.checkInStatus !== 'Checked In';
    setBusyCode(t.teamCode);
    try {
      await run(
        () => setCheckIn(t.teamCode, next),
        next ? `${t.teamName} checked in` : `${t.teamName} check-in undone`,
      );
    } finally {
      setBusyCode(null);
      inputRef.current?.focus();
    }
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Check-in desk</h1>
          <p className="sub">
            Search by team code, name, lead, or filter by lab room. Check each member&apos;s college ID before checking the team in.
          </p>
        </div>
        <div className="stat" style={{ minWidth: 180 }}>
          <div className="label">Checked in</div>
          <div className="n">
            {done} <span className="of">/ {active.length}</span>
          </div>
        </div>
      </div>

      <div className="row" style={{ gap: 10, alignItems: 'stretch' }}>
        <input
          ref={inputRef}
          autoFocus
          className="input big-search"
          style={{ flex: '1 1 280px', width: 'auto' }}
          placeholder="AG-001, team name, or a person"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && matches.length === 1 && matches[0].checkInStatus !== 'Checked In') {
              void toggle(matches[0]);
            }
          }}
          aria-label="Find a team"
        />
        {rooms.length > 0 && (
          <select
            className="input"
            style={{ width: 'auto', minWidth: 190 }}
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            aria-label="Filter by lab room"
          >
            <option value="">All lab rooms</option>
            {rooms.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        )}
        <select
          className="input"
          style={{ width: 'auto' }}
          value={status}
          onChange={(e) => setStatus(e.target.value as StatusFilter)}
          aria-label="Filter by check-in status"
        >
          <option value="all">All ({active.length})</option>
          <option value="pending">Pending ({active.length - done})</option>
          <option value="checked">Checked in ({done})</option>
        </select>
        {(search || room || status !== 'all') && (
          <button
            className="btn ghost"
            type="button"
            onClick={() => {
              setSearch('');
              setRoom('');
              setStatus('all');
              inputRef.current?.focus();
            }}
          >
            Clear
          </button>
        )}
      </div>

      <div className="stack" style={{ marginTop: 18 }}>
        {loading && <Loading />}
        {!loading && matches.length === 0 && (
          <div className="empty">No active team matches your filter.</div>
        )}
        {shown.map((t) => {
          const isIn = t.checkInStatus === 'Checked In';
          const isBusy = busyCode === t.teamCode;
          return (
            <section className="card" key={t.teamCode}>
              <div className="spread">
                <div>
                  <div className="row" style={{ gap: 8 }}>
                    <span className="label">
                      {t.teamCode} · {[t.room, t.desk].filter(Boolean).join(' · ') || 'No room yet'}
                    </span>
                    {isIn ? <span className="pill ok">Checked In</span> : <span className="pill">Pending</span>}
                  </div>
                  <h2 style={{ margin: '4px 0' }}>{t.teamName}</h2>
                  <div className="row" style={{ gap: 6 }}>
                    {t.members.map((m) => (
                      <span key={m.id} className={`pill${m.isLead ? ' info' : ''}`}>
                        {m.name}
                        {m.isLead ? ' · lead' : ''}
                      </span>
                    ))}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  {isIn && <div className="muted" style={{ fontSize: 13, marginBottom: 6 }}>In since {formatStamp(t.checkedInAt)}</div>}
                  <button
                    className={`btn ${isIn ? 'ghost' : 'primary'}`}
                    type="button"
                    disabled={isBusy}
                    onClick={() => void toggle(t)}
                  >
                    {isBusy ? 'Saving…' : isIn ? 'Undo check-in' : 'Check in team'}
                  </button>
                </div>
              </div>
            </section>
          );
        })}
        {matches.length > shown.length && (
          <p className="muted" style={{ textAlign: 'center' }}>
            Showing {shown.length} of {matches.length} teams — type a team code or name above to narrow down.
          </p>
        )}
      </div>
    </>
  );
}
