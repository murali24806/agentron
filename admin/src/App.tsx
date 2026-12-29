import { useEffect, useState } from 'react';
import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { firebaseConfigured, getFirebase } from './lib/firebase';
import { useAuthUser, useBoard, useQueries, useStaffRecord, useTeams } from './lib/data';
import type { StaffDoc } from './lib/types';
import { errorText } from './lib/util';
import { Loading, ToastProvider } from './components/ui';
import { Overview } from './screens/Overview';
import { Teams } from './screens/Teams';
import { CheckIn } from './screens/CheckIn';
import { Submissions } from './screens/Submissions';
import { Queries } from './screens/Queries';
import { Announcements } from './screens/Announcements';
import { Tracks } from './screens/Tracks';
import { Setup } from './screens/Setup';

type ScreenId = 'overview' | 'teams' | 'checkin' | 'tracks' | 'submissions' | 'queries' | 'announcements' | 'setup';

const SCREENS: { id: ScreenId; label: string; adminOnly?: boolean }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'checkin', label: 'Check-in desk' },
  { id: 'teams', label: 'Teams' },
  { id: 'tracks', label: 'Tracks' },
  { id: 'queries', label: 'Queries' },
  { id: 'submissions', label: 'Submission forms' },
  { id: 'announcements', label: 'Announcements', adminOnly: true },
  { id: 'setup', label: 'Setup & import', adminOnly: true },
];

function screenFromHash(): ScreenId {
  const id = window.location.hash.replace('#', '') as ScreenId;
  return SCREENS.some((s) => s.id === id) ? id : 'overview';
}

export function App() {
  if (!firebaseConfigured) return <MissingConfig />;
  return (
    <ToastProvider>
      <Gate />
    </ToastProvider>
  );
}

function Gate() {
  const user = useAuthUser();
  const staff = useStaffRecord(user?.uid ?? null);

  if (user === undefined) return <div className="center-screen"><Loading what="Checking sign-in" /></div>;
  if (!user) return <SignIn />;
  if (staff.loading) return <div className="center-screen"><Loading what="Checking organiser access" /></div>;
  if (!staff.data) return <NotStaff uid={user.uid} email={user.email ?? ''} error={staff.error} meta={staff.meta} />;
  return <Console staff={staff.data} />;
}

function Console({ staff }: { staff: StaffDoc }) {
  const [screen, setScreen] = useState<ScreenId>(screenFromHash);
  const teams = useTeams();
  const board = useBoard();
  const queries = useQueries();
  const isAdmin = staff.role === 'admin';

  useEffect(() => {
    const onHash = () => setScreen(screenFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const go = (id: ScreenId) => {
    window.location.hash = id;
    setScreen(id);
    window.scrollTo({ top: 0 });
  };

  const visible = SCREENS.filter((s) => isAdmin || !s.adminOnly);
  const current = visible.some((s) => s.id === screen) ? screen : 'overview';
  const openQueries = queries.data.filter((q) => q.status !== 'Resolved').length;
  const common = { teams: teams.data, board: board.data, isAdmin };

  return (
    <div className="shell">
      <header className="topbar">
        <div className="brand">
          <span>
            Agent<b>ron</b>
          </span>
          <small>ADMIN</small>
        </div>
        <div className="who">
          <span className="email">
            {staff.name || staff.email} · {staff.role === 'admin' ? 'Admin' : 'Desk'}
          </span>
          <button className="btn sm ghost" type="button" onClick={() => signOut(getFirebase().auth)}>
            Sign out
          </button>
        </div>
      </header>
      <div className="body">
        <aside className="side">
          <nav className="nav" aria-label="Sections">
            {visible.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-current={current === s.id ? 'page' : undefined}
                onClick={() => go(s.id)}
              >
                <span>{s.label}</span>
                {s.id === 'queries' && openQueries > 0 && <span className="count">{openQueries}</span>}
              </button>
            ))}
          </nav>
        </aside>
        <main className="main">
          {(teams.error || board.error) && (
            <div className="notice bad" style={{ marginBottom: 16 }}>
              {errorText(teams.error || board.error)}
            </div>
          )}
          {!board.loading && !board.data && current !== 'setup' && (
            <div className="notice warn" style={{ marginBottom: 16 }}>
              The live board has not been created yet.{' '}
              {isAdmin ? (
                <button className="btn sm" type="button" onClick={() => go('setup')}>
                  Open setup
                </button>
              ) : (
                'Ask an admin to run setup.'
              )}
            </div>
          )}
          {current === 'overview' && <Overview {...common} queries={queries.data} onGo={go} />}
          {current === 'checkin' && <CheckIn teams={teams.data} loading={teams.loading} />}
          {current === 'teams' && <Teams teams={teams.data} isAdmin={isAdmin} loading={teams.loading} />}
          {current === 'tracks' && <Tracks teams={teams.data} board={board.data} />}
          {current === 'queries' && <Queries queries={queries.data} loading={queries.loading} error={queries.error} />}
          {current === 'submissions' && <Submissions board={board.data} isAdmin={isAdmin} />}
          {current === 'announcements' && <Announcements board={board.data} />}
          {current === 'setup' && <Setup board={board.data} teams={teams.data} me={staff} />}
        </main>
      </div>
    </div>
  );
}

function SignIn() {
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="center-screen">
      <div className="card">
        <div className="brand" style={{ marginBottom: 14 }}>
          <span>
            Agent<b>ron</b>
          </span>
          <small>ADMIN</small>
        </div>
        <h1 style={{ fontSize: 22 }}>Organiser sign-in</h1>
        <p className="sub">For the Agentron 2026 organising team only. Sign in with the Google account an admin added.</p>
        {error && <div className="notice bad" style={{ marginTop: 14 }}>{error}</div>}
        <button
          className="btn primary"
          type="button"
          style={{ marginTop: 18, width: '100%' }}
          onClick={async () => {
            setError(null);
            try {
              await signInWithPopup(getFirebase().auth, new GoogleAuthProvider());
            } catch (e) {
              setError(errorText(e));
            }
          }}
        >
          Sign in with Google
        </button>
        {import.meta.env.VITE_USE_EMULATORS === 'true' && <EmulatorSignIn onError={setError} />}
      </div>
    </div>
  );
}

/** Local emulator only: password sign-in so the app can be tested without a Google popup. */
function EmulatorSignIn({ onError }: { onError: (msg: string) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return (
    <form
      className="stack"
      style={{ marginTop: 18, paddingTop: 14, borderTop: '1px dashed var(--line)' }}
      onSubmit={async (e) => {
        e.preventDefault();
        try {
          await signInWithEmailAndPassword(getFirebase().auth, email, password);
        } catch (err) {
          onError(errorText(err));
        }
      }}
    >
      <div className="label">Emulator sign-in</div>
      <input className="input" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input className="input" aria-label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="btn" type="submit">Sign in</button>
    </form>
  );
}

function NotStaff({ uid, email, error, meta }: { uid: string; email: string; error: string | null; meta?: string }) {
  const projectId = getFirebase().auth.app.options.projectId ?? '(unset)';
  const [copied, setCopied] = useState(false);
  const copyUid = () => {
    void navigator.clipboard?.writeText(uid).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <div className="center-screen">
      <div className="card">
        <h1 style={{ fontSize: 22 }}>Not on the organiser list</h1>
        <p className="sub">
          {email || 'This account'} is signed in but has no organiser record. Send the User ID below to an admin to add you
          under Setup → Organisers, or create <span className="mono">admins/{uid}</span> in Firebase Console.
        </p>
        {error && (
          <div className="notice bad" style={{ marginTop: 14 }}>
            {error}
          </div>
        )}
        <div className="notice" style={{ marginTop: 14 }}>
          <div className="spread" style={{ marginBottom: 4 }}>
            <div className="label">Your Firebase User ID</div>
            <button className="btn sm" type="button" onClick={copyUid}>
              {copied ? 'Copied' : 'Copy ID'}
            </button>
          </div>
          <div className="mono" style={{ userSelect: 'all', wordBreak: 'break-all' }}>{uid}</div>
          <div className="mono" style={{ marginTop: 8, fontSize: 11, opacity: 0.8 }}>
            project={projectId} · status={meta || 'pending'}
          </div>
        </div>
        <div className="row" style={{ marginTop: 16 }}>
          <button className="btn primary" type="button" onClick={() => window.location.reload()}>
            Retry
          </button>
          <button className="btn" type="button" onClick={() => signOut(getFirebase().auth)}>
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}

function MissingConfig() {
  return (
    <div className="center-screen">
      <div className="card">
        <h1 style={{ fontSize: 22 }}>Firebase is not configured</h1>
        <p className="sub">
          Copy <span className="mono">.env.example</span> to <span className="mono">.env.local</span> and fill in the web app config
          from the Firebase console, or set <span className="mono">VITE_USE_EMULATORS=true</span> to run against the local emulators.
          Then restart <span className="mono">npm run dev</span>.
        </p>
      </div>
    </div>
  );
}
