import { supabaseAdmin } from "@/lib/supabase-admin";
import { formatarNumero } from "@/lib/formatters";
import {
  ShoppingCart,
  Package,
  HeartHandshake,
  Users,
  Building,
  Handshake,
  ScrollText,
  AreaChart,
} from "lucide-react";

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
    const { data: ultimosPedidos, error: pedidosError } = await supabaseAdmin
        .from('pedidos')
        .select('id, created_at, valor_total, pessoas(nome)')
        .order('created_at', { ascending: false })
        .limit(3);

    const { data: novosMembros, error: membrosError } = await supabaseAdmin
        .from('clube_membros')
        .select('id, created_at, pessoas(nome)')
        .order('created_at', { ascending: false })
        .limit(3);

    if (pedidosError) console.error("Erro ao buscar pedidos:", pedidosError.message);
    if (membrosError) console.error("Erro ao buscar membros:", membrosError.message);

    const pedidosFormatados: Atividade[] = (ultimosPedidos || []).map(p => ({
        id: `pedido-${p.id}`,
        tipo: 'pedido',
        titulo: `${(p.pessoas as any)?.nome || 'Cliente anônimo'} fez um pedido`,
        descricao: `Valor: R$ ${p.valor_total.toFixed(2).replace('.',',')}`,
        data: p.created_at,
    }));

    const membrosFormatados: Atividade[] = (novosMembros || []).map(m => ({
        id: `membro-${m.id}`,
        tipo: 'membro',
        titulo: `${(m.pessoas as any)?.nome || 'Novo membro'} entrou para o clube`,
        descricao: 'Nova assinatura',
        data: m.created_at,
    }));
    
    return [...pedidosFormatados, ...membrosFormatados]
        .sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime())
        .slice(0, 5);
}


export default async function PainelPage() {
  const { pedidosCount, produtosCount, membrosCount, voluntariosCount } = await getResumoGeral();
  const atividades = await getAtividadeRecente();

  const quickLinks = [
    { href: "/admin/pedidos", title: "Gerenciar Pedidos", description: "Acompanhe e atualize o status das vendas.", icon: ShoppingCart },
    { href: "/admin/produtos", title: "Gerenciar Produtos", description: "Edite, adicione ou remova itens da loja.", icon: Package },
    { href: "/admin/clube/membros", title: "Gerenciar Membros", description: "Consulte os membros ativos do clube.", icon: HeartHandshake },
    { href: "/admin/voluntarios", title: "Gerenciar Voluntários", description: "Aprove e visualize os voluntários.", icon: Users },
    { href: "/admin/parcerias", title: "Gerenciar Empresas", description: "Consulte as empresas parceiras.", icon: Building },
    { href: "/admin/solicitacoes", title: "Solicitações de Apoio", description: "Visualize os pedidos de apoio.", icon: Handshake },
  ];

  return (
    // Removido container principal, pois já existe no layout.tsx
    <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Coluna Principal */}
      <div className="lg:col-span-2 space-y-8">
        {/* Resumo Geral */}
        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">Resumo Geral</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <PainelCard icon={ShoppingCart} title="Total de Pedidos" valor={formatarNumero(pedidosCount)} />
            <PainelCard icon={Package} title="Produtos Cadastrados" valor={formatarNumero(produtosCount)} />
            <PainelCard icon={HeartHandshake} title="Membros Ativos" valor={formatarNumero(membrosCount)} />
            <PainelCard icon={Users} title="Voluntários" valor={formatarNumero(voluntariosCount)} />
          </div>
        </section>

        {/* Gráfico (Placeholder) */}
          <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">Novos Membros (Últimos 7 dias)</h2>
          <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100">
             <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 text-gray-500">
                <AreaChart size={32} />
                <p className="ml-4 font-medium">Área reservada para o gráfico de atividades</p>
             </div>
          </div>
        </section>


        {/* Atividade Recente */}
        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">Atividade Recente</h2>
          <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100">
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
      <aside className="lg:col-span-1 space-y-8">
        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">Acesso Rápido</h2>
          <div className="space-y-4">
            {quickLinks.map((link) => (
              <QuickLinkCard key={link.href} href={link.href} icon={link.icon} title={link.title} description={link.description} />
            ))}
          </div>
        </section>
        {/* Futuramente, o contador de acessos pode vir aqui, se desejado */}
      </aside>
    </main>
  );
}
