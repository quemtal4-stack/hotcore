// Em: src/types/relatorios.d.ts

/** Resumo consolidado de um mês específico. */
export interface AdminResumoVendasMensal {
  mes_referencia: string;
  ano_referencia: number;
  numero_mes: number;
  itens_vendidos: number;
  pedidos_aprovados: number;
  valor_total_produtos: number;
  valor_total_frete: number;
  valor_total_geral: number;
  kg_alimentos_total: number;
  ingressos_simbolicos_total: number;
  ingressos_comuns_total: number;
  ingressos_eternizados_total: number;
  clube_membros_total: number;
  camisas_membros_total: number;
  camisas_nao_membros_total: number;
};

/** Detalhamento de vendas por produto em um mês específico. */
export interface AdminRelatorioVendasMensal {
  mes_referencia: string;
  ano_referencia: number;
  numero_mes: number;
  grupo_produto: string;
  produto_relatorio: string;
  quantidade_vendida: number;
  valor_unitario_medio: number;
  valor_total: number;
  valor_frete_total: number;
  total_pedido_com_frete: number;
  kg_alimentos_total: number;
  ingressos_simbolicos_total: number;
  total_pedidos: number;
};

/** Resumo consolidado de um ano inteiro. */
export interface AdminResumoVendasAnual {
  ano_referencia: number;
  itens_vendidos: number;
  pedidos_aprovados: number;
  valor_total_produtos: number;
  valor_total_frete: number;
  valor_total_geral: number;
  kg_alimentos_total: number;
  ingressos_simbolicos_total: number;
  ingressos_comuns_total: number;
  ingressos_eternizados_total: number;
  clube_membros_total: number;
  camisas_membros_total: number;
  camisas_nao_membros_total: number;
};

/** Detalhamento de vendas por produto em um ano inteiro. */
export interface AdminRelatorioVendasAnual {
  ano_referencia: number;
  grupo_produto: string;
  produto_relatorio: string;
  quantidade_vendida: number;
  valor_unitario_medio: number;
  valor_total: number;
  valor_frete_total: number;
  total_pedido_com_frete: number;
  kg_alimentos_total: number;
  ingressos_simbolicos_total: number;
  total_pedidos: number;
};
