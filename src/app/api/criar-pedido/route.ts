// Em: src/app/api/criar-pedido/route.ts (Refatorado)
import {
  CriarPedidoSchema,
  processarCriacaoPedido,
} from "@/lib/criar-pedido-helpers";
import { createSuccessResponse, createErrorResponse } from "@/lib/api-helpers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));

    // 1. Validar e normalizar a entrada com Zod.
    const validation = CriarPedidoSchema.safeParse(body);
    if (!validation.success) {
      return createErrorResponse(
        "Dados inválidos para criar o pedido.",
        validation.error.flatten(),
        400,
      );
    }

    // 2. Delegar TODA a lógica para o "cérebro".
    const resultado = await processarCriacaoPedido(validation.data);

    // 3. Tratar a resposta do processador.
    if (!resultado.success) {
      return createErrorResponse(
        resultado.error,
        resultado.details,
        resultado.status || 500,
      );
    }

    // 4. Retornar uma resposta de sucesso padronizada.
    return createSuccessResponse(resultado.data);

  } catch (error) {
    // 5. Capturar qualquer erro inesperado.
    return createErrorResponse(
      "Erro inesperado no servidor ao criar o pedido.",
      error instanceof Error ? error.message : String(error),
    );
  }
}
