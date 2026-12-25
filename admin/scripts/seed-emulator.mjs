// Fills the local emulators with demo data so both apps can be tried without a real project.
// Start the emulators first (npm run emulators), then: npm run seed
//
// Creates (emulator only):
//   admin@agentron.test / admin-pass-123   organiser, role admin  (use "Emulator sign-in" on the admin app)
//   desk@agentron.test  / desk-pass-123    organiser, role desk
//   lead@agentron.test  / lead-pass-123    lead of AG-101 (use "password from the organisers" on the site)
import { readFileSync } from 'node:fs';
import { initializeTestEnvironment } from '@firebase/rules-unit-testing';
import { doc, setDoc } from 'firebase/firestore';

const PROJECT = 'demo-agentron';
const AUTH = 'http://127.0.0.1:9099';

async function user(email, password) {
  const res = await fetch(`${AUTH}/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email, password, returnSecureToken: true }),
  });
  const body = await res.json();
  if (body.localId) return body.localId;
  if (body.error?.message === 'EMAIL_EXISTS') {
    const signIn = await fetch(`${AUTH}/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=demo`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, password, returnSecureToken: true }),
    });
    return (await signIn.json()).localId;
  }
  throw new Error(`Could not create ${email}: ${JSON.stringify(body)}`);
}

const link = () => ({ url: '', submittedAt: null, status: 'Not Submitted' });
const avatar = (name, file) => ({ avengerName: name, avatarSrc: `/assets/chibi/${file}.png` });
const team = (code, teamName, leadName, leadEmail, others, extra = {}) => ({
  teamCode: code, teamName, leadName, leadEmail, leadUid: null, track: 'Agentic AI', room: '', desk: '',
  checkInStatus: 'Pending', checkedInAt: null, disabled: false, notes: '',
  members: [leadName, ...others].map((name, i) => ({
    id: `m${i + 1}`, name, role: i === 0 ? 'Team Lead' : 'Member', isLead: i === 0,
    ...[avatar('Iron Man', 'ironman'), avatar('Thor', 'thor'), avatar('Hulk', 'hulk'), avatar('Black Widow', 'widow')][i],
  })),
  selectedProblemId: null, pptSubmission: link(), driveSubmission: link(), githubSubmission: link(), ...extra,
});

const adminUid = await user('admin@agentron.test', 'admin-pass-123');
const deskUid = await user('desk@agentron.test', 'desk-pass-123');
const leadUid = await user('lead@agentron.test', 'lead-pass-123');

const env = await initializeTestEnvironment({
  projectId: PROJECT,
  firestore: { rules: readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8'), host: '127.0.0.1', port: 8080 },
});
await env.withSecurityRulesDisabled(async (ctx) => {
  const db = ctx.firestore();
  const sample = JSON.parse(readFileSync(new URL('./sample-problems.json', import.meta.url), 'utf8'));
  await setDoc(doc(db, 'admins', adminUid), { email: 'admin@agentron.test', name: 'Demo Admin', role: 'admin' });
  await setDoc(doc(db, 'admins', deskUid), { email: 'desk@agentron.test', name: 'Demo Desk', role: 'desk' });
  await setDoc(doc(db, 'board', 'live'), {
    locks: { problemSelectionLocked: false, pptSubmissionLocked: false, finalSubmissionLocked: false, submissionsLocked: false },
    deadlines: { ppt: '2026-12-29T18:00:00+05:30', final: '2026-12-30T05:00:00+05:30' },
    announcements: [
      { id: 'ann-checkin', tag: 'CHECK-IN', title: 'Check-in with college ID', summary: 'Bring every member’s college ID to the VIIT registration desk from 9:00 AM on Dec 29.', meta: 'DEC 29 · 9:00 AM · MAIN BLOCK', category: 'Check-In', publishedAt: 'Dec 23 · 10:00 am', published: true, pinned: true, accent: '#38BDF8' },
    ],
    problemStatements: sample, problemIds: sample.map((p) => p.id), problemsReleased: true,
  });
  await setDoc(doc(db, 'secret', 'problems'), { items: sample });
  await setDoc(doc(db, 'teams', 'AG-101'), team('AG-101', 'Stark Protocol', 'Aarav Sharma', 'lead@agentron.test', ['Diya Menon', 'Kabir Rao'], { leadUid, room: 'Lab A · 2F', desk: 'A04' }));
  await setDoc(doc(db, 'teams', 'AG-102'), team('AG-102', 'Gamma Squad', 'Priya Nair', 'priya@agentron.test', ['Ishaan Gupta', 'Meera Iyer', 'Rahul Das']));
  await setDoc(doc(db, 'teams', 'AG-103'), team('AG-103', 'Mind Stone Labs', 'Rohan Verma', 'rohan@agentron.test', ['Ananya Singh'], { checkInStatus: 'Checked In' }));
});
await env.cleanup();
console.log('Seeded emulator project', PROJECT);
