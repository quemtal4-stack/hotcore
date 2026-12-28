// Em: src/app/api/ranking/cadastro/route.ts (Refatorado)
import { createErrorResponse, createSuccessResponse } from "@/lib/api-helpers";
import { processarCadastroRanking } from "@/lib/ranking-cadastro-helpers";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));

    // 1. Delega 100% da lógica (validação, db, etc.) para o "cérebro"
    const resultado = await processarCadastroRanking(body);

    // 2. Responde com base no sucesso ou falha da operação
    if (!resultado.success) {
      return createErrorResponse(
        resultado.error,
        resultado.details,
        resultado.status,
      );
    }
    
    // 3. Retorna a resposta de sucesso com o status code correto (200 ou 201)
    return createSuccessResponse(resultado.data, resultado.status);

  } catch (error) {
    // 4. Captura qualquer erro inesperado
    return createErrorResponse(
      "Erro inesperado no servidor ao processar cadastro.",
      error instanceof Error ? error.message : String(error)
    );
  }
}

export async function GET() {
  return createSuccessResponse({
    ok: true,
    rota: "/api/ranking/cadastro",
    metodo: "GET",
    mensagem: "API de cadastro do Ranking do Bem ativa.",
  });
}
