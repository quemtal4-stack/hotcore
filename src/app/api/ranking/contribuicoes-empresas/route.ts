// Em: src/app/api/ranking/contribuicao/empresas/route.ts (Corrigido)
import { NextRequest } from "next/server";
import { createSuccessResponse, createErrorResponse } from "@/lib/api-helpers";
import {
  getContribuicoes,
  createContribuicao,
  updateContribuicao,
  deleteContribuicao,
} from "@/lib/ranking-contribuicao-empresas-helpers";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const params = Object.fromEntries(request.nextUrl.searchParams.entries());
    const result = await getContribuicoes(params);
    
    if (!result.success) {
      return createErrorResponse(result.error, result.details, result.status);
    }
    // AJUSTE CRÍTICO: result.data já é o objeto completo que queremos retornar
    return createSuccessResponse(result.data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro desconhecido";
    return createErrorResponse("Erro inesperado no servidor.", message, 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const result = await createContribuicao(body);
    
    if (!result.success) {
      return createErrorResponse(result.error, result.details, result.status);
    }
    // AJUSTE CRÍTICO: result.data é { contribuicao: ... }
    return createSuccessResponse(result.data, 201);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro desconhecido";
    return createErrorResponse("Erro inesperado no servidor.", message, 500);
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const result = await updateContribuicao(body);
    
    if (!result.success) {
      return createErrorResponse(result.error, result.details, result.status);
    }
    // AJUSTE CRÍTICO: result.data é { contribuicao: ... }
    return createSuccessResponse(result.data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro desconhecido";
    return createErrorResponse("Erro inesperado no servidor.", message, 500);
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const params = Object.fromEntries(request.nextUrl.searchParams.entries());
    const result = await deleteContribuicao(params);

    if (!result.success) {
      return createErrorResponse(result.error, result.details, result.status);
    }
    // AJUSTE CRÍTICO: result.data é { message: "..." }
    return createSuccessResponse(result.data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro desconhecido";
    return createErrorResponse("Erro inesperado no servidor.", message, 500);
  }
}
