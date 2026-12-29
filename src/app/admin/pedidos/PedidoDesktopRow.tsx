// Em: src/app/admin/pedidos/PedidoDesktopRow.tsx
import Link from "next/link";
import { type Pedido } from "./page"; // Importa o tipo da página do servidor
import { StatusBadge } from "@/components/admin/StatusBadge";
import { formatarMoeda, formatarDataHora } from "@/lib/formatters";

interface PedidoRowProps {
  pedido: Pedido;
}

export function PedidoDesktopRow({ pedido }: PedidoRowProps) {
  return (
    <tr className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50">
      <td className="p-4 align-top">
        <p className="font-bold text-gray-900">{pedido.nome_comprador || "—"}</p>
        <p className="text-xs text-gray-600">{pedido.email_comprador || "—"}</p>
      </td>
      <td className="p-4 align-top">
        <p className="font-black text-gray-800">{pedido.produto || "Não especificado"}</p>
        <p className="text-xs font-bold text-gray-500">
          ID: ...{pedido.external_reference?.slice(-6)}
        </p>
      </td>
      <td className="p-4 align-top font-bold text-green-700">{formatarMoeda(pedido.total_pedido)}</td>
      <td className="p-4 align-top">
        <StatusBadge status={pedido.status} />
      </td>
      <td className="p-4 align-top text-xs text-gray-600">
        <p>{formatarDataHora(pedido.created_at)}</p>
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
        ) : <span className="font-bold">Sem ID</span>}
      </td>
    </tr>
  );
}
