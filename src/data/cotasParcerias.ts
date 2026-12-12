export type TipoCotaParceria =
  | "alimentacao"
  | "racao"
  | "projeto-revela"
  | "permuta";

export type PeriodicidadeCota =
  | "mensal"
  | "anual"
  | "evento-unico"
  | "sob-consulta";

export type CotaParceria = {
  id: string;
  tipo: TipoCotaParceria;
  nome: string;
  descricao: string;
  periodicidade: PeriodicidadeCota;
  valorParcela?: number | null;
  quantidadeParcelas?: number | null;
  valorTotal?: number | null;
  quantidadeVagas?: number | null;
  percentualBonificacao?: number | null;
  pontosRanking?: "alto" | "medio" | "menor" | "nao-aplicavel";
  observacaoValor?: string;
  beneficios: string[];
  observacoes?: string[];
};

export const cotasParcerias: CotaParceria[] = [
  {
    id: "alimentacao-mensal-ecossistema",
    tipo: "alimentacao",
    nome: "Cota Mensal de Alimentação do Ecossistema",
    descricao:
      "Parceria fixa para empresas que desejam participar mensalmente das ações de alimentação vinculadas aos eventos e campanhas do ecossistema Hot Dogueres.",
    periodicidade: "mensal",
    valorParcela: 10000,
    quantidadeParcelas: 12,
    valorTotal: 120000,
    quantidadeVagas: 8,
    percentualBonificacao: 10,
    pontosRanking: "alto",
    beneficios: [
      "Visibilidade em todos os eventos e materiais oficiais do ecossistema durante o período contratado.",
      "Participação ativa nas ações de alimentação do ecossistema.",
      "Pontuação forte no Ranking do Bem.",
      "Bonificação de 10% nas compras de alimentos realizadas pelo ecossistema, conforme regras comerciais e disponibilidade.",
      "Associação da marca a um projeto social recorrente, organizado e com impacto mensurável.",
      "Presença como patrocinador fixo nos materiais dos eventos contemplados."
    ],
    observacoes: [
      "Modelo pensado para gerar fidelidade, previsibilidade e organização dos patrocinadores fixos.",
      "A cota não substitui contratos específicos de fornecimento, quando houver necessidade operacional."
    ]
  },
  {
    id: "alimentacao-festival-cultural",
    tipo: "alimentacao",
    nome: "Cota de Alimentação — Festival Cultural",
    descricao:
      "Cota especial para empresa que deseja participar da alimentação do maior evento do ecossistema, com grande visibilidade institucional.",
    periodicidade: "evento-unico",
    valorParcela: null,
    quantidadeParcelas: 1,
    valorTotal: 150000,
    quantidadeVagas: 1,
    percentualBonificacao: 10,
    pontosRanking: "alto",
    beneficios: [
      "Divulgação no maior evento do ecossistema Hot Dogueres.",
      "Participação na bonificação de 10% relacionada às compras de alimentos do ecossistema, conforme regras comerciais.",
      "Grande exposição institucional da marca durante a campanha e o evento.",
      "Vínculo direto com uma ação cultural, social e alimentar de grande alcance."
    ],
    observacoes: [
      "A empresa com maior pontuação no Ranking do Bem poderá conquistar uma vaga especial com acréscimo de 10% nos direitos de fornecimento de alimentos, totalizando até 20%, conforme regulamento específico.",
      "Os percentuais dependem das regras comerciais, disponibilidade e contratos vigentes."
    ]
  },
  {
    id: "racao-mensal-ecossistema",
    tipo: "racao",
    nome: "Cota Mensal de Ração do Ecossistema",
    descricao:
      "Parceria fixa para empresas que desejam participar mensalmente das ações voltadas à arrecadação e compra de ração para animais atendidos pelo ecossistema.",
    periodicidade: "mensal",
    valorParcela: 9000,
    quantidadeParcelas: 12,
    valorTotal: 108000,
    quantidadeVagas: 9,
    percentualBonificacao: 10,
    pontosRanking: "menor",
    beneficios: [
      "Participação recorrente nas ações de ração do ecossistema.",
      "Visibilidade nos materiais vinculados às campanhas de proteção animal e impacto social.",
      "Bonificação de 10% nas compras de ração realizadas pelo ecossistema, conforme regras comerciais e disponibilidade.",
      "Pontuação no Ranking do Bem em categoria específica, com peso menor que a categoria alimentação.",
      "Presença institucional em campanhas permanentes do ecossistema."
    ],
    observacoes: [
      "A pontuação desta cota será menor que a pontuação das cotas de alimentação.",
      "Modelo indicado para empresas do setor pet, atacadistas, distribuidores e marcas parceiras."
    ]
  },
  {
    id: "racao-festival-cultural",
    tipo: "racao",
    nome: "Cota de Ração — Festival Cultural",
    descricao:
      "Cota especial para empresa que deseja participar das ações de ração vinculadas ao grande evento do ecossistema.",
    periodicidade: "evento-unico",
    valorParcela: null,
    quantidadeParcelas: 1,
    valorTotal: 120000,
    quantidadeVagas: 1,
    percentualBonificacao: 10,
    pontosRanking: "medio",
    beneficios: [
      "Participação em ação especial de ração vinculada ao Festival Cultural.",
      "Bonificação de 10% sobre as rações arrecadadas ou compradas pelo ecossistema, conforme regras comerciais.",
      "Exposição institucional em materiais ligados ao evento e à causa animal.",
      "Fortalecimento da marca junto ao público solidário e ao setor pet."
    ],
    observacoes: [
      "Percentuais e entregas deverão ser formalizados no contrato da parceria.",
      "A operação depende da demanda real, logística e parceiros envolvidos."
    ]
  },
  {
    id: "permuta-anual-eventos",
    tipo: "permuta",
    nome: "Permuta Anual para Todos os Eventos",
    descricao:
      "Modelo em que uma empresa assume uma categoria de produto ou serviço durante todos os eventos do ano, como água mineral, pães, batatinha, insumos ou estrutura.",
    periodicidade: "anual",
    valorParcela: null,
    quantidadeParcelas: null,
    valorTotal: null,
    quantidadeVagas: null,
    percentualBonificacao: null,
    pontosRanking: "medio",
    observacaoValor:
      "Valor sob consulta, pois depende da quantidade anual projetada, reajustes, logística, marca, produto e calendário de eventos.",
    beneficios: [
      "Exclusividade ou preferência em uma categoria específica, quando acordado em contrato.",
      "Presença recorrente da marca nos materiais dos eventos contemplados.",
      "Organização antecipada da operação anual.",
      "Possibilidade de vínculo institucional forte com o ecossistema Hot Dogueres.",
      "Pontuação no Ranking do Bem conforme volume, recorrência e impacto da permuta."
    ],
    observacoes: [
      "Exemplo: a empresa assume toda a água mineral prevista para os eventos do ano.",
      "A quantidade será calculada com base no calendário anual e poderá ser reajustada conforme crescimento dos eventos."
    ]
  },
  {
    id: "permuta-grande-evento",
    tipo: "permuta",
    nome: "Permuta para Grande Evento",
    descricao:
      "Modelo voltado para empresas que desejam fornecer produtos ou serviços para um grande evento específico, como o Festival Cultural.",
    periodicidade: "evento-unico",
    valorParcela: null,
    quantidadeParcelas: null,
    valorTotal: null,
    quantidadeVagas: null,
    percentualBonificacao: null,
    pontosRanking: "medio",
    observacaoValor:
      "Valor sob consulta, pois depende do item fornecido, quantidade necessária, logística, reajustes e tamanho do evento.",
    beneficios: [
      "Participação direta em um evento de grande visibilidade.",
      "Divulgação institucional nos materiais relacionados ao evento.",
      "Possibilidade de exclusividade por categoria, quando acordado.",
      "Pontuação no Ranking do Bem conforme relevância e impacto da permuta."
    ],
    observacoes: [
      "Exemplos de categorias: pão, batatinha, água mineral, bebidas, estrutura, transporte, brindes e insumos.",
      "Cada permuta deverá ter descrição clara dos itens, quantidades, prazos e responsabilidades."
    ]
  },
  {
    id: "projeto-revela-um-aluno",
    tipo: "projeto-revela",
    nome: "Projeto Revela — Apoio Mensal para 1 Aluno",
    descricao:
      "Cota para empresa que deseja apoiar diretamente a formação de um aluno participante do Projeto Hot Dogueres Revela.",
    periodicidade: "mensal",
    valorParcela: 850,
    quantidadeParcelas: 12,
    valorTotal: 10200,
    quantidadeVagas: null,
    percentualBonificacao: null,
    pontosRanking: "medio",
    beneficios: [
      "Apoio direto à formação de um aluno do Projeto Revela.",
      "Reconhecimento institucional como empresa apoiadora da educação, cultura e transformação social.",
      "Possibilidade de acompanhar indicadores e evolução geral do projeto.",
      "Pontuação no Ranking do Bem conforme regulamento."
    ],
    observacoes: [
      "A identificação do aluno apoiado pode depender de autorização, regras de proteção de imagem e política do projeto.",
      "O apoio é destinado à manutenção e desenvolvimento do projeto."
    ]
  },
  {
    id: "projeto-revela-trinta-alunos",
    tipo: "projeto-revela",
    nome: "Projeto Revela — Apoio Mensal para 30 Alunos",
    descricao:
      "Cota para empresa que deseja assumir uma turma de 30 alunos do Projeto Hot Dogueres Revela.",
    periodicidade: "mensal",
    valorParcela: 25000,
    quantidadeParcelas: 12,
    valorTotal: 300000,
    quantidadeVagas: null,
    percentualBonificacao: null,
    pontosRanking: "alto",
    beneficios: [
      "Apoio mensal a uma turma de 30 alunos.",
      "Forte posicionamento institucional em educação, cultura e impacto social.",
      "Grande destaque como empresa parceira do Projeto Revela.",
      "Pontuação elevada no Ranking do Bem.",
      "Possibilidade de ações institucionais ligadas ao desenvolvimento da turma, conforme regras do projeto."
    ],
    observacoes: [
      "A parceria deverá respeitar as regras de proteção de imagem, autorização de responsáveis e política pedagógica do projeto.",
      "A execução depende da disponibilidade de turma, calendário e estrutura."
    ]
  },
  {
    id: "projeto-revela-transporte",
    tipo: "projeto-revela",
    nome: "Projeto Revela — Transporte Mensal para 30 Crianças",
    descricao:
      "Cota mensal destinada a cobrir o transporte de 30 crianças participantes do Projeto Hot Dogueres Revela.",
    periodicidade: "mensal",
    valorParcela: 8000,
    quantidadeParcelas: 12,
    valorTotal: 96000,
    quantidadeVagas: null,
    percentualBonificacao: null,
    pontosRanking: "medio",
    beneficios: [
      "Apoio direto à mobilidade das crianças do Projeto Revela.",
      "Reconhecimento como empresa parceira da permanência dos alunos no projeto.",
      "Visibilidade institucional nas comunicações relacionadas ao Projeto Revela.",
      "Pontuação no Ranking do Bem conforme regulamento."
    ],
    observacoes: [
      "Valores podem ser ajustados conforme rota, quantidade de alunos, combustível, fornecedor e calendário.",
      "A contratação do transporte deverá seguir critérios de segurança e documentação."
    ]
  },
  {
    id: "projeto-revela-alimentacao",
    tipo: "projeto-revela",
    nome: "Projeto Revela — Alimentação Mensal",
    descricao:
      "Cota mensal destinada à alimentação das crianças participantes do Projeto Hot Dogueres Revela.",
    periodicidade: "mensal",
    valorParcela: 8000,
    quantidadeParcelas: 12,
    valorTotal: 96000,
    quantidadeVagas: null,
    percentualBonificacao: null,
    pontosRanking: "medio",
    beneficios: [
      "Apoio direto à alimentação dos participantes do Projeto Revela.",
      "Reconhecimento institucional em uma frente essencial do projeto.",
      "Visibilidade como empresa parceira da nutrição e cuidado das crianças.",
      "Pontuação no Ranking do Bem conforme regulamento."
    ],
    observacoes: [
      "Valores podem variar conforme quantidade de crianças, cardápio, fornecedores e calendário.",
      "A execução deve respeitar critérios de qualidade, segurança alimentar e logística."
    ]
  },
  {
    id: "projeto-revela-adotar-artista",
    tipo: "projeto-revela",
    nome: "Projeto Revela — Adotar um Artista por 1 Ano",
    descricao:
      "Cota para empresa que deseja apoiar o desenvolvimento de um artista participante do Projeto Revela durante um ano.",
    periodicidade: "anual",
    valorParcela: null,
    quantidadeParcelas: null,
    valorTotal: null,
    quantidadeVagas: null,
    percentualBonificacao: null,
    pontosRanking: "medio",
    observacaoValor:
      "Valor sob consulta, conforme necessidade do artista, plano de desenvolvimento, materiais, aulas, transporte, alimentação e acompanhamento.",
    beneficios: [
      "Apoio personalizado ao desenvolvimento de um artista do Projeto Revela.",
      "Reconhecimento como empresa madrinha ou apoiadora do artista, conforme autorização e regulamento.",
      "Possibilidade de acompanhar a evolução geral do artista dentro do projeto.",
      "Associação da marca à formação cultural e social de novos talentos."
    ],
    observacoes: [
      "A identificação pública do artista depende de autorização, proteção de imagem e regras do projeto.",
      "A cota deverá ser formalizada com escopo, duração, entregas e responsabilidades."
    ]
  },
  {
    id: "projeto-revela-despesas-mensais",
    tipo: "projeto-revela",
    nome: "Projeto Revela — Cobertura de Despesas Mensais",
    descricao:
      "Cota para empresa que deseja cobrir despesas mensais recorrentes do Projeto Hot Dogueres Revela.",
    periodicidade: "mensal",
    valorParcela: null,
    quantidadeParcelas: null,
    valorTotal: null,
    quantidadeVagas: null,
    percentualBonificacao: null,
    pontosRanking: "medio",
    observacaoValor:
      "Valor sob consulta, conforme despesas assumidas: equipe, espaço, materiais, transporte, alimentação, estrutura, comunicação ou operação.",
    beneficios: [
      "Apoio direto à continuidade operacional do Projeto Revela.",
      "Reconhecimento institucional como empresa mantenedora ou apoiadora do projeto.",
      "Pontuação no Ranking do Bem conforme impacto e valor da cota.",
      "Possibilidade de destaque em materiais institucionais do projeto."
    ],
    observacoes: [
      "As despesas cobertas deverão ser descritas em contrato.",
      "A parceria pode ser ajustada conforme necessidade real do projeto."
    ]
  }
];

export function formatarMoeda(valor?: number | null) {
  if (valor === null || valor === undefined) {
    return "Sob consulta";
  }

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(valor);
}

export function obterCotaParceriaPorId(id: string) {
  return cotasParcerias.find((cota) => cota.id === id);
}

export function obterCotasPorTipo(tipo: TipoCotaParceria) {
  return cotasParcerias.filter((cota) => cota.tipo === tipo);
}

export function calcularResumoCota(cota: CotaParceria) {
  const valorParcelaFormatado = formatarMoeda(cota.valorParcela);
  const valorTotalFormatado = formatarMoeda(cota.valorTotal);

  if (cota.valorTotal && cota.quantidadeParcelas && cota.valorParcela) {
    return `${cota.quantidadeParcelas} parcelas de ${valorParcelaFormatado}, totalizando ${valorTotalFormatado}`;
  }

  if (cota.valorTotal) {
    return `Valor total de ${valorTotalFormatado}`;
  }

  if (cota.valorParcela) {
    return `${valorParcelaFormatado} por mês`;
  }

  return cota.observacaoValor || "Valor sob consulta";
}
