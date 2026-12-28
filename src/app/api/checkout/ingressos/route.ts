// Em: src/app/api/checkout/ingressos/route.ts (Refatorado)
import {
  processarCheckoutIngressos,
  CheckoutIngressosSchema,
} from "@/lib/checkout-ingressos-helpers";
import { createSuccessResponse, createErrorResponse } from "@/lib/api-helpers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);

    // 1. Validação centralizada com Zod. Se falhar, a execução para aqui.
    const validation = CheckoutIngressosSchema.safeParse(body);

    if (!validation.success) {
      return createErrorResponse(
        "Dados inválidos para o checkout.",
        validation.error.flatten(), // Detalhes claros do erro.
        400,
      );
    }

    // 2. Delega toda a lógica para o "cérebro" com dados já limpos e validados.
    const resultado = await processarCheckoutIngressos(validation.data);

    // 3. Responde de forma padronizada.
    if (!resultado.success) {
      return createErrorResponse(
        resultado.error,
        resultado.details,
        resultado.status || 500,
      );
    }

    return createSuccessResponse(resultado.data);

  } catch (error) {
    // 4. Captura qualquer erro inesperado.
    return createErrorResponse(
      "Erro inesperado no servidor ao processar checkout.",
      error instanceof Error ? error.message : String(error),
    );
  }
}

// O método GET foi removido intencionalmente. Operações de checkout
// que criam recursos (pedidos, pagamentos) devem sempre ser POST.
