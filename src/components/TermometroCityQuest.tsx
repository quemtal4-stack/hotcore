"use client";

import { useEffect, useMemo, useState } from "react";

type ApiCityQuest = {
  evento?: {
    id?: string;
  };
  ingressos?: {
    vendidos?: number;
    meta_minima?: number;
    meta_ideal?: number;
    meta_superacao?: number;
    percentual_minima?: number;
    percentual_ideal?: number;
    percentual_superacao?: number;
  };
  alimentos?: {
    kg?: number;
  };
  financeiro?: {
    arrecadado_reais?: number;
  };
  atualizado_em?: string;
};

type TermometroCityQuestProps = {
  className?: string;
  eventoId?: string;
};

const EVENTO_PADRAO = "hot-dogueres-city-quest-2027-01";

function formatarNumero(valor: number) {
  return new Intl.NumberFormat("pt-BR").format(valor);
}

function formatarKg(valor: number) {
  return `${formatarNumero(valor)} kg`;
}

function formatarMoeda(valor: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor);
}

function limitarPercentual(valor: number) {
  if (!Number.isFinite(valor)) return 0;
  return Math.max(0, Math.min(valor, 100));
}

export function TermometroCityQuest({
  className = "",
  eventoId = EVENTO_PADRAO,
}: TermometroCityQuestProps) {
  const [dados, setDados] = useState<ApiCityQuest | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let cancelado = false;

    async function carregarDados() {
      try {
        setErro("");

        const resposta = await fetch(
          `/api/metas/city-quest?evento=${encodeURIComponent(eventoId)}&_=${Date.now()}`,
          {
            method: "GET",
            cache: "no-store",
            headers: {
              Accept: "application/json",
            },
          },
        );

        if (!resposta.ok) {
          throw new Error("Não foi possível carregar o termômetro City Quest.");
        }

        const json = (await resposta.json()) as ApiCityQuest;

        if (!cancelado) {
          setDados(json);
        }
      } catch (error) {
        if (!cancelado) {
          setErro(
            error instanceof Error
              ? error.message
              : "Não foi possível carregar o termômetro City Quest.",
          );
        }
      } finally {
        if (!cancelado) {
          setCarregando(false);
        }
      }
    }

    carregarDados();

    const intervalo = window.setInterval(carregarDados, 30000);

    return () => {
      cancelado = true;
      window.clearInterval(intervalo);
    };
  }, [eventoId]);

  const vendidos = dados?.ingressos?.vendidos ?? 0;
  const metaMinima = dados?.ingressos?.meta_minima ?? 5000;
  const metaIdeal = dados?.ingressos?.meta_ideal ?? 8000;
  const metaSuperacao = dados?.ingressos?.meta_superacao ?? 10000;
  const kg = dados?.alimentos?.kg ?? 0;
  const arrecadado = dados?.financeiro?.arrecadado_reais ?? 0;

  const percentualMinima = useMemo(() => {
    return limitarPercentual((vendidos / metaMinima) * 100);
  }, [vendidos, metaMinima]);

  const percentualIdeal = useMemo(() => {
    return limitarPercentual((vendidos / metaIdeal) * 100);
  }, [vendidos, metaIdeal]);

  const percentualSuperacao = useMemo(() => {
    return limitarPercentual((vendidos / metaSuperacao) * 100);
  }, [vendidos, metaSuperacao]);

  return (
    <section
      className={`w-full overflow-hidden rounded-[2rem] border border-yellow-200 bg-gradient-to-br from-yellow-50 via-white to-orange-50 p-4 shadow-xl sm:p-6 ${className}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="inline-flex rounded-full bg-yellow-400 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-gray-950 shadow-sm sm:text-xs">
            Termômetro City Quest
          </p>

          <h2 className="mt-3 text-2xl font-black leading-tight text-gray-950 sm:text-3xl">
            Hot Dogueres City Quest 2027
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
          <p className="mt-1 text-xl font-black leading-none">
            {formatarNumero(metaMinima)}
          </p>
          <p className="mt-1 text-xs font-bold text-gray-300">
            ingressos mínimos
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="min-w-0 rounded-3xl bg-white p-4 shadow-md ring-1 ring-yellow-100">
          <p className="text-xs font-black uppercase tracking-wide text-gray-500">
            Ingressos vendidos
          </p>
          <p className="mt-2 break-words text-4xl font-black leading-none text-gray-950">
            {carregando ? "..." : formatarNumero(vendidos)}
          </p>
          <p className="mt-2 text-sm font-bold text-gray-600">
            de {formatarNumero(metaMinima)} na meta mínima
          </p>
        </div>

        <div className="min-w-0 rounded-3xl bg-white p-4 shadow-md ring-1 ring-green-100">
          <p className="text-xs font-black uppercase tracking-wide text-gray-500">
            Alimentação gerada
          </p>
          <p className="mt-2 break-words text-4xl font-black leading-none text-green-700">
            {carregando ? "..." : formatarKg(kg)}
          </p>
          <p className="mt-2 text-sm font-bold text-gray-600">
            cada ingresso soma impacto social
          </p>
        </div>

        <div className="min-w-0 rounded-3xl bg-gray-950 p-4 shadow-md ring-1 ring-gray-800">
          <p className="text-xs font-black uppercase tracking-wide text-yellow-300">
            Valor arrecadado
          </p>
          <p className="mt-2 break-words text-[2rem] font-black leading-none text-white sm:text-4xl md:text-3xl lg:text-4xl">
            {carregando ? "..." : formatarMoeda(arrecadado)}
          </p>
          <p className="mt-2 text-sm font-bold text-gray-300">
            atualizado pela API do City Quest
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-4 rounded-3xl bg-white p-4 shadow-inner ring-1 ring-yellow-100">
        <div>
          <div className="mb-2 flex items-center justify-between gap-3 text-xs font-black uppercase tracking-wide text-gray-600">
            <span>Meta mínima</span>
            <span>{percentualMinima.toFixed(2).replace(".", ",")}%</span>
          </div>
          <div className="h-4 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-yellow-400 transition-all duration-700"
              style={{ width: `${percentualMinima}%` }}
            />
          </div>
          <p className="mt-1 text-xs font-bold text-gray-500">
            {formatarNumero(vendidos)} de {formatarNumero(metaMinima)} ingressos
          </p>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-3 text-xs font-black uppercase tracking-wide text-gray-600">
            <span>Meta ideal</span>
            <span>{percentualIdeal.toFixed(2).replace(".", ",")}%</span>
          </div>
          <div className="h-4 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-orange-400 transition-all duration-700"
              style={{ width: `${percentualIdeal}%` }}
            />
          </div>
          <p className="mt-1 text-xs font-bold text-gray-500">
            {formatarNumero(vendidos)} de {formatarNumero(metaIdeal)} ingressos
          </p>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-3 text-xs font-black uppercase tracking-wide text-gray-600">
            <span>Superação</span>
            <span>{percentualSuperacao.toFixed(2).replace(".", ",")}%</span>
          </div>
          <div className="h-4 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-green-500 transition-all duration-700"
              style={{ width: `${percentualSuperacao}%` }}
            />
          </div>
          <p className="mt-1 text-xs font-bold text-gray-500">
            {formatarNumero(vendidos)} de {formatarNumero(metaSuperacao)} ingressos
          </p>
        </div>
      </div>

      {erro ? (
        <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm font-bold text-red-700">
          {erro}
        </div>
      ) : null}

      <p className="mt-4 text-center text-xs font-bold text-gray-500">
        Os números são carregados automaticamente da rota /api/metas/city-quest.
      </p>
    </section>
  );
}
export default TermometroCityQuest;