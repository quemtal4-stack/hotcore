// Em: src/app/api/metas/impacto/route.ts
import { supabaseAdmin } from "@/lib/supabase-admin";
import { createErrorResponse, createSuccessResponse } from "@/lib/api-helpers";
import { processarPedidosImpacto } from "@/lib/impacto-helpers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Lista de status pagos para filtrar diretamente no banco de dados.
const STATUS_PAGOS = ['pago', 'approved', 'aprovado', 'accredited', 'confirmado', 'concluido', 'concluído', 'paid'];

export async function GET() {
  try {
    // 1. Buscar dados do Supabase com consulta OTIMIZADA
    // Em vez de "select('*')", selecionamos APENAS os campos necessários.
    const { data: pedidos, error } = await supabaseAdmin
      .from("pedidos")
      .select("valor_total, total_pedido, total_produtos, kg_alimentos, quantidade, metadata") // <<<--- LIPOASPIRAÇÃO DE QUERY APLICADA AQUI
      .in("status", STATUS_PAGOS)
      .range(0, 9999); // Mantemos um limite generoso para o impacto geral

    if (error) {
      return createErrorResponse("Erro ao buscar pedidos no Supabase.", error.message);
    }

    // 2. Delegar o processamento para o "cérebro"
    const resultado = processarPedidosImpacto(pedidos || []);

    // 3. Retornar a resposta de sucesso
    return createSuccessResponse(resultado);

  } catch (error) {
    // 4. Capturar qualquer erro inesperado
    return createErrorResponse(
      "Erro interno ao calcular meta de impacto.",
      error instanceof Error ? error.message : null,
    );
  }
}
