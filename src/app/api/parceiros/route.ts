// Em: src/app/api/parceiros/route.ts (Refatorado)
import { createSuccessResponse, createErrorResponse } from "@/lib/api-helpers";
import {
  ParceirosSchema,
  processarCadastroParceiro,
} from "@/lib/parceiros-helpers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));

    // 1. Valida, normaliza e transforma os dados de entrada usando o "cérebro".
    const validation = ParceirosSchema.safeParse(body);
    if (!validation.success) {
      return createErrorResponse(
        "Dados inválidos para cadastro de parceiro.",
        validation.error.flatten(),
        400,
      );
    }

    // 2. Delega a lógica de negócio para o processador, com dados já limpos.
    const resultado = await processarCadastroParceiro(validation.data);
    if (!resultado.success) {
      return createErrorResponse(resultado.error, resultado.details, 500);
    }

    // 3. Retorna a resposta de sucesso padronizada.
    return createSuccessResponse(resultado.data);

  } catch (error) {
    return createErrorResponse(
      "Erro inesperado ao cadastrar parceiro.",
      error instanceof Error ? error.message : String(error),
    );
  }
}

export async function GET() {
    // Mantém o GET, mas usando os helpers padronizados.
    return createSuccessResponse({
        rota: "/api/parceiros",
        tabela: "public.parceiros_empresas",
        metodos: ["POST"],
        mensagem: "Rota ativa para cadastro de parceiros empresariais.",
    });
}
