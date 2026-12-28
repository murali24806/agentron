import { useMemo, useState } from 'react';
import { createLeadPasswordLogin } from '../lib/firebase';
import { exportBackup, initialiseBoard, removeStaff, updateDeadlines, updateTeam, upsertStaff, useStaffList, writeTeams } from '../lib/data';
import { AVATARS, type BoardDoc, type StaffDoc, type StaffRole, type TeamDoc, type TeamMember } from '../lib/types';
import { download, isEmail, parseCsv } from '../lib/util';
import { useAction } from '../components/ui';

export function Setup({ board, teams, me }: { board: BoardDoc | null; teams: TeamDoc[]; me: StaffDoc }) {
  const { run, busy } = useAction();
  return (
    <>
      <div className="page-head">
        <div>
          <h1>Setup & import</h1>
          <p className="sub">One-time setup, team import from the registration form, organiser access and backups.</p>
        </div>
      </div>

      <div className="stack">
        {!board && (
          <section className="card">
            <h2>1 · Create the live board</h2>
            <p className="muted">Holds locks, deadlines, announcements and the submission form links. Safe to press once.</p>
            <button className="btn primary" type="button" disabled={busy} onClick={() => run(() => initialiseBoard(), 'Live board created')}>
              Create live board
            </button>
          </section>
        )}

        {board && <Deadlines board={board} />}
        <ImportTeams teams={teams} />
        <LeadLogins teams={teams} />
        <Staff me={me} />

        <section className="card">
          <h2>Backup</h2>
          <p className="muted">
            Downloads every team, query and the live board as JSON. Take one before each cutoff.
          </p>
          <button
            className="btn"
            type="button"
            disabled={busy}
            onClick={() =>
              run(async () => {
                const json = await exportBackup();
                download(`agentron-backup-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.json`, json, 'application/json');
              }, 'Backup downloaded')
            }
          >
            Download backup
          </button>
        </section>
      </div>
    </>
  );
}

function toLocalInput(iso: string) {
  // datetime-local wants "YYYY-MM-DDTHH:mm" in IST for this event.
  const d = new Date(new Date(iso).getTime() + 5.5 * 3600 * 1000);
  return d.toISOString().slice(0, 16);
}
function fromLocalInput(v: string) {
  return `${v}:00+05:30`;
}

function Deadlines({ board }: { board: BoardDoc }) {
  const { run, busy } = useAction();
  const [ppt, setPpt] = useState(toLocalInput(board.deadlines.ppt));
  const [fin, setFin] = useState(toLocalInput(board.deadlines.final));
  return (
    <section className="card">
      <h2>Deadlines (IST)</h2>
      <p className="muted">Shown as the due times on each team's Submissions page. Locks are still flipped by hand on the Overview.</p>
      <div className="grid g2" style={{ maxWidth: 560 }}>
        <label className="field">
          <span>Round 1 deck</span>
          <input className="input" type="datetime-local" value={ppt} onChange={(e) => setPpt(e.target.value)} />
        </label>
        <label className="field">
          <span>Final prototype</span>
          <input className="input" type="datetime-local" value={fin} onChange={(e) => setFin(e.target.value)} />
        </label>
      </div>
      <button
        className="btn primary"
        type="button"
        style={{ marginTop: 12 }}
        disabled={busy || !ppt || !fin}
        onClick={() => run(() => updateDeadlines({ ppt: fromLocalInput(ppt), final: fromLocalInput(fin) }), 'Deadlines saved')}
      >
        Save deadlines
      </button>
    </section>
  );
}

type Mapping = { teamCode: number; teamName: number; leadName: number; leadEmail: number; members: number[] };

function guess(headers: string[], ...words: string[]) {
  return headers.findIndex((h) => words.every((w) => h.toLowerCase().includes(w)));
}

function ImportTeams({ teams }: { teams: TeamDoc[] }) {
  const { run, busy } = useAction();
  const [rows, setRows] = useState<string[][]>([]);
  const [map, setMap] = useState<Mapping>({ teamCode: -1, teamName: -1, leadName: -1, leadEmail: -1, members: [] });
  // Same scheme as the bench labels (tools/bench-labels): AG001, AG002 ...
  const [prefix, setPrefix] = useState('AG');
  const [start, setStart] = useState(1);

  const headers = rows[0] ?? [];
  const body = rows.slice(1);

  const onFile = async (file: File) => {
    const parsed = parseCsv(await file.text());
    setRows(parsed);
    const h = parsed[0] ?? [];
    const memberCols = h.map((x, i) => (/member|teammate/i.test(x) && /name/i.test(x) ? i : -1)).filter((i) => i >= 0);
    setMap({
      teamCode: h.findIndex((x) => /^\s*team\s*(code|no\.?|number|id)\s*$/i.test(x)),
      teamName: guess(h, 'team', 'name'),
      leadName: Math.max(guess(h, 'lead', 'name'), guess(h, 'leader', 'name')),
      leadEmail: Math.max(guess(h, 'lead', 'email'), guess(h, 'leader', 'mail'), guess(h, 'email')),
      members: memberCols,
    });
  };

  const plan = useMemo(() => {
    if (map.teamName < 0 || map.leadName < 0 || map.leadEmail < 0) return null;
    const existingEmails = new Set(teams.map((t) => t.leadEmail.toLowerCase()));
    const usedCodes = new Set(teams.map((t) => t.teamCode));
    let next = start;
    const nextCode = () => {
      const fmt = (n: number) => `${prefix}${String(n).padStart(3, '0')}`;
      while (usedCodes.has(fmt(next))) next++;
      const code = fmt(next);
      usedCodes.add(code);
      return code;
    };
    const ready: TeamDoc[] = [];
    const skipped: { row: number; reason: string }[] = [];
    const seen = new Set<string>();
    body.forEach((r, idx) => {
      const teamName = (r[map.teamName] ?? '').trim();
      const leadName = (r[map.leadName] ?? '').trim();
      const leadEmail = (r[map.leadEmail] ?? '').trim().toLowerCase();
      if (!teamName || !leadName) return skipped.push({ row: idx + 2, reason: 'missing team or lead name' });
      if (!isEmail(leadEmail)) return skipped.push({ row: idx + 2, reason: `bad email “${leadEmail}”` });
      if (existingEmails.has(leadEmail)) return skipped.push({ row: idx + 2, reason: `${leadEmail} already has a team` });
      if (seen.has(leadEmail)) return skipped.push({ row: idx + 2, reason: `${leadEmail} appears twice in the file` });
      const sheetCode = map.teamCode >= 0 ? (r[map.teamCode] ?? '').trim().toUpperCase().replace(/\s+/g, '') : '';
      if (sheetCode && usedCodes.has(sheetCode)) return skipped.push({ row: idx + 2, reason: `team code ${sheetCode} is already taken` });
      if (sheetCode) usedCodes.add(sheetCode);
      seen.add(leadEmail);
      const others = map.members.map((c) => (r[c] ?? '').trim()).filter(Boolean).slice(0, 3);
      const offset = (ready.length * 3) % AVATARS.length;
      const members: TeamMember[] = [leadName, ...others].map((name, i) => ({
        id: `m${i + 1}`,
        name,
        role: i === 0 ? 'Team Lead' : 'Member',
        isLead: i === 0,
        ...AVATARS[(offset + i) % AVATARS.length],
      }));
      ready.push({
        teamCode: sheetCode || nextCode(),
        teamName,
        leadName,
        leadEmail,
        leadUid: null,
        trackId: null,
        room: '',
        desk: '',
        checkInStatus: 'Pending',
        checkedInAt: null,
        disabled: false,
        members,
        notes: '',
      });
    });
    return { ready, skipped };
  }, [body, map, teams, prefix, start]);

  const colSelect = (value: number, onChange: (v: number) => void, label: string) => (
    <label className="field">
      <span>{label}</span>
      <select className="input" value={value} onChange={(e) => onChange(Number(e.target.value))}>
        <option value={-1}>Choose a column</option>
        {headers.map((h, i) => (
          <option key={i} value={i}>{h || `Column ${i + 1}`}</option>
        ))}
      </select>
    </label>
  );

  return (
    <section className="card">
      <h2>Import teams from the registration form</h2>
      <p className="muted">
        Save the team sheet as CSV (Excel: File → Save As → CSV UTF-8; Google Sheets: File → Download → CSV), then choose it here. Leads whose email already has a team are
        skipped, so re-importing a newer export only adds new teams.
      </p>
      <input type="file" accept=".csv,text/csv" onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])} />

      {headers.length > 0 && (
        <>
          <div className="grid g4" style={{ marginTop: 14 }}>
            {colSelect(map.teamCode, (v) => setMap((m) => ({ ...m, teamCode: v })), 'Team code column (optional)')}
            {colSelect(map.teamName, (v) => setMap((m) => ({ ...m, teamName: v })), 'Team name column')}
            {colSelect(map.leadName, (v) => setMap((m) => ({ ...m, leadName: v })), 'Lead name column')}
            {colSelect(map.leadEmail, (v) => setMap((m) => ({ ...m, leadEmail: v })), 'Lead email column')}
          </div>
          <div className="field" style={{ marginTop: 12 }}>
            <span>Other member name columns (up to 3 used)</span>
            <div className="row">
              {headers.map((h, i) => (
                <label key={i} className="pill" style={{ cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={map.members.includes(i)}
                    onChange={(e) => setMap((m) => ({ ...m, members: e.target.checked ? [...m.members, i].sort((a, b) => a - b) : m.members.filter((x) => x !== i) }))}
                  />
                  {h || `Column ${i + 1}`}
                </label>
              ))}
            </div>
          </div>
          <div className="row" style={{ marginTop: 12 }}>
            <label className="field" style={{ width: 120 }}>
              <span>Code prefix</span>
              <input className="input" value={prefix} onChange={(e) => setPrefix(e.target.value.toUpperCase())} />
            </label>
            <label className="field" style={{ width: 120 }}>
              <span>First number</span>
              <input className="input" type="number" value={start} onChange={(e) => setStart(Number(e.target.value) || 1)} />
            </label>
          </div>

          {plan && (
            <>
              <div className="notice" style={{ marginTop: 14 }}>
                {plan.ready.length} team{plan.ready.length === 1 ? '' : 's'} ready, {plan.skipped.length} skipped.
                {plan.skipped.length > 0 && (
                  <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
                    {plan.skipped.slice(0, 8).map((s) => (
                      <li key={s.row}>Row {s.row}: {s.reason}</li>
                    ))}
                    {plan.skipped.length > 8 && <li>…and {plan.skipped.length - 8} more</li>}
                  </ul>
                )}
              </div>
              {plan.ready.length > 0 && (
                <div className="table-wrap" style={{ marginTop: 12 }}>
                  <table>
                    <thead>
                      <tr><th>Code</th><th>Team</th><th>Lead</th><th>Members</th></tr>
                    </thead>
                    <tbody>
                      {plan.ready.slice(0, 6).map((t) => (
                        <tr key={t.teamCode}>
                          <td className="mono">{t.teamCode}</td>
                          <td>{t.teamName}</td>
                          <td>{t.leadName}<div className="muted mono">{t.leadEmail}</div></td>
                          <td>{t.members.length}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {plan.ready.length > 6 && <p className="muted">…and {plan.ready.length - 6} more.</p>}
                </div>
              )}
              <button
                className="btn primary"
                type="button"
                style={{ marginTop: 12 }}
                disabled={busy || plan.ready.length === 0}
                onClick={async () => {
                  if (await run(() => writeTeams(plan.ready), `Imported ${plan.ready.length} teams`)) setRows([]);
                }}
              >
                Import {plan.ready.length} teams
              </button>
            </>
          )}
        </>
      )}
    </section>
  );
}

function randomPassword() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  return Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('');
}

function LeadLogins({ teams }: { teams: TeamDoc[] }) {
  const { run, busy } = useAction();
  const [code, setCode] = useState('');
  const [created, setCreated] = useState<{ code: string; email: string; password: string } | null>(null);
  const team = teams.find((t) => t.teamCode === code);

  return (
    <section className="card">
      <h2>Password login for a lead</h2>
      <p className="muted">
        Leads normally sign in with Google using their registered email. If a lead has no Google account, create a password
        login here and hand them the password in person. It is shown once.
      </p>
      <div className="row">
        <select className="input" style={{ width: 'auto', minWidth: 260 }} value={code} onChange={(e) => { setCode(e.target.value); setCreated(null); }} aria-label="Team">
          <option value="">Choose a team</option>
          {teams.map((t) => (
            <option key={t.teamCode} value={t.teamCode}>
              {t.teamCode} · {t.teamName} {t.leadUid ? '(has password login)' : ''}
            </option>
          ))}
        </select>
        <button
          className="btn primary"
          type="button"
          disabled={!team || busy || Boolean(team?.leadUid)}
          onClick={() =>
            team &&
            run(async () => {
              const password = randomPassword();
              const uid = await createLeadPasswordLogin(team.leadEmail, password);
              await updateTeam(team.teamCode, { leadUid: uid });
              setCreated({ code: team.teamCode, email: team.leadEmail, password });
            }, 'Login created')
          }
        >
          Create login
        </button>
      </div>
      {team?.leadUid && !created && (
        <p className="muted" style={{ marginBottom: 0 }}>
          This team already has a password login. To reset it, delete the user in Firebase console → Authentication, then clear the
          team's login here.{' '}
          <button className="btn sm" type="button" disabled={busy} onClick={() => run(() => updateTeam(team.teamCode, { leadUid: null }), 'Cleared')}>
            Clear login
          </button>
        </p>
      )}
      {created && (
        <div className="notice ok" style={{ marginTop: 12 }}>
          <div className="label">Hand this to the lead of {created.code}</div>
          <div className="mono" style={{ fontSize: 15, marginTop: 4, userSelect: 'all' }}>
            {created.email} · {created.password}
          </div>
          <div className="muted" style={{ fontSize: 13, marginTop: 4 }}>Not stored anywhere. If lost, clear and create again.</div>
        </div>
      )}
    </section>
  );
}

function Staff({ me }: { me: StaffDoc }) {
  const staff = useStaffList(true);
  const { run, busy } = useAction();
  const [form, setForm] = useState({ uid: '', email: '', name: '', role: 'desk' as StaffRole });

  return (
    <section className="card">
      <h2>Organisers</h2>
      <p className="muted">
        A new organiser signs in once to see their user ID on the “not on the list” screen, then sends it to you. Desk staff can check
        teams in, edit rooms and answer queries. Admins can do everything.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Name</th><th>Email</th><th>Role</th><th /></tr>
          </thead>
          <tbody>
            {staff.data.map((s) => (
              <tr key={s.uid}>
                <td>{s.name || '—'}</td>
                <td className="mono">{s.email}</td>
                <td><span className={`pill ${s.role === 'admin' ? 'info' : ''}`}>{s.role}</span></td>
                <td style={{ textAlign: 'right' }}>
                  {s.uid !== me.uid && (
                    <button className="btn sm danger" type="button" disabled={busy} onClick={() => window.confirm(`Remove ${s.email}?`) && run(() => removeStaff(s.uid), 'Removed')}>
                      Remove
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid g4" style={{ marginTop: 14, alignItems: 'end' }}>
        <label className="field"><span>User ID</span><input className="input mono" value={form.uid} onChange={(e) => setForm({ ...form, uid: e.target.value.trim() })} /></label>
        <label className="field"><span>Email</span><input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
        <label className="field"><span>Name</span><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <label className="field">
          <span>Role</span>
          <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as StaffRole })}>
            <option value="desk">Desk</option>
            <option value="admin">Admin</option>
          </select>
        </label>
      </div>
      <button
        className="btn primary"
        type="button"
        style={{ marginTop: 12 }}
        disabled={busy || form.uid.length < 10 || !isEmail(form.email)}
        onClick={async () => {
          if (await run(() => upsertStaff(form.uid, form.email, form.name, form.role), 'Organiser added')) setForm({ uid: '', email: '', name: '', role: 'desk' });
        }}
      >
        Add organiser
      </button>
    </section>
  );
}
