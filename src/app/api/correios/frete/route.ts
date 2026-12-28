// Em: src/app/api/correios/frete/route.ts (Refatorado)
import { createSuccessResponse, createErrorResponse } from "@/lib/api-helpers";
import { FretePostSchema, calcularFrete } from "@/lib/frete-helpers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    // 1. Receber o corpo da requisição de forma segura.
    const body = await request.json().catch(() => ({}));

    // 2. Validar e normalizar os dados com Zod.
    const validation = FretePostSchema.safeParse(body);

    if (!validation.success) {
      return createErrorResponse(
        "Dados inválidos para cálculo do frete.",
        validation.error.flatten(),
        400,
      );
    }

    // 3. Delegar a lógica de negócio para o "cérebro".
    const resultadoFrete = calcularFrete(validation.data);

    // 4. Retornar a resposta de sucesso padronizada.
    return createSuccessResponse(resultadoFrete);

  } catch (error) {
    // 5. Capturar qualquer erro inesperado.
    return createErrorResponse(
      "Erro inesperado ao calcular frete.",
      error instanceof Error ? error.message : String(error),
    );
  }
}

// O GET handler foi mantido e refatorado para usar o helper de sucesso.
export async function GET() {
  return createSuccessResponse({ rota: "/api/correios/frete" });
}
