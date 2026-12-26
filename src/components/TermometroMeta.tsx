// Em: src/components/TermometroMeta.tsx

"use client";

import { ReactNode } from "react";

// --- Tipos para as propriedades do componente ---
interface CardDecomposicao {
  titulo: string;
  valor: string;
}

interface TermometroMetaProps {
  tema: "vermelho" | "verde" | "azul";
  icone: ReactNode;
  titulo: string;
  valorAtualFormatado: string;
  metaFinalFormatada: string;
  unidadeSingular: string;
  unidadePlural: string;
  valorRestanteFormatado: string;
  percentual: number;
  cardsDecomposicao: CardDecomposicao[];
  notaRodape?: string;
}

// --- Funções e Componentes Internos ---

function formatarPercentual(valor: number) {
  const numeroSeguro = Number.isFinite(valor) ? valor : 0;
  return `${numeroSeguro.toFixed(2).replace(".", ",")}%`;
}

function BarraProgresso({ percentual, cor }: { percentual: number; cor: string }) {
  const largura = Math.min(Math.max(percentual, 0), 100);
  return (
    <div className="h-5 w-full overflow-hidden rounded-full bg-zinc-200 md:h-6">
      <div
        className={`h-full rounded-full ${cor} transition-all duration-700`}
        style={{ width: `${largura}%` }}
      />
    </div>
  );
}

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
  valorAtualFormatado,
  metaFinalFormatada,
  unidadePlural,
  valorRestanteFormatado,
  percentual,
  cardsDecomposicao,
  notaRodape,
}: TermometroMetaProps) {
  const cores = {
    vermelho: {
      texto: "text-red-600",
      borda: "border-red-100",
      bgBarra: "bg-red-600",
      bgFraco: "bg-red-50",
    },
    verde: {
      texto: "text-green-700",
      borda: "border-green-100",
      bgBarra: "bg-green-600",
      bgFraco: "bg-green-50",
    },
    azul: {
      texto: "text-blue-700",
      borda: "border-blue-100",
      bgBarra: "bg-blue-600",
      bgFraco: "bg-blue-50",
    },
  };
  const cor = cores[tema];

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

      <BarraProgresso percentual={percentual} cor={cor.bgBarra} />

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
          <p className={`text-sm font-black uppercase tracking-wide ${cor.texto}`}>
            Observação
          </p>
          <p className="mt-2 text-sm font-bold leading-relaxed text-zinc-700 md:text-base">
            {notaRodape}
          </p>
        </div>
      )}
    </article>
  );
}
