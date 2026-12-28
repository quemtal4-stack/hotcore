// Em: src/lib/api-helpers.ts

import { NextResponse } from "next/server";
import { z } from "zod";

// --- Validação e Normalização com Zod ---

// Normaliza um path, garantindo que comece com "/"
const pathNormalizer = z
  .string()
  .trim()
  .transform((val) => {
    if (!val || val === "/") return "/";
    try {
      if (val.startsWith("http")) {
        const url = new URL(val);
        return url.pathname || "/";
      }
    } catch {
      return "/";
    }
    return val.startsWith("/") ? val : `/${val}`;
  })
  .default("/");

// Schema para o corpo do POST
export const AcessoPostSchema = z.object({
  path: pathNormalizer.optional(),
  pathname: pathNormalizer.optional(),
  titulo: z.string().trim().optional(),
  title: z.string().trim().optional(),
  // Usando .max() do Zod, que é a forma correta de validar o tamanho.
  visitorId: z.string().trim().max(160).optional(),
  visitor_id: z.string().trim().max(160).optional(),
});

// Schema para a query do GET
export const AcessoGetSchema = z.object({
  path: pathNormalizer,
});

// --- Respostas de API Padronizadas ---

/**
 * Cria uma resposta de sucesso padronizada.
 * O payload é espalhado no corpo da resposta.
 * Ex: createSuccessResponse({ contador: 5 }) => { ok: true, contador: 5 }
 */
export function createSuccessResponse(payload: object, status = 200) {
  return NextResponse.json({ ok: true, ...payload }, { status });
}

/**
 * Cria uma resposta de erro padronizada e loga o erro no servidor.
 * O parâmetro 'details' agora é 'any' para aceitar objetos de erro do Zod.
 */
export function createErrorResponse(
  message: string,
  details: any = null,
  status = 500,
) {
  console.error(`[API Error] ${message}`, details);
  return NextResponse.json({ ok: false, error: message, details }, { status });
}

// --- Funções Utilitárias Específicas ---

export function getContadorVazio(path: string) {
  return {
    path,
    titulo: null,
    total_acessos: 0,
    visitantes_unicos: 0,
    updated_at: null,
  };
}

export function isCertError(error: unknown): boolean {
  const message = String(error);
  return (
    message.includes("CERT_HAS_EXPIRED") ||
    message.includes("certificate has expired") ||
    message.includes("unable to verify the first certificate") ||
    message.includes("UNABLE_TO_VERIFY_LEAF_SIGNATURE")
  );
}
