import { useState } from 'react';
import { createLeadPasswordLogin } from '../lib/firebase';
import { exportBackup, initialiseBoard, inviteStaffByEmail, removeStaff, updateDeadlines, updateTeam, useStaffList } from '../lib/data';
import type { BoardDoc, StaffDoc, StaffRole, TeamDoc } from '../lib/types';
import { download, isEmail } from '../lib/util';
import { ImportTeamsCard } from '../components/ImportTeamsCard';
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
        <ImportTeamsCard teams={teams} />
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
  const [form, setForm] = useState({ email: '', name: '', role: 'desk' as StaffRole });

  return (
    <section className="card">
      <h2>Organisers</h2>
      <p className="muted">
        Add any coordinator or desk volunteer by their Google email — they can sign in right away without needing a User ID.
        Desk staff can check teams in, edit rooms and answer queries. Admins can do everything.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Name</th><th>Email</th><th>Access</th><th>Role</th><th /></tr>
          </thead>
          <tbody>
            {staff.data.map((s) => {
              const isMe = s.uid === me.uid || s.email.toLowerCase() === me.email.toLowerCase();
              return (
                <tr key={`${s.source ?? 'uid'}:${s.uid || s.email}`}>
                  <td>{s.name || '—'}</td>
                  <td className="mono">{s.email}</td>
                  <td className="mono" style={{ fontSize: 12 }}>
                    {s.source === 'invite' ? 'Email invite' : s.uid}
                  </td>
                  <td><span className={`pill ${s.role === 'admin' ? 'info' : ''}`}>{s.role}</span></td>
                  <td style={{ textAlign: 'right' }}>
                    {!isMe && (
                      <button
                        className="btn sm danger"
                        type="button"
                        disabled={busy}
                        onClick={() => window.confirm(`Remove ${s.email}?`) && run(() => removeStaff(s), 'Removed')}
                      >
                        Remove
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="grid g3" style={{ marginTop: 14, alignItems: 'end' }}>
        <label className="field">
          <span>Google Email</span>
          <input
            className="input"
            type="email"
            placeholder="volunteer@gmail.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </label>
        <label className="field">
          <span>Name</span>
          <input
            className="input"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </label>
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
        disabled={busy || !isEmail(form.email)}
        onClick={async () => {
          if (await run(() => inviteStaffByEmail(form.email, form.name, form.role), 'Organiser added')) {
            setForm({ email: '', name: '', role: 'desk' });
          }
        }}
      >
        Add organiser
      </button>
    </section>
  );
}
