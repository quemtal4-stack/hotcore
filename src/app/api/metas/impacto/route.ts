// Em: src/app/api/metas/impacto/route.ts
import { supabaseAdmin } from "@/lib/supabase-admin";
import { createErrorResponse, createSuccessResponse } from "@/lib/api-helpers";
import { processarPedidosImpacto } from "@/lib/impacto-helpers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATUS_PAGOS = ['pago', 'approved', 'aprovado', 'confirmado', 'concluido', 'concluído', 'paid'];

export async function GET() {
  try {
    // 1. Buscar dados do Supabase
    const { data: pedidos, error } = await supabaseAdmin
      .from("pedidos")
      .select("*") // Mantendo o select("*") por enquanto para garantir compatibilidade
      .in("status", STATUS_PAGOS)
      .range(0, 9999);

    if (error) {
      return createErrorResponse("Erro ao buscar os pedidos no Supabase.", error.message);
    }

    // 2. Delegar todo o processamento para o "cérebro"
    const resultado = processarPedidosImpacto(pedidos || []);

    // 3. Retornar a resposta de sucesso padronizada
    return createSuccessResponse(resultado);

  } catch (error) {
    // 4. Capturar qualquer erro inesperado
    return createErrorResponse(
      "Erro interno ao calcular a meta de impacto.",
      error instanceof Error ? error.message : String(error),
    );
  }
}
