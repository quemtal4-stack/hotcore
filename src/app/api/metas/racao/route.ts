// Em: src/app/api/metas/racao/route.ts (Refatorado)
import { supabaseAdmin } from "@/lib/supabase-admin";
import { createErrorResponse, createSuccessResponse } from "@/lib/api-helpers";
import { processarPedidosRacao } from "@/lib/racao-helpers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATUS_PAGOS_QUERY = ['pago', 'approved', 'aprovado', 'accredited', 'confirmado', 'concluido', 'concluído', 'paid'];
const KEYWORDS_RACAO = ["racao", "pet", "animal", "protecao animal"];

export async function GET() {
  try {
    // 1. Consulta Otimizada: Ensina o banco a achar os pedidos de ração
    const orClauses = KEYWORDS_RACAO.flatMap(keyword => [
      `tipo.ilike.%${keyword}%`,
      `categoria.ilike.%${keyword}%`,
      `produto.ilike.%${keyword}%`,
      `metadata->>produto.ilike.%${keyword}%`,
      `metadata->>titulo.ilike.%${keyword}%`,
    ]).join(',');

    const { data: pedidos, error } = await supabaseAdmin
      .from("pedidos")
      .select("quantidade, metadata") // Somente o necessário!
      .in("status", STATUS_PAGOS_QUERY)
      .or(orClauses)
      .range(0, 9999);

    if (error) {
      return createErrorResponse("Erro ao buscar dados da meta de ração.", error.message);
    }

    // 2. Delega o processamento para o "cérebro" especialista
    const resultado = processarPedidosRacao(pedidos || []);

    // 3. Retorna a resposta de sucesso
    return createSuccessResponse(resultado);

  } catch (error) {
    // 4. Captura qualquer erro inesperado
    return createErrorResponse(
      "Erro interno ao calcular meta de ração.",
      error instanceof Error ? error.message : null
    );
  }
}
