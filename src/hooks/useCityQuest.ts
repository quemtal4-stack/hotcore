// Em: src/hooks/useCityQuest.ts
import { useState, useEffect, useMemo } from "react";

// --- Tipos ---
export interface ApiCityQuest {
  evento?: {
    id?: string;
    nome?: string;
  };
  ingressos?: {
    vendidos?: number;
    meta_minima?: number;
    meta_ideal?: number;
    meta_superacao?: number;
  };
  alimentos?: {
    kg?: number;
  };
  financeiro?: {
    arrecadado_reais?: number;
  };
  atualizado_em?: string;
}

const EVENTO_PADRAO = "hot-dogueres-city-quest-2027-01";

// --- Funções Utilitárias ---
function limitarPercentual(valor: number): number {
  if (!Number.isFinite(valor)) return 0;
  return Math.max(0, Math.min(valor, 100));
}

// --- O Hook ---
export function useCityQuest(eventoId: string = EVENTO_PADRAO) {
  const [data, setData] = useState<ApiCityQuest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isCancelled = false;

    async function fetchData() {
      // Não reseta o loading para evitar piscar a tela a cada 30s
      setError("");

      try {
        const response = await fetch(
          `/api/metas/city-quest?evento=${encodeURIComponent(eventoId)}&_=${Date.now()}`,
          { method: "GET", cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("Não foi possível carregar os dados do City Quest.");
        }

        const json = (await response.json()) as ApiCityQuest;
        if (!isCancelled) {
          setData(json);
        }
      } catch (err) {
        if (!isCancelled) {
          setError(err instanceof Error ? err.message : "Ocorreu um erro desconhecido.");
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    }

    fetchData(); // Carga inicial
    const intervalId = window.setInterval(fetchData, 30000); // Atualização periódica

    return () => {
      isCancelled = true;
      window.clearInterval(intervalId);
    };
  }, [eventoId]);

  // --- Cálculos e Valores Derivados ---
  const { vendidos, metaMinima, metaIdeal, metaSuperacao, kg, nomeEvento } = useMemo(() => {
    return {
      vendidos: data?.ingressos?.vendidos ?? 0,
      metaMinima: data?.ingressos?.meta_minima ?? 5000,
      metaIdeal: data?.ingressos?.meta_ideal ?? 8000,
      metaSuperacao: data?.ingressos?.meta_superacao ?? 10000,
      kg: data?.alimentos?.kg ?? 0,
      nomeEvento: data?.evento?.nome ?? "Hot Dogueres City Quest 2027",
    };
  }, [data]);

  const percentualMinima = useMemo(() => 
    limitarPercentual((vendidos / metaMinima) * 100), 
    [vendidos, metaMinima]
  );
  
  const percentualIdeal = useMemo(() => 
    limitarPercentual((vendidos / metaIdeal) * 100),
    [vendidos, metaIdeal]
  );

  const percentualSuperacao = useMemo(() =>
    limitarPercentual((vendidos / metaSuperacao) * 100),
    [vendidos, metaSuperacao]
  );

  return {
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
    atualizadoEm: data?.atualizado_em,
  };
}
