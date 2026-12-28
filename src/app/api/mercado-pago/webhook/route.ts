// Em: src/app/api/mercado-pago/webhook/route.ts (Refatorado)
// Este arquivo agora é um controlador simples, sem lógica de negócio.

import { processarNotificacaoWebhook } from "@/lib/webhook-helpers";
import { createErrorResponse } from "@/lib/api-helpers";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Processa notificações do Mercado Pago via POST (método principal).
 */
export async function POST(request: Request): Promise<NextResponse> {
  try {
    // Delega toda a complexidade para o helper, que retornará a resposta pronta.
    return await processarNotificacaoWebhook(request);
  } catch (error) {
    console.error("[WEBHOOK] Erro fatal e não capturado no handler:", error);
    // Resposta de segurança para erros inesperados no nível mais alto.
    return createErrorResponse(
      "Erro fatal ao processar webhook.",
      error instanceof Error ? error.message : String(error)
    );
  }
}

/**
 * Processa notificações do Mercado Pago via GET (para testes e compatibilidade).
 */
export async function GET(request: Request): Promise<NextResponse> {
  try {
    // Também delega para o mesmo helper.
    return await processarNotificacaoWebhook(request);
  } catch (error) {
    console.error("[WEBHOOK] Erro fatal e não capturado no handler (GET):", error);
    return createErrorResponse(
      "Erro fatal ao processar webhook (GET).",
      error instanceof Error ? error.message : String(error)
    );
  }
}
