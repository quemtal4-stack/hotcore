"use client";

import { useState, useMemo } from "react";
import { type Pedido } from "./page"; // Importa da fonte de verdade: a página do servidor
import { PainelCard } from "@/components/admin/PainelCard";
import { PedidoDesktopRow } from "./PedidoDesktopRow";
import { PedidoMobileCard } from "./PedidoMobileCard";
import { formatarMoeda } from "@/lib/formatters";
import { DollarSign, FileText, CheckCircle, Search } from "lucide-react";

interface PedidosPainelProps {
  pedidosIniciais: Pedido[];
  erroInicial: string | null;
}

export function PedidosPainel({ pedidosIniciais, erroInicial }: PedidosPainelProps) {
  const [busca, setBusca] = useState("");

  const pedidosFiltrados = useMemo(() => {
    const termo = busca.toLowerCase().trim();
    if (!termo) return pedidosIniciais;
    return pedidosIniciais.filter(p =>
      p.nome_comprador?.toLowerCase().includes(termo) ||
      p.email_comprador?.toLowerCase().includes(termo) ||
      p.produto?.toLowerCase().includes(termo) ||
      String(p.payment_id).includes(termo) ||
      p.external_reference?.includes(termo)
    );
  }, [busca, pedidosIniciais]);

  const { totalPedidos, pagamentosAprovados, receitaAprovada } = useMemo(() => {
    const aprovados = pedidosIniciais.filter(p => ["pago", "approved", "ativo"].includes((p.status || "").toLowerCase()));
    
    return {
      totalPedidos: pedidosIniciais.length,
      pagamentosAprovados: aprovados.length,
      receitaAprovada: aprovados.reduce((acc, p) => acc + (p.total_pedido || 0), 0)
    };
  }, [pedidosIniciais]);

  if (erroInicial) {
    return (
       <section className="rounded-3xl border-4 border-red-200 bg-red-50 p-8 text-center">
        <h2 className="text-2xl font-black text-red-800">Erro ao carregar pedidos</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm font-bold text-red-700">{erroInicial}</p>
      </section>
    );
  }

  return (
    <>
      <section className="grid gap-4 md:grid-cols-3">
        <PainelCard icone={<FileText />} titulo="Total de Pedidos" valor={totalPedidos} tema="blue" />
        <PainelCard icone={<CheckCircle />} titulo="Pagamentos Aprovados" valor={pagamentosAprovados} tema="green" />
        <PainelCard icone={<DollarSign />} titulo="Receita (Aprovados)" valor={formatarMoeda(receitaAprovada)} tema="yellow" />
      </section>
      
      <section className="rounded-[2rem] bg-white p-6 shadow-xl md:p-8">
        <div className="mb-6">
          <label htmlFor="busca-pedido" className="mb-2 block text-sm font-black text-gray-700">Buscar Pedido</label>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              id="busca-pedido"
              type="text"
              placeholder="Nome, e-mail, produto, ID..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="w-full rounded-full border-2 border-gray-200 py-3 pl-12 pr-4 text-sm font-bold text-gray-900 focus:border-red-500 focus:outline-none"
            />
          </div>
        </div>

        {pedidosIniciais.length === 0 ? (
          <div className="py-10 text-center">
            <h3 className="text-lg font-black text-gray-800">Nenhum pedido encontrado</h3>
            <p className="mt-2 text-sm text-gray-600">Assim que uma compra for realizada, ela aparecerá aqui.</p>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto rounded-2xl border border-gray-200 md:block">
              <table className="w-full border-collapse text-sm">
                <thead className="sticky top-0 bg-gray-950 text-white">
                  <tr>
                    <th className="p-4 font-black">CLIENTE</th>
                    <th className="p-4 font-black">PRODUTO / ID</th>
                    <th className="p-4 font-black">VALOR</th>
                    <th className="p-4 font-black">STATUS</th>
                    <th className="p-4 font-black">DATA / PAGAMENTO</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {pedidosFiltrados.map(pedido => <PedidoDesktopRow key={pedido.id} pedido={pedido} />)}
                </tbody>
              </table>
            </div>
            <div className="grid gap-4 md:hidden">
              {pedidosFiltrados.map(pedido => <PedidoMobileCard key={pedido.id} pedido={pedido} />)}
            </div>

            {pedidosFiltrados.length === 0 && (
              <p className="mt-6 text-center font-bold text-gray-500">Nenhum pedido encontrado para a sua busca.</p>
            )}
          </>
        )}
      </section>
    </>
  );
}
