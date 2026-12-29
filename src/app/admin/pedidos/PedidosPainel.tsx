"use client";

import { useState, useMemo } from "react";
import { PainelCard } from "@/components/admin/PainelCard";
import { PedidoDesktopRow } from "./PedidoDesktopRow";
import { PedidoMobileCard } from "./PedidoMobileCard";
import { FileText, CheckCircle, Clock, Search } from "lucide-react";

interface PedidosPainelProps {
  pedidosIniciais: Pedido[];
  erroInicial: string | null;
}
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
  payment_id: string | null; // Renomeado de mercado_pago_payment_id para consistência
};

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

  const totalPedidos = pedidosIniciais.length;
  const pagos = pedidosIniciais.filter(p => ["pago", "approved", "ativo"].includes((p.status || "").toLowerCase())).length;
  const pendentes = totalPedidos - pagos;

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
        <PainelCard icone={<CheckCircle />} titulo="Pagos" valor={pagos} tema="green" />
        <PainelCard icone={<Clock />} titulo="Pendentes/Outros" valor={pendentes} tema="yellow" />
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
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-100 text-left">
                    <th className="p-4 font-black text-gray-600">CLIENTE</th>
                    <th className="p-4 font-black text-gray-600">PRODUTO</th>
                    <th className="p-4 font-black text-gray-600">VALOR</th>
                    <th className="p-4 font-black text-gray-600">STATUS</th>
                    <th className="p-4 font-black text-gray-600">DATA / ID</th>
                  </tr>
                </thead>
                <tbody>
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
