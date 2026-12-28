// Em: src/lib/city-quest-helpers.ts
import { z } from "zod";

// --- Constantes e Tipos Fundamentais ---
const EVENTO_PADRAO = "hot-dogueres-city-quest-2027-01";

// Schema para os parâmetros da query GET
export const CityQuestGetSchema = z.object({
  evento: z.string().trim().default(EVENTO_PADRAO),
});

// Coerce (força) valores para número, tratando strings e retornando 0 se inválido.
const numeroCoerce = z.coerce.number().default(0);

// Schema para o objeto 'pedido' que vem do Supabase.
// Apenas os campos que realmente usamos são necessários aqui.
const PedidoSchema = z.object({
  quantidade: numeroCoerce,
  kg_alimentos: numeroCoerce,
  valor_total: numeroCoerce,
  total_pedido: numeroCoerce,
  total_produtos: numeroCoerce,
  metadata: z.object({}).catchall(z.unknown()).nullish(),
});

type Pedido = z.infer<typeof PedidoSchema>;

// --- Funções de Lógica de Negócio ---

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

function obterKgAlimentos(pedido: Pedido): number {
  const metadata = (pedido.metadata || {}) as Record<string, unknown>;
  const kg =
    pedido.kg_alimentos ||
    numeroCoerce.parse(metadata.kg_alimentos) ||
    numeroCoerce.parse(metadata.kgAlimentos) ||
    numeroCoerce.parse(metadata.alimentos_kg) ||
    numeroCoerce.parse(metadata.alimentosKg);
  return kg > 0 ? kg : obterQuantidade(pedido);
}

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

// --- Função Principal de Orquestração (O "Cérebro" Otimizado) ---
// Note que agora ela recebe apenas UM argumento: 'pedidosRaw'
export function processarPedidosCityQuest(pedidosRaw: unknown[]) {
  // Valida a lista de pedidos recebida
  const pedidosValidos = z.array(PedidoSchema).safeParse(pedidosRaw);
  if (!pedidosValidos.success) {
    console.error("Dados de pedidos inválidos recebidos para processamento:", pedidosValidos.error.flatten());
    throw new Error("Dados de pedidos recebidos do Supabase são inválidos.");
  }

  // Como os pedidos já vêm filtrados, só precisamos calcular.
  let ingressosVendidos = 0;
  let alimentosKg = 0;
  let arrecadadoReais = 0;

  for (const pedido of pedidosValidos.data) {
    ingressosVendidos += obterQuantidade(pedido);
    alimentosKg += obterKgAlimentos(pedido);
    arrecadadoReais += obterValorPedido(pedido);
  }

  const metas = {
      minima: 5000,
      ideal: 8000,
      superacao: 10000,
  };

  const calcularPercentual = (valor: number, meta: number) => Math.max(0, Math.min((valor / meta) * 100, 100));

  // Note que o retorno NÃO inclui mais a chave 'evento'.
  return {
    ingressos: {
      vendidos: ingressosVendidos,
      meta_minima: metas.minima,
      meta_ideal: metas.ideal,
      meta_superacao: metas.superacao,
      percentual_minima: calcularPercentual(ingressosVendidos, metas.minima),
      percentual_ideal: calcularPercentual(ingressosVendidos, metas.ideal),
      percentual_superacao: calcularPercentual(ingressosVendidos, metas.superacao),
    },
    alimentos: {
        arrecadados_kg: alimentosKg,
    },
    financeiro: {
        arrecadado_brl: arrecadadoReais,
    },
    // Adicionando um resumo para fins de debug, se necessário
    resumo_processamento: {
        pedidos_contabilizados: pedidosValidos.data.length,
    }
  };
}
