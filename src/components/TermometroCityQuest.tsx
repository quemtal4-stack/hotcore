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
  resumo?: {
    pedidos_contabilizados?: number;
    status_contabilizados?: string[];
  };
  atualizado_em?: string;
};

type TermometroCityQuestProps = {
  titulo?: string;
  subtitulo?: string;
  compacto?: boolean;
};

const EVENTO_CITY_QUEST_ID = "hot-dogueres-city-quest-2027-01";

function formatarNumero(valor: number) {
  return valor.toLocaleString("pt-BR");
}

function formatarMoeda(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function limitarPercentual(valor: number) {
  if (!Number.isFinite(valor)) return 0;
  return Math.max(0, Math.min(valor, 100));
}

export default function TermometroCityQuest({
  titulo = "Termômetro City Quest",
  subtitulo = "Ingressos vendidos, alimentos gerados e arrecadação atualizados automaticamente pelo Supabase.",
  compacto = false,
}: TermometroCityQuestProps) {
  const [dados, setDados] = useState<ApiCityQuest | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let ativo = true;

    async function carregarDados() {
      try {
        setErro("");

        const resposta = await fetch(
          `/api/metas/city-quest?evento=${EVENTO_CITY_QUEST_ID}&t=${Date.now()}`,
          {
            method: "GET",
            cache: "no-store",
          },
        );

        if (!resposta.ok) {
          throw new Error("Não foi possível carregar o termômetro City Quest.");
        }

        const json = (await resposta.json()) as ApiCityQuest;

        if (ativo) {
          setDados(json);
        }
      } catch (error) {
        if (ativo) {
          setErro(
            error instanceof Error
              ? error.message
              : "Erro ao carregar o termômetro City Quest.",
          );
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarDados();

    const intervalo = window.setInterval(carregarDados, 30000);

    return () => {
      ativo = false;
      window.clearInterval(intervalo);
    };
  }, []);

  const resumo = useMemo(() => {
    const vendidos = dados?.ingressos?.vendidos ?? 0;
    const alimentosKg = dados?.alimentos?.kg ?? vendidos;
    const arrecadado = dados?.financeiro?.arrecadado_reais ?? 0;

    const metaMinima = dados?.ingressos?.meta_minima ?? 5000;
    const metaIdeal = dados?.ingressos?.meta_ideal ?? 8000;
    const metaSuperacao = dados?.ingressos?.meta_superacao ?? 10000;

    return {
      vendidos,
      alimentosKg,
      arrecadado,
      pedidos: dados?.resumo?.pedidos_contabilizados ?? 0,
      metaMinima,
      metaIdeal,
      metaSuperacao,
      percentualMinima: limitarPercentual((vendidos / metaMinima) * 100),
      percentualIdeal: limitarPercentual((vendidos / metaIdeal) * 100),
      percentualSuperacao: limitarPercentual((vendidos / metaSuperacao) * 100),
    };
  }, [dados]);

  const metas = [
    {
      titulo: "Meta mínima",
      valor: resumo.metaMinima,
      percentual: resumo.percentualMinima,
      cor: "bg-red-600",
      texto: "5.000 ingressos",
    },
    {
      titulo: "Meta ideal",
      valor: resumo.metaIdeal,
      percentual: resumo.percentualIdeal,
      cor: "bg-yellow-400",
      texto: "8.000 ingressos",
    },
    {
      titulo: "Meta de superação",
      valor: resumo.metaSuperacao,
      percentual: resumo.percentualSuperacao,
      cor: "bg-green-600",
      texto: "10.000 ingressos",
    },
  ];

  return (
    <section className={compacto ? "w-full" : "px-4 pb-10"}>
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gray-950 p-5 text-white shadow-2xl ring-1 ring-white/10 md:p-8">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="text-center lg:text-left">
            <p className="inline-flex rounded-full bg-yellow-400 px-5 py-2 text-xs font-black uppercase tracking-wide text-gray-950">
              City Quest 2027
            </p>

            <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
              {titulo}
            </h2>

            <p className="mt-4 text-base font-bold leading-relaxed text-gray-300">
              {subtitulo}
            </p>

            {erro && (
              <div className="mt-5 rounded-2xl bg-red-100 p-4 text-sm font-black text-red-800">
                {erro}
              </div>
            )}

            {carregando && !dados && (
              <div className="mt-5 rounded-2xl bg-white/10 p-4 text-sm font-black text-white">
                Carregando dados do Supabase...
              </div>
            )}

            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <div className="min-w-0 rounded-3xl bg-white p-5 text-center text-gray-950">
                <p className="break-words text-4xl font-black tabular-nums text-blue-700">
                  {formatarNumero(resumo.vendidos)}
                </p>
                <p className="mt-1 text-[10px] font-black uppercase tracking-wide text-gray-500">
                  ingressos vendidos
                </p>
              </div>

              <div className="min-w-0 rounded-3xl bg-white p-5 text-center text-gray-950">
                <p className="break-words text-4xl font-black tabular-nums text-green-600">
                  {formatarNumero(resumo.alimentosKg)} kg
                </p>
                <p className="mt-1 text-[10px] font-black uppercase tracking-wide text-gray-500">
                  alimentos gerados
                </p>
              </div>

              <div className="min-w-0 rounded-3xl bg-white p-5 text-center text-gray-950">
                <p className="break-words text-[1.7rem] font-black leading-tight tabular-nums text-yellow-600 sm:text-3xl">
                  {formatarMoeda(resumo.arrecadado)}
                </p>
                <p className="mt-1 text-[10px] font-black uppercase tracking-wide text-gray-500">
                  arrecadado
                </p>
              </div>

              <div className="min-w-0 rounded-3xl bg-white p-5 text-center text-gray-950">
                <p className="break-words text-4xl font-black tabular-nums text-purple-700">
                  {formatarNumero(resumo.pedidos)}
                </p>
                <p className="mt-1 text-[10px] font-black uppercase tracking-wide text-gray-500">
                  pedidos pagos
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {metas.map((meta) => (
              <div
                key={meta.titulo}
                className="min-w-0 rounded-3xl bg-white p-5 text-gray-950 shadow-xl"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-lg font-black">{meta.titulo}</p>
                    <p className="mt-1 text-sm font-bold leading-relaxed text-gray-600">
                      {meta.texto}
                    </p>
                  </div>

                  <p className="shrink-0 break-words text-left text-xl font-black tabular-nums sm:text-right">
                    {formatarNumero(resumo.vendidos)} /{" "}
                    {formatarNumero(meta.valor)}
                  </p>
                </div>

                <div className="mt-4 h-5 overflow-hidden rounded-full bg-gray-100 shadow-inner">
                  <div
                    className={`h-full rounded-full ${meta.cor} transition-all duration-700`}
                    style={{ width: `${meta.percentual}%` }}
                  />
                </div>

                <p className="mt-2 text-right text-xs font-black uppercase tracking-wide text-gray-500">
                  {meta.percentual.toFixed(2).replace(".", ",")}% alcançado
                </p>
              </div>
            ))}
          </div>
        </div>

        {dados?.atualizado_em && (
          <p className="mt-6 text-center text-[10px] font-black uppercase tracking-wide text-white/50">
            Atualizado automaticamente em{" "}
            {new Date(dados.atualizado_em).toLocaleString("pt-BR")}
          </p>
        )}
      </div>
    </section>
  );
}
