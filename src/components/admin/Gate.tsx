import { Logo } from "@/components/Logo";

/** Tarjeta centrada del panel (inicio de sesión, avisos). Sin Firebase: se puede usar antes de cargarlo. */
export function Gate({ children }: { children: React.ReactNode }) {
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
