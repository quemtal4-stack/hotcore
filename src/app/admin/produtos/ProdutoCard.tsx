// Em: src/app/admin/produtos/ProdutoCard.tsx

import { StatusBadge } from "@/components/admin/StatusBadge";
import { Produto } from "@/types/produtos";

interface ProdutoCardProps {
  produto: Produto;
}

// Mapeamento de tipos para cores dos badges (opcional, mas melhora a UI)
const tipoCores: { [key: string]: string } = {
    "Loja Solidária": "bg-red-100 text-red-700",
    "Livro / Produto Solidário": "bg-blue-100 text-blue-700",
    "Área do Colecionador": "bg-indigo-100 text-indigo-700",
    "Doação Solidária": "bg-emerald-100 text-emerald-700",
    "Doação Animal": "bg-amber-100 text-amber-700",
    "Assinatura": "bg-purple-100 text-purple-700",
    "Assinatura Empresarial": "bg-sky-100 text-sky-700",
    "Campanha Permanente": "bg-pink-100 text-pink-700",
  };

export function ProdutoCard({ produto }: ProdutoCardProps) {
  const corTipo = tipoCores[produto.tipo] || "bg-gray-100 text-gray-700";
  
  return (
    <article className="flex flex-col rounded-3xl bg-white p-6 shadow-lg transition-shadow hover:shadow-xl">
      <div className="flex flex-wrap items-center gap-2">
        <p className={`rounded-full px-3 py-1 text-xs font-black ${corTipo}`}>
          {produto.tipo}
        </p>
        <p className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-black text-yellow-900">
          {produto.destaque}
        </p>
      </div>

      <h2 className="mt-4 text-xl font-black text-gray-950">
        {produto.nome}
      </h2>

      <p className="mt-3 flex-1 text-sm font-bold leading-relaxed text-gray-600">
        {produto.observacao}
      </p>

      <div className="mt-5">
        <StatusBadge status={produto.status} />
      </div>
    </article>
  );
}
