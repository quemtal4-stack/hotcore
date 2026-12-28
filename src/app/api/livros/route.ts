// Em: src/app/api/livros/route.ts (Refatorado)
import { NextRequest } from "next/server";
import { createSuccessResponse, createErrorResponse } from "@/lib/api-helpers";
import { buscarLivros, LivrosQuerySchema } from "@/lib/livros-helpers";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // 1. Validar e extrair parâmetros de busca com Zod
    const validation = LivrosQuerySchema.safeParse({
      categoria: searchParams.get("categoria"),
      disponivel: searchParams.get("disponivel"),
    });

    if (!validation.success) {
      return createErrorResponse("Parâmetros de busca inválidos.", validation.error.flatten(), 400);
    }

    // 2. Delegar a busca para o "cérebro"
    const livros = await buscarLivros(validation.data);

    // 3. Retornar resposta de sucesso padronizada
    return createSuccessResponse({ livros, total: livros.length });

  } catch (error) {
    // 4. Capturar erros e retornar resposta padronizada
    return createErrorResponse(
      "Erro interno ao buscar livros",
      error instanceof Error ? error.message : null
    );
  }
}
