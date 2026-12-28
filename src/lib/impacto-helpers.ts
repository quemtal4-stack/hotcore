// Em: src/lib/impacto-helpers.ts
import { z } from "zod";

// Coerce (força) valores para número, tratando strings e retornando 0 se inválido.
const numeroCoerce = z.coerce.number().default(0);

// Schema para o objeto 'pedido' que vem do Supabase.
// Definimos APENAS os campos que realmente precisamos para os cálculos.
const PedidoSchema = z.object({
  valor_total: numeroCoerce,
  total_pedido: numeroCoerce,
  total_produtos: numeroCoerce,
  kg_alimentos: numeroCoerce,
  quantidade: numeroCoerce,
  metadata: z.object({}).catchall(z.unknown()).nullish(),
});

type Pedido = z.infer<typeof PedidoSchema>;

// Schema de validação para o resultado final
export const ImpactoAcumuladoSchema = z.object({
    doacoes_brl: z.number(),
    alimentos_kg: z.number(),
    pedidos_contabilizados: z.number(),
});

// --- Funções de Lógica de Negócio ---

function obterValorPedido(pedido: Pedido): number {
  const metadata = (pedido.metadata || {}) as Record<string, unknown>;
  return (
    pedido.valor_total ||
    pedido.total_pedido ||
    pedido.total_produtos ||
    numeroCoerce.parse(metadata.valor_total) ||
    numeroCoerce.parse(metadata.valorTotal) ||
    numeroCoerce.parse(metadata.totalPedido) ||
    numeroCoerce.parse(metadata.valor)
  );
}

function obterKgAlimentos(pedido: Pedido): number {
    const metadata = (pedido.metadata || {}) as Record<string, unknown>;
    const kg =
      pedido.kg_alimentos ||
      numeroCoerce.parse(metadata.kg_alimentos) ||
      numeroCoerce.parse(metadata.kgAlimentos) ||
      numeroCoerce.parse(metadata.alimentos_kg) ||
      numeroCoerce.parse(metadata.alimentosKg);
    
    // Se kg for 0, usa a quantidade como fallback (assumindo 1kg por item se não especificado)
    return kg > 0 ? kg : (pedido.quantidade > 0 ? pedido.quantidade : 1);
}

// --- Função Principal de Orquestração ---
export function processarPedidosImpacto(pedidosRaw: unknown[]) {
  const pedidosValidos = z.array(PedidoSchema).safeParse(pedidosRaw);
  if (!pedidosValidos.success) {
    console.error("Dados de pedidos de impacto inválidos:", pedidosValidos.error.flatten());
    throw new Error("Dados de pedidos recebidos do Supabase são inválidos.");
  }

  let totalArrecadado = 0;
  let totalAlimentos = 0;

  for (const pedido of pedidosValidos.data) {
    totalArrecadado += obterValorPedido(pedido);
    totalAlimentos += obterKgAlimentos(pedido);
  }

  return {
    doacoes_brl: totalArrecadado,
    alimentos_kg: totalAlimentos,
    pedidos_contabilizados: pedidosValidos.data.length,
  };
}
