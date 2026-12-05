import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const META_IMPLANTACAO_REAIS = 60000;
const META_MENSAL_RECORRENTE_REAIS = 25000;

const STATUS_PAGOS = [
  "pago",
  "approved",
  "aprovado",
  "confirmado",
  "concluido",
  "concluído",
  "paid",
];

type PedidoProjetoRevela = {
  id?: string | number | null;
  status?: string | null;
  tipo?: string | null;
  categoria?: string | null;
  produto?: string | null;
  quantidade?: number | string | null;
  valor_total?: number | string | null;
  total_pedido?: number | string | null;
  total_produtos?: number | string | null;
  valor_unitario?: number | string | null;
  created_at?: string | null;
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

function normalizarTexto(valor: unknown) {
  return textoSeguro(valor)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function statusEstaPago(status: unknown) {
  const statusNormalizado = normalizarTexto(status);

  return STATUS_PAGOS.some(
    (statusPago) => normalizarTexto(statusPago) === statusNormalizado,
  );
}

function obterMetadata(pedido: PedidoProjetoRevela) {
  if (pedido.metadata && typeof pedido.metadata === "object") {
    return pedido.metadata;
  }

  return {};
}

function ehPedidoProjetoRevela(pedido: PedidoProjetoRevela) {
  const metadata = obterMetadata(pedido);

  const textoBusca = normalizarTexto(
    [
      pedido.tipo,
      pedido.categoria,
      pedido.produto,
      metadata.tipo,
      metadata.categoria,
      metadata.produto,
      metadata.titulo,
      metadata.projeto,
      metadata.origem,
      metadata.termometro,
    ]
      .map((item) => textoSeguro(item))
      .filter(Boolean)
      .join(" "),
  );

  return (
    textoBusca.includes("projeto-revela") ||
    textoBusca.includes("hot-dogueres-revela") ||
    textoBusca.includes("projeto hot dogueres revela") ||
    textoBusca.includes("cota-projeto-revela") ||
    textoBusca.includes("ingresso-projeto-revela")
  );
}

function ehCotaProjetoRevela(pedido: PedidoProjetoRevela) {
  const metadata = obterMetadata(pedido);

  const textoBusca = normalizarTexto(
    [
      pedido.tipo,
      pedido.categoria,
      pedido.produto,
      metadata.tipo,
      metadata.categoria,
      metadata.produto,
      metadata.titulo,
      metadata.plano,
    ]
      .map((item) => textoSeguro(item))
      .filter(Boolean)
      .join(" "),
  );

  return textoBusca.includes("cota-projeto-revela");
}

function ehIngressoProjetoRevela(pedido: PedidoProjetoRevela) {
  const metadata = obterMetadata(pedido);

  const textoBusca = normalizarTexto(
    [
      pedido.tipo,
      pedido.categoria,
      pedido.produto,
      metadata.tipo,
      metadata.categoria,
      metadata.produto,
      metadata.titulo,
    ]
      .map((item) => textoSeguro(item))
      .filter(Boolean)
      .join(" "),
  );

  return textoBusca.includes("ingresso-projeto-revela");
}

function obterQuantidade(pedido: PedidoProjetoRevela) {
  const metadata = obterMetadata(pedido);

  const quantidade =
    numeroSeguro(pedido.quantidade) ||
    numeroSeguro(metadata.quantidade_total) ||
    numeroSeguro(metadata.quantidadeTotal) ||
    numeroSeguro(metadata.quantidade) ||
    1;

  return Math.max(1, Math.floor(quantidade));
}

function obterValorPedido(pedido: PedidoProjetoRevela) {
  const metadata = obterMetadata(pedido);

  const valorDireto =
    numeroSeguro(pedido.valor_total) ||
    numeroSeguro(pedido.total_pedido) ||
    numeroSeguro(pedido.total_produtos) ||
    numeroSeguro(metadata.valor_total) ||
    numeroSeguro(metadata.valorTotal) ||
    numeroSeguro(metadata.totalPedido) ||
    numeroSeguro(metadata.total_pedido) ||
    numeroSeguro(metadata.valor);

  if (valorDireto > 0) {
    return valorDireto;
  }

  const valorUnitario =
    numeroSeguro(pedido.valor_unitario) ||
    numeroSeguro(metadata.valor_unitario) ||
    numeroSeguro(metadata.valorUnitario);

  const quantidade = obterQuantidade(pedido);

  if (valorUnitario > 0) {
    return valorUnitario * quantidade;
  }

  return 0;
}

function obterPlanoCota(pedido: PedidoProjetoRevela) {
  const metadata = obterMetadata(pedido);

  return (
    textoSeguro(metadata.plano) ||
    textoSeguro(metadata.cota) ||
    textoSeguro(metadata.titulo) ||
    textoSeguro(pedido.produto) ||
    "Cota Projeto Revela"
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

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("pedidos")
      .select(
        "id, status, tipo, categoria, produto, quantidade, valor_total, total_pedido, total_produtos, valor_unitario, created_at, metadata",
      )
      .in("status", STATUS_PAGOS)
      .order("created_at", { ascending: false })
      .range(0, 9999);

    if (error) {
      console.error("ERRO AO BUSCAR PEDIDOS DO PROJETO REVELA:", error);

      return NextResponse.json(
        {
          error: "Erro ao buscar dados do Projeto Revela.",
          detalhe: error.message,
        },
        { status: 500 },
      );
    }

    const pedidos = ((data || []) as PedidoProjetoRevela[]).filter(
      (pedido) => statusEstaPago(pedido.status) && ehPedidoProjetoRevela(pedido),
    );

    let arrecadadoImplantacao = 0;
    let arrecadadoPorCotas = 0;
    let arrecadadoPorIngressos = 0;
    let arrecadadoOutros = 0;

    let totalCotas = 0;
    let totalIngressos = 0;
    let quantidadeIngressos = 0;

    const cotas: Array<{
      id: string;
      plano: string;
      valor: number;
      created_at: string | null;
    }> = [];

    const ingressos: Array<{
      id: string;
      produto: string;
      quantidade: number;
      valor: number;
      created_at: string | null;
    }> = [];

    for (const pedido of pedidos) {
      const valor = obterValorPedido(pedido);
      const quantidade = obterQuantidade(pedido);

      arrecadadoImplantacao += valor;

      if (ehCotaProjetoRevela(pedido)) {
        totalCotas += 1;
        arrecadadoPorCotas += valor;

        cotas.push({
          id: textoSeguro(pedido.id),
          plano: obterPlanoCota(pedido),
          valor,
          created_at: pedido.created_at || null,
        });

        continue;
      }

      if (ehIngressoProjetoRevela(pedido)) {
        totalIngressos += 1;
        quantidadeIngressos += quantidade;
        arrecadadoPorIngressos += valor;

        ingressos.push({
          id: textoSeguro(pedido.id),
          produto: textoSeguro(pedido.produto) || "Ingresso Projeto Revela",
          quantidade,
          valor,
          created_at: pedido.created_at || null,
        });

        continue;
      }

      arrecadadoOutros += valor;
    }

    const restanteImplantacao = Math.max(
      META_IMPLANTACAO_REAIS - arrecadadoImplantacao,
      0,
    );

    const percentualImplantacao = Math.min(
      (arrecadadoImplantacao / META_IMPLANTACAO_REAIS) * 100,
      100,
    );

    return NextResponse.json({
      meta: {
        implantacao_reais: META_IMPLANTACAO_REAIS,
        mensal_recorrente_reais: META_MENSAL_RECORRENTE_REAIS,
      },

      implantacao: {
        arrecadado_reais: Number(arrecadadoImplantacao.toFixed(2)),
        restante_reais: Number(restanteImplantacao.toFixed(2)),
        percentual: Number(percentualImplantacao.toFixed(2)),
      },

      fontes: {
        cotas_reais: Number(arrecadadoPorCotas.toFixed(2)),
        ingressos_reais: Number(arrecadadoPorIngressos.toFixed(2)),
        outros_reais: Number(arrecadadoOutros.toFixed(2)),
      },

      resumo: {
        total_pedidos: pedidos.length,
        total_cotas: totalCotas,
        total_pedidos_ingressos: totalIngressos,
        quantidade_ingressos: quantidadeIngressos,
      },

      cotas,
      ingressos,

      regra: {
        implantacao:
          "Entram pedidos pagos ligados ao Projeto Hot Dogueres Revela com metadata.projeto = hot-dogueres-revela, categoria projeto-revela, cota-projeto-revela ou ingresso-projeto-revela.",
        meta_inicial:
          "A primeira meta de implantação é de R$ 60.000,00.",
        meta_recorrente:
          "Após a implantação, a meta mensal recorrente planejada é de R$ 25.000,00.",
      },

      atualizado_em: new Date().toISOString(),
    });
  } catch (error) {
    console.error("ERRO GERAL NA META DO PROJETO REVELA:", error);

    return NextResponse.json(
      {
        error: "Erro interno ao calcular meta do Projeto Revela.",
        detalhe: transformarErroEmTexto(error),
      },
      { status: 500 },
    );
  }
}
