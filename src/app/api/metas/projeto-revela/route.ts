// Em: src/lib/projeto-revela-helpers.ts
import { z } from "zod";

// --- Constantes de Negócio ---
const META_IMPLANTACAO_REAIS = 60000;
const META_MENSAL_RECORRENTE_REAIS = 25000;

// --- Validação e Normalização com Zod ---
const numeroCoerce = z.coerce.number().default(0);
const textoDefault = z.string().default("");

const PedidoSchema = z.object({
  id: z.union([z.string(), z.number()]).default(""),
  tipo: textoDefault,
  categoria: textoDefault,
  produto: textoDefault,
  quantidade: numeroCoerce,
  valor_total: numeroCoerce,
  total_pedido: numeroCoerce,
  total_produtos: numeroCoerce,
  valor_unitario: numeroCoerce,
  created_at: z.string().nullable().default(null),
  metadata: z.object({}).catchall(z.unknown()).nullable().default({}),
});

type Pedido = z.infer<typeof PedidoSchema>;

// --- Funções de Lógica de Negócio (Simplificadas) ---

function ehCota(pedido: Pedido): boolean {
  const textoBusca = [
    pedido.tipo,
    pedido.categoria,
    pedido.produto,
    (pedido.metadata as any)?.plano || "",
  ].join(" ").toLowerCase();
  return textoBusca.includes("cota");
}

function ehIngresso(pedido: Pedido): boolean {
  const textoBusca = [pedido.tipo, pedido.categoria, pedido.produto].join(" ").toLowerCase();
  return textoBusca.includes("ingresso");
}

function obterValor(pedido: Pedido): number {
  const valorDireto = pedido.valor_total || pedido.total_pedido || pedido.total_produtos || (pedido.metadata as any)?.valor_total || (pedido.metadata as any)?.valor;
  if (valorDireto > 0) return valorDireto;

  const valorUnitario = pedido.valor_unitario || (pedido.metadata as any)?.valor_unitario;
  if (valorUnitario > 0) return valorUnitario * (pedido.quantidade || 1);
  
  return 0;
}

// --- Orquestrador Principal ---
export function processarPedidosProjetoRevela(pedidosRaw: unknown[]) {
  const validation = z.array(PedidoSchema).safeParse(pedidosRaw);
  if (!validation.success) {
    console.error("Dados de pedidos do Projeto Revela inválidos:", validation.error.flatten());
    throw new Error("Formato de dados recebidos do Supabase é inválido.");
  }

  let arrecadadoImplantacao = 0, arrecadadoPorCotas = 0, arrecadadoPorIngressos = 0, arrecadadoOutros = 0;
  let totalCotas = 0, totalIngressos = 0, quantidadeIngressos = 0;
  const cotas: any[] = [], ingressos: any[] = [];

  for (const pedido of validation.data) {
    const valor = obterValor(pedido);
    arrecadadoImplantacao += valor;

    if (ehCota(pedido)) {
      totalCotas++;
      arrecadadoPorCotas += valor;
      cotas.push({ id: pedido.id, plano: (pedido.metadata as any)?.plano || pedido.produto, valor, created_at: pedido.created_at });
    } else if (ehIngresso(pedido)) {
      totalIngressos++;
      quantidadeIngressos += pedido.quantidade;
      arrecadadoPorIngressos += valor;
      ingressos.push({ id: pedido.id, produto: pedido.produto, quantidade: pedido.quantidade, valor, created_at: pedido.created_at });
    } else {
      arrecadadoOutros += valor;
    }
  }

  const restanteImplantacao = Math.max(META_IMPLANTACAO_REAIS - arrecadadoImplantacao, 0);
  const percentualImplantacao = Math.min((arrecadadoImplantacao / META_IMPLANTACAO_REAIS) * 100, 100);

  return {
    meta: { implantacao_reais: META_IMPLANTACAO_REAIS, mensal_recorrente_reais: META_MENSAL_RECORRENTE_REAIS },
    implantacao: { arrecadado_reais: arrecadadoImplantacao, restante_reais: restanteImplantacao, percentual: percentualImplantacao },
    fontes: { cotas_reais: arrecadadoPorCotas, ingressos_reais: arrecadadoPorIngressos, outros_reais: arrecadadoOutros },
    resumo: { total_pedidos: validation.data.length, total_cotas: totalCotas, total_pedidos_ingressos: totalIngressos, quantidade_ingressos: quantidadeIngressos },
    cotas,
    ingressos,
    atualizado_em: new Date().toISOString(),
  };
}
