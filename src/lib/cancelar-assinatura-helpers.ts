// Em: src/lib/cancelar-assinatura-helpers.ts
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase-admin";

// --- Tipos de Resposta Padronizados ---
type CancelamentoSuccessResponse = {
  success: true;
  data: {
    mensagem: string;
    assinatura: any; // O objeto de resposta do Mercado Pago
  };
};

type CancelamentoErrorResponse = {
  success: false;
  error: string;
  details?: any;
  status?: number;
};

type CancelamentoResponse = CancelamentoSuccessResponse | CancelamentoErrorResponse;

// --- Schema de Validação com Zod ---
export const CancelarAssinaturaSchema = z.object({
  preapprovalId: z.string().nonempty("O ID da assinatura é obrigatório."),
});

type CancelamentoData = z.infer<typeof CancelarAssinaturaSchema>;

// --- Orquestrador Principal (O "Cérebro") ---
export async function processarCancelamentoAssinatura(
  data: CancelamentoData
): Promise<CancelamentoResponse> {
  const { preapprovalId } = data;

  try {
    const accessToken = process.env.MERCADO_PAGO_ACCESS_TOKEN;
    if (!accessToken) {
      return {
        success: false,
        error: "Token do Mercado Pago não configurado no servidor.",
        status: 503,
      };
    }

    // 1. Tentar cancelar no Mercado Pago
    const mpResponse = await fetch(
      `https://api.mercadopago.com/preapproval/${preapprovalId}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: "cancelled" }),
      }
    );

    const mpData = await mpResponse.json();

    if (!mpResponse.ok) {
      return {
        success: false,
        error: "Erro ao cancelar a assinatura no Mercado Pago.",
        details: mpData,
        status: mpResponse.status || 502, // 502: Bad Gateway
      };
    }

    // 2. Se deu certo, atualizar nosso banco de dados
    const { error: erroSupabase } = await supabaseAdmin
      .from("clube_membros")
      .update({
        status: "cancelado",
        updated_at: new Date().toISOString(),
      })
      .eq("mercado_pago_preapproval_id", preapprovalId);

    if (erroSupabase) {
      // Isso cria um estado inconsistente, mas é importante logar e avisar.
      console.error(
        `[INCONSISTÊNCIA] Assinatura ${preapprovalId} cancelada no MP, mas falhou ao atualizar no Supabase.`,
        erroSupabase
      );
      return {
        success: false,
        error: "Assinatura cancelada no Mercado Pago, mas falha ao atualizar o status no banco de dados local.",
        details: erroSupabase.message,
        status: 500,
      };
    }

    // 3. Tudo certo!
    return {
      success: true,
      data: {
        mensagem: "Assinatura cancelada com sucesso em ambos os sistemas.",
        assinatura: mpData,
      },
    };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Erro desconhecido.";
    console.error(`Erro inesperado ao cancelar assinatura ${preapprovalId}:`, error);
    return {
      success: false,
      error: "Erro inesperado no servidor durante o cancelamento.",
      details: errorMessage,
      status: 500,
    };
  }
}
