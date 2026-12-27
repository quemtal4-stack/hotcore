// Em: src/lib/ingressos-helpers.ts
import { z } from "zod";

// ===================================================================
// == PONTO DE ATUALIZAÇÃO MANUAL (FÁBIO) ==
// Metas e limites para a contagem detalhada de ingressos.
// ===================================================================
const META_INGRESSOS = 102000;
const META_INGRESSOS_COMUNS = 100000;
const LIMITE_INGRESSOS_ETERNIZADOS = 2000;
const META_ALIMENTOS_KG = 106000;

const STATUS_PAGOS = ["pago", "approved", "aprovado", "accredited", "confirmado", "concluido", "concluído", "paid"] as const;

// --- Validação e Tipagem com Zod ---

const numeroCoerce = z.coerce.number().default(0);

const PedidoSchema = z.object({
  status: z.string().nullish(),
  tipo: z.string().nullish(),
  categoria: z.string().nullish(),
  produto: z.string().nullish(),
  plano: z.string().nullish(),
  quantidade: numeroCoerce,
  metadata: z.object({}).catchall(z.unknown()).nullish(),
});
type Pedido = z.infer<typeof PedidoSchema>;

// --- Funções Utilitárias ---

function normalizarTexto(valor: unknown): string {
    if (typeof valor !== "string") return "";
    return valor.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

function montarTextoBusca(pedido: Pedido): string {
  const metadata = pedido.metadata || {};
  const metaValues = Object.values(metadata);
  return normalizarTexto(
    [
      pedido.tipo,
      pedido.categoria,
      pedido.produto,
      pedido.plano,
      ...metaValues,
    ]
      .filter(v => typeof v === 'string' || typeof v === 'number')
      .join(" ")
  );
}

// --- Funções de Lógica de Negócio ---

function ehPedidoDeRacao(textoBusca: string): boolean {
  return textoBusca.includes("racao") || textoBusca.includes("ração") || textoBusca.includes("pet");
}

function ehPedidoDeIngresso(textoBusca: string): boolean {
  return textoBusca.includes("ingresso") || textoBusca.includes("eternizado");
}

function ehIngressoEternizado(textoBusca: string, metadata: Pedido['metadata']): boolean {
  return (
    textoBusca.includes("eternizado") ||
    !!metadata?.nome_ingresso_eternizado ||
    !!metadata?.nomeIngressoEternizado
  );
}

function obterQuantidade(pedido: Pedido): number {
  const metadata = pedido.metadata || {};
  return Math.max(1, Math.floor(
    pedido.quantidade ||
    numeroCoerce.parse(metadata.quantidade_total) ||
    numeroCoerce.parse(metadata.quantidade) ||
    numeroCoerce.parse(metadata.ingressos)
  ));
}

function obterKgAlimentos(textoBusca: string, qtde: number, metadata: Pedido['metadata']): number {
    const kgInformado = numeroCoerce.parse(metadata?.kg_alimentos) || numeroCoerce.parse(metadata?.kg);
    if (kgInformado > 0) return kgInformado;
    
    if (ehIngressoEternizado(textoBusca, metadata)) {
        return qtde * 3; // Regra: Ingresso eternizado vale 3kg
    }
    return qtde; // Regra: Ingresso comum vale 1kg
}

// --- Função Principal de Orquestração ---

export function processarPedidosIngressos(pedidosRaw: unknown[]) {
    const validation = z.array(PedidoSchema).safeParse(pedidosRaw);
    if (!validation.success) {
        throw new Error("Dados de pedidos do Supabase possuem formato inválido.");
    }

    const pedidosPagos = validation.data.filter(p => STATUS_PAGOS.includes(normalizarTexto(p.status) as typeof STATUS_PAGOS[number]));

    let ingressosComunsVendidos = 0;
    let ingressosEternizadosVendidos = 0;
    let kgTotalAlimentos = 0;

    for (const pedido of pedidosPagos) {
        const textoBusca = montarTextoBusca(pedido);
        if (!ehPedidoDeIngresso(textoBusca) || ehPedidoDeRacao(textoBusca)) {
            continue;
        }

        const quantidade = obterQuantidade(pedido);
        const metadata = pedido.metadata || {};

        if (ehIngressoEternizado(textoBusca, metadata)) {
            ingressosEternizadosVendidos += quantidade;
        } else {
            ingressosComunsVendidos += quantidade;
        }
        kgTotalAlimentos += obterKgAlimentos(textoBusca, quantidade, metadata);
    }
    
    const comunsContabilizados = Math.min(ingressosComunsVendidos, META_INGRESSOS_COMUNS);
    const eternizadosContabilizados = Math.min(ingressosEternizadosVendidos, LIMITE_INGRESSOS_ETERNIZADOS);
    const totalContabilizado = comunsContabilizados + eternizadosContabilizados;

    const calcularPercentual = (valor: number, meta: number) => meta > 0 ? Math.max(0, Math.min((valor / meta) * 100, 100)) : 0;

    return {
        meta: {
            ingressos: META_INGRESSOS,
            ingressos_comuns: META_INGRESSOS_COMUNS,
            ingressos_eternizados: LIMITE_INGRESSOS_ETERNIZADOS,
            alimentos_kg: META_ALIMENTOS_KG,
        },
        ingressos: {
            vendidos: totalContabilizado,
            vendidos_bruto: ingressosComunsVendidos + ingressosEternizadosVendidos,
            restantes: Math.max(0, META_INGRESSOS - totalContabilizado),
            percentual: calcularPercentual(totalContabilizado, META_INGRESSOS),
        },
        comuns: {
            vendidos: comunsContabilizados,
            vendidos_bruto: ingressosComunsVendidos,
            limite: META_INGRESSOS_COMUNS,
            restantes: Math.max(0, META_INGRESSOS_COMUNS - comunsContabilizados),
            percentual: calcularPercentual(comunsContabilizados, META_INGRESSOS_COMUNS),
        },
        eternizados: {
            vendidos: eternizadosContabilizados,
            vendidos_bruto: ingressosEternizadosVendidos,
            limite: LIMITE_INGRESSOS_ETERNIZADOS,
            restantes: Math.max(0, LIMITE_INGRESSOS_ETERNIZADOS - eternizadosContabilizados),
            percentual: calcularPercentual(eternizadosContabilizados, LIMITE_INGRESSOS_ETERNIZADOS),
        },
        alimentos: {
            kg: kgTotalAlimentos,
            toneladas: kgTotalAlimentos / 1000,
            percentual: calcularPercentual(kgTotalAlimentos, META_ALIMENTOS_KG),
        },
        atualizado_em: new Date().toISOString(),
    };
}
