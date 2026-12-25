// src/hooks/useCarrinhoIngressos.ts
"use client";

import { useState, useMemo, useEffect } from "react";
import {
  META_DOACAO_KG,
  VALOR_INGRESSO_COMUM,
  VALOR_INGRESSO_ESPECIAL,
  KG_INGRESSO_COMUM,
  KG_INGRESSO_ESPECIAL,
  MIN_INGRESSOS_COMUNS_PARA_COMPRA,
  MAX_INGRESSOS_COMUNS_POR_CPF,
} from "@/data/ingressos";

export function useCarrinhoIngressos() {
  const [quantidadeComum, setQuantidadeComum] = useState(MIN_INGRESSOS_COMUNS_PARA_COMPRA);
  const [incluirSextoIngresso, setIncluirSextoIngresso] = useState(false);

  const sextoIngressoLiberado = quantidadeComum === MAX_INGRESSOS_COMUNS_POR_CPF;

  // Garante que o sexto ingresso seja desmarcado se a quantidade de comuns diminuir
  useEffect(() => {
    if (!sextoIngressoLiberado) {
      setIncluirSextoIngresso(false);
    }
  }, [sextoIngressoLiberado]);

  // Funções para manipular o estado
  const diminuir = () => setQuantidadeComum((q) => Math.max(q - 1, MIN_INGRESSOS_COMUNS_PARA_COMPRA));
  const aumentar = () => setQuantidadeComum((q) => Math.min(q + 1, MAX_INGRESSOS_COMUNS_POR_CPF));
  const alternarSextoIngresso = () => {
    if (sextoIngressoLiberado) {
      setIncluirSextoIngresso((v) => !v);
    }
  };

  // Cálculos derivados e memorizados. O "coração" da lógica de negócio.
  const carrinho = useMemo(() => {
    const total =
      quantidadeComum * VALOR_INGRESSO_COMUM +
      (incluirSextoIngresso ? VALOR_INGRESSO_ESPECIAL : 0);

    const kgAbatidos =
      quantidadeComum * KG_INGRESSO_COMUM +
      (incluirSextoIngresso ? KG_INGRESSO_ESPECIAL : 0);
      
    const quantidadeTotal = quantidadeComum + (incluirSextoIngresso ? 1 : 0);
    const kgRestantes = Math.max(META_DOACAO_KG - kgAbatidos, 0);
    const percentual = Math.min((kgAbatidos / META_DOACAO_KG) * 100, 100);

    return {
      total,
      kgAbatidos,
      quantidadeTotal,
      kgRestantes,
      percentual,
    };
  }, [quantidadeComum, incluirSextoIngresso]);

  // Retornamos um objeto com todos os valores e funções que o componente precisa
  return {
    quantidadeComum,
    incluirSextoIngresso,
    sextoIngressoLiberado,
    ...carrinho,
    diminuir,
    aumentar,
    alternarSextoIngresso,
    constantes: {
      MIN_INGRESSOS_COMUNS_PARA_COMPRA,
      MAX_INGRESSOS_COMUNS_POR_CPF,
      VALOR_INGRESSO_COMUM,
      VALOR_INGRESSO_ESPECIAL,
      META_DOACAO_KG,
    },
  };
}
