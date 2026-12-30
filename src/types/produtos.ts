// Em: src/types/produtos.ts

// Garantimos que todos os status usados no config sejam válidos.
export type ProdutoStatus = "Ativo" | "Em preparação" | "Planejado";

// A correção principal: incluímos TODOS os valores de `tipo`
// que você está usando no arquivo de configuração.
export type TipoProduto =
  | "Loja Solidária"
  | "Livro / Produto Solidário"
  | "Área do Colecionador"
  | "Doação Solidária"
  | "Doação Animal"
  | "Assinatura"
  | "Assinatura Empresarial"
  | "Campanha Permanente";

// A INTERFACE COMPLETA E CORRIGIDA:
export interface Produto {
  // --- Propriedades que já estavam corretas ---
  nome: string;
  tipo: TipoProduto;
  status: ProdutoStatus;
  observacao: string;
  destaque: string;

  // --- Propriedades que estavam faltando e causaram os erros ---
  id: string; // Para a `key` do React e lógicas futuras
  titulo: string; // Para o `h2` e o `alt` da imagem
  valor: number; // Valor original do produto
  valor_membro?: number | null; // Opcional, para membros
  descricao?: string | null; // Opcional
  imagem?: string | null; // Opcional
}
