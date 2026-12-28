// Em: src/app/api/mercado-pago/cancelar-assinatura/route.ts (Refatorado)
import { cookies } from "next/headers";
import { createSuccessResponse, createErrorResponse } from "@/lib/api-helpers";
import {
  processarCancelamentoAssinatura,
  CancelarAssinaturaSchema,
} from "@/lib/cancelar-assinatura-helpers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    // 1. Autenticação do Administrador (continua sendo responsabilidade da rota)
    const cookieStore = await cookies();
    const adminSession = cookieStore.get("admin_session")?.value;

    if (!adminSession || adminSession !== process.env.ADMIN_SESSION_SECRET) {
      return createErrorResponse("Não autorizado.", "Acesso restrito a administradores.", 401);
    }

    // 2. Validação da Entrada com Zod
    const body = await request.json().catch(() => ({}));
    const validation = CancelarAssinaturaSchema.safeParse(body);

    if (!validation.success) {
      return createErrorResponse(
        "Dados de entrada inválidos.",
        validation.error.flatten(),
        400
      );
    }

    // 3. Delegação da Lógica para o "Cérebro"
    const resultado = await processarCancelamentoAssinatura(validation.data);

    // 4. Resposta Padronizada com base no resultado do helper
    if (!resultado.success) {
      return createErrorResponse(
        resultado.error,
        resultado.details,
        resultado.status || 500
      );
    }

    return createSuccessResponse(resultado.data);
    
  } catch (error) {
    // 5. Captura de Erros Inesperados
    const errorMessage = error instanceof Error ? error.message : String(error);
    return createErrorResponse("Erro interno no endpoint de cancelamento.", errorMessage);
  }
}
