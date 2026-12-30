// Em: src/lib/api-helpers.ts

import { NextResponse } from "next/server";
import { z } from "zod";

/**
 * Cria uma resposta de sucesso padronizada para a API.
 * @param data - Os dados a serem incluídos na resposta.
 * @param status - O código de status HTTP (padrão 200).
 * @returns Um objeto NextResponse com a resposta JSON.
 */
export function createSuccessResponse(data: Record<string, any>, status: number = 200) {
  return NextResponse.json(data, { status });
}

/**
 * Cria uma resposta de erro padronizada para a API.
 * @param message - A mensagem de erro principal.
 * @param details - Detalhes adicionais do erro (opcional).
 * @param status - O código de status HTTP (padrão 500).
 * @returns Um objeto NextResponse com a resposta JSON de erro.
 */
export function createErrorResponse(
  message: string,
  details: string | null = null,
  status: number = 500,
) {
  console.error(`[API Error] ${message}`, details ? { details } : "");
  return NextResponse.json({ error: message, details }, { status });
}

// --- Esquemas de Validação (Zod) ---

// Esquema para o método POST da API de acesso
export const AcessoPostSchema = z.object({
  path: z.string().optional(),
  pathname: z.string().optional(), // Alias para path
  titulo: z.string().optional(),
  title: z.string().optional(), // Alias para titulo
  visitorId: z.string().optional(),
  visitor_id: z.string().optional(), // Alias para visitorId
});

// Esquema para o método GET da API de acesso
export const AcessoGetSchema = z.object({
  path: z.string().min(1, "O parâmetro 'path' não pode ser vazio."),
});


/**
 * Retorna um objeto de contador padrão quando nenhum dado é encontrado.
 * @param path - O caminho da página.
 * @returns Um objeto de contador com valores zerados.
 */
export function getContadorVazio(path: string) {
    return {
        path,
        titulo: "N/A",
        total_acessos: 0,
        visitantes_unicos: 0,
        updated_at: new Date().toISOString(),
    };
}


/**
 * Verifica se um erro é relacionado a um certificado SSL.
 * @param error - O objeto de erro.
 * @returns `true` se a mensagem de erro indicar um problema de certificado.
 */
export function isCertError(error: any): boolean {
    const message = error instanceof Error ? error.message : String(error);
    return message.includes("self-signed certificate") || message.includes("CERT_HAS_EXPIRED");
}
