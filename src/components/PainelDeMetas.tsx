// Em: src/components/PainelDeMetas.tsx (Substitui o antigo TermometroImpacto.tsx)

"use client";

import { FaTicketAlt, FaShoppingBag, FaPaw } from "react-icons/fa";
import { useMetasPainel } from "@/hooks/useMetasPainel";
import TermometroMeta from "./TermometroMeta";

export function PainelDeMetas() {
  const { dadosIngressos, dadosAlimentos, dadosRacao, loading, error } = useMetasPainel();

  if (loading) {
    return (
      <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm md:p-8">
        <p className="text-lg font-bold text-zinc-600 md:text-xl">Carregando metas...</p>
      </section>
    );
  }

  if (error || !dadosIngressos || !dadosAlimentos || !dadosRacao) {
    return (
      <section className="rounded-3xl border border-red-200 bg-red-50 p-6 md:p-8">
        <p className="text-lg font-bold text-red-700 md:text-xl">
          Não foi possível carregar os termômetros agora. Tente novamente mais tarde.
        </p>
      </section>
    );
  }

  return (
    <section className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
      {/* Termômetro de Ingressos */}
      <TermometroMeta 
        {...dadosIngressos}
        icone={<FaTicketAlt />}
      />

      {/* Termômetro de Alimentos */}
      <TermometroMeta
        {...dadosAlimentos}
        icone={<FaShoppingBag />}
      />

      {/* Termômetro de Ração */}
      <TermometroMeta
        {...dadosRacao}
        icone={<FaPaw />}
      />
    </section>
  );
}
