export const PONTOS_RANKING_DO_BEM = {
  INGRESSO_COMUM_APROVADO: 100,
  INGRESSO_ETERNIZADO_COLECIONAVEL: 200,
  INGRESSO_PROJETO_REVELA: 100,

  COTA_PROJETO_REVELA_100: 500,
  COTA_PROJETO_REVELA_200: 800,
  COTA_PROJETO_REVELA_325: 1000,
  COTA_PROJETO_REVELA_650: 1500,

  CAMISA_OFICIAL: 25,
  KIT_SOLIDARIO_PEQUENO: 10,
  KIT_SOLIDARIO_MEDIO: 20,
  KIT_SOLIDARIO_GRANDE: 30,
  KIT_MAXIMO: 50,
  LIVRO_1_OU_BOX: 100,
  DEMAIS_LIVROS: 80,
  CLUBE_MEMBROS_ATIVO: 50,

  PARCEIRO_MENSAL_ALIMENTACAO: 1000,
  PARCEIRO_MENSAL_ALIMENTACAO_ANIMAL: 800,
  PATROCINIO_ESPECIAL_ALIMENTACAO: 15000,
  PATROCINIO_ESPECIAL_ALIMENTACAO_ANIMAL: 12000,
  ATIVACAO_MARCA_EVENTO: 150,
  PRESENCA_REPRESENTANTE_EVENTO: 100,
  APOIO_LOGISTICO_MINIMO: 100,
  APOIO_LOGISTICO_MAXIMO: 1000,
  DOACAO_ALIMENTO_KG: 10,
  DOACAO_RACAO_KG: 10,
} as const;

export const REGRAS_PESSOA_FISICA_ATUALIZADAS = [
  {
    acao: "Ingresso comum aprovado",
    pontos: PONTOS_RANKING_DO_BEM.INGRESSO_COMUM_APROVADO,
  },
  {
    acao: "Ingresso eternizado/colecionável aprovado",
    pontos: PONTOS_RANKING_DO_BEM.INGRESSO_ETERNIZADO_COLECIONAVEL,
  },
  {
    acao: "Ingresso Projeto Revela aprovado",
    pontos: PONTOS_RANKING_DO_BEM.INGRESSO_PROJETO_REVELA,
  },
  {
    acao: "Cota Projeto Revela R$ 100",
    pontos: PONTOS_RANKING_DO_BEM.COTA_PROJETO_REVELA_100,
  },
  {
    acao: "Cota Projeto Revela R$ 200",
    pontos: PONTOS_RANKING_DO_BEM.COTA_PROJETO_REVELA_200,
  },
  {
    acao: "Cota Projeto Revela R$ 325",
    pontos: PONTOS_RANKING_DO_BEM.COTA_PROJETO_REVELA_325,
  },
  {
    acao: "Cota Projeto Revela R$ 650",
    pontos: PONTOS_RANKING_DO_BEM.COTA_PROJETO_REVELA_650,
  },
  {
    acao: "Camisa oficial aprovada",
    pontos: PONTOS_RANKING_DO_BEM.CAMISA_OFICIAL,
  },
  {
    acao: "Kit solidário pequeno",
    pontos: PONTOS_RANKING_DO_BEM.KIT_SOLIDARIO_PEQUENO,
  },
  {
    acao: "Kit solidário médio",
    pontos: PONTOS_RANKING_DO_BEM.KIT_SOLIDARIO_MEDIO,
  },
  {
    acao: "Kit solidário grande",
    pontos: PONTOS_RANKING_DO_BEM.KIT_SOLIDARIO_GRANDE,
  },
  {
    acao: "Kit máximo",
    pontos: PONTOS_RANKING_DO_BEM.KIT_MAXIMO,
  },
  {
    acao: "Livro 1 / Box especial",
    pontos: PONTOS_RANKING_DO_BEM.LIVRO_1_OU_BOX,
  },
  {
    acao: "Demais livros",
    pontos: PONTOS_RANKING_DO_BEM.DEMAIS_LIVROS,
  },
  {
    acao: "Clube de membros ativo",
    pontos: `${PONTOS_RANKING_DO_BEM.CLUBE_MEMBROS_ATIVO} pontos por ciclo aprovado`,
  },
];

export const REGRAS_EMPRESAS_ATUALIZADAS = [
  {
    acao: "Parceiro mensal — Alimentação",
    pontos: `${PONTOS_RANKING_DO_BEM.PARCEIRO_MENSAL_ALIMENTACAO} pontos por mês pago`,
  },
  {
    acao: "Parceiro mensal — Alimentação Animal",
    pontos: `${PONTOS_RANKING_DO_BEM.PARCEIRO_MENSAL_ALIMENTACAO_ANIMAL} pontos por mês pago`,
  },
  {
    acao: "Cota Projeto Revela R$ 100",
    pontos: PONTOS_RANKING_DO_BEM.COTA_PROJETO_REVELA_100,
  },
  {
    acao: "Cota Projeto Revela R$ 200",
    pontos: PONTOS_RANKING_DO_BEM.COTA_PROJETO_REVELA_200,
  },
  {
    acao: "Cota Projeto Revela R$ 325",
    pontos: PONTOS_RANKING_DO_BEM.COTA_PROJETO_REVELA_325,
  },
  {
    acao: "Cota Projeto Revela R$ 650",
    pontos: PONTOS_RANKING_DO_BEM.COTA_PROJETO_REVELA_650,
  },
  {
    acao: "Patrocínio especial de R$ 150.000",
    pontos: PONTOS_RANKING_DO_BEM.PATROCINIO_ESPECIAL_ALIMENTACAO,
  },
  {
    acao: "Patrocínio especial de R$ 120.000",
    pontos: PONTOS_RANKING_DO_BEM.PATROCINIO_ESPECIAL_ALIMENTACAO_ANIMAL,
  },
  {
    acao: "Presença de representante em evento",
    pontos: PONTOS_RANKING_DO_BEM.PRESENCA_REPRESENTANTE_EVENTO,
  },
  {
    acao: "Ativação de marca em evento",
    pontos: PONTOS_RANKING_DO_BEM.ATIVACAO_MARCA_EVENTO,
  },
  {
    acao: "Doação de alimento",
    pontos: `${PONTOS_RANKING_DO_BEM.DOACAO_ALIMENTO_KG} pontos por kg validado`,
  },
  {
    acao: "Doação de ração",
    pontos: `${PONTOS_RANKING_DO_BEM.DOACAO_RACAO_KG} pontos por kg validado`,
  },
  {
    acao: "Apoio logístico validado",
    pontos: "100 a 1.000 pontos",
  },
  {
    acao: "Permuta aprovada",
    pontos: "Conforme avaliação da equipe",
  },
];

export function normalizarTextoRanking(valor: unknown) {
  return String(valor || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function calcularPontosCotaProjetoRevela(valor: number) {
  const valorArredondado = Math.round(Number(valor || 0));

  if (valorArredondado >= 650) {
    return PONTOS_RANKING_DO_BEM.COTA_PROJETO_REVELA_650;
  }

  if (valorArredondado >= 325) {
    return PONTOS_RANKING_DO_BEM.COTA_PROJETO_REVELA_325;
  }

  if (valorArredondado >= 200) {
    return PONTOS_RANKING_DO_BEM.COTA_PROJETO_REVELA_200;
  }

  if (valorArredondado >= 100) {
    return PONTOS_RANKING_DO_BEM.COTA_PROJETO_REVELA_100;
  }

  return 0;
}

export function calcularPontosParceiroMensal(params: {
  modalidade?: string | null;
  valor?: number | null;
}) {
  const modalidade = normalizarTextoRanking(params.modalidade);
  const valor = Number(params.valor || 0);

  if (
    modalidade.includes("alimentacao animal") ||
    modalidade.includes("alimentacao-animal") ||
    modalidade.includes("racao") ||
    modalidade.includes("ração")
  ) {
    return PONTOS_RANKING_DO_BEM.PARCEIRO_MENSAL_ALIMENTACAO_ANIMAL;
  }

  if (
    modalidade.includes("alimentacao") ||
    modalidade.includes("alimentação") ||
    valor >= 10000
  ) {
    return PONTOS_RANKING_DO_BEM.PARCEIRO_MENSAL_ALIMENTACAO;
  }

  return 0;
}

export function calcularPontosPedidoRanking(params: {
  tipo?: string | null;
  categoria?: string | null;
  produto?: string | null;
  titulo?: string | null;
  plano?: string | null;
  modalidade?: string | null;
  quantidade?: number | null;
  valor?: number | null;
  total?: number | null;
  metadata?: Record<string, unknown> | null;
}) {
  const texto = normalizarTextoRanking(
    [
      params.tipo,
      params.categoria,
      params.produto,
      params.titulo,
      params.plano,
      params.modalidade,
      params.metadata?.tipo,
      params.metadata?.categoria,
      params.metadata?.produto,
      params.metadata?.titulo,
      params.metadata?.plano,
      params.metadata?.modalidade,
    ].join(" "),
  );

  const quantidade = Math.max(1, Number(params.quantidade || 1));
  const valor = Number(params.valor || params.total || 0);

  if (
    texto.includes("projeto revela") &&
    (texto.includes("cota") || texto.includes("mensal"))
  ) {
    return calcularPontosCotaProjetoRevela(valor);
  }

  if (texto.includes("projeto revela") && texto.includes("ingresso")) {
    return PONTOS_RANKING_DO_BEM.INGRESSO_PROJETO_REVELA * quantidade;
  }

  if (
    texto.includes("eternizado") ||
    texto.includes("eternizados") ||
    texto.includes("colecionavel") ||
    texto.includes("colecionável")
  ) {
    return PONTOS_RANKING_DO_BEM.INGRESSO_ETERNIZADO_COLECIONAVEL * quantidade;
  }

  if (texto.includes("ingresso")) {
    return PONTOS_RANKING_DO_BEM.INGRESSO_COMUM_APROVADO * quantidade;
  }

  if (texto.includes("parceiro") || texto.includes("parceria")) {
    return calcularPontosParceiroMensal({
      modalidade: params.modalidade || params.plano || params.produto,
      valor,
    });
  }

  if (texto.includes("clube")) {
    return PONTOS_RANKING_DO_BEM.CLUBE_MEMBROS_ATIVO;
  }

  if (texto.includes("camisa")) {
    return PONTOS_RANKING_DO_BEM.CAMISA_OFICIAL * quantidade;
  }

  if (texto.includes("livro") || texto.includes("box")) {
    if (texto.includes("box") || texto.includes("livro 1")) {
      return PONTOS_RANKING_DO_BEM.LIVRO_1_OU_BOX * quantidade;
    }

    return PONTOS_RANKING_DO_BEM.DEMAIS_LIVROS * quantidade;
  }

  return 0;
}
