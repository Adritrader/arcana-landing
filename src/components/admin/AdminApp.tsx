"use client";

import { useEffect, useState } from "react";
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, type User } from "firebase/auth";
import { collection, getDocs, limit, query } from "firebase/firestore";
import { Logo } from "@/components/Logo";
import { auth, db, firebaseConfigured } from "@/lib/firebase";
import { AuditLog } from "./AuditLog";
import { Feedback } from "./Feedback";
import { Newsletter } from "./Newsletter";
import { Overview } from "./Overview";
import { Users } from "./Users";
import { errorText } from "./format";

const TABS = [
  { id: "resumen", label: "Resumen" },
  { id: "usuarios", label: "Usuarios" },
  { id: "opiniones", label: "Opiniones" },
  { id: "newsletter", label: "Newsletter" },
  { id: "registro", label: "Registro" },
] as const;
type Tab = (typeof TABS)[number]["id"];

type Session = { state: "loading" } | { state: "out" } | { state: "denied"; user: User } | { state: "in"; user: User };

function tabFromHash(): Tab {
  const h = window.location.hash.slice(1);
  return TABS.some((t) => t.id === h) ? (h as Tab) : "resumen";
}

export function AdminApp() {
  const [session, setSession] = useState<Session>({ state: "loading" });
  const [tab, setTab] = useState<Tab>(tabFromHash);
  const [error, setError] = useState<string | null>(null);

  // La lista de admins vive solo en firestore.rules: si puede leer `adminLog`, es admin.
  const check = async (user: User) => {
    setSession({ state: "loading" });
    try {
      await getDocs(query(collection(db, "adminLog"), limit(1)));
      setSession({ state: "in", user });
    } catch {
      setSession({ state: "denied", user });
    }
  };

  useEffect(
    () =>
      onAuthStateChanged(auth, (user) => {
        if (!user) setSession({ state: "out" });
        else check(user);
      }),
    [],
  );

  useEffect(() => {
    const onHash = () => setTab(tabFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const signIn = async () => {
    setError(null);
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (e) {
      setError(errorText(e));
    }
  };

  if (!firebaseConfigured) {
    return (
      <Gate>
        <p>Falta la configuración de Firebase. Rellena las variables <code>NEXT_PUBLIC_FIREBASE_*</code> en <code>.env.local</code>.</p>
      </Gate>
    );
  }
  if (session.state === "loading") return <p className="adm-center adm-mute">Comprobando sesión…</p>;
  if (session.state === "out") {
    return (
      <Gate>
        <p className="adm-mute">Acceso solo para el equipo de Mistique.</p>
        <button className="btn btn--gold" onClick={signIn}>
          Entrar con Google
        </button>
        {error && <p className="adm-error">{error}</p>}
      </Gate>
    );
  }
  if (session.state === "denied") {
    return (
      <Gate>
        <p>
          <strong>{session.user.email}</strong> no tiene permisos de administración.
        </p>
        <p className="adm-mute adm-small">
          Añade este email a <code>isAdmin()</code> en <code>firestore.rules</code> (repo de la app) y despliega las reglas.
        </p>
        <div className="adm-row">
          <button className="btn btn--ghost btn--sm" onClick={() => check(session.user)}>
            Reintentar
          </button>
          <button className="btn btn--ghost btn--sm" onClick={() => signOut(auth)}>
            Cerrar sesión
          </button>
        </div>
      </Gate>
    );
  }

  return (
    <div className="adm">
      <header className="adm-top">
        <div className="adm-brand">
          <Logo size={26} />
          <span>Mistique</span>
          <span className="tag tag--moon">Admin</span>
        </div>
        <nav className="adm-tabs" aria-label="Secciones">
          {TABS.map((t) => (
            <a key={t.id} href={`#${t.id}`} aria-current={tab === t.id ? "page" : undefined}>
              {t.label}
            </a>
          ))}
        </nav>
        <div className="adm-user">
          <span className="adm-mute adm-small">{session.user.email}</span>
          <button className="btn btn--ghost btn--sm" onClick={() => signOut(auth)}>
            Salir
          </button>
        </div>
      </header>
      <main className="adm-main">
        {tab === "resumen" && <Overview />}
        {tab === "usuarios" && <Users />}
        {tab === "opiniones" && <Feedback />}
        {tab === "newsletter" && <Newsletter />}
        {tab === "registro" && <AuditLog />}
      </main>
    </div>
  );
}

function Gate({ children }: { children: React.ReactNode }) {
  return (
    <main className="adm-gate">
      <div className="adm-card adm-gate__card">
        <div className="adm-brand">
          <Logo size={32} />
          <span>Mistique · Admin</span>
        </div>
        {children}
      </div>
    </main>
  );
}
