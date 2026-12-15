"use client";

import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { firebaseConfig } from "./firebaseConfig";

/**
 * Mismo proyecto Firebase que la app (repo de la app, `src/lib/firebase.ts`). Solo lo usa el
 * panel `/admin/`. La newsletter usa una instancia ligera aparte (`lib/newsletter.ts`) y la
 * analítica va por Google Tag Manager (`components/GoogleTagManager.tsx`), con Consent Mode.
 */
export { firebaseConfigured } from "./firebaseConfig";

export const app = getApps().some((a) => a.name === "[DEFAULT]") ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
