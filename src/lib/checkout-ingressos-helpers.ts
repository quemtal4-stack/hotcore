// Em: src/lib/checkout-ingressos-helpers.ts
// O "Cérebro" da lógica de checkout de ingressos.

import { MercadoPagoConfig, Preference } from "mercadopago";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase-admin";

// --- NOVOS TIPOS DE RESPOSTA (A CORREÇÃO) ---
// Define um contrato rígido para o retorno da função.

// Se sucesso, 'data' é OBRIGATÓRIO.
type CheckoutSuccessResponse = {
  success: true;
  data: {
    id: string;
    url: string;
    externalReference: string;
  };
};

// Se falha, 'error' e 'details' são OBRIGATÓRIOS.
type CheckoutErrorResponse = {
  success: false;
  error: string;
  details: any;
  status?: number;
};


// --- Constantes de Negócio ---
const VALOR_INGRESSO_COLECIONAVEL = 20;
const VALOR_SEXTO_INGRESSO = 80;
const VALOR_HOT_DOG_DAY = 20;

// --- Funções Utilitárias Puras (Poderiam ir para /lib/validators.ts) ---
const limparNumero = (valor: unknown) => String(valor || "").replace(/\D/g, "");

const validarCPF = (cpf: string) => {
  const numeros = limparNumero(cpf);
  if (numeros.length !== 11 || /^(\d)\1{10}$/.test(numeros)) return false;
  let soma = 0, resto;
  for (let i = 1; i <= 9; i++) soma += parseInt(numeros.substring(i - 1, i)) * (11 - i);
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(numeros.substring(9, 10))) return false;
  soma = 0;
  for (let i = 1; i <= 10; i++) soma += parseInt(numeros.substring(i - 1, i)) * (12 - i);
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(numeros.substring(10, 11))) return false;
  return true;
};

// --- Validação e Normalização Centralizada com Zod ---
export const CheckoutIngressosSchema = z
  .object({
    tipo: z.string().default("ingresso-solidario-colecionavel"),
    nome: z.string().optional(), nomeComprador: z.string().optional(),
    email: z.string().optional(), emailComprador: z.string().optional(),
    telefone: z.string().optional(), whatsapp: z.string().optional(),
    cpf: z.string().optional(), cpfComprador: z.string().optional(),
    produtoId: z.string().optional(), produto: z.string().optional(),
    eventoId: z.string().optional(), evento: z.string().optional(),
    titulo: z.string().optional(),
    ingressos: z.coerce.number().optional(), quantidade: z.coerce.number().optional(),
    sextoIngresso: z.coerce.boolean().optional(), ingressoEternizado: z.coerce.boolean().optional(),
    kgAlimentos: z.coerce.number().optional(),
    valor: z.coerce.number().optional(), total: z.coerce.number().optional(),
    nomeIngressoEternizado: z.string().optional(),
    plano: z.string().optional(),
    projeto: z.string().optional(),
  })
  .transform((data) => {
    // Normalização e validação dos dados do comprador
    const nomeFinal = data.nome || data.nomeComprador;
    if (!nomeFinal || nomeFinal.length < 3) throw new Error("Nome do comprador é obrigatório (mínimo 3 caracteres).");

    const emailFinal = (data.email || data.emailComprador || "").toLowerCase();
    if (!z.string().email().safeParse(emailFinal).success) throw new Error("E-mail do comprador é obrigatório e precisa ser válido.");

    const cpfFinal = limparNumero(data.cpf || data.cpfComprador);
    if (!validarCPF(cpfFinal)) throw new Error("CPF do comprador é obrigatório e precisa ser válido.");

    const tipoFinal = data.tipo.toLowerCase().replace(/_/g, "-") as "hot-dog-day" | "ingresso-evento" | "cota-projeto-revela" | "ingresso-projeto-revela" | "ingresso-solidario-colecionavel";

    // Lógica de cálculo de quantidade
    const ehEspecial = tipoFinal.includes("projeto-revela") || tipoFinal.includes("hot-dog-day") || tipoFinal.includes("ingresso-evento");
    const quantidadeComumBase = data.ingressos ?? data.quantidade ?? 1;
    const quantidadeComum = ehEspecial ? quantidadeComumBase : Math.max(1, Math.min(quantidadeComumBase, 5));
    const sextoIngresso = !ehEspecial && quantidadeComum >= 5 && (data.sextoIngresso || data.ingressoEternizado || false);
    const quantidadeTotal = quantidadeComum + (sextoIngresso ? 1 : 0);

    // Lógica de cálculo de valor
    const valorInformado = data.valor ?? data.total;
    let totalFinal: number;

    if (valorInformado && valorInformado > 0) {
      totalFinal = valorInformado;
    } else if (tipoFinal === "hot-dog-day") {
      totalFinal = quantidadeComum * VALOR_HOT_DOG_DAY;
    } else if (tipoFinal === "ingresso-evento") {
      totalFinal = quantidadeComum * VALOR_INGRESSO_COLECIONAVEL;
    } else { // Ingresso solidário
      totalFinal = (quantidadeComum * VALOR_INGRESSO_COLECIONAVEL) + (sextoIngresso ? VALOR_SEXTO_INGRESSO : 0);
    }
    if (totalFinal <= 0) throw new Error("Valor total do pedido é inválido.");

    return {
      nome: nomeFinal,
      email: emailFinal,
      cpf: cpfFinal,
      telefone: limparNumero(data.telefone || data.whatsapp),
      tipo: tipoFinal,
      titulo: data.titulo,
      produtoId: data.produtoId || data.produto,
      eventoId: data.eventoId || data.evento,
      plano: data.plano,
      projeto: data.projeto,
      quantidadeComum,
      sextoIngresso,
      quantidadeTotal,
      total: Number(totalFinal.toFixed(2)),
      kgAlimentos: data.kgAlimentos ?? (quantidadeComum + (sextoIngresso ? 3 : 0)),
      nomeIngressoEternizado: data.nomeIngressoEternizado,
    };
  });

type CheckoutData = z.infer<typeof CheckoutIngressosSchema>;

// --- O Orquestrador Principal ---
// Aplicamos nosso "contrato" de retorno aqui na assinatura da função.
export async function processarCheckoutIngressos(data: CheckoutData): Promise<CheckoutSuccessResponse | CheckoutErrorResponse> {
  const accessToken = process.env.MERCADO_PAGO_ACCESS_TOKEN;
  if (!accessToken) {
    return { 
      success: false, 
      error: "Token do Mercado Pago não configurado.", 
      details: "A variável de ambiente MERCADO_PAGO_ACCESS_TOKEN não está definida no servidor.", 
      status: 503 
    };
  }

  const {
    nome, email, cpf, telefone, tipo, total, quantidadeComum,
    sextoIngresso, quantidadeTotal, titulo: tituloRaw, produtoId: produtoIdRaw
  } = data;
  
  const externalReference = `${tipo}-${cpf.slice(-4)}-${Date.now()}`;
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

  // Definir título e ID do item
  const titulo = tituloRaw || "Ingresso Solidário Colecionável";
  const produtoId = produtoIdRaw || "ingresso-solidario";

  // Montar itens para o Mercado Pago
  const items = (sextoIngresso) ? [
      { id: "ingresso-solidario", title: "Ingresso Solidário", quantity: quantidadeComum, unit_price: VALOR_INGRESSO_COLECIONAVEL, currency_id: "BRL" as const },
      { id: "ingresso-eternizado", title: "Ingresso Eternizado", quantity: 1, unit_price: VALOR_SEXTO_INGRESSO, currency_id: "BRL" as const },
  ] : [
      { id: produtoId, title: titulo, quantity: quantidadeTotal, unit_price: Number((total / quantidadeTotal).toFixed(2)), currency_id: "BRL" as const },
  ];

  const preferenceBody = {
    items,
    payer: { name: nome, email, identification: { type: "CPF", number: cpf } },
    notification_url: `${baseUrl}/api/mercado-pago/webhook`,
    back_urls: {
      success: `${baseUrl}/pagamento/sucesso?external_reference=${externalReference}`,
      failure: `${baseUrl}/pagamento/falha`,
      pending: `${baseUrl}/pagamento/pendente`,
    },
    auto_return: "approved" as const,
    external_reference: externalReference,
    statement_descriptor: "HOTDOGUERES",
    metadata: { ...data, origem: "checkout-ingressos-v2" },
  };

  const pedidoDB = {
      external_reference: externalReference,
      tipo, categoria: tipo, produto: titulo,
      nome_comprador: nome, email_comprador: email, whatsapp: telefone, cpf,
      quantidade: quantidadeTotal,
      total_pedido: total,
      status: "aguardando_pagamento",
      metadata: { ...data, origem: "checkout-ingressos-v2" },
  };

  try {
    const client = new MercadoPagoConfig({ accessToken });
    const preference = new Preference(client);
    const mpResult = await preference.create({ body: preferenceBody });

    const urlCheckout = mpResult.init_point;
    if (!urlCheckout) throw new Error("URL de pagamento não retornada pelo MP.");
    
    const { error: erroPedido } = await supabaseAdmin.from("pedidos").insert({
        ...pedidoDB,
        mercado_pago_preference_id: mpResult.id,
        mercado_pago_init_point: urlCheckout,
    });
    
    if (erroPedido) console.warn("AVISO: Pagamento criado no MP, mas falha ao salvar pedido no DB.", { externalReference, erroPedido });

    return {
      success: true,
      data: { id: mpResult.id!, url: urlCheckout, externalReference }, // Adicionado '!' para garantir que id é string
    };

  } catch (error) {
    console.error("ERRO AO PROCESSAR CHECKOUT DE INGRESSOS:", error);
    const errorMessage = error instanceof Error ? error.message : "Erro desconhecido no servidor.";
    return { 
        success: false, 
        error: "Falha ao criar o link de pagamento.", 
        details: errorMessage, 
        status: 500 
    };
  }
}
