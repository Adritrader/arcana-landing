"use client";

import { addDoc, collection, doc, getDocs, runTransaction, setDoc, updateDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

/**
 * Escrituras del panel. El proyecto está en el plan Spark (sin Cloud Functions), así que
 * se hacen desde el navegador y `firestore.rules` (repo de la app) limita qué puede tocar un admin.
 */

type Source = "stripe" | "app_store" | "play_store" | "promo";
type Ent = { active: boolean; until: number | null };

const userRef = (uid: string) => doc(db, "users", uid);

const log = (uid: string, entry: Record<string, unknown>) =>
  addDoc(collection(db, "adminLog"), { admin: auth.currentUser?.email ?? "", uid, at: Date.now(), ...entry });

/** Copia de `recomputePremium` (repo de la app, `functions/src/entitlements.ts`): debe dar el mismo resultado. */
async function recomputePremium(uid: string) {
  const snaps = await getDocs(collection(db, "users", uid, "entitlements"));
  const now = Date.now();
  let best: { active: boolean; until: number | null; source: Source } = { active: false, until: null, source: "promo" };
  for (const s of snaps.docs) {
    const e = s.data() as Ent;
    const live = e.active && (!e.until || e.until > now);
    if (!live) continue;
    if (!best.active || e.until === null || (best.until !== null && e.until > best.until)) best = { active: true, until: e.until ?? null, source: s.id as Source };
  }
  await updateDoc(userRef(uid), { premium: best });
}

async function setPromo(uid: string, state: Ent, raw: string) {
  await setDoc(doc(db, "users", uid, "entitlements", "promo"), { ...state, productId: "admin", raw, updatedAt: Date.now() }, { merge: true });
  await recomputePremium(uid);
}

/** Regala Mistique+ por N días, o sin caducidad si `days` es null. */
export async function grantPremium(uid: string, days: number | null) {
  const until = days === null ? null : Date.now() + days * 86_400_000;
  await setPromo(uid, { active: true, until }, `granted by ${auth.currentUser?.email}`);
  await log(uid, { action: "premium", days });
}

/** Quita el Mistique+ regalado. Las suscripciones de pago no se tocan. */
export async function revokePremium(uid: string) {
  await setPromo(uid, { active: false, until: null }, `revoked by ${auth.currentUser?.email}`);
  await log(uid, { action: "revoke" });
}

/** Suma (o resta, si es negativo) polvo de estrellas y lo anota en el ledger. */
export async function grantDust(uid: string, amount: number) {
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(userRef(uid));
    if (!snap.exists()) throw new Error("Usuario sin perfil.");
    const dust = (snap.data().dust as number) ?? 0;
    if (dust + amount < 0) throw new Error("El saldo quedaría negativo.");
    const ledger = [{ at: Date.now(), item: "admin", dust: amount }, ...((snap.data().ledger as unknown[]) ?? [])].slice(0, 100);
    tx.update(userRef(uid), { dust: dust + amount, ledger });
  });
  await log(uid, { action: "dust", amount });
}

export const setFeedbackRead = (id: string, read: boolean) => updateDoc(doc(db, "feedback", id), { read });
