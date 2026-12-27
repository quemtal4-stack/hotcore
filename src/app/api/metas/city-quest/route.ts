// Em: src/app/api/metas/city-quest/route.ts
import { supabaseAdmin } from "@/lib/supabase-admin";
import { createErrorResponse, createSuccessResponse } from "@/lib/api-helpers";
import { CityQuestGetSchema, processarPedidosCityQuest } from "@/lib/city-quest-helpers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Lista de status pagos para filtrar no banco de dados.
const STATUS_PAGOS_QUERY = ['pago', 'approved', 'aprovado', 'accredited', 'confirmado', 'concluido', 'concluído', 'paid'];

export async function GET(request: Request) {
  try {
    // 1. Validar a entrada com Zod
    const url = new URL(request.url);
    const queryParams = { evento: url.searchParams.get("evento") };
    const validation = CityQuestGetSchema.safeParse(queryParams);

    if (!validation.success) {
      return createErrorResponse("Parâmetro 'evento' inválido.", validation.error.message, 400);
    }
    const { evento: eventoId } = validation.data;

    // 2. Buscar dados do Supabase (única responsabilidade de I/O)
    const { data: pedidos, error } = await supabaseAdmin
      .from("pedidos")
      .select("status, tipo, produto, categoria, quantidade, kg_alimentos, valor_total, total_pedido, total_produtos, evento_id, nome_evento, ingresso_modelo_id, projeto, termometro, titulo, metadata")
      .in("status", STATUS_PAGOS_QUERY)
      .range(0, 9999); // Manter o range por enquanto para garantir consistência

    if (error) {
      return createErrorResponse("Erro ao buscar pedidos no Supabase.", error.message);
    }

    // 3. Delegar todo o processamento para o "cérebro"
    const resultado = processarPedidosCityQuest(pedidos || [], eventoId);

    // 4. Retornar a resposta de sucesso padronizada
    return createSuccessResponse(resultado);
    
  } catch (error) {
    // 5. Capturar qualquer erro inesperado e retornar resposta padronizada
    return createErrorResponse(
      "Erro interno ao calcular meta do City Quest.",
      error instanceof Error ? error.message : null,
    );
  }
}
