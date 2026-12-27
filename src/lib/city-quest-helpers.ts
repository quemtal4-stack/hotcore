// Em: src/lib/city-quest-helpers.ts
import { z } from "zod";

// --- Constantes e Tipos Fundamentais ---
const EVENTO_PADRAO = "hot-dogueres-city-quest-2027-01";
const STATUS_PAGOS = ["pago", "approved", "aprovado", "accredited", "confirmado", "concluido", "concluído", "paid"] as const;

// --- Validação com Zod: Nossa fonte de verdade ---

// Schema para os parâmetros da query GET
export const CityQuestGetSchema = z.object({
  evento: z.string().trim().default(EVENTO_PADRAO),
});

// Coerce (força) valores para número, tratando strings com vírgula e retornando 0 se inválido.
const numeroCoerce = z.coerce.number().default(0);

// Schema para o objeto 'pedido' que vem do Supabase.
const PedidoSchema = z.object({
  status: z.string().nullish(),
  tipo: z.string().nullish(),
  produto: z.string().nullish(),
  categoria: z.string().nullish(),
  quantidade: numeroCoerce,
  kg_alimentos: numeroCoerce,
  valor_total: numeroCoerce,
  total_pedido: numeroCoerce,
  total_produtos: numeroCoerce,
  evento_id: z.string().nullish(),
  nome_evento: z.string().nullish(),
  ingresso_modelo_id: z.string().nullish(),
  projeto: z.string().nullish(),
  termometro: z.string().nullish(),
 // ... dentro do PedidoSchema
  titulo: z.string().nullish(),
  metadata: z.object({}).catchall(z.unknown()).nullish(),
});

type Pedido = z.infer<typeof PedidoSchema>;

// --- Funções de Lógica de Negócio ---

function normalizarTexto(valor: unknown): string {
  if (typeof valor !== "string") return "";
  return valor.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

function statusEstaPago(status: string | null | undefined): boolean {
  if (!status) return false;
  const statusNormalizado = normalizarTexto(status);
  return STATUS_PAGOS.some(s => s === statusNormalizado);
}

function ehPedidoCityQuest(pedido: Pedido, eventoId: string): boolean {
  const metadata = pedido.metadata || {};
  const textoPedido = normalizarTexto(
    [
      pedido.tipo, pedido.produto, pedido.categoria, pedido.evento_id,
      pedido.nome_evento, pedido.ingresso_modelo_id, pedido.projeto,
      pedido.termometro, pedido.titulo, metadata.tipo, metadata.produto,
      metadata.categoria, metadata.evento_id, metadata.nome_evento,
      metadata.projeto, metadata.termometro, metadata.titulo,
    ].filter(Boolean).join(" ")
  );

  const eventoNormalizado = normalizarTexto(eventoId);

  return (
    textoPedido.includes("city quest") ||
    textoPedido.includes("city-quest") ||
    textoPedido.includes(eventoNormalizado)
  );
}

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


// --- Função Principal de Orquestração ---
// Em: src/lib/city-quest-helpers.ts

// ... (todo o código anterior da função)

// --- Função Principal de Orquestração ---
export function processarPedidosCityQuest(pedidosRaw: unknown[], eventoId: string) {
  const pedidosValidos = z.array(PedidoSchema).safeParse(pedidosRaw);
  if (!pedidosValidos.success) {
    throw new Error("Dados de pedidos recebidos do Supabase são inválidos.");
  }
  
  const pedidosFiltrados = pedidosValidos.data.filter(p => statusEstaPago(p.status) && ehPedidoCityQuest(p, eventoId));

  let ingressosVendidos = 0;
  let alimentosKg = 0;
  let arrecadadoReais = 0;

  for (const pedido of pedidosFiltrados) {
    ingressosVendidos += obterQuantidade(pedido);
    alimentosKg += obterKgAlimentos(pedido);
    arrecadadoReais += obterValorPedido(pedido);
  }

  // ===================================================================
  // == PONTO DE ATUALIZAÇÃO MANUAL (FÁBIO) ==
  // Aqui você pode alterar as metas de ingressos para o evento atual.
  // Para o próximo City Quest, basta atualizar os valores abaixo.
  // ===================================================================
  const metas = {
      minima: 5000,
      ideal: 8000,
      superacao: 10000,
  };
  
  const calcularPercentual = (valor: number, meta: number) => Math.max(0, Math.min((valor / meta) * 100, 100));

  return {
    evento: { id: eventoId },
    ingressos: {
      vendidos: ingressosVendidos,
      meta_minima: metas.minima,
      meta_ideal: metas.ideal,
      meta_superacao: metas.superacao,
      percentual_minima: calcularPercentual(ingressosVendidos, metas.minima),
      percentual_ideal: calcularPercentual(ingressosVendidos, metas.ideal),
      percentual_superacao: calcularPercentual(ingressosVendidos, metas.superacao),
    },
    // ... (resto do retorno)
  };
}
