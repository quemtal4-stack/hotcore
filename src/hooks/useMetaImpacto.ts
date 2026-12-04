"use client";

import { useCallback, useEffect, useState } from "react";

export type MetaImpacto = {
  meta: {
    ingressos: number;
    alimentos_kg: number;
    alimentos_toneladas: number;
  };
  ingressos: {
    vendidos: number;
    comuns: number;
    eternizados: number;
    restantes: number;
    percentual: number;
  };
  alimentos: {
    kg: number;
    toneladas: number;
    restantes_kg: number;
    restantes_toneladas: number;
    percentual: number;
  };
  fontes: {
    ingressos_kg: number;
    kits_kg: number;
    membros_kg: number;
    outros_kg: number;
  };
  regra: {
    ingressos_comuns: string;
    ingressos_eternizados: string;
    clube_apoiador: string;
    clube_fundador: string;
    clube_eternizado: string;
    meta_total: string;
  };
};

type EstadoMetaImpacto = {
  data: MetaImpacto | null;
  loading: boolean;
  error: string | null;
};

const INTERVALO_ATUALIZACAO_MS = 15000;

function limitarPercentual(valor: number) {
  if (!Number.isFinite(valor)) return 0;

  return Math.min(Math.max(valor, 0), 100);
}

function normalizarNumero(valor: unknown) {
  if (typeof valor === "number" && Number.isFinite(valor)) {
    return valor;
  }

  return 0;
}

function normalizarMetaImpacto(json: MetaImpacto): MetaImpacto {
  const metaIngressos = normalizarNumero(json?.meta?.ingressos);
  const metaAlimentosKg = normalizarNumero(json?.meta?.alimentos_kg);
  const alimentosKg = normalizarNumero(json?.alimentos?.kg);
  const ingressosVendidos = normalizarNumero(json?.ingressos?.vendidos);
  const ingressosComuns = normalizarNumero(json?.ingressos?.comuns);
  const ingressosEternizados = normalizarNumero(json?.ingressos?.eternizados);

  const alimentosToneladas = alimentosKg / 1000;
  const restantesKg = Math.max(metaAlimentosKg - alimentosKg, 0);
  const ingressosRestantes = Math.max(metaIngressos - ingressosVendidos, 0);

  return {
    meta: {
      ingressos: metaIngressos,
      alimentos_kg: metaAlimentosKg,
      alimentos_toneladas:
        normalizarNumero(json?.meta?.alimentos_toneladas) ||
        metaAlimentosKg / 1000,
    },
    ingressos: {
      vendidos: ingressosVendidos,
      comuns: ingressosComuns,
      eternizados: ingressosEternizados,
      restantes:
        normalizarNumero(json?.ingressos?.restantes) || ingressosRestantes,
      percentual: limitarPercentual(
        normalizarNumero(json?.ingressos?.percentual),
      ),
    },
    alimentos: {
      kg: alimentosKg,
      toneladas:
        normalizarNumero(json?.alimentos?.toneladas) || alimentosToneladas,
      restantes_kg:
        normalizarNumero(json?.alimentos?.restantes_kg) || restantesKg,
      restantes_toneladas:
        normalizarNumero(json?.alimentos?.restantes_toneladas) ||
        restantesKg / 1000,
      percentual: limitarPercentual(
        normalizarNumero(json?.alimentos?.percentual),
      ),
    },
    fontes: {
      ingressos_kg: normalizarNumero(json?.fontes?.ingressos_kg),
      kits_kg: normalizarNumero(json?.fontes?.kits_kg),
      membros_kg: normalizarNumero(json?.fontes?.membros_kg),
      outros_kg: normalizarNumero(json?.fontes?.outros_kg),
    },
    regra: {
      ingressos_comuns: json?.regra?.ingressos_comuns || "",
      ingressos_eternizados: json?.regra?.ingressos_eternizados || "",
      clube_apoiador: json?.regra?.clube_apoiador || "",
      clube_fundador: json?.regra?.clube_fundador || "",
      clube_eternizado: json?.regra?.clube_eternizado || "",
      meta_total: json?.regra?.meta_total || "",
    },
  };
}

export function useMetaImpacto() {
  const [estado, setEstado] = useState<EstadoMetaImpacto>({
    data: null,
    loading: true,
    error: null,
  });

  const carregarMeta = useCallback(async (signal?: AbortSignal) => {
    setEstado((estadoAtual) => ({
      ...estadoAtual,
      loading: estadoAtual.data === null,
      error: null,
    }));

    try {
      const resposta = await fetch("/api/metas/impacto", {
        method: "GET",
        cache: "no-store",
        signal,
        headers: {
          Accept: "application/json",
        },
      });

      if (!resposta.ok) {
        throw new Error("Erro ao carregar a meta de impacto.");
      }

      const json = (await resposta.json()) as MetaImpacto;
      const dadosNormalizados = normalizarMetaImpacto(json);

      setEstado({
        data: dadosNormalizados,
        loading: false,
        error: null,
      });
    } catch (error) {
      if (signal?.aborted) {
        return;
      }

      setEstado((estadoAtual) => ({
        data: estadoAtual.data,
        loading: false,
        error:
          error instanceof Error
            ? error.message
            : "Erro desconhecido ao carregar a meta.",
      }));
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    carregarMeta(controller.signal);

    const intervalo = window.setInterval(() => {
      carregarMeta();
    }, INTERVALO_ATUALIZACAO_MS);

    function atualizarAoVoltarParaAba() {
      if (document.visibilityState === "visible") {
        carregarMeta();
      }
    }

    document.addEventListener("visibilitychange", atualizarAoVoltarParaAba);

    return () => {
      controller.abort();
      window.clearInterval(intervalo);
      document.removeEventListener("visibilitychange", atualizarAoVoltarParaAba);
    };
  }, [carregarMeta]);

  return {
    ...estado,
    refetch: carregarMeta,
  };
}
