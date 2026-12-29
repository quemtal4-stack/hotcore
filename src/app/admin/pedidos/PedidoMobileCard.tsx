// Adicione esta linha no topo do arquivo
import { formatarMoeda, formatarDataHora } from "@/lib/formatters";
import { StatusBadge } from "@/components/admin/StatusBadge";
import Link from "next/link";
import { type Pedido } from "./PedidosPainel";

interface PedidoCardProps {
  pedido: Pedido;
}

export function PedidoMobileCard({ pedido }: PedidoCardProps) {
  return (
    <article className="rounded-2xl border border-gray-100 bg-white p-5">
        {/* ... o resto do código do card ... */}
        <p className="mt-1 text-lg font-black text-green-700">
          {formatarMoeda(pedido.total_pedido)}
        </p>
        {/* ... */}
    </article>
  );
}
