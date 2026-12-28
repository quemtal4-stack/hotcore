// Em: src/app/api/mercado-pago/assinatura/route.ts (Refatorado)
import { createSuccessResponse, createErrorResponse } from "@/lib/api-helpers";
import {
  processarAssinaturaClube,
  AssinaturaClubeSchema,
} from "@/lib/assinatura-clube-helpers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));

    // 1. Validação completa e transformação dos dados de entrada com Zod.
    // Substitui mais de 100 linhas de validação manual.
    const validation = AssinaturaClubeSchema.safeParse(body);

    if (!validation.success) {
      return createErrorResponse(
        "Dados inválidos para criar assinatura.",
        validation.error.flatten(),
        400,
      );
    }

    // 2. Delega TODA a lógica complexa para o "cérebro" com dados já limpos.
    const resultado = await processarAssinaturaClube(validation.data);

    // 3. Responde de forma padronizada com base no resultado da operação.
    if (!resultado.success) {
      return createErrorResponse(
        resultado.error,
        resultado.details,
        resultado.status || 500,
      );
    }

    return createSuccessResponse(resultado.data);

  } catch (error) {
    // 4. Captura qualquer erro inesperado e retorna uma resposta de erro padronizada.
    return createErrorResponse(
      "Erro inesperado no servidor ao processar assinatura.",
      error instanceof Error ? error.message : String(error),
    );
  }
}
