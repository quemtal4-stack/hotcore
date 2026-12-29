// Em: src/app/admin/pedidos/PedidoMobileCard.tsx
import Link from "next/link";
import { type Pedido } from "./page";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { formatarMoeda, formatarDataHora } from "@/lib/formatters";

interface PedidoCardProps {
  pedido: Pedido;
}

export function PedidoMobileCard({ pedido }: PedidoCardProps) {
  return (
    <article className="rounded-2xl border border-gray-100 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-black text-gray-950">{pedido.nome_comprador || "Sem nome"}</h3>
          <p className="text-sm text-gray-600">{pedido.email_comprador || "—"}</p>
        </div>
        <StatusBadge status={pedido.status} />
      </div>

      <div className="mt-4 border-t border-gray-100 pt-4">
        <p className="text-sm font-bold text-gray-700">{pedido.produto || "Produto não especificado"}</p>
        <p className="mt-1 text-lg font-black text-green-700">
          {formatarMoeda(pedido.total_pedido)}
        </p>
      </div>

      <div className="mt-3 space-y-1 text-xs text-gray-500">
        <p>
          <span className="font-bold">Data:</span> {formatarDataHora(pedido.created_at)}
        </p>
        <p>
          <span className="font-bold">ID:</span> {pedido.external_reference || "N/A"}
        </p>
        {pedido.payment_id && (
          <p>
            <span className="font-bold">Pagamento: </span>
            <Link
              href={`https://www.mercadopago.com.br/payments/${pedido.payment_id}/detail`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-blue-600 hover:underline"
            >
              Ver no Mercado Pago
            </Link>
          </p>
        )}
      </div>
    </article>
  );
}
