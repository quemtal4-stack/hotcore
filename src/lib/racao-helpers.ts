// Em: src/lib/racao-helpers.ts (Novo)
import { z } from "zod";

// ===================================================================
// == PONTO DE ATUALIZAÇÃO MANUAL (FÁBIO) ==
// Meta de Ração em KG. ATUALIZADO PARA 50.000 KG (50 TONELADAS).
// ===================================================================
const META_RACAO_KG = 50000;

// --- Zod Schemas ---
const numeroCoerce = z.coerce.number().default(0);
const textoNormalizado = z.string().trim().toLowerCase().default("");

const PedidoRacaoSchema = z.object({
  quantidade: numeroCoerce,
  metadata: z.object({}).catchall(z.unknown()).nullish(),
});
type PedidoRacao = z.infer<typeof PedidoRacaoSchema>;

// --- Funções de Lógica de Negócio (agora mais simples e seguras) ---

function ehKitDeRacao(pedido: PedidoRacao): boolean {
  const metadata = pedido.metadata || {};
  const textoBusca = textoNormalizado.parse(
    [
      metadata.tipo,
      metadata.categoria,
      metadata.produto,
      metadata.titulo,
      metadata.nome,
    ].join(" ")
  );
  return textoBusca.includes("kit") || textoBusca.includes("combo");
}

function obterQuantidade(pedido: PedidoRacao): number {
  const metadata = pedido.metadata || {};
  return Math.max(
    pedido.quantidade,
    numeroCoerce.parse(metadata.quantidade_total),
    numeroCoerce.parse(metadata.quantidade),
    numeroCoerce.parse(metadata.kits),
    1 // Se a quantidade for 0, contabiliza pelo menos 1
  );
}

function obterKgRacaoInformado(pedido: PedidoRacao): number {
  const metadata = pedido.metadata || {};
  return Math.max(
    numeroCoerce.parse(metadata.kg_racao),
    numeroCoerce.parse(metadata.kgRacao),
    numeroCoerce.parse(metadata.racao_kg),
    numeroCoerce.parse(metadata.racaoKg),
    numeroCoerce.parse(metadata.kg_total),
    numeroCoerce.parse(metadata.peso_kg)
  );
}

// --- Função Principal de Orquestração ---
export function processarPedidosRacao(pedidosRaw: unknown[]) {
  const validation = z.array(PedidoRacaoSchema).safeParse(pedidosRaw);
  if (!validation.success) {
    console.error("Dados de pedidos de ração inválidos:", validation.error.flatten());
    throw new Error("Dados de pedidos para meta de ração são inválidos.");
  }

  let kgPorKits = 0;
  let kgOutros = 0;
  let kitsVendidos = 0;

  for (const pedido of validation.data) {
    const quantidade = obterQuantidade(pedido);
    const kgInformado = obterKgRacaoInformado(pedido);

    if (ehKitDeRacao(pedido)) {
      // Prioriza o peso informado; usa quantidade como fallback (1kg/unidade)
      const kgFinal = kgInformado > 0 ? kgInformado : quantidade;
      kgPorKits += kgFinal;
      kitsVendidos += quantidade;
    } else if (kgInformado > 0) {
      // Para pedidos que não são kits, só contabiliza se o kg for explícito
      kgOutros += kgInformado;
    }
    // Pedidos sem kg explícito e que não são kits não são contabilizados.
  }

  const kgRacaoTotal = kgPorKits + kgOutros;
  const percentual = Math.min((kgRacaoTotal / META_RACAO_KG) * 100, 100);
  const kgRestantes = Math.max(META_RACAO_KG - kgRacaoTotal, 0);

  return {
    meta: {
      racao_kg: META_RACAO_KG,
      racao_toneladas: META_RACAO_KG / 1000,
    },
    racao: {
      kg: kgRacaoTotal,
      toneladas: Number((kgRacaoTotal / 1000).toFixed(3)),
      restantes_kg: kgRestantes,
      restantes_toneladas: Number((kgRestantes / 1000).toFixed(3)),
      percentual: Number(percentual.toFixed(2)),
    },
    fontes: {
      kits_kg: kgPorKits,
      outros_kg: kgOutros,
    },
    kits: {
      vendidos: kitsVendidos,
    },
    pedidos_contabilizados: validation.data.length,
    atualizado_em: new Date().toISOString(),
  };
}
