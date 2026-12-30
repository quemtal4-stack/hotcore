"use client";

import { useState, useEffect, useCallback } from "react";

type ContadorData = {
  path: string;
  titulo: string | null;
  total_acessos: number;
  visitantes_unicos: number;
  updated_at: string;
};

const contadorCache = new Map<string, ContadorData>();

export function usePageCounter(path: string) {
  const [contador, setContador] = useState<ContadorData | null>(
    contadorCache.get(path) || null,
  );
  const [loading, setLoading] = useState(!contadorCache.has(path));
  const [error, setError] = useState<string | null>(null);

  const fetchContador = useCallback(async () => {
    if (loading && contadorCache.has(path)) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/acesso?path=${encodeURIComponent(path)}`);

      if (!response.ok) {
        throw new Error(`Falha na requisição: Status ${response.status}`);
      }
      
      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new TypeError(`Resposta inesperada do servidor (não é JSON), tipo recebido: ${contentType}`);
      }

      // --- BLINDAGEM FINAL ---
      // Mesmo que o servidor minta nos cabeçalhos, este bloco try/catch
      // vai pegar qualquer erro de parsing do JSON.
      let data;
      try {
        data = await response.json();
      } catch (jsonError) {
        // Isso acontece se o corpo da resposta for HTML ou qualquer outra coisa inválida.
        throw new Error("O servidor respondeu com JSON inválido.");
      }
      // --- FIM DA BLINDAGEM ---

      if (data.error) {
        throw new Error(data.error);
      }

      if (data.contador) {
        setContador(data.contador);
        contadorCache.set(path, data.contador);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      console.error(
        `[usePageCounter] Erro ao buscar contador para ${path}:`,
        errorMessage,
      );
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [path, loading]);

  useEffect(() => {
    if (!contadorCache.has(path)) {
      fetchContador();
    }
  }, [path, fetchContador]);

  return { contador, loading, error, refetch: fetchContador };
}
