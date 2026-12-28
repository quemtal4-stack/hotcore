// Em: src/app/api/colecionador/route.ts (Refatorado)
import { createSuccessResponse, createErrorResponse } from "@/lib/api-helpers";
import {
  obterDadosColecionador,
  atualizarNomeEternizado,
  GetColecionadorSchema,
  PatchColecionadorSchema,
} from "@/lib/colecionador-helpers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const cpf = searchParams.get("cpf");

    // 1. Validação centralizada com Zod
    const validation = GetColecionadorSchema.safeParse({ cpf });
    if (!validation.success) {
      return createErrorResponse("CPF inválido.", validation.error.flatten(), 400);
    }

    // 2. Delega a lógica para o "cérebro"
    const resultado = await obterDadosColecionador(validation.data.cpf);
    if (!resultado.success) {
      return createErrorResponse(resultado.error, resultado.details, resultado.status);
    }

    // 3. Retorna a resposta padronizada
    return createSuccessResponse(resultado.data);

  } catch (error) {
    return createErrorResponse(
      "Erro inesperado ao buscar dados do colecionador.",
      error instanceof Error ? error.message : String(error)
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));

    // 1. Validação centralizada com Zod
    const validation = PatchColecionadorSchema.safeParse(body);
    if (!validation.success) {
      return createErrorResponse("Dados inválidos para atualização.", validation.error.flatten(), 400);
    }

    // 2. Delega a lógica para o "cérebro"
    const { cpf, nomeEternizado } = validation.data;
    const resultado = await atualizarNomeEternizado(cpf, nomeEternizado);

    if (!resultado.success) {
      return createErrorResponse(resultado.error, resultado.details, resultado.status);
    }

    // 3. Retorna a resposta padronizada
    return createSuccessResponse(resultado.data);

  } catch (error) {
    return createErrorResponse(
      "Erro inesperado ao atualizar nome eternizado.",
      error instanceof Error ? error.message : String(error)
    );
  }
}
