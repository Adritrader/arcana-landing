"use client";

import type { Locale } from "@/i18n/config";
import { firebaseConfig, firebaseConfigured } from "./firebaseConfig";

/**
 * Alta en la newsletter: un documento nuevo en la colección `newsletter` de Firestore.
 * Firebase (versión lite, sin tiempo real) se carga solo al enviar el formulario.
 * Las reglas permiten crear con estos campos exactos y solo los admins leen (ver README).
 */
export async function subscribe(email: string, lang: Locale): Promise<void> {
  if (!firebaseConfigured) throw new Error("firebase-not-configured");
  const [{ getApps, initializeApp }, { addDoc, collection, getFirestore, serverTimestamp }] = await Promise.all([
    import("firebase/app"),
    import("firebase/firestore/lite"),
  ]);
  const app = getApps().find((a) => a.name === "newsletter") ?? initializeApp(firebaseConfig, "newsletter");
  await addDoc(collection(getFirestore(app), "newsletter"), {
    email: email.trim().toLowerCase(),
    lang,
    source: "landing",
    consent: true,
    at: serverTimestamp(),
  });
}

export const isEmail = (s: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.trim()) && s.trim().length <= 254;
