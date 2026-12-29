// Em: src/app/admin/pedidos/page.tsx (Refatorado)
import { verificarAdmin } from "@/app/admin/lib/auth";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { PedidosPainel } from "./PedidosPainel";

export const dynamic = "force-dynamic";

// O tipo de dado é exportado para ser usado pelos componentes filhos
export type Pedido = {
  id: string;
  external_reference: string | null;
  status: string | null;
  produto: string | null;
  nome_comprador: string | null;
  email_comprador: string | null;
  total_pedido: number | null;
  created_at: string | null;
  updated_at: string | null;
  payment_id: string | null;
};

// A lógica de fetch foi mantida aqui, no Server Component.
async function buscarPedidos(): Promise<{ pedidos: Pedido[]; error: string | null }> {
  const { data, error } = await supabaseAdmin
    .from("pedidos")
    .select(
      "id, external_reference, status, produto, nome_comprador, email_comprador, total_pedido, created_at, updated_at, payment_id"
    )
    .order("created_at", { ascending: false })
    .limit(300); // Aumentei o limite como exemplo

  if (error) {
    console.error("Erro ao buscar pedidos no admin:", error.message);
    return { pedidos: [], error: error.message };
  }

  return { pedidos: (data as Pedido[]) || [], error: null };
}

export default async function AdminPedidosPage() {
  const usuario = await verificarAdmin("/admin/pedidos");
  const { pedidos, error } = await buscarPedidos();

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <AdminHeader
          titulo="Histórico de Pedidos"
          subtitulo="Acompanhe os pedidos, status de pagamento e informações dos compradores."
          usuario={usuario}
        />
        
        {/* Delegamos toda a UI para o Client Component, passando os dados iniciais */}
        <PedidosPainel pedidosIniciais={pedidos} erroInicial={error} />
      </div>
    </div>
  );
}
