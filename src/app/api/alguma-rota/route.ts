// Em: src/app/api/pessoas/route.ts (Refatorado)
// Nota: O arquivo foi renomeado de "alguma-rota" para "pessoas" para clareza.

import { createSuccessResponse, createErrorResponse } from "@/lib/api-helpers";
import { supabaseAdmin } from "@/lib/supabase-admin";

// Adiciona cache de 60 segundos para esta operação de leitura.
export const revalidate = 60;

// O método foi corrigido de POST para GET, pois é uma operação de leitura.
export async function GET() {
  try {
    // 🚨 TODO: Adicionar verificação de autenticação aqui.
    // Acesso a uma tabela 'pessoas' deve ser protegido.

    const { data, error } = await supabaseAdmin
      .from("pessoas")
      .select("*")
      .limit(10);

    if (error) {
      // Usa o helper padronizado para respostas de erro.
      return createErrorResponse(
        "Erro ao buscar pessoas no Supabase.",
        error.message
      );
    }

    // Usa o helper padronizado, nomeando o payload de forma clara.
    return createSuccessResponse({ pessoas: data || [] });

  } catch (error) {
    // Usa o helper padronizado para capturar qualquer outro erro.
    return createErrorResponse(
      "Erro interno ao processar a requisição.",
      error instanceof Error ? error.message : String(error)
    );
  }
}
