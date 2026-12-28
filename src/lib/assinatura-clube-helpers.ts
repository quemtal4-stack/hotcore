// Em: src/lib/assinatura-clube-helpers.ts
import { MercadoPagoConfig, PreApproval } from "mercadopago";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase-admin";

// --- TIPOS DE RESPOSTA (O "CONTRATO") ---
type AssinaturaSuccessResponse = {
  success: true;
  data: {
    preapproval_id: string;
    url: string;
    status: string | undefined;
    plano: PlanoClubeKey;
    nome_plano: string;
    valor: number;
    periodicidade: "anual" | "mensal";
    external_reference: string;
  };
};

type AssinaturaErrorResponse = {
  success: false;
  error: string;
  details?: any;
  status?: number;
};

type AssinaturaResponse = AssinaturaSuccessResponse | AssinaturaErrorResponse;


// --- Constantes de Negócio ---
const PLANOS_CLUBE = {
  apoiador: { nome: "Apoiador", valor: 19.9, frequency: 1, frequency_type: "months" as const },
  lendario: { nome: "Lendário", valor: 29.9, frequency: 1, frequency_type: "months" as const },
  fundador: { nome: "Fundador", valor: 39.9, frequency: 1, frequency_type: "months" as const },
  colecionador: { nome: "Colecionador", valor: 59.9, frequency: 1, frequency_type: "months" as const },
  guardiao: { nome: "Guardião", valor: 89.9, frequency: 1, frequency_type: "months" as const },
  eternizado: { nome: "Eternizados", valor: 499.9, frequency: 12, frequency_type: "months" as const },
} as const;

type PlanoClubeKey = keyof typeof PLANOS_CLUBE;

// --- Validação e Transformação com Zod ---
export const AssinaturaClubeSchema = z
  .object({
    plano: z.string().nonempty("O plano é obrigatório."),
    nomeComprador: z.string().optional(),
    nome: z.string().optional(),
    name: z.string().optional(),
    emailComprador: z.string().optional(),
    email: z.string().optional(),
    whatsapp: z.string().optional(),
    telefone: z.string().optional(),
    valor: z.coerce.number().positive().optional(),
  })
  .transform((data) => {
    const planoNormalizado = String(data.plano || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace("lenda", "lendario")
      .replace("eternizados", "eternizado");

    if (!Object.keys(PLANOS_CLUBE).includes(planoNormalizado)) {
      throw new Error(`Plano inválido: '${data.plano}'. Válidos: ${Object.keys(PLANOS_CLUBE).join(", ")}`);
    }

    const nomeFinal = (data.nomeComprador || data.nome || data.name || "").trim();
    if (!nomeFinal) {
      throw new Error("O nome do comprador é obrigatório.");
    }

    const emailFinal = (data.emailComprador || data.email || "").trim().toLowerCase();
    if (!z.string().email().safeParse(emailFinal).success) {
        throw new Error("O e-mail do comprador é inválido.");
    }

    return {
      plano: planoNormalizado as PlanoClubeKey,
      nome: nomeFinal,
      email: emailFinal,
      whatsapp: data.whatsapp || data.telefone || null,
      valorOverride: data.valor,
    };
  });

type AssinaturaData = z.infer<typeof AssinaturaClubeSchema>;


// --- Orquestrador Principal ---
export async function processarAssinaturaClube(data: AssinaturaData): Promise<AssinaturaResponse> {
  try {
    const accessToken = process.env.MERCADO_PAGO_ACCESS_TOKEN;
    if (!accessToken) {
      return { success: false, error: "Token do Mercado Pago não configurado.", status: 503 };
    }

    const { plano: planoKey, nome, email, whatsapp, valorOverride } = data;
    const planoInfo = PLANOS_CLUBE[planoKey];
    const valorFinal = valorOverride ?? planoInfo.valor;
    const periodicidade = planoKey === "eternizado" ? "anual" : "mensal";
    const externalReference = `clube-${planoKey}-${Date.now()}`;
    
    const isDev = process.env.NODE_ENV === "development";
    const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || (isDev ? "http://localhost:3000" : "https://hotdogueres.com.br")).trim().replace(/\/+$/, "");

    const { data: pessoa, error: erroPessoa } = await supabaseAdmin
      .from("pessoas").upsert({ nome, email, whatsapp, origem: "clube" }, { onConflict: "email" })
      .select("id").single();

    if (erroPessoa || !pessoa) {
      return { success: false, error: "Erro ao salvar cadastro da pessoa.", details: erroPessoa?.message, status: 500 };
    }

    const { data: membro, error: erroMembro } = await supabaseAdmin
      .from("clube_membros").insert({
        pessoa_id: pessoa.id,
        plano: planoKey,
        valor: valorFinal,
        periodicidade,
        status: "iniciando",
        external_reference: externalReference,
      }).select("id").single();
    
    if (erroMembro || !membro) {
      return { success: false, error: "Erro ao criar registro de membro.", details: erroMembro?.message, status: 500 };
    }

    const client = new MercadoPagoConfig({ accessToken });
    const preApproval = new PreApproval(client);
    
    const mpResult = await preApproval.create({
      body: {
        reason: `Clube de Membros Hot Dogueres - Plano ${planoInfo.nome}`,
        payer_email: email,
        back_url: `${baseUrl}/clube-de-membros/sucesso`,
        notification_url: `${baseUrl}/api/mercado-pago/webhook`,
        auto_recurring: {
          frequency: planoInfo.frequency,
          frequency_type: planoInfo.frequency_type,
          transaction_amount: valorFinal,
          currency_id: "BRL",
        },
        status: "pending",
        external_reference: externalReference,
      } as any,
    });

    const urlMercadoPago = mpResult.init_point;
    if (!mpResult.id || !urlMercadoPago) {
      return { success: false, error: "Resposta do Mercado Pago incompleta.", details: "Não foi possível obter a ID da assinatura ou a URL de pagamento.", status: 502 };
    }

    await supabaseAdmin.from("clube_membros").update({
        status: "pendente",
        mercado_pago_preapproval_id: mpResult.id,
        mercado_pago_init_point: urlMercadoPago,
      }).eq("id", membro.id);

    return {
      success: true,
      data: {
        preapproval_id: mpResult.id,
        url: urlMercadoPago,
        status: mpResult.status,
        plano: planoKey,
        nome_plano: planoInfo.nome,
        valor: valorFinal,
        periodicidade,
        external_reference: externalReference,
      },
    };

  } catch (error) {
    console.error("ERRO INESPERADO AO PROCESSAR ASSINATURA:", error);
    const errorMessage = error instanceof Error ? error.message : "Erro desconhecido ao contatar o gateway de pagamento.";
    
    return { success: false, error: "Falha ao criar o link de assinatura.", details: errorMessage, status: 502 };
  }
}
