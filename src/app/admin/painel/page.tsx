// Em: src/app/admin/painel/page.tsx (Refatorado v2)
import { supabaseAdmin } from "@/lib/supabase-admin";
import { PainelCard } from "@/components/admin/PainelCard";
import { QuickLinkCard } from "@/components/admin/QuickLinkCard";
import { AtividadeRecenteItem, type Atividade } from "@/components/admin/AtividadeRecenteItem";
import { formatarMoeda } from "@/lib/formatters";

import {
  Users,
  Package,
  HeartHandshake,
  Ticket,
  ShoppingCart,
  PlusCircle,
  Tv,
  Users2,
} from "lucide-react";

// Função para buscar os totais para os cards de resumo
async function getPainelStats() {
  const { count: pedidos } = await supabaseAdmin.from("pedidos").select("*", { count: "exact", head: true });
  const { count: produtos } = await supabaseAdmin.from("produtos").select("*", { count: "exact", head: true });
  const { count: membros } = await supabaseAdmin.from("clube_membros").select("*", { count: "exact", head: true }).eq("status", "ativo");
  const { count: voluntarios } = await supabaseAdmin.from("voluntarios").select("*", { count: "exact", head: true });

  return { pedidos, produtos, membros, voluntarios };
}

// Função para buscar a atividade recente
async function getAtividadeRecente(): Promise<Atividade[]> {
  const [pedidosRes, membrosRes] = await Promise.all([
    supabaseAdmin
      .from("pedidos")
      .select("id, created_at, valor_total, pessoas(nome)")
      .order("created_at", { ascending: false })
      .limit(5),
    supabaseAdmin
      .from("clube_membros")
      .select("id, created_at, plano, pessoas(nome)")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const atividadesPedidos: Atividade[] = (pedidosRes.data || []).map((p) => ({
    id: `p-${p.id}`,
    tipo: "pedido",
    titulo: `Novo pedido de ${p.pessoas?.nome || "Cliente"}`,
    descricao: `Valor: ${formatarMoeda(p.valor_total || 0)}`,
    data: p.created_at,
  }));

  const atividadesMembros: Atividade[] = (membrosRes.data || []).map((m) => ({
    id: `m-${m.id}`,
    tipo: "membro",
    titulo: `${m.pessoas?.nome || "Novo membro"} entrou para o clube`,
    descricao: `Plano: ${m.plano}`,
    data: m.created_at,
  }));

  // Junta, ordena e pega os 5 mais recentes no geral
  return [...atividadesPedidos, ...atividadesMembros]
    .sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime())
    .slice(0, 5);
}

export default async function AdminPainelPage() {
  // A busca de dados agora é mais organizada
  const { pedidos, produtos, membros, voluntarios } = await getPainelStats();
  const atividades = await getAtividadeRecente();

  return (
    <div className="space-y-8">
      {/* Seção 1: Resumo de Métricas */}
      <section>
        <h2 className="text-xl font-black text-gray-800 mb-4">Resumo Geral</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <PainelCard icone={<ShoppingCart />} titulo="Pedidos" valor={pedidos ?? 0} tema="blue" />
          <PainelCard icone={<Package />} titulo="Produtos" valor={produtos ?? 0} tema="orange" />
          <PainelCard icone={<HeartHandshake />} titulo="Membros Ativos" valor={membros ?? 0} tema="green" />
          <PainelCard icone={<Users />} titulo="Voluntários" valor={voluntarios ?? 0} tema="purple" />
        </div>
      </section>

      {/* Seção 2: Acesso Rápido */}
      <section>
        <h2 className="text-xl font-black text-gray-800 mb-4">Acesso Rápido</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <QuickLinkCard href="/admin/pedidos" icone={<ShoppingCart />} titulo="Gerenciar Pedidos" descricao="Visualize e atualize o status dos pedidos." />
          <QuickLinkCard href="/admin/produtos" icone={<PlusCircle />} titulo="Gerenciar Produtos" descricao="Adicione ou edite produtos da loja." />
          <QuickLinkCard href="/admin/clube/membros" icone={<Users2 />} titulo="Ver Membros" descricao="Consulte os assinantes do clube." />
          <QuickLinkCard href="/admin/lives" icone={<Tv />} titulo="Administrar Lives" descricao="Crie e gerencie as transmissões ao vivo." />
        </div>
      </section>
      
      {/* Seção 3: Atividade Recente */}
      <section>
        <h2 className="text-xl font-black text-gray-800 mb-4">Atividade Recente</h2>
        <div className="rounded-[2rem] bg-white p-6 shadow-xl">
          {atividades.length > 0 ? (
            <ul className="space-y-4">
              {atividades.map((item) => (
                <AtividadeRecenteItem key={item.id} item={item} />
              ))}
            </ul>
          ) : (
            <p className="text-center text-sm font-bold text-gray-500">Nenhuma atividade recente encontrada.</p>
          )}
        </div>
      </section>
    </div>
  );
}
