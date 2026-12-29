import { useEffect, useMemo, useState } from 'react';
import { deleteTeam, setCheckIn, updateTeam } from '../lib/data';
import { TRACKS, trackDepartments, trackTitle, type TeamDoc } from '../lib/types';
import { formatStamp, isEmail } from '../lib/util';
import { downloadTeamsXlsx } from '../lib/sheetImport';
import { ImportTeamsCard } from '../components/ImportTeamsCard';
import { Loading, Toggle, useAction } from '../components/ui';

type Filter = 'all' | 'pending' | 'checked' | 'paused' | 'no-track';

export function Teams({ teams, isAdmin, loading }: { teams: TeamDoc[]; isAdmin: boolean; loading: boolean }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState<string | null>(null);
  const [importing, setImporting] = useState(false);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return teams.filter((t) => {
      if (filter === 'pending' && (t.checkInStatus === 'Checked In' || t.disabled)) return false;
      if (filter === 'checked' && t.checkInStatus !== 'Checked In') return false;
      if (filter === 'paused' && !t.disabled) return false;
      if (filter === 'no-track' && (trackTitle(t.trackId) || t.disabled)) return false;
      if (!q) return true;
      return [
        t.teamCode,
        t.teamName,
        t.leadName,
        t.leadEmail,
        t.room,
        t.desk,
        trackTitle(t.trackId),
        t.problemStatement ?? '',
        ...t.members.map((m) => m.name),
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [teams, search, filter]);

  const team = teams.find((t) => t.teamCode === selected) ?? null;

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Teams</h1>
          <p className="sub">Click a team to edit its room, desk, members and access.</p>
        </div>
        <div className="row">
          {teams.length > 0 && (
            <button
              className="btn"
              type="button"
              onClick={() => downloadTeamsXlsx(teams)}
            >
              Export Excel (.xlsx)
            </button>
          )}
          {isAdmin && (
            <button
              className={importing ? 'btn' : 'btn primary'}
              type="button"
              onClick={() => setImporting((v) => !v)}
            >
              {importing ? 'Hide importer' : 'Import Excel / CSV'}
            </button>
          )}
        </div>
      </div>
      {importing && isAdmin && (
        <div style={{ marginBottom: 18 }}>
          <ImportTeamsCard teams={teams} onImported={() => setImporting(false)} onClose={() => setImporting(false)} />
        </div>
      )}
      <div className="split">
        <section className="card">
          <div className="row" style={{ marginBottom: 12 }}>
            <input
              className="input"
              style={{ flex: '1 1 240px', width: 'auto' }}
              placeholder="Search code, team, lead, member, room"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search teams"
            />
            <select className="input" style={{ width: 'auto' }} value={filter} onChange={(e) => setFilter(e.target.value as Filter)} aria-label="Filter">
              <option value="all">All teams</option>
              <option value="pending">Not checked in</option>
              <option value="checked">Checked in</option>
              <option value="no-track">No track picked</option>
              <option value="paused">Paused</option>
            </select>
          </div>
          {loading ? (
            <Loading />
          ) : rows.length === 0 ? (
            <div className="empty">{teams.length ? 'No teams match.' : 'No teams yet. Import them from Setup.'}</div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Team</th>
                    <th>Room · Desk</th>
                    <th>Check-in</th>
                    <th>Track &amp; Problem statement</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((t) => (
                    <tr
                      key={t.teamCode}
                      className={`clickable${t.teamCode === selected ? ' selected' : ''}`}
                      onClick={() => setSelected(t.teamCode)}
                    >
                      <td className="mono">{t.teamCode}</td>
                      <td>
                        <strong>{t.teamName}</strong>
                        {t.disabled && <span className="pill bad" style={{ marginLeft: 6 }}>Paused</span>}
                        <div className="muted" style={{ fontSize: 13 }}>{t.leadName}</div>
                      </td>
                      <td>{[t.room, t.desk].filter(Boolean).join(' · ') || <span className="muted">—</span>}</td>
                      <td>{t.checkInStatus === 'Checked In' ? <span className="pill ok">In</span> : <span className="pill">Pending</span>}</td>
                      <td>
                        {trackTitle(t.trackId) ? (
                          <div>
                            <div>{trackTitle(t.trackId)}</div>
                            {t.problemStatement && (
                              <div className="muted" style={{ fontSize: 12 }}>
                                {t.problemStatement}{' '}
                                <span className={`pill ${t.problemStatementFinalized ? 'ok' : 'warn'}`} style={{ marginLeft: 4 }}>
                                  {t.problemStatementFinalized ? 'Finalized' : 'Draft'}
                                </span>
                              </div>
                            )}
                          </div>
                        ) : (
                          <span className="muted">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <div className="panel-sticky">
          {team ? (
            <TeamPanel key={team.teamCode} team={team} isAdmin={isAdmin} onClose={() => setSelected(null)} />
          ) : (
            <section className="card">
              <p className="muted" style={{ margin: 0 }}>Select a team to see and edit its details.</p>
            </section>
          )}
        </div>
      </div>
    </>
  );
}

function TeamPanel({ team, isAdmin, onClose }: { team: TeamDoc; isAdmin: boolean; onClose: () => void }) {
  const { run, busy } = useAction();
  const [draft, setDraft] = useState(() => toDraft(team));
  useEffect(() => setDraft(toDraft(team)), [team]);

  const dirty = JSON.stringify(draft) !== JSON.stringify(toDraft(team));
  const set = <K extends keyof ReturnType<typeof toDraft>>(k: K, v: ReturnType<typeof toDraft>[K]) =>
    setDraft((d) => ({ ...d, [k]: v }));

  const save = () => {
    if (!draft.teamName.trim()) return run(async () => Promise.reject(new Error('Team name is required.')));
    if (!isEmail(draft.leadEmail)) return run(async () => Promise.reject(new Error('Lead email is not valid.')));
    const members = team.members.map((m) => ({ ...m, name: (draft.members[m.id] ?? m.name).trim() || m.name }));
    const lead = members.find((m) => m.isLead);
    if (lead) lead.name = draft.leadName.trim() || lead.name;
    const validProblem = trackDepartments(draft.trackId).includes(draft.problemStatement)
      ? draft.problemStatement
      : null;
    return run(
      () =>
        updateTeam(team.teamCode, {
          teamName: draft.teamName.trim(),
          leadName: draft.leadName.trim(),
          leadEmail: draft.leadEmail.trim().toLowerCase(),
          room: draft.room.trim(),
          desk: draft.desk.trim(),
          trackId: draft.trackId || null,
          problemStatement: validProblem,
          problemStatementFinalized: Boolean(draft.trackId && validProblem && draft.problemStatementFinalized),
          notes: draft.notes.trim(),
          members,
        }),
      'Team saved',
    );
  };

  return (
    <section className="card">
      <div className="spread" style={{ marginBottom: 10 }}>
        <div>
          <div className="label">{team.teamCode}</div>
          <h2 style={{ margin: 0 }}>{team.teamName}</h2>
        </div>
        <button className="btn sm ghost" type="button" onClick={onClose} aria-label="Close panel">
          Close
        </button>
      </div>

      <div className="switch">
        <div>
          <h3>Checked in</h3>
          <div className="muted" style={{ fontSize: 13 }}>
            {team.checkInStatus === 'Checked In' ? `Since ${formatStamp(team.checkedInAt)}` : 'Not yet'}
          </div>
        </div>
        <Toggle
          tone="go"
          label="Checked in"
          checked={team.checkInStatus === 'Checked In'}
          disabled={busy}
          onChange={(v) => run(() => setCheckIn(team.teamCode, v), v ? 'Checked in' : 'Check-in undone')}
        />
      </div>
      <div className="switch">
        <div>
          <h3>Access paused</h3>
          <div className="muted" style={{ fontSize: 13 }}>The lead is blocked from the team dashboard.</div>
        </div>
        <Toggle
          label="Access paused"
          checked={team.disabled}
          disabled={busy}
          onChange={(v) => run(() => updateTeam(team.teamCode, { disabled: v }), v ? 'Access paused' : 'Access restored')}
        />
      </div>

      <div className="stack" style={{ marginTop: 14 }}>
        <label className="field">
          <span>Team name</span>
          <input className="input" value={draft.teamName} onChange={(e) => set('teamName', e.target.value)} />
        </label>
        <div className="grid g2" style={{ gap: 10 }}>
          <label className="field">
            <span>Room</span>
            <input className="input" value={draft.room} onChange={(e) => set('room', e.target.value)} />
          </label>
          <label className="field">
            <span>Desk</span>
            <input className="input" value={draft.desk} onChange={(e) => set('desk', e.target.value)} />
          </label>
        </div>
        <label className="field">
          <span>Lead name</span>
          <input className="input" value={draft.leadName} onChange={(e) => set('leadName', e.target.value)} />
        </label>
        <label className="field">
          <span>Lead email (they sign in with this)</span>
          <input className="input" type="email" value={draft.leadEmail} onChange={(e) => set('leadEmail', e.target.value)} />
        </label>
        <div>
          <div className="field">
            <span>Teammates</span>
          </div>
          {team.members
            .filter((m) => !m.isLead)
            .map((m) => (
              <input
                key={m.id}
                className="input"
                style={{ marginTop: 6 }}
                aria-label={`Member ${m.avengerName}`}
                value={draft.members[m.id] ?? ''}
                onChange={(e) => setDraft((d) => ({ ...d, members: { ...d.members, [m.id]: e.target.value } }))}
              />
            ))}
        </div>
        <label className="field">
          <span>Track (the lead normally picks this)</span>
          <select
            className="input"
            value={draft.trackId}
            onChange={(e) => {
              const nextTrack = e.target.value;
              const keepProblem = trackDepartments(nextTrack).includes(draft.problemStatement);
              setDraft((d) => ({
                ...d,
                trackId: nextTrack,
                problemStatement: keepProblem ? d.problemStatement : '',
                problemStatementFinalized: keepProblem ? d.problemStatementFinalized : false,
              }));
            }}
          >
            <option value="">Not picked</option>
            {TRACKS.map((t) => (
              <option key={t.id} value={t.id}>{t.code} · {t.title}</option>
            ))}
          </select>
        </label>
        {draft.trackId && (
          <>
            <label className="field">
              <span>Problem statement</span>
              <select
                className="input"
                value={draft.problemStatement}
                onChange={(e) => {
                  const nextProb = e.target.value;
                  setDraft((d) => ({
                    ...d,
                    problemStatement: nextProb,
                    problemStatementFinalized: nextProb ? d.problemStatementFinalized : false,
                  }));
                }}
              >
                <option value="">Not selected</option>
                {trackDepartments(draft.trackId).map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </label>
            <div className="switch">
              <div>
                <h3>Problem statement finalized</h3>
                <div className="muted" style={{ fontSize: 13 }}>
                  Turn off to unlock so the team lead can switch tracks or problem statements.
                </div>
              </div>
              <Toggle
                tone="go"
                label="Problem statement finalized"
                checked={draft.problemStatementFinalized}
                disabled={busy || !draft.problemStatement}
                onChange={(v) => set('problemStatementFinalized', v)}
              />
            </div>
          </>
        )}
        <label className="field">
          <span>Notes (organisers only)</span>
          <textarea className="input" value={draft.notes} onChange={(e) => set('notes', e.target.value)} />
        </label>
        <div className="row">
          <button className="btn primary" type="button" disabled={!dirty || busy} onClick={save}>
            Save changes
          </button>
          {dirty && (
            <button className="btn ghost" type="button" onClick={() => setDraft(toDraft(team))}>
              Discard
            </button>
          )}
        </div>
      </div>

      <h2 style={{ marginTop: 22 }}>Access</h2>
      <dl className="kv">
        <dt>Sign-in</dt>
        <dd>{team.leadUid ? 'Password login set up' : 'Google with lead email'}</dd>
      </dl>

      {isAdmin && (
        <button
          className="btn danger sm"
          type="button"
          style={{ marginTop: 18 }}
          disabled={busy}
          onClick={() => {
            if (window.confirm(`Delete ${team.teamCode} · ${team.teamName}? This cannot be undone. Pausing access is usually enough.`)) {
              run(() => deleteTeam(team.teamCode), 'Team deleted').then((ok) => ok && onClose());
            }
          }}
        >
          Delete team
        </button>
      )}
    </section>
  );
}

function toDraft(t: TeamDoc) {
  const validTrack = trackTitle(t.trackId) ? (t.trackId as string) : '';
  const validProblem = trackDepartments(validTrack).includes(t.problemStatement ?? '')
    ? (t.problemStatement as string)
    : '';
  return {
    teamName: t.teamName ?? '',
    leadName: t.leadName ?? '',
    leadEmail: t.leadEmail ?? '',
    room: t.room ?? '',
    desk: t.desk ?? '',
    trackId: validTrack,
    problemStatement: validProblem,
    problemStatementFinalized: Boolean(validTrack && validProblem && t.problemStatementFinalized),
    notes: t.notes ?? '',
    members: Object.fromEntries(t.members.filter((m) => !m.isLead).map((m) => [m.id, m.name])) as Record<string, string>,
  };
}
