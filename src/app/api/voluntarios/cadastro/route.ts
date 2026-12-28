// Em: src/app/api/voluntarios/cadastro/route.ts (Refatorado)
import { NextRequest } from "next/server";
import { createSuccessResponse, createErrorResponse } from "@/lib/api-helpers";
import { processarCadastroVoluntario } from "@/lib/voluntarios-cadastro-helpers";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const result = await processarCadastroVoluntario(body);

   if (!result.success) {
  return createErrorResponse(
    result.error || "Ocorreu um erro no processamento.", 
    result.details, 
    result.status || 500
  );
}

    return createSuccessResponse({ ...result.data }, 201);

  } catch (error) {
    // Erros inesperados que não foram tratados pelo helper
    return createErrorResponse(
      "Erro inesperado no servidor ao cadastrar voluntário.",
      error instanceof Error ? error.message : String(error)
    );
  }
}
