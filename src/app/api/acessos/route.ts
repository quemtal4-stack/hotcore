// Em: src/app/api/acesso/route.ts (Refatorada)

import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import {
  AcessoPostSchema,
  AcessoGetSchema,
  createSuccessResponse,
  createErrorResponse,
  getContadorVazio,
  isCertError,
} from "@/lib/api-helpers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// --- Handler POST ---
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const referer = request.headers.get("referer");

    // Validação e normalização centralizada com Zod
    const validation = AcessoPostSchema.safeParse(body);
    if (!validation.success) {
      return createErrorResponse("Dados de entrada inválidos.", validation.error.message, 400);
    }
    const input = validation.data;

    const path = input.path || input.pathname || (referer ? new URL(referer).pathname : "/");
    const titulo = input.titulo || input.title || null;
    const visitorId = input.visitorId || input.visitor_id || null;

    try {
      const { data, error } = await supabaseAdmin.rpc("registrar_acesso_pagina", {
        p_path: path,
        p_titulo: titulo,
        p_visitante_id: visitorId,
      });

      if (error) {
        return createErrorResponse("Erro ao registrar acesso no Supabase.", error.message);
      }

      // A resposta do RPC pode ser um array ou um objeto único
      const contador = Array.isArray(data) ? data[0] : data;
      // Usamos nosso helper para retornar uma resposta de sucesso padronizada
      return createSuccessResponse({ contador: contador || getContadorVazio(path) });

    } catch (networkError) {
      // Tratamento elegante para falhas de rede/SSL, não quebra a navegação
      const message = networkError instanceof Error ? networkError.message : String(networkError);
      const detail = isCertError(networkError)
        ? "Certificado SSL do Supabase pode ter expirado."
        : message;

      console.error("[api/acesso] Falha de comunicação com Supabase:", networkError);
      
      // Retorna sucesso para o cliente, mas com um aviso
      return createSuccessResponse({
        contador: getContadorVazio(path),
        aviso: "Contador de acessos temporariamente indisponível.",
        detalhe: detail,
      });
    }

  } catch (error) {
    return createErrorResponse("Erro inesperado no servidor.", error instanceof Error ? error.message : null);
  }
}

// --- Handler GET ---
export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const path = url.searchParams.get("path");

    // Validação centralizada com Zod
    const validation = AcessoGetSchema.safeParse({ path });
    if (!validation.success) {
      return createErrorResponse("Parâmetro 'path' inválido.", validation.error.message, 400);
    }
    const safePath = validation.data.path;

    const { data, error } = await supabaseAdmin
      .from("contador_paginas")
      .select("path, titulo, total_acessos, visitantes_unicos, updated_at")
      .eq("path", safePath)
      .maybeSingle();

    if (error) {
      return createErrorResponse("Erro ao consultar contador no Supabase.", error.message);
    }

    // Resposta de sucesso padronizada
    return createSuccessResponse({ contador: data || getContadorVazio(safePath) });

  } catch (error) {
    return createErrorResponse("Erro inesperado ao consultar contador.", error instanceof Error ? error.message : null);
  }
}
