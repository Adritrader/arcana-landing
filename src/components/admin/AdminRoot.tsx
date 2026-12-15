"use client";

import dynamic from "next/dynamic";
import { firebaseConfigured } from "@/lib/firebaseConfig";
import { Gate } from "./Gate";

/** Firebase solo en el navegador: no se ejecuta durante el export estático. */
const AdminApp = dynamic(() => import("./AdminApp").then((m) => m.AdminApp), {
  ssr: false,
  loading: () => <p className="adm-center adm-mute">Cargando…</p>,
});

/**
 * Sin configuración no se carga el panel: `lib/firebase.ts` llama a `getAuth()` al importarse y, sin clave,
 * lanza `auth/invalid-api-key` y tira la página entera.
 */
export function AdminRoot() {
  if (!firebaseConfigured) {
    return (
      <Gate>
        <p>
          Falta la configuración de Firebase: las variables <code>NEXT_PUBLIC_FIREBASE_*</code> no estaban al compilar.
        </p>
        <p className="adm-small adm-mute">
          En local van en <code>.env.local</code>. En producción, en Vercel → Settings → Environment Variables (entorno
          Production) y después hay que volver a desplegar: se incrustan al compilar.
        </p>
      </Gate>
    );
  }
  return <AdminApp />;
}
