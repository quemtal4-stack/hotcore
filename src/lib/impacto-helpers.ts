// Em: src/lib/impacto-helpers.ts
import { z } from "zod";

// ===================================================================
// == PONTO DE ATUALIZAÇÃO MANUAL (FÁBIO) ==
// Aqui você pode alterar as metas principais de Ingressos e Alimentos.
// ===================================================================
const META_INGRESSOS = 102000;
const META_ALIMENTOS_KG = 106000;

const STATUS_PAGOS = ["pago", "approved", "aprovado", "confirmado", "concluido", "concluído", "paid"] as const;

// --- Validação e Tipagem com Zod ---

const numeroCoerce = z.coerce.number().default(0);
const booleanoCoerce = z.coerce.boolean().default(false);

const MetadataSchema = z.object({}).catchall(z.unknown());
type Metadata = z.infer<typeof MetadataSchema>;

const PedidoSchema = z.object({
    status: z.string().nullish(),
    tipo: z.string().nullish(),
    categoria: z.string().nullish(),
    produto: z.string().nullish(),
    titulo: z.string().nullish(),
    nome_produto: z.string().nullish(),
    nome_evento: z.string().nullish(),
    evento_id: z.string().nullish(),
    ingresso_modelo_id: z.string().nullish(),
    plano: z.string().nullish(),
    external_reference: z.string().nullish(),
    quantidade: numeroCoerce,
    metadata: MetadataSchema.nullish(),
});
type Pedido = z.infer<typeof PedidoSchema>;

// --- Funções Utilitárias de Normalização ---

function normalizarTexto(valor: unknown): string {
    if (typeof valor !== "string") return "";
    return valor.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

function montarTextoBusca(pedido: Pedido, metadata: Metadata): string {
    const metaValues = metadata ? Object.values(metadata) : [];
    return normalizarTexto(
        [
            pedido.tipo, pedido.categoria, pedido.produto, pedido.titulo,
            pedido.nome_produto, pedido.nome_evento, pedido.evento_id,
            pedido.ingresso_modelo_id, pedido.plano, pedido.external_reference,
            ...metaValues
        ]
        .filter(v => typeof v === 'string' || typeof v === 'number')
        .join(" ")
    );
}

// --- Funções de Classificação (Lógica de Negócio) ---

function ehProjetoRevela(textoBusca: string): boolean {
    return textoBusca.includes("projeto revela") || textoBusca.includes("projeto-revela");
}

function ehCotaProjetoRevela(textoBusca: string): boolean {
    return ehProjetoRevela(textoBusca) && (textoBusca.includes("cota") || textoBusca.includes("patrocinio"));
}

function ehIngressoProjetoRevela(textoBusca: string): boolean {
    return ehProjetoRevela(textoBusca) && textoBusca.includes("ingresso") && !ehCotaProjetoRevela(textoBusca);
}

function ehPedidoDeIngresso(textoBusca: string): boolean {
    if (ehCotaProjetoRevela(textoBusca)) return false;
    if (ehIngressoProjetoRevela(textoBusca)) return true;
    return textoBusca.includes("ingresso") || textoBusca.includes("city quest") || textoBusca.includes("evento");
}

// --- Funções de Cálculo ---

function obterQuantidadeTotal(pedido: Pedido, metadata: Metadata): number {
    const quantidade = Math.max(
        pedido.quantidade,
        numeroCoerce.parse(metadata.quantidade_total),
        numeroCoerce.parse(metadata.quantidade),
        numeroCoerce.parse(metadata.ingressos)
    );
    return Math.max(1, Math.floor(quantidade));
}

function obterQuantidadeEternizada(textoBusca: string, qtdeTotal: number, metadata: Metadata): number {
    const temNomeEternizado = !!metadata.nome_ingresso_eternizado || !!metadata.nomeIngressoEternizado;
    if (booleanoCoerce.parse(metadata.sexto_ingresso) || temNomeEternizado) {
        return Math.min(1, qtdeTotal);
    }
    if (textoBusca.includes("eternizado")) {
        return qtdeTotal;
    }
    return 0;
}

function obterKgAlimentos(textoBusca: string, qtdeTotal: number, qtdeEternizada: number, metadata: Metadata): number {
    if (ehIngressoProjetoRevela(textoBusca)) return 0;
    
    const kgInformado = Math.max(
      numeroCoerce.parse(metadata.kg_alimentos), 
      numeroCoerce.parse(metadata.kg)
    );
    if (kgInformado > 0) return kgInformado;

    if (ehPedidoDeIngresso(textoBusca)) {
        const ingressosComuns = Math.max(qtdeTotal - qtdeEternizada, 0);
        return ingressosComuns + (qtdeEternizada * 3);
    }
    return 0;
}

const calcularPercentual = (valor: number, meta: number) => {
    if (meta <= 0) return 0;
    return Math.max(0, Math.min((valor / meta) * 100, 100));
};

// --- Função Principal de Orquestração ---

export function processarPedidosImpacto(pedidosRaw: unknown[]) {
    const validation = z.array(PedidoSchema).safeParse(pedidosRaw);
    if (!validation.success) {
        throw new Error("Dados de pedidos do Supabase possuem formato inválido.");
    }

    let ingressosVendidos = 0;
    let alimentosKg = 0;

    const pedidosPagos = validation.data.filter(p => STATUS_PAGOS.includes(normalizarTexto(p.status) as typeof STATUS_PAGOS[number]));

    for (const pedido of pedidosPagos) {
        const metadata = pedido.metadata || {};
        const textoBusca = montarTextoBusca(pedido, metadata);

        if (ehPedidoDeIngresso(textoBusca)) {
            const qtdeTotal = obterQuantidadeTotal(pedido, metadata);
            const qtdeEternizada = obterQuantidadeEternizada(textoBusca, qtdeTotal, metadata);
            
            ingressosVendidos += qtdeTotal;
            alimentosKg += obterKgAlimentos(textoBusca, qtdeTotal, qtdeEternizada, metadata);
        }
    }

    return {
        meta: {
            ingressos: META_INGRESSOS,
            alimentos_kg: META_ALIMENTOS_KG,
        },
        ingressos: {
            vendidos: ingressosVendidos,
            restantes: Math.max(0, META_INGRESSOS - ingressosVendidos),
            percentual: calcularPercentual(ingressosVendidos, META_INGRESSOS),
        },
        alimentos: {
            kg: alimentosKg,
            toneladas: alimentosKg / 1000,
            restantes_kg: Math.max(0, META_ALIMENTOS_KG - alimentosKg),
            percentual: calcularPercentual(alimentosKg, META_ALIMENTOS_KG),
        },
        resumo: {
            pedidos_contabilizados: pedidosPagos.length,
            status_contabilizados: STATUS_PAGOS,
        },
        atualizado_em: new Date().toISOString(),
    };
}
