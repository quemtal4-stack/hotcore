// Em: src/app/api/acesso/route.ts

import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { z } from "zod";

// --- Funções de Resposta ---
// (Movidas para cá temporariamente para garantir que a rota funcione)

function createSuccessResponse(data: object, status: number = 200) {
  return NextResponse.json(data, { status });
}

function createErrorResponse(
  message: string,
  details: string | null = null,
  status: number = 500
) {
  console.error(`[API Error] ${message}`, details || "");
  return NextResponse.json({ error: message, details }, { status });
}

// --- Esquemas de Validação com Zod ---

const AcessoPostSchema = z.object({
  path: z.string().optional(),
  pathname: z.string().optional(),
  titulo: z.string().optional(),
  title: z.string().optional(),
  visitorId: z.string().optional(),
  visitor_id: z.string().optional(),
});

const AcessoGetSchema = z.object({
  path: z.string().min(1, "O parâmetro 'path' não pode ser vazio."),
});


// --- Funções Auxiliares Específicas ---

function getContadorVazio(path: string) {
  return {
    path: path,
    titulo: null,
    total_acessos: 0,
    visitantes_unicos: 0,
    updated_at: new Date().toISOString(),
  };
}

function isCertError(error: unknown): boolean {
  if (error instanceof Error && 'code' in error) {
    const errorCode = (error as any).code;
    return errorCode === 'CERT_HAS_EXPIRED' || errorCode === 'ERR_TLS_CERT_ALTNAME_INVALID';
  }
  return false;
}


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

      const contador = Array.isArray(data) ? data[0] : data;
      return createSuccessResponse({ contador: contador || getContadorVazio(path) });

    } catch (networkError) {
      // Tratamento de erro de rede/SSL mais limpo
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
export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const path = url.searchParams.get("path");

    // Validação com Zod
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
