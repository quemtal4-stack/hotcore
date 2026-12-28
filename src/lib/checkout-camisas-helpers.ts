// Em: src/lib/checkout-camisas-helpers.ts
// Este é o "cérebro" que contém toda a lógica de negócio do checkout de camisas.

import { MercadoPagoConfig, Preference } from "mercadopago";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase-admin";

// --- Constantes de Negócio ---
const ENTREGA_CAMISA_EVENTO_TEXTO =
  "Retirada no local do evento, mediante conferência de nome, CPF e tamanho.";

// --- Validação Centralizada com Zod ---
// Esta é a nossa "fonte da verdade" para os dados de entrada.
// Ela valida, normaliza e transforma o body da requisição.
export const CheckoutCamisasSchema = z
  .object({
    // Produtos
    titulo: z.string().optional(),
    camisa: z.string().optional(),
    produto: z.string().optional(),
    id: z.string().optional(),
    itemId: z.string().optional(),
    tamanho: z.string().nonempty("Escolha o tamanho da camisa antes de continuar."),

    // Valores
    quantidade: z.coerce.number().int().min(1).default(1),
    valorUnitario: z.coerce.number().optional(),
    preco: z.coerce.number().optional(),
    valor: z.coerce.number().optional(),
    price: z.coerce.number().optional(),
    unit_price: z.coerce.number().optional(),

    // Cliente
    cliente: z.object({}).catchall(z.unknown()).optional(),
    nomeComprador: z.string().optional(),
    nome: z.string().optional(),
    name: z.string().optional(),
    emailComprador: z.string().email().optional(),
    email: z.string().email().optional(),
    whatsappComprador: z.string().optional(),
    whatsapp: z.string().optional(),
    telefone: z.string().optional(),
    cpfComprador: z.string().optional(),
    cpf: z.string().optional(),
    documento: z.string().optional(),
    
    // Impacto
    ingressosSimbolicos: z.coerce.number().optional(),
    ingressos_simbolicos: z.coerce.number().optional(),
    kgAlimentos: z.coerce.number().optional(),
    kg_alimentos: z.coerce.number().optional(),
  })
  .transform((data) => {
    // Normaliza os dados, pegando a primeira opção válida.
    const valorFinal =
      data.valorUnitario || data.preco || data.valor || data.price || data.unit_price;

    if (!valorFinal || valorFinal <= 0) {
      throw new Error("Valor unitário inválido para gerar o pagamento da camisa.");
    }
      
    const clienteData = (data.cliente || {}) as Record<string, string>;

    const nomeFinal = data.nomeComprador || data.nome || data.name || clienteData.nome || clienteData.nomeComprador;
    if(!nomeFinal) {
        throw new Error("Informe o nome do comprador para reservar a camisa.");
    }
    
    const cpfFinal = (data.cpfComprador || data.cpf || data.documento || clienteData.cpf || clienteData.cpfComprador || clienteData.documento || "").replace(/\D/g, "");
    if(cpfFinal.length !== 11) {
        throw new Error("Informe um CPF válido para retirada da camisa no evento.");
    }

    return {
      titulo: data.titulo || data.camisa || data.produto || "Camisa Hot Dogueres",
      id: data.id || data.itemId || `camisa-${new Date().getTime()}`,
      tamanho: data.tamanho,
      quantidade: data.quantidade,
      valorUnitario: valorFinal,
      nomeComprador: nomeFinal,
      emailComprador: data.emailComprador || data.email || clienteData.email || clienteData.emailComprador,
      whatsapp: data.whatsappComprador || data.whatsapp || data.telefone || clienteData.telefone || clienteData.whatsapp,
      cpf: cpfFinal,
      ingressosSimbolicos: data.ingressosSimbolicos ?? data.ingressos_simbolicos ?? 0,
      kgAlimentos: data.kgAlimentos ?? data.kg_alimentos ?? (data.ingressosSimbolicos ?? data.ingressos_simbolicos ?? 0),
    };
  });

type CheckoutData = z.infer<typeof CheckoutCamisasSchema>;

// --- O Orquestrador Principal ---
export async function processarCheckoutCamisa(data: CheckoutData) {
  const accessToken = process.env.MERCADO_PAGO_ACCESS_TOKEN;
  if (!accessToken) {
    return { success: false, error: "Token do Mercado Pago não configurado.", status: 503 };
  }

  const {
    titulo, id, tamanho, quantidade, valorUnitario, nomeComprador,
    emailComprador, whatsapp, cpf, ingressosSimbolicos, kgAlimentos
  } = data;
  
  const externalReference = `camisa-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  const totalPedido = Number((valorUnitario * quantidade).toFixed(2));
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000").replace(/\/$/, "");

  // 1. Criar Payload para o Mercado Pago
  const preferenceBody = {
    items: [
      {
        id,
        title: `${titulo} - Tamanho ${tamanho}`,
        description: `Camisa oficial Hot Dogueres. ${ENTREGA_CAMISA_EVENTO_TEXTO}`,
        quantity: quantidade,
        unit_price: valorUnitario,
        currency_id: "BRL" as const,
      },
    ],
    payer: { name: nomeComprador, ...(emailComprador ? { email: emailComprador } : {}) },
    notification_url: `${baseUrl}/api/mercado-pago/webhook`,
    back_urls: {
      success: `${baseUrl}/pagamento/sucesso?produto=camisa&external_reference=${externalReference}`,
      failure: `${baseUrl}/pagamento/falha`,
      pending: `${baseUrl}/pagamento/pendente`,
    },
    auto_return: "approved" as const,
    external_reference: externalReference,
    statement_descriptor: "HOTDOGUERES",
  };

  // 2. Criar Payload para o nosso banco de dados
  const pedidoDB = {
    external_reference: externalReference,
    tipo: "camisa_evento",
    categoria: "camisa-evento",
    produto: titulo,
    nome_comprador: nomeComprador,
    cpf: cpf,
    email_comprador: emailComprador || null,
    whatsapp: whatsapp || null,
    quantidade,
    valor_unitario: valorUnitario,
    total_pedido: totalPedido,
    tamanho,
    modalidade_entrega: "retirada_evento",
    retirada_no_local: true,
    status: "aguardando_pagamento",
    metadata: { ...data, origem: "checkout-camisas-v2" },
  };

  try {
    // 3. Chamar a API do Mercado Pago
    const client = new MercadoPagoConfig({ accessToken });
    const preference = new Preference(client);
    const mpResult = await preference.create({ body: preferenceBody });

    const urlCheckout = mpResult.init_point;
    if (!urlCheckout) {
      throw new Error("URL de pagamento não retornada pelo Mercado Pago.");
    }
    
    // 4. Salvar o pedido no Supabase
    const { error: erroPedido } = await supabaseAdmin.from("pedidos").insert({
        ...pedidoDB,
        mercado_pago_preference_id: mpResult.id,
        mercado_pago_init_point: urlCheckout,
    });
    
    if (erroPedido) {
      console.warn("AVISO: Pagamento criado no MP, mas falha ao salvar pedido no Supabase.", { externalReference, erroPedido });
      // Mesmo com erro no Supabase, retornamos sucesso com a URL de pagamento para não perder a venda.
    }

    // 5. Retornar os dados de sucesso
    return {
      success: true,
      data: {
        id: mpResult.id,
        url: urlCheckout,
        externalReference,
      },
    };

  } catch (error) {
    console.error("ERRO AO PROCESSAR CHECKOUT DE CAMISA:", error);
    const errorMessage = error instanceof Error ? error.message : "Erro desconhecido no servidor.";
    return { success: false, error: "Falha ao criar o link de pagamento.", details: errorMessage, status: 500 };
  }
}
