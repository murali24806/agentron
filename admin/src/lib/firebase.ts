import { initializeApp, deleteApp, type FirebaseApp, type FirebaseOptions } from 'firebase/app';
import {
  connectAuthEmulator,
  createUserWithEmailAndPassword,
  getAuth,
  signOut,
  type Auth,
} from 'firebase/auth';
import {
  connectFirestoreEmulator,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  type Firestore,
} from 'firebase/firestore';

const env = import.meta.env;

const config: FirebaseOptions = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  appId: env.VITE_FIREBASE_APP_ID,
};

const useEmulators = env.VITE_USE_EMULATORS === 'true';

export const firebaseConfigured = Boolean(config.apiKey && config.projectId) || useEmulators;

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

function init() {
  if (app) return;
  app = initializeApp(useEmulators && !config.projectId ? { ...config, apiKey: 'demo', projectId: 'demo-agentron' } : config);
  auth = getAuth(app);
  // The offline cache keeps the dashboard readable on flaky venue Wi-Fi and saves Spark read quota.
  db = initializeFirestore(app, {
    localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
    experimentalAutoDetectLongPolling: true,
  });
  if (useEmulators) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
    connectFirestoreEmulator(db, '127.0.0.1', 8080);
  }
}

export function getFirebase(): { auth: Auth; db: Firestore } {
  init();
  return { auth: auth!, db: db! };
}

/**
 * Create an email/password login for a team lead without signing the organiser out.
 * Uses a throwaway secondary app instance, so the organiser's own session is untouched.
 * Firebase limits new accounts to about 100 an hour from one IP.
 */
export async function createLeadPasswordLogin(email: string, password: string): Promise<string> {
  init();
  const secondary = initializeApp(app!.options, `lead-${Date.now()}`);
  try {
    const secondaryAuth = getAuth(secondary);
    if (useEmulators) connectAuthEmulator(secondaryAuth, 'http://127.0.0.1:9099', { disableWarnings: true });
    const cred = await createUserWithEmailAndPassword(secondaryAuth, email, password);
    await signOut(secondaryAuth);
    return cred.user.uid;
  } finally {
    await deleteApp(secondary);
  }
}
