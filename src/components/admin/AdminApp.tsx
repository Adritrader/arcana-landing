"use client";

import { useCallback, useEffect, useState } from "react";
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, type User } from "firebase/auth";
import { collection, getDocs, limit, query } from "firebase/firestore";
import { Logo } from "@/components/Logo";
import { auth, db } from "@/lib/firebase";
import { Activity } from "./Activity";
import { Alerts } from "./Alerts";
import { Analytics } from "./Analytics";
import { AuditLog } from "./AuditLog";
import { AdminProvider, useAdmin } from "./context";
import { reloadAll } from "./data";
import { Feedback } from "./Feedback";
import { Finance } from "./Finance";
import { Gate } from "./Gate";
import { Home } from "./Home";
import { Monetization } from "./Monetization";
import { Newsletter } from "./Newsletter";
import { UserDetail } from "./UserDetail";
import { Users } from "./Users";
import { errorText } from "./format";

const NAV = [
  { group: null, items: [{ id: "inicio", label: "Inicio" }] },
  {
    group: "Personas",
    items: [
      { id: "usuarios", label: "Usuarios" },
      { id: "actividad", label: "Actividad" },
    ],
  },
  {
    group: "Dinero",
    items: [
      { id: "monetizacion", label: "Monetización" },
      { id: "finanzas", label: "Finanzas" },
    ],
  },
  { group: "Datos", items: [{ id: "analiticas", label: "Analíticas" }] },
  {
    group: "Gestión",
    items: [
      { id: "avisos", label: "Avisos" },
      { id: "opiniones", label: "Opiniones" },
      { id: "newsletter", label: "Newsletter" },
      { id: "registro", label: "Registro" },
    ],
  },
] as const;
type Tab = (typeof NAV)[number]["items"][number]["id"];
const TABS = NAV.flatMap((g) => g.items.map((i) => i.id)) as Tab[];
/** Enlaces antiguos. */
const ALIASES: Record<string, Tab> = { resumen: "inicio", metricas: "analiticas" };

type Session = { state: "loading" } | { state: "out" } | { state: "denied"; user: User } | { state: "in"; user: User };

function tabFromHash(): Tab {
  const h = window.location.hash.slice(1);
  return ALIASES[h] ?? (TABS.includes(h as Tab) ? (h as Tab) : "inicio");
}

export function AdminApp() {
  const [session, setSession] = useState<Session>({ state: "loading" });
  const [tab, setTab] = useState<Tab>(tabFromHash);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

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
    const onHash = () => {
      setTab(tabFromHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const openUser = useCallback((uid: string) => setSelected(uid), []);

  const signIn = async () => {
    setError(null);
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (e) {
      setError(errorText(e));
    }
  };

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
    <AdminProvider openUser={openUser}>
      <div className="adm adm-shell">
        <Side tab={tab} email={session.user.email ?? ""} />
        <main className="adm-main">
          {tab === "inicio" && <Home />}
          {tab === "usuarios" && <Users />}
          {tab === "actividad" && <Activity />}
          {tab === "monetizacion" && <Monetization />}
          {tab === "finanzas" && <Finance />}
          {tab === "analiticas" && <Analytics />}
          {tab === "avisos" && <Alerts />}
          {tab === "opiniones" && <Feedback />}
          {tab === "newsletter" && <Newsletter />}
          {tab === "registro" && <AuditLog />}
        </main>
      </div>
      {selected && <UserDetail uid={selected} onClose={() => setSelected(null)} onChanged={reloadAll} />}
    </AdminProvider>
  );
}

function Side({ tab, email }: { tab: Tab; email: string }) {
  const { unread } = useAdmin();
  return (
    <aside className="adm-side">
      <div className="adm-brand">
        <Logo size={26} />
        <span>Mistique</span>
        <span className="tag tag--moon">Admin</span>
      </div>
      <nav className="adm-nav" aria-label="Secciones">
        {NAV.map((g) => (
          <div key={g.group ?? "main"} className="adm-nav__group">
            {g.group && <p className="adm-nav__title">{g.group}</p>}
            {g.items.map((t) => (
              <a key={t.id} href={`#${t.id}`} aria-current={tab === t.id ? "page" : undefined}>
                <span>{t.label}</span>
                {t.id === "avisos" && unread > 0 && (
                  <span className="adm-badge" aria-label={`${unread} sin leer`}>
                    {unread > 99 ? "99+" : unread}
                  </span>
                )}
              </a>
            ))}
          </div>
        ))}
      </nav>
      <div className="adm-side__user">
        <span className="adm-mute adm-small" title={email}>
          {email}
        </span>
        <button className="btn btn--ghost btn--sm" onClick={() => signOut(auth)}>
          Salir
        </button>
      </div>
    </aside>
  );
}
