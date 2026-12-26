// src/types/api.ts

export type ProjetoRevelaApiResponse = {
  total_implantacao_projeto_revela?: number | string;
  total_arrecadado?: number | string;
  arrecadado?: number | string;
  total?: number | string;
  valor_total?: number | string;
  meta_implantacao?: number | string;
  percentual?: number | string;
  atualizado_em?: string;

  meta?: number | string | {
    implantacao?: number | string;
    projeto_revela?: number | string;
    valor?: number | string;
    implantacao_reais?: number | string;
    mensal_recorrente_reais?: number | string;
  };

  implantacao?: {
    arrecadado_reais?: number | string;
    restante_reais?: number | string;
    percentual?: number | string;
  };

  fontes?: {
    cotas_reais?: number | string;
    ingressos_reais?: number | string;
    outros_reais?: number | string;
  };

  resumo?: {
    total_pedidos?: number;
    total_cotas?: number;
    total_pedidos_ingressos?: number;
    quantidade_ingressos?: number;
  };
};
