import "server-only";

import { MercadoPagoConfig, Preference } from "mercadopago";
import { supabaseAdmin } from "@/lib/supabase-admin";

type ItemCheckoutMercadoPago = {
  id: string;
  titulo: string;
  descricao?: string;
  valorNumero?: number;
  valor?: number;
  kg?: number;
  tipo: string;
  categoria?: string;
};

type MetadataMercadoPago = Record<string, string | number | boolean | null>;

type CriarPreferenciaMercadoPagoParams = {
  kit: ItemCheckoutMercadoPago;
  quantidade: number;
  valorUnitario?: number;
  metadata?: MetadataMercadoPago;
};

type PedidoPendenteParams = {
  externalReference: string;
  preferenceId: string | null;
  initPoint: string | null;
  kit: ItemCheckoutMercadoPago;
  quantidade: number;
  valorUnitario: number;
  valorTotal: number;
  kgTotal: number;
  metadata: MetadataMercadoPago;
  status: "aguardando_pagamento" | "pago";
};

function obterUrlBase() {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_URL ||
    "http://localhost:3000";

  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url.replace(/\/$/, "");
  }

  return `https://${url}`.replace(/\/$/, "");
}

function isLocalhost(url: string) {
  return url.includes("localhost") || url.includes("127.0.0.1");
}

function textoSeguro(valor: unknown, padrao = "") {
  if (typeof valor === "string") {
    return valor.trim();
  }

  if (typeof valor === "number" && Number.isFinite(valor)) {
    return String(valor);
  }

  return padrao;
}

function numeroSeguro(valor: unknown, padrao = 0) {
  const numero = Number(valor);

  if (!Number.isFinite(numero)) {
    return padrao;
  }

  return numero;
}

function normalizarTexto(valor: unknown) {
  return textoSeguro(valor)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function booleanoSeguro(valor: unknown) {
  if (typeof valor === "boolean") {
    return valor;
  }

  if (typeof valor === "number") {
    return valor === 1;
  }

  const texto = normalizarTexto(valor);

  return (
    texto === "sim" ||
    texto === "true" ||
    texto === "1" ||
    texto === "yes"
  );
}

function obterQuantidadeSegura(quantidade: unknown) {
  const numero = Math.floor(numeroSeguro(quantidade, 1));

  if (!Number.isFinite(numero) || numero <= 0) {
    return 1;
  }

  return Math.max(1, Math.min(numero, 99));
}

function ehKitRacao(kit: ItemCheckoutMercadoPago, metadata: MetadataMercadoPago) {
  const texto = [
    kit.id,
    kit.tipo,
    kit.categoria,
    kit.titulo,
    kit.descricao,
    metadata.tipo,
    metadata.categoria,
    metadata.produto,
    metadata.titulo,
    metadata.kit,
    metadata.kit_id,
  ]
    .map((item) => normalizarTexto(item))
    .join(" ");

  return (
    texto.includes("racao") ||
    texto.includes("ração") ||
    texto.includes("pet") ||
    texto.includes("animal") ||
    numeroSeguro(metadata.kg_racao) > 0 ||
    numeroSeguro(metadata.kgRacao) > 0 ||
    numeroSeguro(metadata.racao_kg) > 0 ||
    numeroSeguro(metadata.racaoKg) > 0
  );
}

function obterTipoPedido(
  kit: ItemCheckoutMercadoPago,
  metadata: MetadataMercadoPago,
) {
  if (ehKitRacao(kit, metadata)) {
    return "kit_racao";
  }

  return metadata.tipo ? textoSeguro(metadata.tipo, kit.tipo) : kit.tipo;
}

function obterCategoriaPedido(
  kit: ItemCheckoutMercadoPago,
  metadata: MetadataMercadoPago,
) {
  if (ehKitRacao(kit, metadata)) {
    return "racao";
  }

  return (
    textoSeguro(metadata.categoria) ||
    kit.categoria ||
    "kit-alimentacao"
  );
}

function montarMetadataFinal({
  kit,
  quantidadeFinal,
  valorUnitario,
  kgTotal,
  valorTotal,
  externalReference,
  metadata,
}: {
  kit: ItemCheckoutMercadoPago;
  quantidadeFinal: number;
  valorUnitario: number;
  kgTotal: number;
  valorTotal: number;
  externalReference: string;
  metadata: MetadataMercadoPago;
}) {
  const racao = ehKitRacao(kit, metadata);

  const metadataBase: MetadataMercadoPago = {
    origem: "checkout-kit-solidario",

    external_reference: externalReference,
    externalReference,

    tipo: racao ? "kit_racao" : "kit-alimento",
    categoria: racao ? "racao" : "kit-alimentacao",

    produto: kit.id,
    produto_id: kit.id,
    produtoId: kit.id,

    kit: kit.id,
    kit_id: kit.id,
    kitId: kit.id,

    titulo: kit.titulo,
    descricao: kit.descricao ?? kit.titulo,

    quantidade: quantidadeFinal,
    quantidade_total: quantidadeFinal,
    quantidadeTotal: quantidadeFinal,
    quantidade_total_compra: quantidadeFinal,
    quantidadeTotalCompra: quantidadeFinal,

    kg_por_unidade: kit.kg ?? 0,
    kgPorUnidade: kit.kg ?? 0,

    kg_total: kgTotal,
    kgTotal,

    valor: Number(valorUnitario.toFixed(2)),
    valor_unitario: Number(valorUnitario.toFixed(2)),
    valorUnitario: Number(valorUnitario.toFixed(2)),

    valor_total: valorTotal,
    valorTotal,
    totalPedido: valorTotal,

    ...metadata,
  };

  if (racao) {
    return {
      ...metadataBase,

      tipo: "kit_racao",
      categoria: "racao",

      kg_racao: kgTotal,
      kgRacao: kgTotal,
      racao_kg: kgTotal,
      racaoKg: kgTotal,

      kg_alimentos: 0,
      kgAlimentos: 0,
      alimentos_kg: 0,
      alimentosKg: 0,
    };
  }

  return {
    ...metadataBase,

    tipo: textoSeguro(metadata.tipo) || "kit-alimento",
    categoria: textoSeguro(metadata.categoria) || "kit-alimentacao",

    kg_alimentos: kgTotal,
    kgAlimentos: kgTotal,
    alimentos_kg: kgTotal,
    alimentosKg: kgTotal,
    kg: kgTotal,

    kg_racao: 0,
    kgRacao: 0,
    racao_kg: 0,
    racaoKg: 0,
  };
}

async function salvarPedidoPendente({
  externalReference,
  preferenceId,
  initPoint,
  kit,
  quantidade,
  valorUnitario,
  valorTotal,
  kgTotal,
  metadata,
  status,
}: PedidoPendenteParams) {
  const agora = new Date().toISOString();

  const tipo = obterTipoPedido(kit, metadata);
  const categoria = obterCategoriaPedido(kit, metadata);

  const { error } = await supabaseAdmin.from("pedidos").insert({
    external_reference: externalReference,
    mercado_pago_preference_id: preferenceId,
    mercado_pago_init_point: initPoint,

    tipo,
    categoria,
    produto: kit.titulo,

    nome_comprador:
      textoSeguro(metadata.nomeComprador) ||
      textoSeguro(metadata.nome) ||
      null,

    email_comprador:
      textoSeguro(metadata.emailComprador) ||
      textoSeguro(metadata.email) ||
      null,

    whatsapp:
      textoSeguro(metadata.whatsapp) ||
      textoSeguro(metadata.telefone) ||
      null,

    quantidade,
    valor_unitario: Number(valorUnitario.toFixed(2)),
    valor_frete: 0,
    total_produtos: valorTotal,
    total_pedido: valorTotal,
    valor_total: valorTotal,

    status,
    metadata: {
      ...metadata,
      kg_total: kgTotal,
      valor_total: valorTotal,
    },

    created_at: agora,
    updated_at: agora,
  });

  if (error) {
    throw new Error(`Erro ao salvar pedido no Supabase: ${error.message}`);
  }
}

export async function criarPreferenciaMercadoPago({
  kit,
  quantidade,
  valorUnitario: valorUnitarioParametro,
  metadata = {},
}: CriarPreferenciaMercadoPagoParams) {
  const accessToken = process.env.MERCADO_PAGO_ACCESS_TOKEN;

  if (!accessToken) {
    throw new Error("MERCADO_PAGO_ACCESS_TOKEN não configurado.");
  }

  const quantidadeFinal = obterQuantidadeSegura(quantidade);

  const valorUnitario = Number(
    valorUnitarioParametro ?? kit.valorNumero ?? kit.valor ?? 0,
  );

  if (!Number.isFinite(valorUnitario) || valorUnitario <= 0) {
    throw new Error(
      `Valor inválido para o item "${kit.titulo}". Recebido: ${valorUnitario}`,
    );
  }

  const kgPorUnidade = Math.max(0, numeroSeguro(kit.kg));
  const kgTotal = kgPorUnidade * quantidadeFinal;
  const valorTotal = Number((valorUnitario * quantidadeFinal).toFixed(2));

  const urlBase = obterUrlBase();

  const modoTeste =
    booleanoSeguro(metadata.admin) ||
    booleanoSeguro(metadata.teste) ||
    process.env.MERCADO_PAGO_TESTE_VALOR_1_REAL === "true";

  const externalReference = `${kit.tipo}-${kit.id}-${Date.now()}`;

  const metadataFinal = montarMetadataFinal({
    kit,
    quantidadeFinal,
    valorUnitario,
    kgTotal,
    valorTotal,
    externalReference,
    metadata,
  });

  /*
    Modo teste/admin:
    não cria pagamento real no Mercado Pago.
    Como não haverá webhook de pagamento aprovado, o pedido é salvo como "pago"
    para permitir testar os termômetros sem pagar para a própria loja.
  */
  if (modoTeste) {
    await salvarPedidoPendente({
      externalReference,
      preferenceId: `teste-${externalReference}`,
      initPoint: `${urlBase}/pagamento/pendente?teste=true&external_reference=${externalReference}`,
      kit,
      quantidade: quantidadeFinal,
      valorUnitario,
      valorTotal,
      kgTotal,
      metadata: {
        ...metadataFinal,
        admin: true,
        teste: true,
        modo_teste: true,
      },
      status: "pago",
    });

    const parametrosTeste = new URLSearchParams({
      teste: "true",
      external_reference: externalReference,
    });

    return `${urlBase}/pagamento/pendente?${parametrosTeste.toString()}`;
  }

  const client = new MercadoPagoConfig({
    accessToken,
  });

  const preference = new Preference(client);

  const resultado = await preference.create({
    body: {
      items: [
        {
          id: kit.id,
          title: kit.titulo,
          description: kit.descricao ?? kit.titulo,
          quantity: quantidadeFinal,
          unit_price: Number(valorUnitario.toFixed(2)),
          currency_id: "BRL",
        },
      ],

      external_reference: externalReference,

      metadata: metadataFinal,

      back_urls: {
        success: `${urlBase}/pagamento/sucesso?external_reference=${externalReference}`,
        failure: `${urlBase}/pagamento/falha?external_reference=${externalReference}`,
        pending: `${urlBase}/pagamento/pendente?external_reference=${externalReference}`,
      },

      notification_url: `${urlBase}/api/mercado-pago/webhook`,

      ...(!isLocalhost(urlBase)
        ? {
            auto_return: "approved" as const,
          }
        : {}),

      statement_descriptor: "HOTDOGUERES",

      payment_methods: {
        installments: 12,
      },
    },
  });

  const linkPagamento = resultado.init_point || resultado.sandbox_init_point;

  if (!linkPagamento) {
    throw new Error("Link de pagamento não retornado pelo Mercado Pago.");
  }

  await salvarPedidoPendente({
    externalReference,
    preferenceId: resultado.id ? String(resultado.id) : null,
    initPoint: linkPagamento,
    kit,
    quantidade: quantidadeFinal,
    valorUnitario,
    valorTotal,
    kgTotal,
    metadata: metadataFinal,
    status: "aguardando_pagamento",
  });

  return linkPagamento;
}
