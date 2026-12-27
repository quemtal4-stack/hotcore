// Em: src/app/api/metas/ingressos/route.ts
import { supabaseAdmin } from "@/lib/supabase-admin";
import { createErrorResponse, createSuccessResponse } from "@/lib/api-helpers";
import { processarPedidosIngressos } from "@/lib/ingressos-helpers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATUS_PAGOS_QUERY = ['pago', 'approved', 'aprovado', 'accredited', 'confirmado', 'concluido', 'concluído', 'paid'];

export async function GET() {
  try {
    // 1. Buscar dados do Supabase
    const { data: pedidos, error } = await supabaseAdmin
      .from("pedidos")
      .select("status, tipo, categoria, produto, plano, quantidade, metadata")
      .in("status", STATUS_PAGOS_QUERY)
      .range(0, 9999);

    if (error) {
      return createErrorResponse("Erro ao buscar os pedidos de ingressos no Supabase.", error.message);
    }

    // 2. Delegar todo o processamento para o "cérebro"
    const resultado = processarPedidosIngressos(pedidos || []);

    // 3. Retornar a resposta de sucesso padronizada
    return createSuccessResponse(resultado);

  } catch (error) {
    // 4. Capturar qualquer erro inesperado
    return createErrorResponse(
      "Erro interno ao calcular a meta de ingressos.",
      error instanceof Error ? error.message : String(error),
    );
  }
}
