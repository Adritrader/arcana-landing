import { AdminRoot } from "@/components/admin/AdminRoot";

/**
 * Panel de administración. Es una página estática vacía: todo se carga en el
 * navegador tras iniciar sesión con una cuenta con el claim `admin` (ver README).
 */
export default function AdminPage() {
  return <AdminRoot />;
}
