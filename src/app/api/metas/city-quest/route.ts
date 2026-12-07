import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const META_MINIMA_INGRESSOS = 5000;
const META_IDEAL_INGRESSOS = 8000;
const META_SUPERACAO_INGRESSOS = 10000;

const EVENTO_PADRAO = "hot-dogueres-city-quest-2027-01";

const STATUS_PAGOS = [
  "pago",
  "approved",
  "aprovado",
  "accredited",
  "confirmado",
  "concluido",
  "concluído",
  "paid",
];

type PedidoCityQuest = {
  id?: string | null;
  status?: string | null;
  tipo?: string | null;
  produto?: string | null;
  categoria?: string | null;
  quantidade?: number | string | null;
  kg_alimentos?: number | string | null;
  valor_total?: number | string | null;
  total_pedido?: number | string | null;
  total_produtos?: number | string | null;
  evento_id?: string | null;
  nome_evento?: string | null;
  ingresso_modelo_id?: string | null;
  projeto?: string | null;
  termometro?: string | null;
  titulo?: string | null;
  metadata?: Record<string, unknown> | null;
};

function textoSeguro(valor: unknown, padrao = "") {
  if (typeof valor === "string") {
    return valor.trim();
  }

  if (typeof valor === "number" && Number.isFinite(valor)) {
    return String(valor);
  }

  return padrao;
}

function normalizarTexto(valor: unknown) {
  return textoSeguro(valor)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function numeroSeguro(valor: unknown, padrao = 0) {
  if (typeof valor === "number" && Number.isFinite(valor)) {
    return valor;
  }

  if (typeof valor === "string") {
    const numero = Number(valor.replace(",", "."));

    if (Number.isFinite(numero)) {
      return numero;
    }
  }

  return padrao;
}

function statusEstaPago(status: unknown) {
  const statusNormalizado = normalizarTexto(status);

  return STATUS_PAGOS.some(
    (statusPago) => normalizarTexto(statusPago) === statusNormalizado,
  );
}

function obterMetadata(pedido: PedidoCityQuest) {
  if (pedido.metadata && typeof pedido.metadata === "object") {
    return pedido.metadata;
  }

  return {};
}

function montarTextoPedido(pedido: PedidoCityQuest) {
  const metadata = obterMetadata(pedido);

  return normalizarTexto(
    [
      pedido.tipo,
      pedido.produto,
      pedido.categoria,
      pedido.evento_id,
      pedido.nome_evento,
      pedido.ingresso_modelo_id,
      pedido.projeto,
      pedido.termometro,
      pedido.titulo,

      metadata.tipo,
      metadata.produto,
      metadata.produto_id,
      metadata.produtoId,
      metadata.categoria,
      metadata.evento_id,
      metadata.eventoId,
      metadata.nome_evento,
      metadata.nomeEvento,
      metadata.ingresso_modelo_id,
      metadata.ingressoModeloId,
      metadata.projeto,
      metadata.termometro,
      metadata.titulo,
    ]
      .map((item) => textoSeguro(item))
      .filter(Boolean)
      .join(" "),
  );
}

function ehPedidoCityQuest(pedido: PedidoCityQuest, eventoId: string) {
  const textoPedido = montarTextoPedido(pedido);
  const eventoNormalizado = normalizarTexto(eventoId);

  return (
    textoPedido.includes("city quest") ||
    textoPedido.includes("city-quest") ||
    textoPedido.includes("hot-dogueres-city-quest") ||
    textoPedido.includes(eventoNormalizado)
  );
}

function ehMesmoEventoCityQuest(pedido: PedidoCityQuest, eventoId: string) {
  const textoPedido = montarTextoPedido(pedido);
  const eventoNormalizado = normalizarTexto(eventoId);

  if (!eventoNormalizado) {
    return ehPedidoCityQuest(pedido, EVENTO_PADRAO);
  }

  return textoPedido.includes(eventoNormalizado);
}

function obterQuantidade(pedido: PedidoCityQuest) {
  const metadata = obterMetadata(pedido);

  const quantidade =
    numeroSeguro(pedido.quantidade) ||
    numeroSeguro(metadata.quantidade_total) ||
    numeroSeguro(metadata.quantidadeTotal) ||
    numeroSeguro(metadata.quantidade) ||
    numeroSeguro(metadata.ingressos) ||
    1;

  return Math.max(1, Math.floor(quantidade));
}

function obterKgAlimentos(pedido: PedidoCityQuest) {
  const metadata = obterMetadata(pedido);

  const kg =
    numeroSeguro(pedido.kg_alimentos) ||
    numeroSeguro(metadata.kg_alimentos) ||
    numeroSeguro(metadata.kgAlimentos) ||
    numeroSeguro(metadata.alimentos_kg) ||
    numeroSeguro(metadata.alimentosKg);

  if (kg > 0) {
    return kg;
  }

  return obterQuantidade(pedido);
}

function obterValorPedido(pedido: PedidoCityQuest) {
  const metadata = obterMetadata(pedido);

  return (
    numeroSeguro(pedido.valor_total) ||
    numeroSeguro(pedido.total_pedido) ||
    numeroSeguro(pedido.total_produtos) ||
    numeroSeguro(metadata.valor_total) ||
    numeroSeguro(metadata.valorTotal) ||
    numeroSeguro(metadata.totalPedido) ||
    numeroSeguro(metadata.valor) ||
    0
  );
}

function transformarErroEmTexto(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "object" && error !== null) {
    return JSON.stringify(error);
  }

  return String(error);
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const eventoId = textoSeguro(url.searchParams.get("evento"), EVENTO_PADRAO);

    const { data, error } = await supabaseAdmin
      .from("pedidos")
      .select(
        "id, status, tipo, produto, categoria, quantidade, kg_alimentos, valor_total, total_pedido, total_produtos, evento_id, nome_evento, ingresso_modelo_id, projeto, termometro, titulo, metadata",
      )
      .in("status", STATUS_PAGOS)
      .range(0, 9999);

    if (error) {
      console.error("ERRO AO BUSCAR PEDIDOS CITY QUEST:", error);

      return NextResponse.json(
        {
          error: "Erro ao buscar pedidos do City Quest.",
          detalhe: error.message,
        },
        { status: 500 },
      );
    }

    const pedidos = ((data || []) as PedidoCityQuest[]).filter((pedido) => {
      return (
        statusEstaPago(pedido.status) &&
        ehPedidoCityQuest(pedido, eventoId) &&
        ehMesmoEventoCityQuest(pedido, eventoId)
      );
    });

    let ingressosVendidos = 0;
    let alimentosKg = 0;
    let arrecadadoReais = 0;

    for (const pedido of pedidos) {
      ingressosVendidos += obterQuantidade(pedido);
      alimentosKg += obterKgAlimentos(pedido);
      arrecadadoReais += obterValorPedido(pedido);
    }

    return NextResponse.json({
      evento: {
        id: eventoId,
      },

      ingressos: {
        vendidos: ingressosVendidos,
        meta_minima: META_MINIMA_INGRESSOS,
        meta_ideal: META_IDEAL_INGRESSOS,
        meta_superacao: META_SUPERACAO_INGRESSOS,
        percentual_minima: Number(
          Math.min((ingressosVendidos / META_MINIMA_INGRESSOS) * 100, 100).toFixed(
            2,
          ),
        ),
        percentual_ideal: Number(
          Math.min((ingressosVendidos / META_IDEAL_INGRESSOS) * 100, 100).toFixed(
            2,
          ),
        ),
        percentual_superacao: Number(
          Math.min(
            (ingressosVendidos / META_SUPERACAO_INGRESSOS) * 100,
            100,
          ).toFixed(2),
        ),
      },

      alimentos: {
        kg: alimentosKg,
      },

      financeiro: {
        arrecadado_reais: Number(arrecadadoReais.toFixed(2)),
      },

      resumo: {
        pedidos_contabilizados: pedidos.length,
        status_contabilizados: STATUS_PAGOS,
      },

      regra: {
        status:
          "Conta pedidos com status pago, approved, aprovado, accredited, confirmado, concluido, concluído ou paid.",
        identificacao:
          "Conta pedidos cujo tipo, produto, categoria, evento_id, ingresso_modelo_id, projeto, termometro, titulo ou metadata contenham City Quest ou o ID do evento informado.",
        impacto:
          "Cada ingresso conta como 1 ingresso vendido e, se kg_alimentos não vier preenchido, conta como 1 kg de alimento.",
      },

      atualizado_em: new Date().toISOString(),
    });
  } catch (error) {
    console.error("ERRO GERAL NA META CITY QUEST:", error);

    return NextResponse.json(
      {
        error: "Erro interno ao calcular meta do City Quest.",
        detalhe: transformarErroEmTexto(error),
      },
      { status: 500 },
    );
  }
}
