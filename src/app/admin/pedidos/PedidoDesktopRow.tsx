// Adicione esta linha no topo do arquivo
import { formatarMoeda, formatarDataHora } from "@/lib/formatters";
import { StatusBadge } from "@/components/admin/StatusBadge";
import Link from "next/link";
import { type Pedido } from "./PedidosPainel";

interface PedidoRowProps {
  pedido: Pedido;
}

export function PedidoDesktopRow({ pedido }: PedidoRowProps) {
  return (
    <tr className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50">
      {/* ... o resto do código da linha ... */}
      <td className="p-4 font-bold text-green-700">{formatarMoeda(pedido.total_pedido)}</td>
      {/* ... */}
    </tr>
  );
}
