// Em: src/lib/api-helpers.ts

import { NextResponse } from "next/server";
import { z } from "zod";

// --- Validação e Normalização com Zod ---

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

export const AcessoPostSchema = z.object({
  path: pathNormalizer.optional(),
  pathname: pathNormalizer.optional(),
  titulo: z.string().trim().optional(),
  title: z.string().trim().optional(),
  // --- CORREÇÃO 2 e 3 ---
  // Trocamos .slice(0, 160) por .max(160), que é o método correto do Zod para limitar o tamanho.
  visitorId: z.string().trim().max(160).optional(),
  visitor_id: z.string().trim().max(160).optional(),
});

export const AcessoGetSchema = z.object({
  path: pathNormalizer,
});

// --- Respostas de API Padronizadas ---

// --- CORREÇÃO 1 ---
// Em vez de usar spread (...) com um tipo `unknown`, definimos um "envelope" padrão para a resposta.
// Agora, toda resposta de sucesso terá o formato { ok: true, data: ... }, o que é uma prática excelente.
export function createSuccessResponse(data: unknown, status = 200) {
  return NextResponse.json({ ok: true, data }, { status });
}

export function createErrorResponse(
  message: string,
  details: string | null = null,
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
