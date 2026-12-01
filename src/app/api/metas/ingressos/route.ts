import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const META_INGRESSOS = 102000;
const META_INGRESSOS_COMUNS = 100000;
const LIMITE_INGRESSOS_ETERNIZADOS = 2000;
const META_ALIMENTOS_KG = 106000;

type PedidoMeta = {
  status?: string | null;
  tipo?: string | null;
  categoria?: string | null;
  produto?: string | null;
  plano?: string | null;
  quantidade?: number | string | null;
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
    const numero = Number(valor);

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
    .replace(/[\u0300-\u036f]/g, "");
}

function contem(valor: unknown, termos: string[]) {
  const texto = normalizarTexto(valor);

  return termos.some((termo) => texto.includes(normalizarTexto(termo)));
}

function ehStatusPago(status: unknown) {
  const texto = normalizarTexto(status);

  return (
    texto === "pago" ||
    texto === "approved" ||
    texto === "aprovado" ||
    texto === "accredited"
  );
}

function ehPedidoDeRacao(pedido: PedidoMeta) {
  const metadata = pedido.metadata || {};

  return (
    contem(pedido.tipo, ["racao", "ração", "pet", "animal"]) ||
    contem(pedido.categoria, ["racao", "ração", "pet", "animal"]) ||
    contem(pedido.produto, ["racao", "ração", "pet", "animal"]) ||
    contem(metadata.tipo, ["racao", "ração", "pet", "animal"]) ||
    contem(metadata.categoria, ["racao", "ração", "pet", "animal"]) ||
    contem(metadata.produto, ["racao", "ração", "pet", "animal"]) ||
    contem(metadata.titulo, ["racao", "ração", "pet", "animal"]) ||
    numeroSeguro(metadata.kg_racao) > 0 ||
    numeroSeguro(metadata.kgRacao) > 0 ||
    numeroSeguro(metadata.racao_kg) > 0 ||
    numeroSeguro(metadata.racaoKg) > 0
  );
}

// Considera apenas pedidos cujo produto seja efetivamente um ingresso.
function ehPedidoDeIngresso(pedido: PedidoMeta) {
  const metadata = pedido.metadata || {};

  const termosIngresso = [
    "ingresso",
    "ingresso_evento",
    "ingresso-evento",
    "ingresso_fixo",
    "ingresso-fixo",
    "ingresso_historico",
    "ingresso-historico",
  ];

  return (
    contem(pedido.tipo, termosIngresso) ||
    contem(pedido.categoria, termosIngresso) ||
    contem(pedido.produto, ["ingresso"]) ||
    contem(metadata.tipo, termosIngresso) ||
    contem(metadata.categoria, termosIngresso) ||
    contem(metadata.produto, ["ingresso"]) ||
    contem(metadata.titulo, ["ingresso"]) ||
    contem(metadata.ingresso_modelo_id, [
      "ingresso",
      "eternizado",
      "eternizados",
    ]) ||
    contem(metadata.ingressoModeloId, [
      "ingresso",
      "eternizado",
      "eternizados",
    ])
  );
}

function ehIngressoEternizado(pedido: PedidoMeta) {
  const metadata = pedido.metadata || {};

  return (
    ehPedidoDeIngresso(pedido) &&
    (contem(pedido.tipo, ["eternizado", "eternizados"]) ||
      contem(pedido.categoria, ["eternizado", "eternizados"]) ||
      contem(pedido.produto, ["eternizado", "eternizados"]) ||
      contem(metadata.tipo, ["eternizado", "eternizados"]) ||
      contem(metadata.categoria, ["eternizado", "eternizados"]) ||
      contem(metadata.produto, ["eternizado", "eternizados"]) ||
      contem(metadata.titulo, ["eternizado", "eternizados"]) ||
      contem(metadata.ingresso_modelo_id, ["eternizado", "eternizados"]) ||
      contem(metadata.ingressoModeloId, ["eternizado", "eternizados"]) ||
      Boolean(metadata.nome_ingresso_eternizado) ||
      Boolean(metadata.nomeIngressoEternizado))
  );
}

function obterQuantidade(pedido: PedidoMeta) {
  const metadata = pedido.metadata || {};

  const quantidade =
    numeroSeguro(pedido.quantidade) ||
    numeroSeguro(metadata.quantidade_total_compra) ||
    numeroSeguro(metadata.quantidadeTotalCompra) ||
    numeroSeguro(metadata.quantidade_total) ||
    numeroSeguro(metadata.quantidadeTotal) ||
    numeroSeguro(metadata.quantidade) ||
    numeroSeguro(metadata.ingressos) ||
    0;

  return Math.max(0, Math.floor(quantidade));
}

function obterQuantidadeIngressosComuns(pedido: PedidoMeta) {
  const metadata = pedido.metadata || {};

  const quantidade =
    numeroSeguro(metadata.ingressos) ||
    numeroSeguro(metadata.quantidade_ingressos) ||
    numeroSeguro(metadata.quantidadeIngressos) ||
    numeroSeguro(metadata.quantidade_total) ||
    numeroSeguro(metadata.quantidadeTotal) ||
    numeroSeguro(pedido.quantidade) ||
    0;

  return Math.max(0, Math.floor(quantidade));
}

function obterIngressosSimbolicos(pedido: PedidoMeta) {
  const metadata = pedido.metadata || {};

  const ingressos =
    numeroSeguro(metadata.ingressos_simbolicos) ||
    numeroSeguro(metadata.ingressosSimbolicos) ||
    numeroSeguro(metadata.ingressos_equivalentes) ||
    numeroSeguro(metadata.ingressosEquivalentes) ||
    0;

  return Math.max(0, Math.floor(ingressos));
}

function obterKgAlimentosInformado(pedido: PedidoMeta) {
  if (ehPedidoDeRacao(pedido)) {
    return 0;
  }

  const metadata = pedido.metadata || {};

  return Math.max(
    0,
    numeroSeguro(metadata.kg_alimentos) ||
      numeroSeguro(metadata.kgAlimentos) ||
      numeroSeguro(metadata.alimentos_kg) ||
      numeroSeguro(metadata.alimentosKg) ||
      numeroSeguro(metadata.kg) ||
      0,
  );
}

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("pedidos")
      .select("status, tipo, categoria, produto, plano, quantidade, metadata")
      .in("status", ["pago", "approved", "aprovado", "accredited"]);

    if (error) {
      console.error("ERRO AO BUSCAR PEDIDOS PARA META DE INGRESSOS:", error);

      return NextResponse.json(
        {
          error: "Erro ao buscar dados da meta de ingressos.",
          detalhe: error.message,
        },
        { status: 500 },
      );
    }

    const pedidos = ((data || []) as PedidoMeta[]).filter((pedido) =>
      ehStatusPago(pedido.status),
    );

    let ingressosComunsVendidosBruto = 0;
    let ingressosEternizadosVendidosBruto = 0;

    let kgIngressosInformado = 0;
    let kgIngressosPadraoComuns = 0;
    let kgIngressosPadraoEternizados = 0;

    for (const pedido of pedidos) {
      if (ehPedidoDeRacao(pedido)) {
        continue;
      }

      const quantidade = obterQuantidade(pedido);
      const kgInformado = obterKgAlimentosInformado(pedido);

      if (ehPedidoDeIngresso(pedido)) {
        const eternizado = ehIngressoEternizado(pedido);

        if (eternizado) {
          const qtdEternizados = Math.max(1, quantidade || 1);

          ingressosEternizadosVendidosBruto += qtdEternizados;

          if (kgInformado > 0) {
            kgIngressosInformado += kgInformado;
          } else {
            kgIngressosPadraoEternizados += qtdEternizados * 3;
          }

          continue;
        }

        const qtdComuns = obterQuantidadeIngressosComuns(pedido) || quantidade;

        ingressosComunsVendidosBruto += qtdComuns;

        if (kgInformado > 0) {
          kgIngressosInformado += kgInformado;
        } else {
          kgIngressosPadraoComuns += qtdComuns;
        }

        continue;
      }

      const ingressosSimbolicos = obterIngressosSimbolicos(pedido);

      if (ingressosSimbolicos > 0) {
        ingressosComunsVendidosBruto += ingressosSimbolicos;

        if (kgInformado > 0) {
          kgIngressosInformado += kgInformado;
        } else {
          kgIngressosPadraoComuns += ingressosSimbolicos;
        }

        continue;
      }
    }

    const ingressosComunsContabilizados = Math.min(
      ingressosComunsVendidosBruto,
      META_INGRESSOS_COMUNS,
    );

    const ingressosEternizadosContabilizados = Math.min(
      ingressosEternizadosVendidosBruto,
      LIMITE_INGRESSOS_ETERNIZADOS,
    );

    const ingressosVendidosContabilizados =
      ingressosComunsContabilizados + ingressosEternizadosContabilizados;

    const ingressosVendidosBruto =
      ingressosComunsVendidosBruto + ingressosEternizadosVendidosBruto;

    const ingressosComunsExcedentes = Math.max(
      ingressosComunsVendidosBruto - META_INGRESSOS_COMUNS,
      0,
    );

    const ingressosEternizadosExcedentes = Math.max(
      ingressosEternizadosVendidosBruto - LIMITE_INGRESSOS_ETERNIZADOS,
      0,
    );

    const ingressosExcedentes = Math.max(
      ingressosVendidosBruto - META_INGRESSOS,
      0,
    );

    // Kg de ingressos: respeita o kg_alimentos informado e aplica os padrões
    // apenas quando o kg não foi informado explicitamente.
    const kgPorIngressos =
      kgIngressosInformado +
      kgIngressosPadraoComuns +
      kgIngressosPadraoEternizados;

    const toneladasAlimentos = kgPorIngressos / 1000;

    const percentualIngressos = Math.min(
      (ingressosVendidosContabilizados / META_INGRESSOS) * 100,
      100,
    );

    const percentualAlimentos = Math.min(
      (kgPorIngressos / META_ALIMENTOS_KG) * 100,
      100,
    );

    return NextResponse.json({
      meta: {
        ingressos: META_INGRESSOS,
        ingressos_comuns: META_INGRESSOS_COMUNS,
        ingressos_eternizados: LIMITE_INGRESSOS_ETERNIZADOS,
        alimentos_kg: META_ALIMENTOS_KG,
        alimentos_toneladas: META_ALIMENTOS_KG / 1000,
      },

      ingressos: {
        vendidos: ingressosVendidosContabilizados,
        vendidos_bruto: ingressosVendidosBruto,
        comuns: ingressosComunsContabilizados,
        comuns_bruto: ingressosComunsVendidosBruto,
        eternizados: ingressosEternizadosContabilizados,
        eternizados_bruto: ingressosEternizadosVendidosBruto,
        restantes: Math.max(
          META_INGRESSOS - ingressosVendidosContabilizados,
          0,
        ),
        percentual: Number(percentualIngressos.toFixed(2)),
        excedentes: ingressosExcedentes,
      },

      comuns: {
        vendidos: ingressosComunsContabilizados,
        vendidos_bruto: ingressosComunsVendidosBruto,
        limite: META_INGRESSOS_COMUNS,
        restantes: Math.max(
          META_INGRESSOS_COMUNS - ingressosComunsContabilizados,
          0,
        ),
        percentual: Number(
          Math.min(
            (ingressosComunsContabilizados / META_INGRESSOS_COMUNS) * 100,
            100,
          ).toFixed(2),
        ),
        excedentes: ingressosComunsExcedentes,
      },

      eternizados: {
        vendidos: ingressosEternizadosContabilizados,
        vendidos_bruto: ingressosEternizadosVendidosBruto,
        limite: LIMITE_INGRESSOS_ETERNIZADOS,
        restantes: Math.max(
          LIMITE_INGRESSOS_ETERNIZADOS - ingressosEternizadosContabilizados,
          0,
        ),
        percentual: Number(
          Math.min(
            (ingressosEternizadosContabilizados /
              LIMITE_INGRESSOS_ETERNIZADOS) *
              100,
            100,
          ).toFixed(2),
        ),
        excedentes: ingressosEternizadosExcedentes,
      },

      alimentos: {
        kg: kgPorIngressos,
        toneladas: Number(toneladasAlimentos.toFixed(3)),
        restantes_kg: Math.max(META_ALIMENTOS_KG - kgPorIngressos, 0),
        restantes_toneladas: Number(
          (Math.max(META_ALIMENTOS_KG - kgPorIngressos, 0) / 1000).toFixed(3),
        ),
        percentual: Number(percentualAlimentos.toFixed(2)),
      },

      fontes_kg: {
        ingressos_informado: kgIngressosInformado,
        ingressos_padrao_comuns: kgIngressosPadraoComuns,
        ingressos_padrao_eternizados: kgIngressosPadraoEternizados,
      },

      regra: {
        ingressos_comuns:
          "Cada ingresso comum pago conta 1 ingresso e 1 kg de alimento.",
        ingressos_eternizados:
          "Cada ingresso Eternizados pago conta 1 ingresso e 3 kg de alimento.",
        camisas_evento:
          "Camisas de evento NÃO contam como ingressos. Entram no termômetro de alimentos apenas se tiverem kg_alimentos informado.",
        kg_informado:
          "Quando o pedido informa kg_alimentos explicitamente, esse valor é usado no lugar da regra padrão (evita dupla contagem).",
      },
    });
  } catch (error) {
    console.error("ERRO GERAL NA META DE INGRESSOS:", error);

    return NextResponse.json(
      {
        error: "Erro interno ao calcular meta de ingressos.",
      },
      { status: 500 },
    );
  }
}
