import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Metas
const META_INGRESSOS_SIMPLES = 102_000;
const META_INGRESSOS_ETERNIZADOS = 2_000;

// Peso da doação por tipo de ingresso (em kg)
const PESO_DOACAO_POR_TIPO: Record<string, number> = {
  ingresso: 1,
  ingresso_evento: 1,
  ingresso_fixo: 1,
  ingresso_eternizado: 3,
};

// Tipos que entram no cálculo do contador
const TIPOS_INGRESSO = Object.keys(PESO_DOACAO_POR_TIPO);

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("pedidos")
      .select("tipo, quantidade")
      .eq("status", "pago")
      .in("tipo", TIPOS_INGRESSO);

    if (error) {
      console.error("ERRO AO BUSCAR CONTADOR DE INGRESSOS:", error);

      return NextResponse.json(
        {
          error: "Erro ao buscar contador de ingressos.",
          detalhe: error.message,
        },
        { status: 500 }
      );
    }

    // Inicializa contadores
    const vendidosPorTipo: Record<string, number> = {};

    TIPOS_INGRESSO.forEach((tipo) => {
      vendidosPorTipo[tipo] = 0;
    });

    // Soma as quantidades por tipo
    (data || []).forEach((pedido) => {
      const tipo = pedido.tipo || "ingresso";

      if (TIPOS_INGRESSO.includes(tipo)) {
        vendidosPorTipo[tipo] += Number(pedido.quantidade || 0);
      }
    });

    const vendidosSimples = vendidosPorTipo["ingresso"] || 0;
    const vendidosEvento = vendidosPorTipo["ingresso_evento"] || 0;
    const vendidosFixo = vendidosPorTipo["ingresso_fixo"] || 0;
    const vendidosEternizados = vendidosPorTipo["ingresso_eternizado"] || 0;

    // Total de ingressos vendidos
    const totalIngressosVendidos =
      vendidosSimples + vendidosEvento + vendidosFixo + vendidosEternizados;

    // Total de kg de alimentos a doar
    const kgAlimentos =
      vendidosSimples * PESO_DOACAO_POR_TIPO["ingresso"] +
      vendidosEvento * PESO_DOACAO_POR_TIPO["ingresso_evento"] +
      vendidosFixo * PESO_DOACAO_POR_TIPO["ingresso_fixo"] +
      vendidosEternizados * PESO_DOACAO_POR_TIPO["ingresso_eternizado"];

    // Metas
    const metaIngressosTotais = META_INGRESSOS_SIMPLES + META_INGRESSOS_ETERNIZADOS;
    const metaKgAlimentos =
      META_INGRESSOS_SIMPLES * PESO_DOACAO_POR_TIPO["ingresso"] +
      META_INGRESSOS_ETERNIZADOS * PESO_DOACAO_POR_TIPO["ingresso_eternizado"];

    const restantesIngressos = Math.max(metaIngressosTotais - totalIngressosVendidos, 0);
    const restantesKg = Math.max(metaKgAlimentos - kgAlimentos, 0);

    const percentualIngressos = Math.min(
      (totalIngressosVendidos / metaIngressosTotais) * 100,
      100
    );

    const percentualKg = Math.min(
      (kgAlimentos / metaKgAlimentos) * 100,
      100
    );

    const resposta = NextResponse.json({
      meta: {
        ingressos: metaIngressosTotais,
        ingressos_simples: META_INGRESSOS_SIMPLES,
        ingressos_eternizados: META_INGRESSOS_ETERNIZADOS,
        kg_alimentos: metaKgAlimentos,
        toneladas_alimentos: metaKgAlimentos / 1000,
      },
      vendidos: {
        total: totalIngressosVendidos,
        simples: vendidosSimples + vendidosEvento + vendidosFixo,
        eternizados: vendidosEternizados,
      },
      restantes: {
        ingressos: restantesIngressos,
        kg_alimentos: restantesKg,
        toneladas_alimentos: restantesKg / 1000,
      },
      kg_alimentos: kgAlimentos,
      toneladas_alimentos: kgAlimentos / 1000,
      percentual_ingressos: Number(percentualIngressos.toFixed(2)),
      percentual_kg: Number(percentualKg.toFixed(2)),
    });

    // Cache curto para evitar bater no banco a cada visitante
    resposta.headers.set(
      "Cache-Control",
      "public, s-maxage=10, stale-while-revalidate=30"
    );

    return resposta;
  } catch (error) {
    console.error("ERRO GERAL NO CONTADOR DE INGRESSOS:", error);

    return NextResponse.json(
      {
        error: "Erro interno ao calcular contador.",
      },
      { status: 500 }
    );
  }
}
