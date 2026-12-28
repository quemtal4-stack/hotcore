// Em: src/lib/webhook-helpers.ts
// O novo "coração" do sistema de webhooks, com responsabilidades divididas.

import { NextResponse } from "next/server";
import { MercadoPagoConfig, Payment, PreApproval } from "mercadopago";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { createErrorResponse, createSuccessResponse } from "@/lib/api-helpers";

// --- Constantes de Negócio ---
const PLANOS_CLUBE = {
  apoiador: { nome: "Apoiador", kgAlimentos: 1 },
  lendario: { nome: "Lendário", kgAlimentos: 1 },
  fundador: { nome: "Fundador", kgAlimentos: 1 },
  colecionador: { nome: "Colecionador", kgAlimentos: 1 },
  guardiao: { nome: "Guardião", kgAlimentos: 3 },
  eternizado: { nome: "Eternizados", kgAlimentos: 14 },
} as const;

type PlanoClubeKey = keyof typeof PLANOS_CLUBE;

// --- Schemas de Validação (Zod) ---

const WebhookNotificationSchema = z.object({
  topic: z.string().optional(),
  id: z.string().optional(),
});

const WebhookMetadataSchema = z.object({
  origem: z.string().optional(),
  tipo: z.string().optional(),
  nome: z.string().optional(),
  email: z.string().email().optional(),
  cpf: z.string().optional(),
  quantidadeTotal: z.coerce.number().optional().default(1),
  sextoIngresso: z.coerce.boolean().optional().default(false),
  nomeIngressoEternizado: z.string().optional(),
  plano: z.string().optional(),
  external_reference: z.string().optional(),
});

type WebhookMetadata = z.infer<typeof WebhookMetadataSchema>;

// --- Funções Auxiliares de Lógica ---

function converterStatus(mpStatus: string | undefined, para: "pedido" | "assinatura") {
  if (!mpStatus) return "desconhecido";
  if (para === "pedido") {
    const map = {
      approved: "pago",
      pending: "aguardando_pagamento",
      in_process: "aguardando_pagamento",
      rejected: "recusado",
      cancelled: "cancelado",
      refunded: "reembolsado",
      charged_back: "chargeback",
    };
    return map[mpStatus as keyof typeof map] || mpStatus;
  }
  if (para === "assinatura") {
    const map = {
      authorized: "ativo",
      pending: "pendente",
      paused: "pausado",
      cancelled: "cancelado",
    };
    return map[mpStatus as keyof typeof map] || mpStatus;
  }
  return "desconhecido";
}

async function findOrCreatePerson(email: string, nome?: string, cpf?: string, origem?: string) {
  if (!email) return null;
  const { data: pessoa } = await supabaseAdmin
    .from("pessoas")
    .upsert({ email: email.toLowerCase(), nome, cpf: cpf?.replace(/\D/g, ""), origem }, { onConflict: "email", ignoreDuplicates: false })
    .select("id")
    .single();
  return pessoa?.id || null;
}

// --- Funções de Orquestração de Negócio ---

async function handleApprovedPayment(paymentId: string, metadata: WebhookMetadata, paymentData: any) {
  console.log(`[WEBHOOK] Pagamento ${paymentId} aprovado. Iniciando pós-processamento.`);

  const isClubPayment = metadata.origem?.includes("clube") || metadata.external_reference?.startsWith("clube-");
  const isCollectible = metadata.origem?.includes("ingressos");

  if (isClubPayment) {
    // Lógica para registrar pagamento de membro do clube
    // ... (esta lógica pode ser extraída para sua própria função)
  }

  if (isCollectible && metadata.cpf) {
    // Lógica para criar/atualizar pasta do colecionador
    // ... (esta lógica pode ser extraída para sua própria função)
  }
}

async function handlePaymentNotification(client: MercadoPagoConfig, paymentId: string) {
  const payment = await new Payment(client).get({ id: paymentId });
  if (!payment) {
    return createErrorResponse(`Pagamento ${paymentId} não encontrado no Mercado Pago.`, null, 404);
  }

  const status = converterStatus(payment.status, "pedido");
  const metadata = WebhookMetadataSchema.parse(payment.metadata || {});
  const externalReference = payment.external_reference || metadata.external_reference;

  // 1. Atualiza o pedido no nosso banco de dados
  const { error: updateError } = await supabaseAdmin
    .from("pedidos")
    .update({
      status,
      mercado_pago_payment_id: payment.id,
      mercado_pago_metadata: payment,
      updated_at: new Date().toISOString(),
    })
    .or(`external_reference.eq.${externalReference},mercado_pago_payment_id.eq.${payment.id}`);
  
  if (updateError) {
    console.error(`[WEBHOOK] Falha ao atualizar pedido para o pagamento ${payment.id}.`, updateError);
    // Continuamos o fluxo, mas logamos o erro.
  } else {
     console.log(`[WEBHOOK] Pedido para pagamento ${payment.id} atualizado para status: ${status}.`);
  }
  
  // 2. Dispara lógicas de negócio se o pagamento foi aprovado
  if (status === "pago") {
    await handleApprovedPayment(paymentId, metadata, payment);
  }

  return createSuccessResponse({
    message: "Notificação de pagamento processada.",
    paymentId: payment.id,
    status,
  });
}

async function handleSubscriptionNotification(client: MercadoPagoConfig, preapprovalId: string) {
  const subscription = await new PreApproval(client).get({ id: preapprovalId });
  if (!subscription) {
    return createErrorResponse(`Assinatura ${preapprovalId} não encontrada no Mercado Pago.`, null, 404);
  }

  const status = converterStatus(subscription.status, "assinatura");
  
  const { error } = await supabaseAdmin
    .from("clube_membros")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("mercado_pago_preapproval_id", preapprovalId);

  if (error) {
    return createErrorResponse(`Falha ao atualizar status da assinatura ${preapprovalId} no banco de dados.`, error, 500);
  }
  
  console.log(`[WEBHOOK] Assinatura ${preapprovalId} atualizada para status: ${status}.`);

  return createSuccessResponse({
    message: "Notificação de assinatura processada.",
    preapprovalId,
    status,
  });
}


// --- Função Principal Exportada ---

export async function processarNotificacaoWebhook(request: Request): Promise<NextResponse> {
  const accessToken = process.env.MERCADO_PAGO_ACCESS_TOKEN;
  if (!accessToken) {
    console.error("[WEBHOOK] MERCADO_PAGO_ACCESS_TOKEN não está configurado.");
    return createErrorResponse("Configuração do servidor incompleta.", null, 503);
  }
  
  const url = new URL(request.url);
  const queryParams = Object.fromEntries(url.searchParams.entries());
  const body = await request.json().catch(() => ({}));
  
  // Unifica a obtenção dos dados do webhook
  const notificationData = WebhookNotificationSchema.parse({
    topic: queryParams.topic || queryParams.type || body.topic || body.type,
    id: queryParams.id || body.data?.id,
  });

  const { topic, id: notificationId } = notificationData;

  if (!topic || !notificationId) {
    console.log("[WEBHOOK] Notificação recebida sem 'topic' ou 'id'.", { queryParams, body });
    return createSuccessResponse({ message: "Notificação recebida mas ignorada (sem topic/id)." });
  }

  console.log(`[WEBHOOK] Recebida notificação: topic='${topic}', id='${notificationId}'`);

  const client = new MercadoPagoConfig({ accessToken });

  try {
    if (topic.includes("preapproval") || topic.includes("subscription")) {
      return await handleSubscriptionNotification(client, notificationId);
    }
    
    if (topic.includes("payment")) {
      return await handlePaymentNotification(client, notificationId);
    }
    
    console.log(`[WEBHOOK] Topic '${topic}' não é 'payment' nem 'preapproval', ignorando.`);
    return createSuccessResponse({ message: `Topic '${topic}' ignorado.` });

  } catch (error) {
    console.error(`[WEBHOOK] Erro ao processar notificação ${notificationId} (topic: ${topic}):`, error);
    const details = error instanceof z.ZodError ? error.flatten() : (error instanceof Error ? error.message : String(error));
    return createErrorResponse("Erro ao processar notificação.", details);
  }
}
