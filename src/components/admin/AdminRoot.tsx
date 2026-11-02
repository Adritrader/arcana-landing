"use client";

import dynamic from "next/dynamic";

/** Firebase solo en el navegador: no se ejecuta durante el export estático. */
const AdminApp = dynamic(() => import("./AdminApp").then((m) => m.AdminApp), {
  ssr: false,
  loading: () => <p className="adm-center adm-mute">Cargando…</p>,
});

export function AdminRoot() {
  return <AdminApp />;
}
