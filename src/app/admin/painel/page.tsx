// Em: src/app/admin/painel/page.tsx

import { supabaseAdmin } from "@/lib/supabase-admin";
import { formatarMoeda, formatarNumero } from "@/lib/formatters";
import { ShoppingCart, Package, HeartHandshake, Users, Link as LinkIcon, Building, Handshake, ScrollText, AreaChart } from "lucide-react";

import { PainelCard } from "@/components/admin/PainelCard";
import { QuickLinkCard } from "@/components/admin/QuickLinkCard";
import { AtividadeRecenteItem, type Atividade } from "@/components/admin/AtividadeRecenteItem";

async function getResumoGeral() {
  const { count: pedidosCount } = await supabaseAdmin.from("pedidos").select("*", { count: "exact", head: true });
  const { count: produtosCount } = await supabaseAdmin.from("produtos").select("*", { count: "exact", head: true });
  const { count: membrosCount } = await supabaseAdmin.from("clube_membros").select("*", { count: "exact", head: true }).eq("status", "active");
  const { count: voluntariosCount } = await supabaseAdmin.from("voluntarios").select("*", { count: "exact", head: true });
  
  return { pedidosCount, produtosCount, membrosCount, voluntariosCount };
}

async function getAtividadeRecente(): Promise<Atividade[]> {
    const { data: ultimosPedidos } = await supabaseAdmin
        .from('pedidos')
        .select('id, created_at, valor_total, pessoas(nome)')
        .order('created_at', { ascending: false })
        .limit(3);

    const { data: novosMembros } = await supabaseAdmin
        .from('clube_membros')
        .select('id, created_at, pessoas(nome)')
        .order('created_at', { ascending: false })
        .limit(3);

    const pedidosFormatados: Atividade[] = (ultimosPedidos || []).map(p => ({
        id: `pedido-${p.id}`,
        tipo: 'pedido',
        titulo: `${(Array.isArray(p.pessoas) ? p.pessoas[0] : p.pessoas)?.nome || 'Cliente anônimo'} fez um pedido`,
        descricao: `Valor: ${formatarMoeda(p.valor_total)}`,
        data: p.created_at,
    }));

    const membrosFormatados: Atividade[] = (novosMembros || []).map(m => ({
        id: `membro-${m.id}`,
        tipo: 'membro',
        titulo: `${(Array.isArray(m.pessoas) ? m.pessoas[0] : m.pessoas)?.nome || 'Novo membro'} entrou para o clube`,
        descricao: 'Nova assinatura',
        data: m.created_at,
    }));
    
    // Une, ordena por data e pega os 5 mais recentes
    return [...pedidosFormatados, ...membrosFormatados]
        .sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime())
        .slice(0, 5);
}


export default async function PainelPage() {
  const { pedidosCount, produtosCount, membrosCount, voluntariosCount } = await getResumoGeral();
  const atividades = await getAtividadeRecente();

  const quickLinks = [
    { href: "/admin/pedidos", titulo: "Gerenciar Pedidos", descricao: "Acompanhe e atualize o status das vendas.", icone: ShoppingCart },
    { href: "/admin/produtos", titulo: "Gerenciar Produtos", descricao: "Edite, adicione ou remova itens da loja.", icone: Package },
    { href: "/admin/clube/membros", titulo: "Gerenciar Membros", descricao: "Consulte os membros ativos do clube.", icone: HeartHandshake },
    { href: "/admin/voluntarios", titulo: "Gerenciar Voluntários", descricao: "Aprove e visualize os voluntários.", icone: Users },
    { href: "/admin/parcerias", titulo: "Gerenciar Empresas", descricao: "Consulte as empresas parceiras.", icone: Building },
    { href: "/admin/solicitacoes", titulo: "Solicitações de Apoio", descricao: "Visualize os pedidos de apoio.", icone: Handshake },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl p-6">
      <h1 className="text-3xl font-black text-gray-900">Painel de Controle</h1>
      <p className="mt-2 text-lg text-gray-600">
        Visão geral dos dados e atividades da Hot Dogueres.
      </p>

      <main className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Coluna Principal */}
        <div className="space-y-8 lg:col-span-2">
          {/* Resumo Geral */}
          <section>
            <h2 className="text-xl font-bold text-gray-800">Resumo Geral</h2>
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4">
              <PainelCard icone={ShoppingCart} titulo="Pedidos" valor={formatarNumero(pedidosCount)} tema="blue" />
              <PainelCard icone={Package} titulo="Produtos" valor={formatarNumero(produtosCount)} tema="orange" />
              <PainelCard icone={HeartHandshake} titulo="Membros Ativos" valor={formatarNumero(membrosCount)} tema="green" />
              <PainelCard icone={Users} titulo="Voluntários" valor={formatarNumero(voluntariosCount)} tema="purple" />
            </div>
          </section>

          {/* Gráfico (Placeholder) */}
           <section>
            <h2 className="text-xl font-bold text-gray-800">Novos Membros (Últimos 30 dias)</h2>
             <div className="mt-4 flex h-64 items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50 text-gray-500">
                <AreaChart size={32} />
                <p className="ml-4 font-medium">Área reservada para o gráfico de atividades</p>
             </div>
          </section>


          {/* Atividade Recente */}
          <section>
            <h2 className="text-xl font-bold text-gray-800">Atividade Recente</h2>
            <div className="mt-4 rounded-2xl bg-white p-6 shadow-sm">
                {atividades.length > 0 ? (
                    <ul className="space-y-4">
                        {atividades.map((item) => (
                            <AtividadeRecenteItem key={item.id} item={item} />
                        ))}
                    </ul>
                ) : (
                    <div className="flex flex-col items-center justify-center py-10 text-center">
                        <ScrollText size={32} className="text-gray-400"/>
                        <p className="mt-4 font-medium text-gray-600">Nenhuma atividade recente encontrada.</p>
                        <p className="text-sm text-gray-500">Novos pedidos e assinaturas aparecerão aqui.</p>
                    </div>
                )}
            </div>
          </section>
        </div>

        {/* Barra Lateral */}
        <aside className="space-y-8 lg:col-span-1">
          <section>
            <h2 className="text-xl font-bold text-gray-800">Acesso Rápido</h2>
            <div className="mt-4 space-y-4">
              {quickLinks.map((link) => (
                <QuickLinkCard key={link.href} {...link} />
              ))}
            </div>
          </section>
        </aside>
      </main>
    </div>
  );
}
