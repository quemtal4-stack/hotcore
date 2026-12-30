// Página temporária para testar a API de acessos
"use client";

import { useEffect, useState } from "react";

export default function TesteApiAcessoPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("/api/acesso?path=/");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setData(result);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return <div>Carregando...</div>;
  }

  return (
    <div style={{ padding: "2rem", fontFamily: "monospace", color: "black" }}>
      <h1>Teste da API /api/acesso</h1>
      <p>Esta página testa a API que alimenta o contador de acessos.</p>
      
      {error && (
        <div>
          <h2>Erro na Chamada da API:</h2>
          <pre style={{ color: "red", background: "#fdd", padding: "1rem" }}>
            {error}
          </pre>
        </div>
      )}

      {data && (
        <div>
          <h2>Resposta da API (Sucesso):</h2>
          <pre style={{ background: "#dfd", padding: "1rem" }}>
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
