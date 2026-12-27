// Em: src/components/TermometroCityQuest.tsx (Refatorado e Corrigido)
"use client";

import { useCityQuest } from "@/hooks/useCityQuest";
import { QuestProgressBar } from "@/components/QuestProgressBar";
import { QuestStatCard } from "@/components/QuestStatCard";

function formatarNumero(valor: number): string {
  // Garantir que não tentaremos formatar um valor não-numérico
  const numeroSeguro = Number.isFinite(valor) ? valor : 0;
  return new Intl.NumberFormat("pt-BR").format(numeroSeguro);
}

function formatarKg(valor: number): string {
  return `${formatarNumero(valor)} kg`;
}

interface TermometroCityQuestProps {
  className?: string;
  eventoId?: string;
}

export function TermometroCityQuest({ className = "", eventoId }: TermometroCityQuestProps) {
  const {
    loading,
    error,
    vendidos,
    metaMinima,
    metaIdeal,
    metaSuperacao,
    kg,
    nomeEvento,
    percentualMinima,
    percentualIdeal,
    percentualSuperacao,
  } = useCityQuest(eventoId);

  return (
    <section
      className={`w-full overflow-hidden rounded-[2rem] border border-yellow-200 bg-gradient-to-br from-yellow-50 via-white to-orange-50 p-4 shadow-xl sm:p-6 ${className}`}
    >
      {/* --- Cabeçalho --- */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="inline-flex rounded-full bg-yellow-400 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-gray-950 shadow-sm sm:text-xs">
            Termômetro City Quest
          </p>
          <h2 className="mt-3 text-2xl font-black leading-tight text-gray-950 sm:text-3xl">
            {loading ? "Carregando..." : nomeEvento}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-700 sm:text-base">
            Acompanhe automaticamente os ingressos vendidos, os alimentos
            arrecadados e o valor movimentado pela campanha.
          </p>
        </div>
        <div className="shrink-0 rounded-2xl bg-gray-950 px-4 py-3 text-left text-white shadow-lg sm:text-right">
          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-yellow-300">
            Meta principal
          </p>
          <p className="mt-1 text-xl font-black leading-none">{formatarNumero(metaMinima)}</p>
          <p className="mt-1 text-xs font-bold text-gray-300">ingressos mínimos</p>
        </div>
      </div>

      {/* --- Cards de Estatísticas Principais --- */}
      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
        <QuestStatCard
          label="Ingressos vendidos"
          value={formatarNumero(vendidos)}
          subtext={`de ${formatarNumero(metaMinima)} na meta mínima`}
          loading={loading}
        />
        <QuestStatCard
          label="Alimentação gerada"
          value={formatarKg(kg)}
          subtext="cada ingresso soma impacto social"
          theme="green"
          loading={loading}
        />
      </div>

      {/* --- Barras de Progresso (AGORA CORRIGIDAS) --- */}
      <div className="mt-5 space-y-4 rounded-3xl bg-white p-4 shadow-inner ring-1 ring-yellow-100">
        <QuestProgressBar
          label="Meta mínima"
          percentage={percentualMinima}
          barColor="bg-yellow-400"
          valueLabel={`${formatarNumero(vendidos)} de ${formatarNumero(metaMinima)} ingressos`}
          loading={loading}
        />
        <QuestProgressBar
          label="Meta ideal"
          percentage={percentualIdeal}
          barColor="bg-orange-400"
          valueLabel={`${formatarNumero(vendidos)} de ${formatarNumero(metaIdeal)} ingressos`}
          loading={loading}
        />
        <QuestProgressBar
          label="Superação"
          percentage={percentualSuperacao}
          barColor="bg-green-500"
          valueLabel={`${formatarNumero(vendidos)} de ${formatarNumero(metaSuperacao)} ingressos`}
          loading={loading}
        />
      </div>

      {/* --- Status e Notas --- */}
      {error && (
        <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm font-bold text-red-700">
          {error}
        </div>
      )}
      <p className="mt-4 text-center text-xs font-bold text-gray-500">
        Atualização automática a cada 30 segundos.
      </p>
    </section>
  );
}
