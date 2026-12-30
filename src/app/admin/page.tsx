// Em: src/app/admin/page.tsx (Refatorado)
import { redirect } from "next/navigation";

// Este componente agora é mais simples. A verificação de admin já foi feita
// pelo `src/app/admin/layout.tsx` que envolve esta página.
// Sua única responsabilidade aqui é redirecionar o usuário para o painel principal,
// assumindo que ele já foi autenticado pelo layout.
export default function AdminPage() {
  redirect("/admin/painel");
}
