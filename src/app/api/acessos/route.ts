// Em: src/app/api/acesso/route.ts (Com Cache de 60s no GET)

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
// Removido: export const dynamic = "force-dynamic";
// Adicionado: Define um cache de 60 segundos como padrão para o método GET.
// O método POST continuará dinâmico por natureza.
export const revalidate = 60;

// --- Handler POST ---
// Este handler permanecerá dinâmico porque é um método POST.
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const referer = request.headers.get("referer");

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
        // Importante: Limpar o cache da página específica após um novo acesso ser registrado.
        // Isso garante que a próxima leitura (GET) busque o valor atualizado.
        // A função revalidatePath está disponível em 'next/cache'.
        // No entanto, para APIs, a estratégia de revalidação por tempo no GET é mais simples.
        // Vamos manter assim por enquanto e observar.
        return createErrorResponse("Erro ao registrar acesso no Supabase.", error.message);
      }

      const contador = Array.isArray(data) ? data[0] : data;
      return createSuccessResponse({ contador: contador || getContadorVazio(path) });

    } catch (networkError) {
      const message = networkError instanceof Error ? networkError.message : String(networkError);
      const detail = isCertError(networkError)
        ? "Certificado SSL do Supabase pode ter expirado."
        : message;

      console.error("[api/acesso] Falha de comunicação com Supabase:", networkError);
      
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
// Este handler agora usará o cache com revalidação de 60 segundos.
export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const path = url.searchParams.get("path");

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

    return createSuccessResponse({ contador: data || getContadorVazio(safePath) });

  } catch (error) {
    return createErrorResponse("Erro inesperado ao consultar contador.", error instanceof Error ? error.message : null);
  }
}
