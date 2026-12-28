// Em: src/lib/ingressos-helpers.ts
import { z } from "zod";

// ===================================================================
// == PONTO DE ATUALIZAÇÃO MANUAL (FÁBIO) ==
// Metas de Ingressos
// ===================================================================
const META_INGRESSOS = 102000;

const numeroCoerce = z.coerce.number().default(0);

// O schema agora é mínimo, pois a filtragem complexa foi feita no banco.
const PedidoSchema = z.object({
  quantidade: numeroCoerce,
  metadata: z.object({}).catchall(z.unknown()).nullish(),
});

type Pedido = z.infer<typeof PedidoSchema>;

const calcularPercentual = (valor: number, meta: number) => {
    if (meta <= 0) return 0;
    return Math.max(0, Math.min((valor / meta) * 100, 100));
};

// Função de cálculo de quantidade, que pode estar no metadata
function obterQuantidade(pedido: Pedido): number {
    const metadata = (pedido.metadata || {}) as Record<string, unknown>;
    const quantidade =
      pedido.quantidade ||
      numeroCoerce.parse(metadata.quantidade_total) ||
      numeroCoerce.parse(metadata.quantidadeTotal) ||
      numeroCoerce.parse(metadata.quantidade) ||
      numeroCoerce.parse(metadata.ingressos) ||
      1;
    return Math.max(1, Math.floor(quantidade));
}

// --- Função Principal de Orquestração (Agora muito mais simples) ---
export function processarPedidosIngressos(pedidosRaw: unknown[]) {
    const validation = z.array(PedidoSchema).safeParse(pedidosRaw);
    if (!validation.success) {
        console.error("Dados de pedidos de ingresso inválidos:", validation.error.flatten());
        throw new Error("Dados de pedidos recebidos do Supabase são inválidos.");
    }

    // A função agora só precisa somar, não mais filtrar ou classificar.
    let ingressosVendidos = 0;
    for (const pedido of validation.data) {
        ingressosVendidos += obterQuantidade(pedido);
    }

    return {
        meta: META_INGRESSOS,
        vendidos: ingressosVendidos,
        restantes: Math.max(0, META_INGRESSOS - ingressosVendidos),
        percentual: calcularPercentual(ingressosVendidos, META_INGRESSOS),
        pedidos_contabilizados: validation.data.length,
        atualizado_em: new Date().toISOString(),
    };
}
