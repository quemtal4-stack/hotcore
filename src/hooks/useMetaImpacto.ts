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

    /**
     * Compatibilidade com o nome antigo.
     * Pode representar a soma dos ingressos não eternizados,
     * caso a API ainda envie apenas "comuns".
     */
    comuns: number;

    /**
     * Novas modalidades do termômetro de ingressos.
     */
    fixos: number;
    eventos: number;
    eternizados: number;
    arquivo: number;

    /**
     * Compatibilidade caso alguma API antiga envie "arquivos".
     */
    arquivos?: number;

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
    ingressos_fixos: string;
    ingressos_eventos: string;
    ingressos_eternizados: string;
    ingressos_arquivo: string;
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

  if (typeof valor === "string") {
    const numero = Number(valor.replace(",", "."));

    if (Number.isFinite(numero)) {
      return numero;
    }
  }

  return 0;
}

function primeiroNumero(...valores: unknown[]) {
  for (const valor of valores) {
    const numero = normalizarNumero(valor);

    if (numero > 0) {
      return numero;
    }
  }

  return 0;
}

function calcularPercentual(valorAtual: number, meta: number) {
  if (!Number.isFinite(valorAtual) || !Number.isFinite(meta) || meta <= 0) {
    return 0;
  }

  return limitarPercentual((valorAtual / meta) * 100);
}

function normalizarMetaImpacto(
  json: Partial<MetaImpacto> | null | undefined,
): MetaImpacto {
  const metaIngressos = normalizarNumero(json?.meta?.ingressos);
  const metaAlimentosKg = normalizarNumero(json?.meta?.alimentos_kg);

  const ingressosFixos = primeiroNumero(json?.ingressos?.fixos);
  const ingressosEventos = primeiroNumero(json?.ingressos?.eventos);
  const ingressosEternizados = primeiroNumero(json?.ingressos?.eternizados);
  const ingressosArquivo = primeiroNumero(
    json?.ingressos?.arquivo,
    json?.ingressos?.arquivos,
  );

  const ingressosComunsApi = normalizarNumero(json?.ingressos?.comuns);

  const somaModalidadesIngressos =
    ingressosFixos + ingressosEventos + ingressosEternizados + ingressosArquivo;

  const ingressosVendidos =
    normalizarNumero(json?.ingressos?.vendidos) ||
    somaModalidadesIngressos ||
    ingressosComunsApi;

  const ingressosComuns =
    ingressosComunsApi ||
    Math.max(
      ingressosVendidos -
        ingressosEternizados -
        ingressosFixos -
        ingressosEventos -
        ingressosArquivo,
      0,
    );

  const alimentosKg = normalizarNumero(json?.alimentos?.kg);
  const alimentosToneladas = alimentosKg / 1000;

  const ingressosRestantes = Math.max(metaIngressos - ingressosVendidos, 0);
  const alimentosRestantesKg = Math.max(metaAlimentosKg - alimentosKg, 0);

  const percentualIngressosApi = normalizarNumero(
    json?.ingressos?.percentual,
  );

  const percentualAlimentosApi = normalizarNumero(
    json?.alimentos?.percentual,
  );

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
      fixos: ingressosFixos,
      eventos: ingressosEventos,
      eternizados: ingressosEternizados,
      arquivo: ingressosArquivo,
      arquivos: ingressosArquivo,
      restantes:
        normalizarNumero(json?.ingressos?.restantes) || ingressosRestantes,
      percentual:
        percentualIngressosApi > 0
          ? limitarPercentual(percentualIngressosApi)
          : calcularPercentual(ingressosVendidos, metaIngressos),
    },
    alimentos: {
      kg: alimentosKg,
      toneladas:
        normalizarNumero(json?.alimentos?.toneladas) || alimentosToneladas,
      restantes_kg:
        normalizarNumero(json?.alimentos?.restantes_kg) ||
        alimentosRestantesKg,
      restantes_toneladas:
        normalizarNumero(json?.alimentos?.restantes_toneladas) ||
        alimentosRestantesKg / 1000,
      percentual:
        percentualAlimentosApi > 0
          ? limitarPercentual(percentualAlimentosApi)
          : calcularPercentual(alimentosKg, metaAlimentosKg),
    },
    fontes: {
      ingressos_kg: normalizarNumero(json?.fontes?.ingressos_kg),
      kits_kg: normalizarNumero(json?.fontes?.kits_kg),
      membros_kg: normalizarNumero(json?.fontes?.membros_kg),
      outros_kg: normalizarNumero(json?.fontes?.outros_kg),
    },
    regra: {
      ingressos_comuns: json?.regra?.ingressos_comuns || "",
      ingressos_fixos:
        json?.regra?.ingressos_fixos ||
        "Ingressos fixos: contam 1 ingresso vendido por unidade aprovada.",
      ingressos_eventos:
        json?.regra?.ingressos_eventos ||
        "Ingressos de eventos: contam 1 ingresso vendido por unidade aprovada.",
      ingressos_eternizados:
        json?.regra?.ingressos_eternizados ||
        "Ingressos eternizados: contam 1 ingresso vendido por unidade aprovada.",
      ingressos_arquivo:
        json?.regra?.ingressos_arquivo ||
        "Ingressos arquivo: contam 1 ingresso vendido por unidade aprovada.",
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

      const json = (await resposta.json()) as Partial<MetaImpacto>;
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

  const refetch = useCallback(() => {
    return carregarMeta();
  }, [carregarMeta]);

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
    refetch,
  };
}
