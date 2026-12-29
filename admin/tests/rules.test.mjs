// Firestore security rules tests. Run with: npm run test:rules (starts the emulator for you).
import { after, before, beforeEach, describe, test } from 'node:test';
import { readFileSync } from 'node:fs';
import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing';
import {
  addDoc, collection, doc, getDoc, getDocs, limit, query, serverTimestamp, setDoc, updateDoc, where,
} from 'firebase/firestore';

let env;

const team = (code, leadEmail, extra = {}) => ({
  teamCode: code, teamName: `Team ${code}`, leadName: 'Lead', leadEmail, leadUid: null, trackId: null,
  room: '', desk: '', checkInStatus: 'Pending', checkedInAt: null, disabled: false,
  members: [{ id: 'm1', name: 'Lead', role: 'Team Lead', isLead: true, avengerName: 'Thor', avatarSrc: '/a.png' },
            { id: 'm2', name: 'Two', role: 'Member', isLead: false, avengerName: 'Hulk', avatarSrc: '/b.png' }],
  ...extra,
});
const board = (extra = {}) => ({
  locks: { trackSelectionLocked: false, pptSubmissionLocked: false, finalSubmissionLocked: false, submissionsLocked: false },
  deadlines: {}, announcements: [], forms: { ppt: 'https://forms.gle/a', final: 'https://forms.gle/b' }, ...extra,
});

const lead = () => env.authenticatedContext('lead-uid', { email: 'lead@gmail.com', email_verified: true }).firestore();
const other = () => env.authenticatedContext('other-uid', { email: 'other@gmail.com', email_verified: true }).firestore();
const desk = () => env.authenticatedContext('desk-uid', { email: 'desk@x.com', email_verified: true }).firestore();
const admin = () => env.authenticatedContext('admin-uid', { email: 'admin@x.com', email_verified: true }).firestore();

async function seed(fn) {
  await env.withSecurityRulesDisabled(async (ctx) => fn(ctx.firestore()));
}

before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-agentron-rules',
    firestore: { rules: readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8'), host: '127.0.0.1', port: 8080 },
  });
});
after(async () => env?.cleanup());
beforeEach(async () => {
  await env.clearFirestore();
  await seed(async (db) => {
    await setDoc(doc(db, 'teams/AG-101'), team('AG-101', 'lead@gmail.com'));
    await setDoc(doc(db, 'teams/AG-102'), team('AG-102', 'someone@gmail.com'));
    await setDoc(doc(db, 'board/live'), board());
    await setDoc(doc(db, 'admins/desk-uid'), { email: 'desk@x.com', name: 'Desk', role: 'desk' });
    await setDoc(doc(db, 'admins/admin-uid'), { email: 'admin@x.com', name: 'Admin', role: 'admin' });
  });
});

describe('team leads', () => {
  test('find their own team with the site query', async () => {
    const q = query(collection(lead(), 'teams'), where('leadEmail', '==', 'lead@gmail.com'), where('disabled', '==', false), limit(1));
    await assertSucceeds(getDocs(q));
  });
  test('cannot read another team', async () => {
    await assertFails(getDoc(doc(lead(), 'teams/AG-102')));
    await assertFails(getDocs(collection(lead(), 'teams')));
  });
  test('cannot write submission links any more (teams use Google Forms)', async () => {
    await assertFails(updateDoc(doc(lead(), 'teams/AG-101'), {
      pptSubmission: { url: 'https://docs.google.com/x', submittedAt: serverTimestamp(), status: 'Submitted' },
    }));
  });
  test('cannot check themselves in or change room, email or pause flag', async () => {
    for (const patch of [{ checkInStatus: 'Checked In' }, { room: 'VIP' }, { leadEmail: 'x@y.com' }, { disabled: true }, { leadUid: 'lead-uid' }]) {
      await assertFails(updateDoc(doc(lead(), 'teams/AG-101'), patch));
    }
  });
  test('pick a known track, switch, but not an unknown one and not when locked', async () => {
    await assertSucceeds(updateDoc(doc(lead(), 'teams/AG-101'), { trackId: 'citizen-governance' }));
    await assertSucceeds(updateDoc(doc(lead(), 'teams/AG-101'), { trackId: 'open-wildcard' }));
    await assertFails(updateDoc(doc(lead(), 'teams/AG-101'), { trackId: 'agentic-ai' }));
    await seed((db) => updateDoc(doc(db, 'board/live'), { 'locks.trackSelectionLocked': true }));
    await assertFails(updateDoc(doc(lead(), 'teams/AG-101'), { trackId: 'frontline-departments' }));
  });
  test('pick a track on a board made before the track lock existed', async () => {
    await seed((db) => setDoc(doc(db, 'board/live'), { locks: { pptSubmissionLocked: false }, deadlines: {}, announcements: [] }));
    await assertSucceeds(updateDoc(doc(lead(), 'teams/AG-101'), { trackId: 'frontline-departments' }));
  });
  test('rename teammates but not add members', async () => {
    let members;
    await seed(async (db) => { members = (await getDoc(doc(db, 'teams/AG-101'))).data().members; });
    await assertSucceeds(updateDoc(doc(lead(), 'teams/AG-101'), { members: members.map((m) => (m.isLead ? m : { ...m, name: 'New' })) }));
    await assertFails(updateDoc(doc(lead(), 'teams/AG-101'), { members: [...members, { ...members[1], id: 'm3' }] }));
  });
  test('a paused team is locked out', async () => {
    await seed((db) => updateDoc(doc(db, 'teams/AG-101'), { disabled: true }));
    await assertFails(getDoc(doc(lead(), 'teams/AG-101')));
    await assertFails(updateDoc(doc(lead(), 'teams/AG-101'), { trackId: 'open-wildcard' }));
  });
  test('an unverified account with the lead email gets nothing; the organiser-made login does', async () => {
    const fake = env.authenticatedContext('fake-uid', { email: 'lead@gmail.com', email_verified: false }).firestore();
    await assertFails(getDoc(doc(fake, 'teams/AG-101')));
    await seed((db) => updateDoc(doc(db, 'teams/AG-101'), { leadUid: 'pw-uid' }));
    const pw = env.authenticatedContext('pw-uid', { email: 'lead@gmail.com', email_verified: false }).firestore();
    await assertSucceeds(getDocs(query(collection(pw, 'teams'), where('leadUid', '==', 'pw-uid'), where('disabled', '==', false), limit(1))));
  });
  test('read the board but not the organiser list, and cannot edit the board', async () => {
    await assertSucceeds(getDoc(doc(lead(), 'board/live')));
    await assertFails(getDocs(collection(lead(), 'admins')));
    await assertFails(updateDoc(doc(lead(), 'board/live'), { 'locks.pptSubmissionLocked': false }));
  });
  test('pick a track, select a problem statement, and lock changes once finalized', async () => {
    await assertSucceeds(updateDoc(doc(lead(), 'teams/AG-101'), { trackId: 'citizen-governance', problemStatement: 'Finance', problemStatementFinalized: false }));
    await assertFails(updateDoc(doc(lead(), 'teams/AG-101'), { trackId: 'citizen-governance', problemStatement: null, problemStatementFinalized: true }));
    await assertSucceeds(updateDoc(doc(lead(), 'teams/AG-101'), { trackId: 'citizen-governance', problemStatement: 'Revenue', problemStatementFinalized: true }));
    await assertFails(updateDoc(doc(lead(), 'teams/AG-101'), { problemStatement: 'Law' }));
    await assertFails(updateDoc(doc(lead(), 'teams/AG-101'), { problemStatementFinalized: false }));
    await assertFails(updateDoc(doc(lead(), 'teams/AG-101'), { trackId: 'open-wildcard' }));
    await assertSucceeds(updateDoc(doc(desk(), 'teams/AG-101'), { problemStatementFinalized: false }));
    await assertSucceeds(updateDoc(doc(lead(), 'teams/AG-101'), { problemStatement: 'Law', problemStatementFinalized: true }));
  });
});

describe('queries', () => {
  const valid = (extra = {}) => ({
    teamCode: 'AG-101', teamName: 'Team AG-101', leadName: 'Lead', authorUid: 'lead-uid', category: 'Technical', priority: 'Urgent',
    message: 'Wi-Fi down at desk 4', status: 'Open', adminReply: null, createdAt: serverTimestamp(), updatedAt: serverTimestamp(), ...extra,
  });
  test('a lead can raise one for their team and read it back', async () => {
    await assertSucceeds(addDoc(collection(lead(), 'queries'), valid()));
    await assertSucceeds(getDocs(query(collection(lead(), 'queries'), where('authorUid', '==', 'lead-uid'))));
  });
  test('cannot raise one for another team, pre-resolve it, or read other leads', async () => {
    await assertFails(addDoc(collection(lead(), 'queries'), valid({ teamCode: 'AG-102' })));
    await assertFails(addDoc(collection(lead(), 'queries'), valid({ status: 'Resolved' })));
    await assertFails(addDoc(collection(lead(), 'queries'), valid({ message: 'x'.repeat(501) })));
    await assertFails(getDocs(collection(other(), 'queries')));
  });
  test('desk staff reply; leads cannot edit', async () => {
    let ref;
    await seed(async (db) => { ref = await addDoc(collection(db, 'queries'), { ...valid(), createdAt: null, updatedAt: null }); });
    await assertFails(updateDoc(doc(lead(), 'queries', ref.id), { status: 'Resolved' }));
    await assertSucceeds(updateDoc(doc(desk(), 'queries', ref.id), { status: 'Resolved', adminReply: 'Fixed' }));
  });
});

describe('organisers', () => {
  test('desk staff check teams in but cannot change the board or create teams', async () => {
    await assertSucceeds(updateDoc(doc(desk(), 'teams/AG-102'), { checkInStatus: 'Checked In' }));
    await assertFails(updateDoc(doc(desk(), 'board/live'), { 'locks.pptSubmissionLocked': true }));
    await assertFails(updateDoc(doc(desk(), 'board/live'), { forms: { ppt: 'https://forms.gle/x', final: '' } }));
    await assertFails(setDoc(doc(desk(), 'teams/AG-200'), team('AG-200', 'n@x.com')));
    await assertFails(setDoc(doc(desk(), 'admins/new-uid'), { email: 'n@x.com', name: 'N', role: 'admin' }));
  });
  test('admins run the board, form links, teams and staff, but cannot remove themselves', async () => {
    await assertSucceeds(updateDoc(doc(admin(), 'board/live'), { 'locks.pptSubmissionLocked': true }));
    await assertSucceeds(updateDoc(doc(admin(), 'board/live'), { forms: { ppt: 'https://forms.gle/new', final: '' } }));
    await assertSucceeds(setDoc(doc(admin(), 'teams/AG-200'), team('AG-200', 'n@x.com')));
    await assertSucceeds(setDoc(doc(admin(), 'admins/new-uid'), { email: 'n@x.com', name: 'N', role: 'desk' }));
    await assertFails(setDoc(doc(admin(), 'admins/admin-uid'), { role: 'desk' }));
  });
  test('a stranger with a Google account sees nothing private', async () => {
    await assertFails(getDocs(collection(other(), 'teams')));
    await assertFails(updateDoc(doc(other(), 'teams/AG-101'), { trackId: 'open-wildcard' }));
    await assertFails(updateDoc(doc(other(), 'board/live'), { forms: { ppt: 'https://evil.example/x', final: '' } }));
  });
  test('public visitors can read home-page announcements but only admins can write them', async () => {
    await seed((db) => setDoc(doc(db, 'board/public'), { announcements: [] }));
    const guest = env.unauthenticatedContext().firestore();
    await assertSucceeds(getDoc(doc(guest, 'board/public')));
    await assertFails(getDoc(doc(guest, 'board/live')));
    await assertFails(setDoc(doc(guest, 'board/public'), { announcements: [{ title: 'hacked' }] }));
    await assertFails(setDoc(doc(desk(), 'board/public'), { announcements: [{ title: 'desk' }] }));
    await assertSucceeds(setDoc(doc(admin(), 'board/public'), { announcements: [{ title: 'ok' }] }));
  });
  test('email-invited desk staff work without a UID entry, and verified email is required', async () => {
    await seed((db) => setDoc(doc(db, 'staffInvites/invited@x.com'), { email: 'invited@x.com', name: 'Invited', role: 'desk' }));
    const invited = env.authenticatedContext('any-random-uid', { email: 'Invited@x.com', email_verified: true }).firestore();
    const unverified = env.authenticatedContext('other-random-uid', { email: 'invited@x.com', email_verified: false }).firestore();

    await assertSucceeds(getDoc(doc(invited, 'staffInvites/invited@x.com')));
    await assertSucceeds(updateDoc(doc(invited, 'teams/AG-102'), { checkInStatus: 'Checked In' }));
    await assertFails(updateDoc(doc(invited, 'board/live'), { 'locks.pptSubmissionLocked': true }));
    await assertFails(setDoc(doc(invited, 'staffInvites/hacker@x.com'), { email: 'hacker@x.com', name: 'H', role: 'admin' }));

    await assertFails(getDocs(collection(unverified, 'teams')));
    await assertFails(updateDoc(doc(unverified, 'teams/AG-102'), { checkInStatus: 'Checked In' }));

    await assertSucceeds(setDoc(doc(admin(), 'staffInvites/newdesk@x.com'), { email: 'newdesk@x.com', name: 'New', role: 'desk' }));
    await assertFails(setDoc(doc(admin(), 'staffInvites/admin@x.com'), { email: 'admin@x.com', name: 'Self', role: 'desk' }));
    await assertFails(getDoc(doc(other(), 'staffInvites/invited@x.com')));
  });
});
