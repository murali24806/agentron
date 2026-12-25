import { useMemo, useRef, useState } from 'react';
import { setCheckIn } from '../lib/data';
import type { TeamDoc } from '../lib/types';
import { formatStamp } from '../lib/util';
import { Loading, useAction } from '../components/ui';

export function CheckIn({ teams, loading }: { teams: TeamDoc[]; loading: boolean }) {
  const [search, setSearch] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { run, busy } = useAction();

  const active = teams.filter((t) => !t.disabled);
  const done = active.filter((t) => t.checkInStatus === 'Checked In').length;

  const matches = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return active
      .filter((t) =>
        [t.teamCode, t.teamName, t.leadName, t.leadEmail, ...t.members.map((m) => m.name)].join(' ').toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [active, search]);

  const toggle = async (t: TeamDoc) => {
    const next = t.checkInStatus !== 'Checked In';
    const ok = await run(() => setCheckIn(t.teamCode, next), next ? `${t.teamName} checked in` : `${t.teamName} check-in undone`);
    if (ok && next) {
      setSearch('');
      inputRef.current?.focus();
    }
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Check-in desk</h1>
          <p className="sub">
            Type a team code, team name, lead or member name. Check each member's college ID before marking the team in.
          </p>
        </div>
        <div className="stat" style={{ minWidth: 180 }}>
          <div className="label">Checked in</div>
          <div className="n">
            {done} <span className="of">/ {active.length}</span>
          </div>
        </div>
      </div>

      <input
        ref={inputRef}
        autoFocus
        className="input big-search"
        placeholder="AG-101, team name, or a person"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && matches.length === 1 && matches[0].checkInStatus !== 'Checked In') toggle(matches[0]);
        }}
        aria-label="Find a team"
      />

      <div className="stack" style={{ marginTop: 18 }}>
        {loading && <Loading />}
        {search && !loading && matches.length === 0 && <div className="empty">No active team matches “{search}”.</div>}
        {matches.map((t) => {
          const isIn = t.checkInStatus === 'Checked In';
          return (
            <section className="card" key={t.teamCode}>
              <div className="spread">
                <div>
                  <div className="label">
                    {t.teamCode} · {[t.room, t.desk].filter(Boolean).join(' · ') || 'No room yet'}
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
                  <button className={`btn ${isIn ? 'ghost' : 'primary'}`} type="button" disabled={busy} onClick={() => toggle(t)}>
                    {isIn ? 'Undo check-in' : 'Check in team'}
                  </button>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
