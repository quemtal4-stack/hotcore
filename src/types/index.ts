// ==========================================
// TYPES GERAIS - HOTCORE
// ==========================================

export type CollectibleTicket = {
  id: string;
  title: string;
  eventName: string;
  edition: string;
  imageUrl: string;
  price: number;
};

export type CartItem = {
  id: string;
  ticketId: string;
  title: string;
  eventName: string;
  edition: string;
  imageUrl: string;
  unitPrice: number;
  quantity: number;
};

// ==========================================
// TYPES DE PRODUTOS
// ==========================================

export type TipoProduto =
  | "ingresso"
  | "livro"
  | "kit"
  | "clube"
  | "camisa"
  | "produto-loja";

export type Produto = {
  id: string;
  titulo: string;
  descricao: string;
  valor: number;
  valorMembro?: number;
  imagem?: string;
  tipo: TipoProduto;
  bloqueado?: boolean;
  disponivel?: boolean;
};
