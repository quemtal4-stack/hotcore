// Em: src/types/produtos.ts (VERSÃO CORRETA E ÚNICA)

// Garantimos que todos os status usados no config sejam válidos.
export type ProdutoStatus = "Ativo" | "Em preparação" | "Planejado";

// A lista completa e correta de tipos de produto.
export type TipoProduto =
  | "Loja Solidária"
  | "Livro / Produto Solidário"
  | "Área do Colecionador"
  | "Doação Solidária"
  | "Doação Animal"
  | "Assinatura"
  | "Assinatura Empresarial"
  | "Campanha Permanente";

// A interface completa e correta do Produto.
export interface Produto {
  nome: string;
  tipo: TipoProduto;
  status: ProdutoStatus;
  observacao: string;
  destaque: string;
}
