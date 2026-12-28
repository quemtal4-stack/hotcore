// Em: src/lib/criar-pedido-helpers.ts
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase-admin";

// --- Tipos de Resposta para o Contrato ---
type SuccessResponse = {
  success: true;
  data: {
    pessoa: object;
    pedido: object;
  };
};

type ErrorResponse = {
  success: false;
  error: string;
  details?: any;
  status?: number;
};

type PedidoResponse = Promise<SuccessResponse | ErrorResponse>;

// --- Schema de Validação com Zod ---
export const CriarPedidoSchema = z.object({
  nome: z.string().trim().min(1, "Nome é obrigatório."),
  email: z.string().trim().email("Email inválido."),
  whatsapp: z.string().trim().optional(),
  produto: z.string().trim().optional(),
  categoria: z.string().trim().optional(),
  tamanho: z.string().trim().optional(),
  quantidade: z.coerce.number().int().min(1).default(1),
  valor_unitario: z.coerce.number().min(0).default(0),
  valor_frete: z.coerce.number().min(0).default(0),
  forma_entrega: z.enum(["retirada", "entrega"]).default("retirada"),
  endereco_entrega: z.record(z.string(), z.unknown()).nullable().default(null),
});

type PedidoData = z.infer<typeof CriarPedidoSchema>;

// --- O "Cérebro" da Criação de Pedidos ---
export async function processarCriacaoPedido(data: PedidoData): PedidoResponse {
  try {
    const {
      nome,
      email,
      quantidade,
      valor_unitario,
      valor_frete,
      ...restoDosDados
    } = data;

    // 1. Encontrar ou criar a pessoa (find-or-create pattern)
    const { data: pessoa, error: erroPessoa } = await findOrCreatePessoa({
      nome,
      email,
      whatsapp: restoDosDados.whatsapp,
    });

    if (erroPessoa || !pessoa) {
      return {
        success: false,
        error: "Falha ao identificar ou criar o cliente.",
        details: erroPessoa?.message,
        status: 500,
      };
    }

    // 2. Calcular totais
    const totalProdutos = quantidade * valor_unitario;
    const totalPedido = totalProdutos + valor_frete;

    // 3. Montar o payload do pedido
    const pedidoPayload = {
      pessoa_id: pessoa.id,
      external_reference: crypto.randomUUID(),
      status: "aguardando_pagamento" as const,
      tipo: "produto" as const,
      nome_comprador: nome,
      email_comprador: email,
      quantidade,
      valor_unitario,
      valor_frete,
      total_produtos: totalProdutos,
      total_pedido: totalPedido,
      ...restoDosDados,
    };

    // 4. Inserir o pedido no banco de dados
    const { data: pedido, error: erroPedido } = await supabaseAdmin
      .from("pedidos")
      .insert(pedidoPayload)
      .select()
      .single();

    if (erroPedido) {
      return {
        success: false,
        error: "Não foi possível registrar o pedido no banco de dados.",
        details: erroPedido.message,
        status: 500,
      };
    }
    
    // 5. Retornar sucesso
    return {
      success: true,
      data: { pessoa, pedido },
    };

  } catch (error) {
    console.error("ERRO INESPERADO AO PROCESSAR CRIAÇÃO DE PEDIDO:", error);
    return {
      success: false,
      error: "Ocorreu um erro interno no servidor.",
      details: error instanceof Error ? error.message : String(error),
      status: 500,
    };
  }
}

// --- Função Auxiliar ---
async function findOrCreatePessoa(dados: {
  nome: string;
  email: string;
  whatsapp?: string;
}) {
  // Tenta encontrar a pessoa pelo email
  const { data: existente, error: erroBusca } = await supabaseAdmin
    .from("pessoas")
    .select("*")
    .eq("email", dados.email)
    .maybeSingle();

  if (erroBusca) return { data: null, error: erroBusca };
  if (existente) return { data: existente, error: null };

  // Se não encontrar, cria uma nova
  return await supabaseAdmin
    .from("pessoas")
    .insert({
      nome: dados.nome,
      email: dados.email,
      whatsapp: dados.whatsapp,
      origem: "site",
    })
    .select()
    .single();
}
