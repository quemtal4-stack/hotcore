// Em: src/app/api/metas/impacto/route.ts
import { NextResponse } from "next/server";
import { getDadosDeImpacto } from "@/lib/impacto-helpers";
import { createErrorResponse, createSuccessResponse } from "@/lib/api-helpers";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

const STATUS_PAGOS = ['pago', 'approved', 'aprovado', 'accredited', 'confirmado', 'concluido', 'concluído', 'paid'];

export async function GET() {
  try {
    // 1. Busca os pedidos
    const { data: pedidos, error } = await supabaseAdmin
      .from("pedidos")
      .select("valor_total, total_pedido, total_produtos, kg_alimentos, quantidade, metadata")
      .in("status", STATUS_PAGOS)
      .range(0, 9999);

    if (error) {
      return createErrorResponse("Erro ao buscar pedidos para o painel de impacto.", error.message);
    }
    
    // 2. Chama a função principal do helper que unifica tudo
    const dadosCompletos = await getDadosDeImpacto(pedidos || []);

    // 3. Retorna a resposta completa
    return createSuccessResponse(dadosCompletos);

  } catch (error) {
    console.error("Erro ao buscar dados de impacto:", error);
    return createErrorResponse("Não foi possível carregar os dados de impacto.", error);
  }
}
