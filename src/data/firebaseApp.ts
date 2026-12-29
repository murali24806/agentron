import { initializeApp, type FirebaseOptions } from 'firebase/app';
import { connectAuthEmulator, getAuth, type Auth } from 'firebase/auth';
import {
  connectFirestoreEmulator,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  type Firestore,
} from 'firebase/firestore';

const env = import.meta.env;
const useEmulators = env.VITE_USE_EMULATORS === 'true';

const DEFAULT_CONFIG: FirebaseOptions = {
  apiKey: 'AIzaSyD3BZ-ruxyZQs4JA3OAZ18BbpXUT_UWoxc',
  authDomain: 'agentron-8394b.firebaseapp.com',
  projectId: 'agentron-8394b',
  appId: '1:810898817695:web:6bd1f2d7db8a77988f58aa',
};

const envApiKey = typeof env.VITE_FIREBASE_API_KEY === 'string' ? env.VITE_FIREBASE_API_KEY.trim() : '';
const validApiKey = /^AIza[A-Za-z0-9_-]{20,}$/.test(envApiKey) ? envApiKey : DEFAULT_CONFIG.apiKey;

const config: FirebaseOptions = {
  apiKey: validApiKey,
  authDomain: (typeof env.VITE_FIREBASE_AUTH_DOMAIN === 'string' && env.VITE_FIREBASE_AUTH_DOMAIN.trim()) || DEFAULT_CONFIG.authDomain,
  projectId: (typeof env.VITE_FIREBASE_PROJECT_ID === 'string' && env.VITE_FIREBASE_PROJECT_ID.trim()) || DEFAULT_CONFIG.projectId,
  appId: (typeof env.VITE_FIREBASE_APP_ID === 'string' && env.VITE_FIREBASE_APP_ID.trim()) || DEFAULT_CONFIG.appId,
};

let auth: Auth | null = null;
let db: Firestore | null = null;

export function getFirebase(): { auth: Auth; db: Firestore } {
  if (!auth || !db) {
    const app = initializeApp(useEmulators && !config.projectId ? { apiKey: 'demo', projectId: 'demo-agentron' } : config);
    auth = getAuth(app);
    // Offline cache: the dashboard stays readable on venue Wi-Fi and repeat visits cost fewer reads.
    db = initializeFirestore(app, {
      localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
      experimentalAutoDetectLongPolling: true,
    });
    if (useEmulators) {
      connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
      connectFirestoreEmulator(db, '127.0.0.1', 8080);
    }
  }
  return { auth, db };
}
