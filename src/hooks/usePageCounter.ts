import { useState, useEffect, useCallback } from "react";

// Tipo que corresponde à resposta da nossa API /api/acesso
export type ContadorPagina = {
  path: string;
  titulo: string | null;
  total_acessos: number;
  visitantes_unicos: number;
  updated_at: string | null;
};

type ApiResponse = {
  ok: boolean;
  contador: ContadorPagina;
  error?: string;
  aviso?: string;
};

/**
 * Hook para buscar e atualizar periodicamente o contador de acessos de uma página.
 * @param path O path da página para buscar o contador (ex: "/").
 * @param refreshIntervalMs Intervalo em milissegundos para atualizar os dados (padrão: 30s).
 */
export function usePageCounter(path: string, refreshIntervalMs: number = 30000) {
  const [contador, setContador] = useState<ContadorPagina | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchContador = useCallback(async () => {
    // Define o loading como true apenas na primeira busca.
    // Nas atualizações subsequentes, os dados antigos são mantidos até os novos chegarem.
    if (!contador) {
      setLoading(true);
    }
    
    try {
      const response = await fetch(`/api/acesso?path=${encodeURIComponent(path)}`, {
        cache: "no-store",
      });
      const data: ApiResponse = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Falha ao buscar dados do contador.");
      }

      setContador(data.contador);
      setError(null);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      console.error(`[usePageCounter] Erro ao buscar contador para ${path}:`, errorMessage);
      setError(errorMessage);
    } finally {
        // Garante que o loading seja desativado após a primeira busca.
        if (loading) {
            setLoading(false);
        }
    }
  }, [path, contador, loading]);

  useEffect(() => {
    fetchContador(); // Busca os dados imediatamente ao montar o componente.

    const intervalId = setInterval(fetchContador, refreshIntervalMs);

    // Função de limpeza que será executada quando o componente for desmontado.
    return () => clearInterval(intervalId);
  }, [fetchContador, refreshIntervalMs]);

  return { contador, loading, error };
}
