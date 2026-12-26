// src/hooks/useProjetoRevela.ts (Versão Corrigida)

"use client";

import { useState, useEffect } from "react";
// 1. IMPORTAMOS O TIPO DO NOSSO NOVO ARQUIVO CENTRAL
import { type ProjetoRevelaApiResponse } from "@/types/api"; 
import { obterPrimeiroNumeroValido, converterParaNumero } from "@/lib/formatters";

// A definição do tipo foi removida daqui, pois agora é importada.

const META_PROJETO_REVELA_REAIS = 60000;

function obterMetaDaResposta(dados: ProjetoRevelaApiResponse): number {
  if (typeof dados.meta === "object" && dados.meta !== null) {
    return obterPrimeiroNumeroValido(
      dados.meta_implantacao,
      dados.meta.implantacao_reais,
      dados.meta.implantacao,
      dados.meta.projeto_revela,
      dados.meta.valor,
      META_PROJETO_REVELA_REAIS,
    );
  }

  return obterPrimeiroNumeroValido(
    dados.meta_implantacao,
    dados.meta,
    META_PROJETO_REVELA_REAIS,
  );
}

export function useProjetoRevela() {
  const [totalArrecadado, setTotalArrecadado] = useState(0);
  const [metaProjetoRevela, setMetaProjetoRevela] = useState(META_PROJETO_REVELA_REAIS);
  const [atualizadoEm, setAtualizadoEm] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    let componenteAtivo = true;

    async function carregarDados() {
      try {
        const resposta = await fetch("/api/metas/projeto-revela", { cache: "no-store" });
        if (!resposta.ok) throw new Error("API falhou");
        
        const dados = (await resposta.json()) as ProjetoRevelaApiResponse;

        const total = obterPrimeiroNumeroValido(
          dados.implantacao?.arrecadado_reais,
          dados.total_implantacao_projeto_revela,
          dados.total_arrecadado,
          dados.arrecadado,
          dados.total,
          dados.valor_total
        );

        const meta = obterMetaDaResposta(dados);

        if (componenteAtivo) {
          setTotalArrecadado(total);
          setMetaProjetoRevela(meta || META_PROJETO_REVELA_REAIS);
          setAtualizadoEm(dados.atualizado_em || null);
          setErro(false);
        }
      } catch {
        if (componenteAtivo) setErro(true);
      } finally {
        if (componenteAtivo) setCarregando(false);
      }
    }

    carregarDados();
    const intervalo = setInterval(carregarDados, 30000);

    return () => {
      componenteAtivo = false;
      clearInterval(intervalo);
    };
  }, []);

  return { totalArrecadado, metaProjetoRevela, atualizadoEm, carregando, erro };
}
