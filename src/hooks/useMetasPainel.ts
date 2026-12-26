// Em: src/hooks/useMetasPainel.ts

import { useMetaImpacto } from "@/hooks/useMetaImpacto";

// Funções utilitárias que poderiam estar em /lib/formatters.ts
function formatarNumero(valor: number, sufixo = "") {
  const numeroSeguro = Number.isFinite(valor) ? valor : 0;
  return `${new Intl.NumberFormat("pt-BR").format(numeroSeguro)}${sufixo}`;
}

function calcularPercentual(valorAtual: number, meta: number) {
  if (!Number.isFinite(valorAtual) || !Number.isFinite(meta) || meta <= 0) return 0;
  return Math.min((valorAtual / meta) * 100, 100);
}

export function useMetasPainel() {
  const { data, loading, error } = useMetaImpacto();

  if (loading || error || !data) {
    return { dadosIngressos: null, dadosAlimentos: null, dadosRacao: null, loading, error };
  }

  // --- Cálculos para Ingressos ---
  const metaIngressos = data.meta?.ingressos ?? 0;
  const ingressosVendidos = data.ingressos?.vendidos ?? 0;
  const ingressosRestantes = Math.max(metaIngressos - ingressosVendidos, 0);
  const percentualIngressos = calcularPercentual(ingressosVendidos, metaIngressos);
  const ingressosOutros = Math.max(
    (data.ingressos?.comuns ?? 0) -
    (data.ingressos?.fixos ?? 0) -
    (data.ingressos?.eventos ?? 0) -
    (data.ingressos?.arquivo ?? 0),
    0
  );

  const dadosIngressos = {
    tema: "vermelho" as const,
    titulo: "Meta de Ingressos",
    valorAtualFormatado: formatarNumero(ingressosVendidos),
    metaFinalFormatada: formatarNumero(metaIngressos),
    unidadeSingular: "ingresso",
    unidadePlural: "ingressos",
    valorRestanteFormatado: formatarNumero(ingressosRestantes),
    percentual: percentualIngressos,
    cardsDecomposicao: [
      { titulo: "Ingressos fixos", valor: formatarNumero(data.ingressos?.fixos ?? 0) },
      { titulo: "Ingressos eventos", valor: formatarNumero(data.ingressos?.eventos ?? 0) },
      { titulo: "Eternizados", valor: formatarNumero(data.ingressos?.eternizados ?? 0) },
      { titulo: "Ingresso Arquivo", valor: formatarNumero(data.ingressos?.arquivo ?? 0) },
    ].concat(ingressosOutros > 0 ? [{ titulo: "Outros Ingressos", valor: formatarNumero(ingressosOutros) }] : []),
    notaRodape: "Contagem inclui ingressos fixos, de eventos, eternizados e Ingresso Arquivo com pagamento aprovado.",
  };

  // --- Cálculos para Alimentos ---
  const metaAlimentosKg = data.meta?.alimentos_kg ?? 0;
  const alimentosKg = data.alimentos?.kg ?? 0;
  const alimentosRestantesKg = Math.max(metaAlimentosKg - alimentosKg, 0);
  const percentualAlimentos = calcularPercentual(alimentosKg, metaAlimentosKg);

  const dadosAlimentos = {
    tema: "verde" as const,
    titulo: "Meta de Alimentos",
    valorAtualFormatado: formatarNumero(alimentosKg, " kg"),
    metaFinalFormatada: formatarNumero(metaAlimentosKg, " kg"),
    unidadeSingular: "kg",
    unidadePlural: "kg",
    valorRestanteFormatado: formatarNumero(alimentosRestantesKg),
    percentual: percentualAlimentos,
    cardsDecomposicao: [
      { titulo: "Por ingressos", valor: formatarNumero(data.fontes?.ingressos_kg ?? 0, " kg") },
      { titulo: "Por kits", valor: formatarNumero(data.fontes?.kits_kg ?? 0, " kg") },
      { titulo: "Por membros", valor: formatarNumero(data.fontes?.membros_kg ?? 0, " kg") },
      { titulo: "Outros", valor: formatarNumero(data.fontes?.outros_kg ?? 0, " kg") },
    ],
  };

  // --- Cálculos para Ração (PROJETANDO O FUTURO) ---
  // Usamos ?. para acessar 'racao_kg' de forma segura. Se data.meta não existir ou não tiver 'racao_kg', não quebra.
  // Usamos ?? para definir 10000 como um valor padrão caso o resultado seja nulo.
  const metaRacaoKg = (data.meta as any)?.racao_kg ?? 10000; // Exemplo
  // A mesma lógica aqui. Se 'data.racao' não existir na API ainda, usamos 0 como padrão.
  const racaoKg = (data as any)?.racao?.kg ?? 0;
  const racaoRestantesKg = Math.max(metaRacaoKg - racaoKg, 0);
  const percentualRacao = calcularPercentual(racaoKg, metaRacaoKg);
  
  const dadosRacao = {
    tema: "azul" as const,
    titulo: "Meta de Ração",
    valorAtualFormatado: formatarNumero(racaoKg, " kg"),
    metaFinalFormatada: formatarNumero(metaRacaoKg, " kg"),
    unidadeSingular: "kg",
    unidadePlural: "kg",
    valorRestanteFormatado: formatarNumero(racaoRestantesKg),
    percentual: percentualRacao,
    cardsDecomposicao: [
        // Adicionar fontes de ração quando os dados existirem na API
        { titulo: "Arrecadado", valor: formatarNumero(racaoKg, " kg") }
    ],
  };

  return { dadosIngressos, dadosAlimentos, dadosRacao, loading, error };
}
