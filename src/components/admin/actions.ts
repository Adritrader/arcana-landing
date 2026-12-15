"use client";

import { addDoc, collection, doc, getDocs, setDoc, updateDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

/**
 * Escrituras del panel. La app no tiene Cloud Functions de administración, así que se hacen
 * desde el navegador y `firestore.rules` (repo de la app) limita qué puede tocar un admin:
 * `entitlements/promo`, el campo `premium` del perfil y `adminLog`.
 */

type Source = "stripe" | "app_store" | "play_store" | "promo";
type Ent = {
  active: boolean;
  until: number | null;
  periodEnd?: number | null;
  plan?: "monthly" | "yearly" | null;
  cancelAtPeriodEnd?: boolean;
};

const userRef = (uid: string) => doc(db, "users", uid);

const log = (uid: string, entry: Record<string, unknown>) =>
  addDoc(collection(db, "adminLog"), { admin: auth.currentUser?.email ?? "", uid, at: Date.now(), ...entry });

/**
 * Copia de `recomputePremium` (repo de la app, `functions/src/entitlements.ts`): debe escribir
 * exactamente el mismo `premium`, con plan y renovación, para no pisar los datos de Stripe.
 */
async function recomputePremium(uid: string) {
  const snaps = await getDocs(collection(db, "users", uid, "entitlements"));
  const now = Date.now();
  let best: (Ent & { source: Source }) | null = null;
  for (const s of snaps.docs) {
    const e = s.data() as Ent;
    if (!e.active || (e.until && e.until <= now)) continue;
    if (!best || e.until == null || (best.until != null && e.until > best.until)) best = { ...e, until: e.until ?? null, source: s.id as Source };
  }
  const premium = best
    ? { active: true, until: best.until, source: best.source, plan: best.plan ?? null, cancelAtPeriodEnd: !!best.cancelAtPeriodEnd, periodEnd: best.periodEnd ?? null }
    : { active: false, until: null, source: null, plan: null, cancelAtPeriodEnd: false, periodEnd: null };
  await updateDoc(userRef(uid), { premium });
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

export const setFeedbackRead = (id: string, read: boolean) => updateDoc(doc(db, "feedback", id), { read });
