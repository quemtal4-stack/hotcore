// Em: src/hooks/usePage-counter.ts (Corrigido)
"use client";

import { useState, useEffect, useCallback } from "react";

// Tipagem para os dados do contador, para maior segurança.
type ContadorData = {
  path: string;
  titulo: string | null;
  total_acessos: number;
  visitantes_unicos: number;
  updated_at: string;
};

// Objeto para armazenar os contadores em cache na memória do cliente.
const contadorCache = new Map<string, ContadorData>();

export function usePageCounter(path: string) {
  const [contador, setContador] = useState<ContadorData | null>(
    contadorCache.get(path) || null,
  );
  const [loading, setLoading] = useState(!contadorCache.has(path));
  const [error, setError] = useState<string | null>(null);

  const fetchContador = useCallback(async () => {
    // Se já estiver carregando, não faz nada.
    if (loading) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/acesso?path=${encodeURIComponent(path)}`);

      // --- INÍCIO DA CORREÇÃO ---
      // 1. Verifica se a requisição HTTP foi bem-sucedida (ex: 200 OK).
      // Se a resposta for 404, 500, etc., a API retornou uma página HTML de erro.
      if (!response.ok) {
        throw new Error(
          `Falha na requisição à API: Status ${response.status} ${response.statusText}`,
        );
      }

      // 2. Verifica se a resposta é realmente do tipo JSON antes de tentar processá-la.
      // Isso previne o erro "Unexpected token '<'" se a API retornar HTML por engano.
      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new TypeError("A resposta da API não é um JSON válido.");
      }
      // --- FIM DA CORREÇÃO ---

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      if (data.contador) {
        setContador(data.contador);
        contadorCache.set(path, data.contador); // Atualiza o cache
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      console.error(
        `[usePageCounter] Erro ao buscar contador para ${path}:`,
        errorMessage,
      );
      setError(errorMessage);
    } finally {
      // Garante que o loading seja desativado após a primeira busca.
      setLoading(false);
    }
  }, [path, loading]); // Adicionado 'loading' às dependências para evitar buscas simultâneas

  useEffect(() => {
    // Roda o fetch apenas se não houver dados em cache.
    if (!contadorCache.has(path)) {
      fetchContador();
    }
  }, [path, fetchContador]); // O useEffect depende do path e da função de busca.

  // Retorna a função para que ela possa ser chamada manualmente se necessário (ex: botão de atualizar).
  return { contador, loading, error, refetch: fetchContador };
}
