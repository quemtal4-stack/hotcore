// Em: src/app/admin/pedidos/PedidoMobileCard.tsx
import Link from "next/link";
import { type Pedido } from "./page"; // Importa o tipo da página do servidor
import { StatusBadge } from "@/components/admin/StatusBadge";
import { formatarMoeda, formatarDataHora } from "@/lib/formatters";

interface PedidoCardProps {
  pedido: Pedido;
}

export function PedidoMobileCard({ pedido }: PedidoCardProps) {
  return (
    <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <p className="font-bold text-gray-900">{pedido.nome_comprador || "—"}</p>
        <StatusBadge status={pedido.status} />
      </div>
      <p className="text-xs text-gray-600">{pedido.email_comprador || "—"}</p>
      
      <p className="mt-4 font-black text-gray-800">{pedido.produto || "Não especificado"}</p>
      
      <p className="mt-1 text-lg font-black text-green-700">
        {formatarMoeda(pedido.total_pedido)}
      </p>

      <div className="mt-4 border-t border-gray-100 pt-3 text-xs">
        <p className="text-gray-600">{formatarDataHora(pedido.created_at)}</p>
        <div className="flex items-center justify-between">
          <p className="font-bold text-gray-500">
            ID: ...{pedido.external_reference?.slice(-6)}
          </p>
          {pedido.payment_id ? (
            <Link
              href={`https://www.mercadopago.com.br/payments/${pedido.payment_id}/detail`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-blue-600 hover:underline"
              title={pedido.payment_id}
            >
              Ver no MP
            </Link>
          ) : <span className="font-bold text-gray-500">Sem ID</span>}
        </div>
      </div>
    </article>
  );
}
