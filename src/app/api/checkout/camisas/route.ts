// Em: src/app/api/checkout/camisas/route.ts (Refatorado)
import { NextResponse } from "next/server";
import {
  processarCheckoutCamisa,
  CheckoutCamisasSchema,
} from "@/lib/checkout-camisas-helpers";
import { createSuccessResponse, createErrorResponse } from "@/lib/api-helpers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    // 1. Receber o corpo da requisição de forma segura.
    const body = await request.json().catch(() => ({}));

    // 2. Validar e normalizar os dados com Zod.
    // Isso substitui dezenas de linhas de validação manual.
    const validation = CheckoutCamisasSchema.safeParse(body);

    if (!validation.success) {
      // Se a validação falhar, retorna um erro 400 padronizado.
      return createErrorResponse(
        "Dados inválidos para o checkout.",
        validation.error.flatten(), // Envia detalhes claros do erro para o dev.
        400,
      );
    }

    // 3. Delegar TODA a lógica de negócio para o "cérebro".
    // A função 'processarCheckoutCamisa' agora contém toda a complexidade.
    const resultado = await processarCheckoutCamisa(validation.data);

    // 4. Tratar a resposta do processador.
    if (!resultado.success) {
      // O próprio processador pode sugerir o código de status do erro.
      return createErrorResponse(
        resultado.error,
        resultado.details,
        resultado.status || 500,
      );
    }

    // 5. Retornar uma resposta de sucesso padronizada.
    return createSuccessResponse(resultado.data);
    
  } catch (error) {
    // 6. Capturar qualquer erro inesperado e retornar resposta padronizada.
    return createErrorResponse(
      "Erro inesperado ao processar o checkout.",
      error instanceof Error ? error.message : String(error),
    );
  }
}
