// Em: src/app/admin/pedidos/PedidosPainel.tsx
"use client";

import { useState, useMemo } from "react";
import { type Pedido } from "./page";
import { PedidoDesktopRow } from "./PedidoDesktopRow";
import { PedidoMobileCard } from "./PedidoMobileCard";
import { PainelCard } from "@/components/admin/PainelCard";
import { formatarMoeda } from "@/lib/formatters";
import { Search, ShoppingCart, DollarSign, CheckCircle } from "lucide-react";

interface PedidosPainelProps {
  pedidosIniciais: Pedido[];
  erroInicial: string | null;
}

export function PedidosPainel({ pedidosIniciais, erroInicial }: PedidosPainelProps) {
  const [busca, setBusca] = useState("");

  const pedidosFiltrados = useMemo(() => {
    const termo = busca.toLowerCase();
    if (!termo) return pedidosIniciais;

    return pedidosIniciais.filter((p) =>
      p.nome_comprador?.toLowerCase().includes(termo) ||
      p.email_comprador?.toLowerCase().includes(termo) ||
      p.produto?.toLowerCase().includes(termo) ||
      p.status?.toLowerCase().includes(termo) ||
      p.external_reference?.toLowerCase().includes(termo)
    );
  }, [busca, pedidosIniciais]);

  const totalPedidos = pedidosIniciais.length;
  const totalArrecadado = useMemo(() => 
    pedidosIniciais
      .filter(p => p.status === 'pago' || p.status === 'approved')
      .reduce((acc, p) => acc + (p.total_pedido || 0), 0),
    [pedidosIniciais]
  );
  const aprovados = useMemo(() => 
    pedidosIniciais.filter(p => p.status === 'pago' || p.status === 'approved').length,
    [pedidosIniciais]
  );

  return (
    <>
      <section className="grid gap-4 md:grid-cols-3">
        <PainelCard icone={<ShoppingCart />} titulo="Total de Pedidos" valor={totalPedidos} tema="blue" />
        <PainelCard icone={<DollarSign />} titulo="Receita (Aprovados)" valor={formatarMoeda(totalArrecadado)} tema="green" />
        <PainelCard icone={<CheckCircle />} titulo="Pagamentos Aprovados" valor={aprovados} tema="yellow" />
      </section>

      <section className="rounded-[2rem] bg-white p-6 shadow-xl md:p-8">
        {erroInicial && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-800">
            Erro ao carregar pedidos: {erroInicial}
          </div>
        )}

        <div className="mb-6">
            <label className="mb-2 block text-sm font-black text-gray-700">Buscar Pedido</label>
            <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                    type="text"
                    placeholder="Nome, e-mail, produto, status ou ID..."
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                    className="w-full rounded-full border-2 border-gray-200 py-3 pl-12 pr-4 text-sm font-bold text-gray-900 focus:border-red-500 focus:outline-none"
                />
            </div>
        </div>

        {/* Tabela Desktop */}
        <div className="hidden overflow-x-auto rounded-2xl border border-gray-100 md:block">
          <table className="w-full min-w-[800px] border-collapse text-sm">
            <thead className="sticky top-0 z-10 bg-gray-950 text-left text-white">
              <tr className="[&>th]:p-4 [&>th]:font-black">
                <th>Comprador</th>
                <th>Produto</th>
                <th>Total</th>
                <th>Status</th>
                <th>Data & Pagamento</th>
              </tr>
            </thead>
            <tbody>
              {pedidosFiltrados.map((pedido) => (
                <PedidoDesktopRow key={pedido.id} pedido={pedido} />
              ))}
            </tbody>
          </table>
        </div>

        {/* Cards Mobile */}
        <div className="grid gap-4 md:hidden">
          {pedidosFiltrados.map((pedido) => (
            <PedidoMobileCard key={pedido.id} pedido={pedido} />
          ))}
        </div>

        {pedidosFiltrados.length === 0 && !erroInicial && (
          <p className="mt-6 text-center font-bold text-gray-500">
            Nenhum pedido encontrado com os critérios atuais.
          </p>
        )}
      </section>
    </>
  );
}
