// Em: src/lib/checkout-ingressos-helpers.ts
// O "Cérebro" da lógica de checkout de ingressos, versão final e polida.

import { MercadoPagoConfig, Preference } from "mercadopago";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { createErrorResponse, createSuccessResponse } from "@/lib/api-helpers"; // Vamos usar nossos helpers!

// --- Tipos de Resposta Padronizados ---
type CheckoutResponse = Awaited<ReturnType<typeof processarCheckoutIngressos>>;

// --- Constantes de Negócio ---
const VALOR_INGRESSO_COLECIONAVEL = 20;
const VALOR_SEXTO_INGRESSO = 80;
const VALOR_HOT_DOG_DAY = 20;
const VALOR_INGRESSO_EVENTO = 20;

// --- Funções Utilitárias Puras ---
const limparNumero = (valor: unknown) => String(valor || "").replace(/\D/g, "");
const validarCPF = (cpf: string) => {
  const c = limparNumero(cpf);
  if (c.length !== 11 || /^(.)\1+$/.test(c)) return false;
  let v = 0; for (let i = 0; i < 9; ++i) v += +c[i]! * (10 - i);
  if (+c[9]! !== (v = (v * 10) % 11) % 10) return false;
  v = 0; for (let i = 0; i < 10; ++i) v += +c[i]! * (11 - i);
  if (+c[10]! !== (v = (v * 10) % 11) % 10) return false;
  return true;
};

// --- Validação e Normalização com Zod ---
export const CheckoutIngressosSchema = z
  .object({
    // Aliases para os mesmos campos
    tipo: z.string().optional(),
    nome: z.string().optional(), nomeComprador: z.string().optional(),
    email: z.string().optional(), emailComprador: z.string().optional(),
    telefone: z.string().optional(), whatsapp: z.string().optional(),
    cpf: z.string().optional(), cpfComprador: z.string().optional(),
    produtoId: z.string().optional(), produto: z.string().optional(),
    eventoId: z.string().optional(), evento: z.string().optional(),
    titulo: z.string().optional(),
    ingressos: z.coerce.number().optional(), quantidade: z.coerce.number().optional(),
    sextoIngresso: z.coerce.boolean().optional(),
    valor: z.coerce.number().optional(), total: z.coerce.number().optional(),
    nomeIngressoEternizado: z.string().optional(),
    plano: z.string().optional(),
    projeto: z.string().optional(),
  })
  .transform((data, ctx) => {
    // 1. Normalização de Aliases
    const nomeFinal = data.nome || data.nomeComprador;
    const emailFinal = (data.email || data.emailComprador || "").toLowerCase();
    const cpfFinal = limparNumero(data.cpf || data.cpfComprador);
    const tipoFinal = (data.tipo || "ingresso-solidario-colecionavel").toLowerCase().replace(/_/g, "-");

    // 2. Validação dos Dados do Comprador
    if (!nomeFinal || nomeFinal.trim().length < 3) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Nome do comprador é obrigatório (mínimo 3 caracteres)." });
    }
    if (!z.string().email().safeParse(emailFinal).success) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "E-mail do comprador é obrigatório e precisa ser válido." });
    }
    if (!validarCPF(cpfFinal)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "CPF do comprador é obrigatório e precisa ser válido." });
    }

    return {
      nome: nomeFinal?.trim() ?? "",
      email: emailFinal,
      cpf: cpfFinal,
      telefone: limparNumero(data.telefone || data.whatsapp),
      tipo: tipoFinal,
      titulo: data.titulo,
      produtoId: data.produtoId || data.produto,
      eventoId: data.eventoId || data.evento,
      plano: data.plano,
      projeto: data.projeto,
      nomeIngressoEternizado: data.nomeIngressoEternizado,
      // Passa os valores originais para a lógica de negócio decidir
      quantidadeInput: data.ingressos ?? data.quantidade,
      sextoIngressoInput: data.sextoIngresso,
      totalInput: data.valor ?? data.total,
    };
  });

type CheckoutData = z.infer<typeof CheckoutIngressosSchema>;

// --- O Orquestrador Principal ---
export async function processarCheckoutIngressos(data: CheckoutData) {
  const accessToken = process.env.MERCADO_PAGO_ACCESS_TOKEN;
  if (!accessToken) {
    return createErrorResponse("Token do Mercado Pago não configurado no servidor.", null, 503);
  }

  try {
    const { nome, email, cpf, telefone, tipo, totalInput } = data;

    // --- Lógica de Negócio Explícita ---
    const ehEspecial = tipo.includes("projeto-revela") || tipo.includes("hot-dog-day") || tipo.includes("ingresso-evento");
    const quantidadeComumBase = data.quantidadeInput ?? 1;
    const quantidadeComum = ehEspecial ? quantidadeComumBase : Math.max(1, Math.min(quantidadeComumBase, 5));
    const sextoIngresso = !ehEspecial && quantidadeComum >= 5 && (data.sextoIngressoInput || false);
    const quantidadeTotal = quantidadeComum + (sextoIngresso ? 1 : 0);

    let totalFinal: number;
    if (totalInput && totalInput > 0) {
        totalFinal = totalInput;
    } else if (tipo === "hot-dog-day") {
        totalFinal = quantidadeComum * VALOR_HOT_DOG_DAY;
    } else if (tipo === "ingresso-evento") {
        totalFinal = quantidadeComum * VALOR_INGRESSO_EVENTO;
    } else { // Padrão: Ingresso solidário
        totalFinal = (quantidadeComum * VALOR_INGRESSO_COLECIONAVEL) + (sextoIngresso ? VALOR_SEXTO_INGRESSO : 0);
    }

    if (totalFinal <= 0) {
      return createErrorResponse("Valor total do pedido é inválido.", { totalCalculado: totalFinal }, 400);
    }

    // --- Preparação para APIs ---
    const externalReference = `${tipo}-${cpf.slice(-4)}-${Date.now()}`;
    const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

    const items: any[] = [{
      id: data.produtoId || tipo,
      title: data.titulo || (tipo === "hot-dog-day" ? "Ingresso Hot Dog Day" : "Ingresso Solidário Colecionável"),
      quantity: quantidadeComum,
      unit_price: (tipo === "hot-dog-day") ? VALOR_HOT_DOG_DAY : VALOR_INGRESSO_COLECIONAVEL,
      currency_id: "BRL" as const
    }];

    if (sextoIngresso) {
      items.push({
        id: "ingresso-eternizado",
        title: data.nomeIngressoEternizado || "Ingresso Especial Eternizado",
        quantity: 1,
        unit_price: VALOR_SEXTO_INGRESSO,
        currency_id: "BRL" as const
      });
    }

    const metadataCompleto = { ...data, quantidadeComum, sextoIngresso, quantidadeTotal, totalFinal, origem: "checkout-ingressos-v3" };
    
    const preferenceBody = {
      items,
      payer: { name: nome, email, identification: { type: "CPF", number: cpf } },
      notification_url: `${baseUrl}/api/mercado-pago/webhook`,
      back_urls: {
        success: `${baseUrl}/pagamento/sucesso?external_reference=${externalReference}`,
        failure: `${baseUrl}/pagamento/falha?external_reference=${externalReference}`,
        pending: `${baseUrl}/pagamento/pendente?external_reference=${externalReference}`,
      },
      auto_return: "approved" as const,
      external_reference: externalReference,
      statement_descriptor: "HOTDOGUERES",
      metadata: metadataCompleto,
    };
    
    // --- Execução e Sincronização ---
    const client = new MercadoPagoConfig({ accessToken });
    const preference = new Preference(client);
    const mpResult = await preference.create({ body: preferenceBody });

    // Tratamento seguro, sem '!'
    const urlCheckout = mpResult.init_point;
    const preferenceId = mpResult.id;

    if (!urlCheckout || !preferenceId) {
      return createErrorResponse("Falha ao obter URL de pagamento do Mercado Pago.", mpResult, 502);
    }

    const { error: erroPedido } = await supabaseAdmin.from("pedidos").insert({
        external_reference: externalReference,
        mercado_pago_preference_id: preferenceId,
        mercado_pago_init_point: urlCheckout,
        tipo, categoria: tipo, produto: data.titulo || items[0].title,
        nome_comprador: nome, email_comprador: email, whatsapp: telefone, cpf,
        quantidade: quantidadeTotal,
        total_pedido: totalFinal,
        status: "aguardando_pagamento",
        metadata: metadataCompleto,
    });

    if (erroPedido) {
      // Não falha a operação, mas loga a inconsistência para o admin.
      console.warn(`[INCONSISTÊNCIA] Pagamento ${externalReference} criado no MP, mas falhou ao salvar no Supabase.`, erroPedido);
    }

    return createSuccessResponse({
      id: preferenceId,
      url: urlCheckout,
      externalReference,
    });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Erro desconhecido.";
    return createErrorResponse("Falha ao processar o checkout.", errorMessage, 500);
  }
}
