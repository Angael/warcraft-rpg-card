/**
 * Why: initialize Firebase clients and expose shared auth/firestore instances.
 * Use in: stores and components that need Firebase integration.
 * Keep out: app-specific sync orchestration and UI notifications.
 */
import { initializeApp } from "firebase/app";
import { GoogleAuthProvider, getAuth } from "firebase/auth";
import { initializeFirestore, persistentLocalCache } from "firebase/firestore";

const apiKey = import.meta.env.VITE_FIREBASE_API_KEY as string | undefined;
const authDomain = import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as
  | string
  | undefined;
const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID as
  | string
  | undefined;
const storageBucket = import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as
  | string
  | undefined;
const messagingSenderId = import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as
  | string
  | undefined;
const appId = import.meta.env.VITE_FIREBASE_APP_ID as string | undefined;

// Firebase is only initialised when all required env variables are provided.
export const isFirebaseConfigured = Boolean(
  apiKey &&
    authDomain &&
    projectId &&
    storageBucket &&
    messagingSenderId &&
    appId,
);

const firebaseApp = isFirebaseConfigured
  ? initializeApp({
      apiKey,
      authDomain,
      projectId,
      storageBucket,
      messagingSenderId,
      appId,
    })
  : null;

export const auth = firebaseApp ? getAuth(firebaseApp) : null;
export const db = firebaseApp
  ? initializeFirestore(firebaseApp, {
      ignoreUndefinedProperties: true,
      localCache: persistentLocalCache(),
    })
  : null;
export const googleProvider = firebaseApp ? new GoogleAuthProvider() : null;
