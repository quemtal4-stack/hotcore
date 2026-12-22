import { NextResponse } from "next/server";
import { MercadoPagoConfig, Preference } from "mercadopago";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const VALOR_INGRESSO_COLECIONAVEL = 20;
const VALOR_SEXTO_INGRESSO = 80;
const VALOR_HOT_DOG_DAY = 20;

type TipoCompra =
  | "ingresso-solidario-colecionavel"
  | "ingresso-evento"
  | "hot-dog-day"
  | "cota-projeto-revela"
  | "ingresso-projeto-revela";

type BodyCheckout = {
  tipo: TipoCompra;
  nomeComprador: string;
  emailComprador: string;
  whatsappComprador: string;
  cpfComprador: string;
  quantidade: number;
  valor?: number;
  produto?: string;
  produtoId?: string;
  titulo?: string;
  eventoId?: string;
  evento_id?: string;
  evento?: string;
  municipio?: string;
  plano?: string;
  projeto?: string;
  sextoIngresso?: boolean;
  colecionarIngresso?: boolean;
  nomeIngressoEternizado?: string;
  ingressosSelecionados?: string;
  external_reference?: string;
};

type ItemMercadoPago = {
  id: string;
  title: string;
  quantity: number;
  unit_price: number;
  currency_id: "BRL";
};

function transformarErroEmTexto(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "object" && error !== null) {
    return JSON.stringify(error);
  }

  return String(error);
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

function inteiroSeguro(valor: unknown, padrao = 1) {
  const numero = Math.floor(numeroSeguro(valor, padrao));

  if (!Number.isFinite(numero) || numero < 1) {
    return padrao;
  }

  return numero;
}

function limparNumero(valor: unknown) {
  return textoSeguro(valor).replace(/\D/g, "");
}

function normalizarTexto(valor: unknown) {
  return textoSeguro(valor)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function normalizarTipoCompra(valor: unknown): string {
  return normalizarTexto(valor)
    .replace(/\s+/g, "-")
    .replace(/_/g, "-");
}

function booleanoSeguro(valor: unknown) {
  if (typeof valor === "boolean") {
    return valor;
  }

  const texto = normalizarTexto(valor);

  return (
    texto === "sim" ||
    texto === "true" ||
    texto === "1" ||
    texto === "yes"
  );
}

function validarEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validarCPF(cpf: string): boolean {
  const limpo = cpf.replace(/\D/g, "");

  if (limpo.length !== 11) {
    return false;
  }

  if (/^(\d)\1{10}$/.test(limpo)) {
    return false;
  }

  let soma = 0;

  for (let i = 0; i < 9; i++) {
    soma += parseInt(limpo[i], 10) * (10 - i);
  }

  let resto = (soma * 10) % 11;

  if (resto === 10 || resto === 11) {
    resto = 0;
  }

  if (resto !== parseInt(limpo[9], 10)) {
    return false;
  }

  soma = 0;

  for (let i = 0; i < 10; i++) {
    soma += parseInt(limpo[i], 10) * (11 - i);
  }

  resto = (soma * 10) % 11;

  if (resto === 10 || resto === 11) {
    resto = 0;
  }

  return resto === parseInt(limpo[10], 10);
}

function validarWhatsApp(whatsapp: string): boolean {
  const limpo = whatsapp.replace(/\D/g, "");

  return limpo.length >= 10 && limpo.length <= 13;
}

function criarExternalReference(tipo: string, prefixo?: string) {
  const base = prefixo ? `${prefixo}-${tipo}` : tipo;

  return `${base}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function obterPrimeiroTexto(
  body: Record<string, unknown>,
  nomes: string[],
  padrao = "",
) {
  for (const nome of nomes) {
    const valor = textoSeguro(body[nome]);

    if (valor) {
      return valor;
    }
  }

  return padrao;
}

function obterPrimeiroNumero(
  body: Record<string, unknown>,
  nomes: string[],
  padrao = 0,
) {
  for (const nome of nomes) {
    const valor = numeroSeguro(body[nome], NaN);

    if (Number.isFinite(valor) && valor > 0) {
      return valor;
    }
  }

  return padrao;
}

function parseBody(
  body: Record<string, unknown>,
):
  | {
      ok: true;
      dados: BodyCheckout;
    }
  | {
      ok: false;
      erro: string;
    } {
  const tipoRaw = normalizarTipoCompra(body.tipo);

  const tiposValidos: TipoCompra[] = [
    "ingresso-solidario-colecionavel",
    "ingresso-evento",
    "hot-dog-day",
    "cota-projeto-revela",
    "ingresso-projeto-revela",
  ];

  if (!tiposValidos.includes(tipoRaw as TipoCompra)) {
    return {
      ok: false,
      erro: `Tipo de compra inválido. Use um dos seguintes: ${tiposValidos.join(", ")}.`,
    };
  }

  const tipo = tipoRaw as TipoCompra;

  const nomeComprador = obterPrimeiroTexto(body, [
    "nomeComprador",
    "nome_comprador",
    "nome",
    "comprador",
    "payerName",
  ]);

  if (!nomeComprador || nomeComprador.length < 3) {
    return {
      ok: false,
      erro: "Nome do comprador é obrigatório e precisa ter pelo menos 3 caracteres.",
    };
  }

  const emailComprador = obterPrimeiroTexto(body, [
    "emailComprador",
    "email_comprador",
    "email",
    "payerEmail",
  ]).toLowerCase();

  if (!emailComprador || !validarEmail(emailComprador)) {
    return {
      ok: false,
      erro: "E-mail do comprador é obrigatório e precisa ser válido.",
    };
  }

  const whatsappComprador = limparNumero(
    obterPrimeiroTexto(body, [
      "whatsappComprador",
      "whatsapp_comprador",
      "whatsapp",
      "telefone",
      "phone",
      "celular",
    ]),
  );

  if (!whatsappComprador || !validarWhatsApp(whatsappComprador)) {
    return {
      ok: false,
      erro: "WhatsApp do comprador é obrigatório e precisa ser válido (DDD + número).",
    };
  }

  const cpfComprador = limparNumero(
    obterPrimeiroTexto(body, [
      "cpfComprador",
      "cpf_comprador",
      "cpf",
      "documento",
      "cpfCnpj",
    ]),
  );

  if (!cpfComprador || !validarCPF(cpfComprador)) {
    return {
      ok: false,
      erro: "CPF do comprador é obrigatório e precisa ser válido.",
    };
  }

  const quantidade = inteiroSeguro(
    obterPrimeiroNumero(body, ["quantidade", "quantidadeTotal", "ingressos"], 1),
    1,
  );

  if (quantidade < 1) {
    return {
      ok: false,
      erro: "Quantidade precisa ser pelo menos 1.",
    };
  }

  const eventoId =
    textoSeguro(body.eventoId) ||
    textoSeguro(body.evento_id) ||
    textoSeguro(body.evento) ||
    undefined;

  const ehIngressoEvento = tipo === "ingresso-evento";

  if (ehIngressoEvento && !eventoId) {
    return {
      ok: false,
      erro: "ID do evento é obrigatório para compra de ingresso de evento.",
    };
  }

  const plano = textoSeguro(body.plano) || undefined;

  if (
    (tipo === "cota-projeto-revela" || tipo === "ingresso-projeto-revela") &&
    !plano
  ) {
    return {
      ok: false,
      erro: "Plano é obrigatório para contribuição no Projeto Revela.",
    };
  }

  return {
    ok: true,
    dados: {
      tipo,
      nomeComprador,
      emailComprador,
      whatsappComprador,
      cpfComprador,
      quantidade,
      valor: obterPrimeiroNumero(body, ["valor", "total", "valorTotal"], 0) || undefined,
      produto:
        textoSeguro(body.produto) ||
        textoSeguro(body.produtoId) ||
        textoSeguro(body.produto_id) ||
        undefined,
      produtoId:
        textoSeguro(body.produtoId) ||
        textoSeguro(body.produto_id) ||
        undefined,
      titulo: textoSeguro(body.titulo) || undefined,
      eventoId,
      municipio: textoSeguro(body.municipio) || undefined,
      plano,
      projeto: textoSeguro(body.projeto) || undefined,
      sextoIngresso: booleanoSeguro(body.sextoIngresso),
      colecionarIngresso:
        booleanoSeguro(body.colecionarIngresso) ||
        booleanoSeguro(body.colecionar) ||
        booleanoSeguro(body.enviarParaColecao),
      nomeIngressoEternizado:
        textoSeguro(body.nomeIngressoEternizado) || undefined,
      ingressosSelecionados:
        textoSeguro(body.ingressosSelecionados) || undefined,
      external_reference: textoSeguro(body.external_reference) || undefined,
    },
  };
}

function ehProjetoRevela(tipo: TipoCompra) {
  return tipo === "cota-projeto-revela" || tipo === "ingresso-projeto-revela";
}

function ehIngressoEvento(tipo: TipoCompra) {
  return tipo === "ingresso-evento";
}

function obterProduto(dados: BodyCheckout) {
  if (dados.produto) {
    return dados.produto;
  }

  if (dados.produtoId) {
    return dados.produtoId;
  }

  if (dados.tipo === "hot-dog-day") {
    return "hot-dog-day";
  }

  if (ehIngressoEvento(dados.tipo)) {
    return dados.eventoId || "ingresso-evento";
  }

  if (ehProjetoRevela(dados.tipo)) {
    return dados.plano || "projeto-revela";
  }

  return "ingresso-solidario-colecionavel";
}

function obterTitulo(dados: BodyCheckout) {
  if (dados.titulo) {
    return dados.titulo;
  }

  if (dados.tipo === "hot-dog-day") {
    return "Ingresso Hot Dog Day";
  }

  if (ehIngressoEvento(dados.tipo)) {
    return "Ingresso de Evento Hot Dogueres";
  }

  if (ehProjetoRevela(dados.tipo)) {
    return `Projeto Hot Dogueres Revela — ${dados.plano || "Contribuição"}`;
  }

  return "Ingresso Solidário Colecionável";
}

function obterTotal(dados: BodyCheckout) {
  if (dados.valor && dados.valor > 0) {
    return Number(dados.valor.toFixed(2));
  }

  if (ehProjetoRevela(dados.tipo)) {
    return 0;
  }

  if (dados.tipo === "hot-dog-day") {
    return Number((dados.quantidade * VALOR_HOT_DOG_DAY).toFixed(2));
  }

  if (ehIngressoEvento(dados.tipo)) {
    return Number((dados.quantidade * VALOR_INGRESSO_COLECIONAVEL).toFixed(2));
  }

  const totalIngressos = dados.quantidade * VALOR_INGRESSO_COLECIONAVEL;
  const totalSexto = dados.sextoIngresso ? VALOR_SEXTO_INGRESSO : 0;

  return Number((totalIngressos + totalSexto).toFixed(2));
}

function obterItemsMercadoPago(dados: BodyCheckout): ItemMercadoPago[] {
  const total = obterTotal(dados);

  const ehUnico =
    ehIngressoEvento(dados.tipo) ||
    dados.tipo === "hot-dog-day" ||
    ehProjetoRevela(dados.tipo) ||
    total <= 0;

  if (ehUnico) {
    const quantidade = Math.max(1, dados.quantidade);
    const unitPrice =
      quantidade > 0 ? Number((total / quantidade).toFixed(2)) : total;

    return [
      {
        id: obterProduto(dados),
        title: obterTitulo(dados),
        quantity: quantidade,
        unit_price: unitPrice,
        currency_id: "BRL",
      },
    ];
  }

  const items: ItemMercadoPago[] = [
    {
      id: "ingresso-solidario-colecionavel",
      title: "Ingresso Solidário Colecionável",
      quantity: dados.quantidade,
      unit_price: VALOR_INGRESSO_COLECIONAVEL,
      currency_id: "BRL",
    },
  ];

  if (dados.sextoIngresso) {
    items.push({
      id: "ingresso-eternizados-250-metros",
      title: "Ingresso Especial Eternizados 250 Metros",
      quantity: 1,
      unit_price: VALOR_SEXTO_INGRESSO,
      currency_id: "BRL",
    });
  }

  return items;
}

function obterKgAlimentos(dados: BodyCheckout) {
  if (dados.tipo === "hot-dog-day" || ehProjetoRevela(dados.tipo)) {
    return 0;
  }

  return dados.quantidade + (dados.sextoIngresso ? 3 : 0);
}

async function verificarPedidoExistente(externalReference: string) {
  const { data: pedidoExistente, error } = await supabaseAdmin
    .from("pedidos")
    .select(
      "id, external_reference, mercado_pago_init_point, status, total_pedido, created_at",
    )
    .eq("external_reference", externalReference)
    .maybeSingle();

  if (error) {
    console.error("ERRO AO VERIFICAR PEDIDO EXISTENTE:", error);
    return null;
  }

  return pedidoExistente;
}

async function verificarIngressoJaColecionado(dados: BodyCheckout) {
  if (dados.tipo !== "ingresso-solidario-colecionavel") {
    return null;
  }

  if (!dados.colecionarIngresso) {
    return null;
  }

  if (dados.quantidade > 1) {
    return {
      bloqueado: true,
      motivo: "Na área do colecionador você só pode adicionar 1 ingresso por vez.",
    };
  }

  const produto = obterProduto(dados);

  const { data: pedidosColecionados, error } = await supabaseAdmin
    .from("pedidos")
    .select("id, external_reference, status, metadata")
    .eq("cpf", dados.cpfComprador)
    .eq("tipo", "ingresso-solidario-colecionavel")
    .not("metadata", "is", null);

  if (error) {
    console.error("ERRO AO VERIFICAR COLEÇÃO EXISTENTE:", error);
    return null;
  }

  const jaTemIgual = (pedidosColecionados || []).some((pedido) => {
    const metadata = pedido.metadata as Record<string, unknown> | null;

    if (!metadata) {
      return false;
    }

    const colecionado =
      metadata.colecionar_ingresso === true ||
      metadata.colecionarIngresso === true;

    if (!colecionado) {
      return false;
    }

    const produtoColecionado =
      textoSeguro(metadata.produto) ||
      textoSeguro(metadata.produto_id) ||
      textoSeguro(metadata.produtoId);

    return produtoColecionado === produto;
  });

  if (jaTemIgual) {
    return {
      bloqueado: true,
      motivo:
        "Você já possui esse ingresso na sua coleção. Cada pessoa pode ter apenas um de cada modelo.",
    };
  }

  return null;
}

async function criarCheckoutIngressos(body: Record<string, unknown>) {
  const accessToken = process.env.MERCADO_PAGO_ACCESS_TOKEN;

  if (!accessToken) {
    return NextResponse.json(
      {
        error: "Token do Mercado Pago não configurado.",
      },
      { status: 500 },
    );
  }

  const parse = parseBody(body);

  if (!parse.ok) {
    return NextResponse.json(
      {
        error: parse.erro,
      },
      { status: 400 },
    );
  }

  const dados = parse.dados;

  console.log("CHECKOUT INGRESSOS — DADOS VALIDADOS:", {
    tipo: dados.tipo,
    nome: dados.nomeComprador,
    email: dados.emailComprador,
    cpf: dados.cpfComprador,
    quantidade: dados.quantidade,
    produto: obterProduto(dados),
  });

  const bloqueioColecao = await verificarIngressoJaColecionado(dados);

  if (bloqueioColecao?.bloqueado) {
    return NextResponse.json(
      {
        error: bloqueioColecao.motivo,
      },
      { status: 400 },
    );
  }

  const tipoNormalizado =
    dados.tipo === "ingresso-evento" ? "ingresso_evento" : dados.tipo;

  const produto = obterProduto(dados);
  const titulo = obterTitulo(dados);
  const total = obterTotal(dados);

  if (!ehProjetoRevela(dados.tipo) && (!total || total <= 0)) {
    return NextResponse.json(
      {
        error: "Valor inválido para gerar o pagamento.",
      },
      { status: 400 },
    );
  }

  if (ehProjetoRevela(dados.tipo) && (!total || total <= 0)) {
    return NextResponse.json(
      {
        error: "Valor inválido para contribuição no Projeto Revela.",
      },
      { status: 400 },
    );
  }

  const externalReference =
    dados.external_reference ||
    criarExternalReference(tipoNormalizado, dados.cpfComprador);

  const pedidoExistente = await verificarPedidoExistente(externalReference);

  if (pedidoExistente) {
    console.log(
      "PEDIDO EXISTENTE ENCONTRADO:",
      pedidoExistente.external_reference,
    );

    return NextResponse.json({
      ok: true,
      reutilizado: true,
      mensagem: "Pedido já existente. Use o link abaixo para pagamento.",
      url: pedidoExistente.mercado_pago_init_point,
      init_point: pedidoExistente.mercado_pago_init_point,
      externalReference: pedidoExistente.external_reference,
      external_reference: pedidoExistente.external_reference,
      status: pedidoExistente.status,
      total: pedidoExistente.total_pedido,
    });
  }

  const kgAlimentos = obterKgAlimentos(dados);

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000"
  ).replace(/\/$/, "");

  const usarAutoReturn = siteUrl.startsWith("https://");

  const paramsSucesso = new URLSearchParams({
    tipo: tipoNormalizado,
    produto,
    titulo,
    ingressos: String(dados.quantidade),
    sextoIngresso: dados.sextoIngresso ? "sim" : "nao",
    quantidadeTotal: String(dados.quantidade + (dados.sextoIngresso ? 1 : 0)),
    kgAlimentos: String(kgAlimentos),
    external_reference: externalReference,
    colecionar: dados.colecionarIngresso ? "sim" : "nao",
  });

  if (dados.eventoId) {
    paramsSucesso.set("evento", dados.eventoId);
    paramsSucesso.set("eventoId", dados.eventoId);
  }

  if (dados.municipio) {
    paramsSucesso.set("municipio", dados.municipio);
  }

  if (dados.nomeIngressoEternizado) {
    paramsSucesso.set("nomeIngressoEternizado", dados.nomeIngressoEternizado);
  }

  if (dados.plano) {
    paramsSucesso.set("plano", dados.plano);
  }

  if (dados.projeto) {
    paramsSucesso.set("projeto", dados.projeto);
  }

  const quantidadeTotal = dados.quantidade + (dados.sextoIngresso ? 1 : 0);

  const metadata = {
    origem: "checkout-ingressos",

    external_reference: externalReference,
    externalReference,

    tipo: tipoNormalizado,
    categoria: tipoNormalizado,

    produto,
    produto_id: produto,
    produtoId: produto,

    titulo,

    plano: dados.plano || null,
    projeto: dados.projeto || null,

    evento_id: dados.eventoId || null,
    eventoId: dados.eventoId || null,

    municipio: dados.municipio || null,
    nome_evento: dados.municipio || null,
    nomeEvento: dados.municipio || null,

    nome: dados.nomeComprador,
    nomeComprador: dados.nomeComprador,
    nome_comprador: dados.nomeComprador,

    email: dados.emailComprador,
    emailComprador: dados.emailComprador,
    email_comprador: dados.emailComprador,

    telefone: dados.whatsappComprador,
    whatsapp: dados.whatsappComprador,
    whatsappComprador: dados.whatsappComprador,

    cpf: dados.cpfComprador,
    cpfComprador: dados.cpfComprador,

    ingressos: dados.quantidade,
    quantidade: dados.quantidade,

    quantidade_total: dados.quantidade,
    quantidadeTotal: dados.quantidade,

    quantidade_total_compra: quantidadeTotal,
    quantidadeTotalCompra: quantidadeTotal,

    sexto_ingresso: dados.sextoIngresso,
    sextoIngresso: dados.sextoIngresso,

    nome_ingresso_eternizado: dados.nomeIngressoEternizado || null,
    nomeIngressoEternizado: dados.nomeIngressoEternizado || null,

    kg_alimentos: kgAlimentos,
    kgAlimentos,

    valor: total,
    totalPedido: total,
    valor_total: total,

    ingressos_selecionados: dados.ingressosSelecionados || null,
    ingressosSelecionados: dados.ingressosSelecionados || null,

    colecionar_ingresso: dados.colecionarIngresso,
    colecionarIngresso: dados.colecionarIngresso,

    enviar_para_colecao: dados.colecionarIngresso,
    enviarParaColecao: dados.colecionarIngresso,

    eh_ingresso_colecionavel: dados.colecionarIngresso,
  };

  const items = obterItemsMercadoPago(dados);

  const client = new MercadoPagoConfig({
    accessToken,
  });

  const preference = new Preference(client);

  const result = await preference.create({
    body: {
      items,

      external_reference: externalReference,
      metadata,

      payer: {
        name: dados.nomeComprador,
        email: dados.emailComprador,
        phone: {
          number: dados.whatsappComprador,
        },
        identification: {
          type: "CPF",
          number: dados.cpfComprador,
        },
      },

      back_urls: {
        success: `${siteUrl}/pagamento/sucesso?${paramsSucesso.toString()}`,
        failure: `${siteUrl}/pagamento/falha?tipo=${tipoNormalizado}&external_reference=${externalReference}`,
        pending: `${siteUrl}/pagamento/pendente?tipo=${tipoNormalizado}&external_reference=${externalReference}`,
      },

      notification_url: `${siteUrl}/api/mercado-pago/webhook`,

      ...(usarAutoReturn
        ? {
            auto_return: "approved" as const,
          }
        : {}),

      statement_descriptor: "HOTDOGUERES",
    },
  });

  const initPoint = result.init_point || result.sandbox_init_point;

  if (!initPoint) {
    return NextResponse.json(
      {
        error: "URL do checkout não encontrada.",
        preferenceId: result.id,
      },
      { status: 500 },
    );
  }

  const valorUnitarioMedio =
    quantidadeTotal > 0 ? Number((total / quantidadeTotal).toFixed(2)) : total;

  const agora = new Date().toISOString();

  const { error: erroPedido } = await supabaseAdmin.from("pedidos").insert({
    external_reference: externalReference,
    mercado_pago_preference_id: result.id ? String(result.id) : null,
    mercado_pago_init_point: initPoint,
    mercado_pago_payment_id: null,

    tipo: tipoNormalizado,
    categoria: tipoNormalizado,
    produto: titulo,

    nome_comprador: dados.nomeComprador,
    email_comprador: dados.emailComprador,
    whatsapp: dados.whatsappComprador,
    cpf: dados.cpfComprador,

    quantidade: quantidadeTotal,
    valor_unitario: valorUnitarioMedio,
    valor_frete: 0,
    total_produtos: total,
    total_pedido: total,
    valor_total: total,

    modalidade_entrega: "retirada",
    retirada_no_local: true,
    servico_frete: "Retirada",
    prazo_frete: "Retirada conforme organização do evento",

    status: "aguardando_pagamento",

    metadata,

    created_at: agora,
    updated_at: agora,
  });

  if (erroPedido) {
    console.error("ERRO AO SALVAR PEDIDO NO SUPABASE:", erroPedido);

    return NextResponse.json(
      {
        error: "Pagamento criado, mas houve erro ao salvar o pedido no banco.",
        detalhe: erroPedido.message,
        codigo: erroPedido.code,
        hint: erroPedido.hint,
        details: erroPedido.details,

        initPoint,
        init_point: initPoint,
        sandbox_init_point: result.sandbox_init_point,
        url: initPoint,

        preferenceId: result.id,
        externalReference,
        external_reference: externalReference,
      },
      { status: 500 },
    );
  }

  return NextResponse.json({
    ok: true,

    initPoint,
    init_point: initPoint,
    sandbox_init_point: result.sandbox_init_point,
    url: initPoint,
    checkoutUrl: initPoint,

    preferenceId: result.id,
    externalReference,
    external_reference: externalReference,

    tipo: tipoNormalizado,
    produto,
    titulo,

    eventoId: dados.eventoId,
    evento_id: dados.eventoId,
    municipio: dados.municipio,

    total,
    valor: total,
    quantidadeTotal,
    quantidade_total: quantidadeTotal,

    ingressos: dados.quantidade,
    sextoIngresso: dados.sextoIngresso,
    sexto_ingresso: dados.sextoIngresso,

    kgAlimentos,
    kg_alimentos: kgAlimentos,

    colecionarIngresso: dados.colecionarIngresso,
    colecionar_ingresso: dados.colecionarIngresso,

    enviarParaColecao: dados.colecionarIngresso,
    enviar_para_colecao: dados.colecionarIngresso,
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as
      | Record<string, unknown>
      | null;

    if (!body) {
      return NextResponse.json(
        {
          error: "Corpo da requisição inválido ou vazio.",
        },
        { status: 400 },
      );
    }

    return await criarCheckoutIngressos(body);
  } catch (error) {
    console.error("ERRO AO CRIAR CHECKOUT DE INGRESSOS:", error);

    return NextResponse.json(
      {
        error: "Erro ao criar pagamento dos ingressos.",
        detalhe: transformarErroEmTexto(error),
      },
      { status: 500 },
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const dados = Object.fromEntries(searchParams.entries());

    return await criarCheckoutIngressos(dados);
  } catch (error) {
    console.error("ERRO AO CRIAR CHECKOUT DE INGRESSOS VIA GET:", error);

    return NextResponse.json(
      {
        error: "Erro ao criar pagamento dos ingressos.",
        detalhe: transformarErroEmTexto(error),
      },
      { status: 500 },
    );
  }
}
