// Em: src/components/TermometroMeta.tsx (Refatorado e Blindado)

"use client";

import { ReactNode } from "react";
import { FaExclamationTriangle } from "react-icons/fa";
import { QuestProgressBar } from "./QuestProgressBar"; // Importação Corrigida!

// --- Tipos para as propriedades do componente ---
interface CardDecomposicao {
  titulo: string;
  valor: string;
}

// Props atualizadas para incluir estados de loading/error e valores numéricos
interface TermometroMetaProps {
  tema: "vermelho" | "verde" | "azul";
  icone: ReactNode;
  titulo: string;
  valorAtual: number;
  valorAtualFormatado: string;
  metaFinal: number;
  metaFinalFormatada: string;
  unidadePlural: string;
  valorRestanteFormatado: string;
  percentual: number;
  cardsDecomposicao: CardDecomposicao[];
  notaRodape?: string;
  loading?: boolean;
  error?: string | null;
}

// --- Componentes Internos para Estados ---

function TermometroMetaSkeleton({ tema }: { tema: "vermelho" | "verde" | "azul" }) {
  const cores = {
    vermelho: { borda: "border-red-100" },
    verde: { borda: "border-green-100" },
    azul: { borda: "border-blue-100" },
  };
  const cor = cores[tema];

  return (
    <article className={`animate-pulse rounded-3xl border ${cor.borda} bg-white p-6 shadow-lg md:p-8`}>
      <div className="mb-5">
        <div className="h-7 w-48 rounded-md bg-zinc-200" />
        <div className="mt-4 h-9 w-64 rounded-md bg-zinc-200" />
        <div className="mt-3 h-7 w-full rounded-md bg-zinc-200" />
      </div>
      <div className="h-5 w-full rounded-full bg-zinc-200 md:h-6" />
      <div className="mt-4 flex justify-between">
        <div className="h-10 w-24 rounded-full bg-zinc-100" />
        <div className="h-10 w-32 rounded-full bg-zinc-100" />
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="h-24 rounded-2xl bg-zinc-50" />
        <div className="h-24 rounded-2xl bg-zinc-50" />
      </div>
    </article>
  );
}

function TermometroMetaError({ tema }: { tema: "vermelho" | "verde" | "azul" }) {
    const cores = {
        vermelho: { texto: "text-red-700", borda: "border-red-200", bg: "bg-red-50" },
        verde: { texto: "text-green-800", borda: "border-green-200", bg: "bg-green-50" },
        azul: { texto: "text-blue-800", borda: "border-blue-200", bg: "bg-blue-50" },
    };
    const cor = cores[tema];

    return (
        <article className={`rounded-3xl border ${cor.borda} ${cor.bg} p-6 shadow-sm md:p-8 flex flex-col items-center justify-center text-center`}>
            <FaExclamationTriangle className={`text-4xl ${cor.texto} mb-4`} />
            <h3 className={`text-lg font-bold ${cor.texto}`}>Erro ao Carregar</h3>
            <p className="mt-1 text-sm text-zinc-600">
                Não foi possível buscar os dados desta meta. Por favor, tente novamente mais tarde.
            </p>
        </article>
    );
}

// --- Componente de Card (sem alteração) ---
function CardResumo({ titulo, valor }: CardDecomposicao) {
  return (
    <div className="rounded-2xl bg-zinc-50 p-4 shadow-sm">
      <p className="text-sm font-bold text-zinc-600 md:text-base">{titulo}</p>
      <p className="mt-1 text-2xl font-black text-zinc-950 md:text-3xl">{valor}</p>
    </div>
  );
}

// --- Componente Principal Exportado ---
export default function TermometroMeta({
  tema,
  icone,
  titulo,
  valorAtual,
  valorAtualFormatado,
  metaFinal,
  metaFinalFormatada,
  unidadePlural,
  valorRestanteFormatado,
  percentual,
  cardsDecomposicao,
  notaRodape,
  loading,
  error,
}: TermometroMetaProps) {
  
  // Lógica de exibição condicional
  if (loading) return <TermometroMetaSkeleton tema={tema} />;
  if (error) return <TermometroMetaError tema={tema} />;

  const cores = {
    vermelho: { texto: "text-red-600", borda: "border-red-100", bgFraco: "bg-red-50", bgBarra: "bg-red-600" },
    verde: { texto: "text-green-700", borda: "border-green-100", bgFraco: "bg-green-50", bgBarra: "bg-green-600" },
    azul: { texto: "text-blue-700", borda: "border-blue-100", bgFraco: "bg-blue-50", bgBarra: "bg-blue-600" },
  };
  const cor = cores[tema];

  
  // Formatador local para o percentual, caso necessário
  function formatarPercentual(valor: number) {
    const numeroSeguro = Number.isFinite(valor) ? valor : 0;
    return `${numeroSeguro.toFixed(2).replace(".", ",")}%`;
  }

  return (
    <article className={`rounded-3xl border ${cor.borda} bg-white p-6 shadow-lg md:p-8`}>
      <div className="mb-5">
        <div className="flex items-center gap-3">
          <div className={`text-2xl ${cor.texto}`}>{icone}</div>
          <p className={`text-base font-black uppercase tracking-wide ${cor.texto} md:text-lg`}>
            {titulo}
          </p>
        </div>
        <h2 className="mt-4 text-3xl font-black leading-tight text-zinc-950 md:text-4xl">
          {valorAtualFormatado} de {metaFinalFormatada}
        </h2>
        <p className="mt-3 text-lg font-bold leading-relaxed text-zinc-700 md:text-xl">
          Faltam <span className={`font-black ${cor.texto}`}>{valorRestanteFormatado}</span> {unidadePlural} para batermos a meta.
        </p>
      </div>

      {/* Usando o componente QuestProgressBar padronizado */}
    <QuestProgressBar
    percentage={percentual}
    barColor={cor.bgBarra}
    label="" // O título já está acima, então não precisamos de um label aqui
    valueLabel="" // O valor também já está visível, então não duplicamos
  />

      <div className="mt-4 flex items-center justify-between gap-3 text-base font-black text-zinc-700 md:text-lg">
        <span className={`rounded-full px-4 py-2 ${cor.bgFraco} ${cor.texto}`}>
          {formatarPercentual(percentual)}
        </span>
        <span className="rounded-full bg-zinc-100 px-4 py-2 text-zinc-800">
          Meta: {metaFinalFormatada}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {cardsDecomposicao.map((card) => (
          <CardResumo key={card.titulo} titulo={card.titulo} valor={card.valor} />
        ))}
      </div>

      {notaRodape && (
        <div className={`mt-5 rounded-2xl p-4 ${cor.bgFraco}`}>
          <p className={`text-sm font-black uppercase tracking-wide ${cor.texto}`}>Observação</p>
          <p className="mt-2 text-sm font-bold leading-relaxed text-zinc-700 md:text-base">
            {notaRodape}
          </p>
        </div>
      )}
    </article>
  );
}
