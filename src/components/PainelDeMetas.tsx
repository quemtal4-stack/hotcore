// Em: src/components/PainelDeMetas.tsx (Versão Final Corrigida)

"use client";

import { FaTicketAlt, FaShoppingBag, FaPaw } from "react-icons/fa";
import { useMetasPainel } from "@/hooks/useMetasPainel";
import TermometroMeta from "./TermometroMeta";

// Objeto com os valores padrão para satisfazer o TypeScript
const defaultTermometroProps = {
  tema: "vermelho" as const,
  titulo: "Carregando...",
  valorAtual: 0,
  valorAtualFormatado: "0",
  metaFinal: 0,
  metaFinalFormatada: "0",
  unidadePlural: "",
  valorRestanteFormatado: "0",
  percentual: 0,
  cardsDecomposicao: [],
};

export function PainelDeMetas() {
  const { dadosIngressos, dadosAlimentos, dadosRacao, loading, error } = useMetasPainel();

  return (
    <section className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
      {/* Termômetro de Ingressos */}
      <TermometroMeta
        {...defaultTermometroProps} // Primeiro, passa os padrões
        {...dadosIngressos}          // Depois, sobrescreve com os dados reais (se existirem)
        tema="vermelho"              // Garante o tema correto
        icone={<FaTicketAlt />}
        loading={loading}
        error={error}
      />

      {/* Termômetro de Alimentos */}
      <TermometroMeta
        {...defaultTermometroProps}
        {...dadosAlimentos}
        tema="verde"
        icone={<FaShoppingBag />}
        loading={loading}
        error={error}
      />

      {/* Termômetro de Ração */}
      <TermometroMeta
        {...defaultTermometroProps}
        {...dadosRacao}
        tema="azul"
        icone={<FaPaw />}
        loading={loading}
        error={error}
      />
    </section>
  );
}
