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
  | "ingresso_evento"
  | "hot-dog-day"
  | "cota-projeto-revela"
  | "ingresso-projeto-revela"
  | "livro-pre-venda";

type DadosCheckout = {
  tipo?: unknown;

  nome?: unknown;
  nomeComprador?: unknown;

  email?: unknown;
  emailComprador?: unknown;

  telefone?: unknown;
  whatsapp?: unknown;
  whatsappComprador?: unknown;

  cpf?: unknown;
  cpfComprador?: unknown;

  produto?: unknown;
  produtoId?: unknown;

  evento?: unknown;
  eventoId?: unknown;
  evento_id?: unknown;

  municipio?: unknown;

  titulo?: unknown;

  ingressos?: unknown;
  quantidade?: unknown;
  quantidadeTotal?: unknown;

  sextoIngresso?: unknown;
  sexto_ingresso?: unknown;

  kgAlimentos?: unknown;
  kg_alimentos?: unknown;

  valor?: unknown;
  valorUnitario?: unknown;
  valorFrete?: unknown;
  total?: unknown;
  totalPedido?: unknown;

  ingressosSelecionados?: unknown;
  ingressos_selecionados?: unknown;

  nomeIngressoEternizado?: unknown;
  nome_ingresso_eternizado?: unknown;

  colecionarIngresso?: unknown;
  colecionar_ingresso?: unknown;
  enviarParaColecao?: unknown;
  enviar_para_colecao?: unknown;
  permitirResgateColecaoDepois?: unknown;
  permitir_resgate_colecao_depois?: unknown;

  projeto?: unknown;
  plano?: unknown;

  entrega?: unknown;
  modalidadeEntrega?: unknown;
  formaEntrega?: unknown;
  formaEntregaTexto?: unknown;
  retiradaNoLocal?: unknown;

  comprador?: unknown;
  entregaEndereco?: unknown;
  metadataExtra?: unknown;

  admin?: unknown;
  teste?: unknown;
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
    try {
      return JSON.stringify(error);
    } catch {
      return "Erro desconhecido.";
    }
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

  if (typeof valor === "boolean") {
    return valor ? "true" : "false";
  }

  return padrao;
}

function numeroSeguro(valor: unknown, padrao = 0) {
  if (typeof valor === "number" && Number.isFinite(valor)) {
    return valor;
  }

  if (typeof valor === "string") {
    const numero = Number(valor.replace(",", "."));

    if (Number.isFinite(numero)) {
      return numero;
    }
  }

  return padrao;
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
    texto === "yes" ||
    texto === "s"
  );
}

function objetoSeguro(valor: unknown): Record<string, unknown> {
  if (typeof valor === "object" && valor !== null && !Array.isArray(valor)) {
    return valor as Record<string, unknown>;
  }

  return {};
}

function validarEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validarCPF(cpf: string) {
  const numeros = limparNumero(cpf);

  if (numeros.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(numeros)) return false;

  let soma = 0;

  for (let i = 0; i < 9; i += 1) {
    soma += Number(numeros[i]) * (10 - i);
  }

  let primeiroDigito = 11 - (soma % 11);
  if (primeiroDigito >= 10) primeiroDigito = 0;

  if (primeiroDigito !== Number(numeros[9])) return false;

  soma = 0;

  for (let i = 0; i < 10; i += 1) {
    soma += Number(numeros[i]) * (11 - i);
  }

  let segundoDigito = 11 - (soma % 11);
  if (segundoDigito >= 10) segundoDigito = 0;

  return segundoDigito === Number(numeros[10]);
}

function validarTelefone(telefone: string) {
  const numeros = limparNumero(telefone);

  return numeros.length >= 10 && numeros.length <= 13;
}

function normalizarTipo(valor: unknown): TipoCompra {
  const tipo = normalizarTexto(valor).replace(/_/g, "-");

  if (tipo === "livro-pre-venda") {
    return "livro-pre-venda";
  }

  if (tipo === "hot-dog-day") {
    return "hot-dog-day";
  }

  if (tipo === "ingresso-evento") {
    return "ingresso-evento";
  }

  if (tipo === "cota-projeto-revela") {
    return "cota-projeto-revela";
  }

  if (tipo === "ingresso-projeto-revela") {
    return "ingresso-projeto-revela";
  }

  return "ingresso-solidario-colecionavel";
}

function primeiroTexto(...valores: unknown[]) {
  for (const valor of valores) {
    const texto = textoSeguro(valor);

    if (texto) {
      return texto;
    }
  }

  return "";
}

function primeiroNumero(...valores: unknown[]) {
  for (const valor of valores) {
    const numero = numeroSeguro(valor);

    if (numero > 0) {
      return numero;
    }
  }

  return 0;
}

function inteiroSeguro(valor: unknown, padrao = 1) {
  const numero = Math.floor(numeroSeguro(valor, padrao));

  if (!Number.isFinite(numero) || numero < 1) {
    return padrao;
  }

  return numero;
}

function criarExternalReference(tipo: TipoCompra, cpf: string) {
  const cpfFinal = cpf ? cpf.slice(-4) : "semcpf";

  return `${tipo}-${cpfFinal}-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 10)}`;
}

function obterDadosComprador(body: DadosCheckout) {
  const comprador = objetoSeguro(body.comprador);

  const nome = primeiroTexto(
    body.nomeComprador,
    body.nome,
    comprador.nome,
  );

  const email = primeiroTexto(
    body.emailComprador,
    body.email,
    comprador.email,
  ).toLowerCase();

  const telefone = limparNumero(
    primeiroTexto(
      body.whatsappComprador,
      body.whatsapp,
      body.telefone,
      comprador.telefone,
      comprador.whatsapp,
    ),
  );

  const cpf = limparNumero(
    primeiroTexto(
      body.cpfComprador,
      body.cpf,
      comprador.cpf,
    ),
  );

  return {
    nome,
    email,
    telefone,
    cpf,
  };
}

function validarDadosComprador({
  nome,
  email,
  telefone,
  cpf,
}: {
  nome: string;
  email: string;
  telefone: string;
  cpf: string;
}) {
  if (!nome || nome.length < 3) {
    return "Nome do comprador é obrigatório e precisa ter pelo menos 3 caracteres.";
  }

  if (!email || !validarEmail(email)) {
    return "E-mail do comprador é obrigatório e precisa ser válido.";
  }

  if (!telefone || !validarTelefone(telefone)) {
    return "WhatsApp do comprador é obrigatório e precisa ser válido.";
  }

  if (!cpf || !validarCPF(cpf)) {
    return "CPF do comprador é obrigatório e precisa ser válido.";
  }

  return "";
}

function ehProjetoRevela(tipo: TipoCompra) {
  return tipo === "cota-projeto-revela" || tipo === "ingresso-projeto-revela";
}

function ehCotaProjetoRevela(tipo: TipoCompra) {
  return tipo === "cota-projeto-revela";
}

function ehHotDogDay(tipo: TipoCompra) {
  return tipo === "hot-dog-day";
}

function ehIngressoEvento(tipo: TipoCompra) {
  return tipo === "ingresso-evento" || tipo === "ingresso_evento";
}

function obterQuantidadeComum(body: DadosCheckout, tipo: TipoCompra) {
  if (ehProjetoRevela(tipo)) {
    return 1;
  }

  const quantidade =
    primeiroNumero(body.ingressos, body.quantidade, body.quantidadeTotal) || 1;

  if (ehHotDogDay(tipo) || ehIngressoEvento(tipo)) {
    return Math.max(1, inteiroSeguro(quantidade, 1));
  }

  return Math.max(1, Math.min(inteiroSeguro(quantidade, 1), 5));
}

function obterSextoIngresso(
  body: DadosCheckout,
  tipo: TipoCompra,
  quantidadeComum: number,
) {
  if (ehProjetoRevela(tipo) || ehHotDogDay(tipo) || ehIngressoEvento(tipo)) {
    return false;
  }

  return (
    quantidadeComum >= 5 &&
    (booleanoSeguro(body.sextoIngresso) || booleanoSeguro(body.sexto_ingresso))
  );
}

function obterQuantidadeTotal(
  body: DadosCheckout,
  tipo: TipoCompra,
  quantidadeComum: number,
  sextoIngresso: boolean,
) {
  const quantidadeTotalInformada = primeiroNumero(body.quantidadeTotal);

  if (quantidadeTotalInformada > 0) {
    return inteiroSeguro(quantidadeTotalInformada, quantidadeComum);
  }

  if (ehProjetoRevela(tipo) || ehHotDogDay(tipo) || ehIngressoEvento(tipo)) {
    return quantidadeComum;
  }

  return quantidadeComum + (sextoIngresso ? 1 : 0);
}

function obterKgAlimentos(
  body: DadosCheckout,
  tipo: TipoCompra,
  quantidadeComum: number,
  sextoIngresso: boolean,
) {
  if (ehCotaProjetoRevela(tipo) || ehHotDogDay(tipo)) {
    return 0;
  }

  if (tipo === "ingresso-projeto-revela") {
    return 0;
  }

  const kgInformado = primeiroNumero(body.kgAlimentos, body.kg_alimentos);

  if (kgInformado > 0) {
    return kgInformado;
  }

  if (ehIngressoEvento(tipo)) {
    return quantidadeComum;
  }

  return quantidadeComum + (sextoIngresso ? 3 : 0);
}

function valorPadraoProjetoRevela(body: DadosCheckout, tipo: TipoCompra) {
  if (tipo === "ingresso-projeto-revela") {
    return 100;
  }

  const texto = normalizarTexto(
    `${body.plano || ""} ${body.titulo || ""} ${body.produto || ""}`,
  );

  if (texto.includes("adotante") || texto.includes("integral")) return 650;
  if (texto.includes("desenvolvedor")) return 325;
  if (texto.includes("incentivador")) return 200;

  return 100;
}

function obterTotalIngressos(
  body: DadosCheckout,
  tipo: TipoCompra,
  quantidadeComum: number,
  sextoIngresso: boolean,
  quantidadeTotal: number,
) {
  const valorInformado = primeiroNumero(body.valor, body.total, body.totalPedido);

  if (valorInformado > 0) {
    return Number(valorInformado.toFixed(2));
  }

  if (ehProjetoRevela(tipo)) {
    return Number(valorPadraoProjetoRevela(body, tipo).toFixed(2));
  }

  if (ehHotDogDay(tipo)) {
    return Number((quantidadeTotal * VALOR_HOT_DOG_DAY).toFixed(2));
  }

  if (ehIngressoEvento(tipo)) {
    return Number((quantidadeTotal * VALOR_INGRESSO_COLECIONAVEL).toFixed(2));
  }

  return Number(
    (
      quantidadeComum * VALOR_INGRESSO_COLECIONAVEL +
      (sextoIngresso ? VALOR_SEXTO_INGRESSO : 0)
    ).toFixed(2),
  );
}

function montarItemsIngressosMercadoPago({
  tipo,
  produto,
  titulo,
  quantidadeComum,
  sextoIngresso,
  quantidadeTotal,
  total,
}: {
  tipo: TipoCompra;
  produto: string;
  titulo: string;
  quantidadeComum: number;
  sextoIngresso: boolean;
  quantidadeTotal: number;
  total: number;
}) {
  if (ehProjetoRevela(tipo) || ehHotDogDay(tipo) || ehIngressoEvento(tipo)) {
    const quantidade = Math.max(1, quantidadeTotal);
    const unitPrice = Number((total / quantidade).toFixed(2));

    return [
      {
        id: produto,
        title: titulo,
        quantity: quantidade,
        unit_price: unitPrice,
        currency_id: "BRL" as const,
      },
    ];
  }

  const items: ItemMercadoPago[] = [
    {
      id: "ingresso-solidario-colecionavel",
      title: "Ingresso Solidário Colecionável",
      quantity: quantidadeComum,
      unit_price: VALOR_INGRESSO_COLECIONAVEL,
      currency_id: "BRL",
    },
  ];

  if (sextoIngresso) {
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

function obterSiteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000"
  ).replace(/\/$/, "");
}

function criarPreferenciaMercadoPago(accessToken: string) {
  const client = new MercadoPagoConfig({
    accessToken,
  });

  return new Preference(client);
}

async function criarCheckoutLivroPreVenda(body: DadosCheckout) {
  const accessToken = process.env.MERCADO_PAGO_ACCESS_TOKEN;

  if (!accessToken) {
    return NextResponse.json(
      {
        error: "Token do Mercado Pago não configurado.",
      },
      { status: 500 },
    );
  }

  const tipo: TipoCompra = "livro-pre-venda";
  const { nome, email, telefone, cpf } = obterDadosComprador(body);

  const erroComprador = validarDadosComprador({
    nome,
    email,
    telefone,
    cpf,
  });

  if (erroComprador) {
    return NextResponse.json(
      {
        error: erroComprador,
      },
      { status: 400 },
    );
  }

  const produto =
    textoSeguro(body.produtoId) ||
    textoSeguro(body.produto) ||
    "livro-hot-dogueres-pre-venda";

  const titulo =
    textoSeguro(body.titulo) ||
    "Livro Hot Dogueres — Pré-venda";

  const quantidade = Math.max(1, inteiroSeguro(body.quantidade, 1));

  const valorUnitario = Number(
    primeiroNumero(body.valorUnitario, body.valor).toFixed(2),
  );

  const valorFrete = Number(numeroSeguro(body.valorFrete, 0).toFixed(2));

  const totalInformado = primeiroNumero(body.totalPedido, body.total);

  const totalPedido = Number(
    (totalInformado > 0
      ? totalInformado
      : quantidade * valorUnitario + valorFrete
    ).toFixed(2),
  );

  if (!valorUnitario || valorUnitario <= 0 || !totalPedido || totalPedido <= 0) {
    return NextResponse.json(
      {
        error: "Valor inválido para gerar o pagamento do livro.",
      },
      { status: 400 },
    );
  }

  const modalidadeEntrega =
    textoSeguro(body.modalidadeEntrega) ||
    textoSeguro(body.formaEntrega) ||
    "receber-casa";

  const formaEntregaTexto =
    textoSeguro(body.formaEntregaTexto) ||
    (modalidadeEntrega === "retirada-local"
      ? "Retirada na sede"
      : modalidadeEntrega === "retirada-evento"
        ? "Retirada no evento"
        : "Receber em casa");

  const retiradaNoLocal =
    booleanoSeguro(body.retiradaNoLocal) ||
    modalidadeEntrega === "retirada-local" ||
    modalidadeEntrega === "retirada-evento";

  const entregaEndereco = objetoSeguro(body.entregaEndereco);
  const metadataExtra = objetoSeguro(body.metadataExtra);

  const externalReference = criarExternalReference(tipo, cpf);
  const siteUrl = obterSiteUrl();
  const usarAutoReturn = siteUrl.startsWith("https://");

  const paramsSucesso = new URLSearchParams({
    tipo,
    produto,
    titulo,
    quantidade: String(quantidade),
    valor: String(totalPedido),
    total: String(totalPedido),
    external_reference: externalReference,
    entrega: formaEntregaTexto,
  });

  const metadata = {
    origem: "checkout-livros",

    external_reference: externalReference,
    externalReference,

    tipo,
    categoria: tipo,

    produto,
    produto_id: produto,
    produtoId: produto,

    titulo,

    quantidade,
    valor_unitario: valorUnitario,
    valorUnitario,

    valor_frete: valorFrete,
    valorFrete,

    total_pedido: totalPedido,
    totalPedido,
    valor_total: totalPedido,
    valor: totalPedido,
    total: totalPedido,

    nome,
    nomeComprador: nome,
    nome_comprador: nome,

    email,
    emailComprador: email,
    email_comprador: email,

    telefone,
    whatsapp: telefone,
    whatsappComprador: telefone,

    cpf,
    cpfComprador: cpf,

    entrega: textoSeguro(body.entrega) || null,
    modalidade_entrega: modalidadeEntrega,
    modalidadeEntrega,
    forma_entrega: modalidadeEntrega,
    formaEntrega: modalidadeEntrega,
    forma_entrega_texto: formaEntregaTexto,
    formaEntregaTexto,
    retirada_no_local: retiradaNoLocal,
    retiradaNoLocal,

    endereco_entrega: Object.keys(entregaEndereco).length > 0 ? entregaEndereco : null,
    entregaEndereco: Object.keys(entregaEndereco).length > 0 ? entregaEndereco : null,

    metadata_extra: Object.keys(metadataExtra).length > 0 ? metadataExtra : null,
    metadataExtra: Object.keys(metadataExtra).length > 0 ? metadataExtra : null,
  };

  const items: ItemMercadoPago[] = [
    {
      id: produto,
      title: titulo,
      quantity: quantidade,
      unit_price: valorUnitario,
      currency_id: "BRL",
    },
  ];

  if (valorFrete > 0) {
    items.push({
      id: "frete-livro-pre-venda",
      title: `Frete — ${formaEntregaTexto}`,
      quantity: 1,
      unit_price: valorFrete,
      currency_id: "BRL",
    });
  }

  const preference = criarPreferenciaMercadoPago(accessToken);

  const result = await preference.create({
    body: {
      items,

      external_reference: externalReference,
      metadata,

      payer: {
        name: nome,
        email,
        phone: {
          number: telefone,
        },
        identification: {
          type: "CPF",
          number: cpf,
        },
      },

      back_urls: {
        success: `${siteUrl}/pagamento/sucesso?${paramsSucesso.toString()}`,
        failure: `${siteUrl}/pagamento/falha?tipo=${tipo}&external_reference=${externalReference}`,
        pending: `${siteUrl}/pagamento/pendente?tipo=${tipo}&external_reference=${externalReference}`,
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

  const agora = new Date().toISOString();

  const { error: erroPedido } = await supabaseAdmin.from("pedidos").insert({
    external_reference: externalReference,
    mercado_pago_preference_id: result.id ? String(result.id) : null,
    mercado_pago_init_point: initPoint,
    mercado_pago_payment_id: null,

    tipo,
    categoria: tipo,
    produto: titulo,

    nome_comprador: nome,
    email_comprador: email,
    whatsapp: telefone,
    cpf,

    quantidade,
    valor_unitario: valorUnitario,
    valor_frete: valorFrete,
    total_produtos: Number((quantidade * valorUnitario).toFixed(2)),
    total_pedido: totalPedido,
    valor_total: totalPedido,

    modalidade_entrega: modalidadeEntrega,
    retirada_no_local: retiradaNoLocal,
    servico_frete: formaEntregaTexto,
    prazo_frete: textoSeguro(body.entrega) || "Entrega conforme prazo informado na pré-venda",

    status: "aguardando_pagamento",

    metadata,

    created_at: agora,
    updated_at: agora,
  });

  if (erroPedido) {
    console.error("ERRO AO SALVAR PEDIDO DO LIVRO NO SUPABASE:", erroPedido);

    return NextResponse.json(
      {
        error: "Pagamento criado, mas houve erro ao salvar o pedido do livro no banco.",
        detalhe: erroPedido.message,
        codigo: erroPedido.code,
        hint: erroPedido.hint,
        details: erroPedido.details,

        initPoint,
        init_point: initPoint,
        sandbox_init_point: result.sandbox_init_point,
        url: initPoint,
        checkoutUrl: initPoint,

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

    tipo,
    produto,
    titulo,

    quantidade,
    valorUnitario,
    valor_unitario: valorUnitario,
    valorFrete,
    valor_frete: valorFrete,
    totalPedido,
    total_pedido: totalPedido,
    total: totalPedido,
    valor: totalPedido,

    modalidadeEntrega,
    modalidade_entrega: modalidadeEntrega,
    formaEntrega: modalidadeEntrega,
    forma_entrega: modalidadeEntrega,
    formaEntregaTexto,
    forma_entrega_texto: formaEntregaTexto,
    retiradaNoLocal,
    retirada_no_local: retiradaNoLocal,
  });
}

async function criarCheckoutIngressos(body: DadosCheckout) {
  const accessToken = process.env.MERCADO_PAGO_ACCESS_TOKEN;

  if (!accessToken) {
    return NextResponse.json(
      {
        error: "Token do Mercado Pago não configurado.",
      },
      { status: 500 },
    );
  }

  const tipo = normalizarTipo(body.tipo);

  if (tipo === "livro-pre-venda") {
    return criarCheckoutLivroPreVenda(body);
  }

  const { nome, email, telefone, cpf } = obterDadosComprador(body);

  const erroComprador = validarDadosComprador({
    nome,
    email,
    telefone,
    cpf,
  });

  if (erroComprador) {
    return NextResponse.json(
      {
        error: erroComprador,
      },
      { status: 400 },
    );
  }

  const eventoId =
    textoSeguro(body.eventoId) ||
    textoSeguro(body.evento_id) ||
    textoSeguro(body.evento);

  const produto =
    textoSeguro(body.produtoId) ||
    textoSeguro(body.produto) ||
    eventoId ||
    (ehProjetoRevela(tipo)
      ? "projeto-revela"
      : ehHotDogDay(tipo)
        ? "hot-dog-day"
        : "ingresso-solidario-colecionavel");

  const titulo =
    textoSeguro(body.titulo) ||
    (ehCotaProjetoRevela(tipo)
      ? `Cota Projeto Revela — ${textoSeguro(body.plano, "Apoio")}`
      : tipo === "ingresso-projeto-revela"
        ? "Ingresso Projeto Hot Dogueres Revela"
        : ehHotDogDay(tipo)
          ? "Ingresso Hot Dog Day"
          : ehIngressoEvento(tipo)
            ? "Ingresso de Evento Hot Dogueres"
            : "Ingresso Solidário Colecionável");

  const quantidadeComum = obterQuantidadeComum(body, tipo);
  const sextoIngresso = obterSextoIngresso(body, tipo, quantidadeComum);
  const quantidadeTotal = obterQuantidadeTotal(
    body,
    tipo,
    quantidadeComum,
    sextoIngresso,
  );

  const kgAlimentos = obterKgAlimentos(
    body,
    tipo,
    quantidadeComum,
    sextoIngresso,
  );

  const total = obterTotalIngressos(
    body,
    tipo,
    quantidadeComum,
    sextoIngresso,
    quantidadeTotal,
  );

  if (!total || total <= 0) {
    return NextResponse.json(
      {
        error: "Valor inválido para gerar o pagamento.",
      },
      { status: 400 },
    );
  }

  const colecionarIngresso =
    !ehCotaProjetoRevela(tipo) &&
    !ehHotDogDay(tipo) &&
    (booleanoSeguro(body.colecionarIngresso) ||
      booleanoSeguro(body.colecionar_ingresso) ||
      booleanoSeguro(body.enviarParaColecao) ||
      booleanoSeguro(body.enviar_para_colecao));

  const permitirResgateColecaoDepois =
    !ehCotaProjetoRevela(tipo) &&
    !ehHotDogDay(tipo) &&
    (booleanoSeguro(body.permitirResgateColecaoDepois) ||
      booleanoSeguro(body.permitir_resgate_colecao_depois) ||
      !colecionarIngresso);

  const ingressosSelecionados =
    textoSeguro(body.ingressosSelecionados) ||
    textoSeguro(body.ingressos_selecionados);

  const nomeIngressoEternizado =
    textoSeguro(body.nomeIngressoEternizado) ||
    textoSeguro(body.nome_ingresso_eternizado);

  const externalReference = criarExternalReference(tipo, cpf);

  const siteUrl = obterSiteUrl();
  const usarAutoReturn = siteUrl.startsWith("https://");

  const paramsSucesso = new URLSearchParams({
    tipo,
    produto,
    titulo,
    ingressos: String(quantidadeComum),
    quantidadeTotal: String(quantidadeTotal),
    kgAlimentos: String(kgAlimentos),
    valor: String(total),
    external_reference: externalReference,
    colecionar: colecionarIngresso ? "sim" : "nao",
  });

  if (sextoIngresso) {
    paramsSucesso.set("sextoIngresso", "sim");
  }

  if (eventoId) {
    paramsSucesso.set("evento", eventoId);
    paramsSucesso.set("eventoId", eventoId);
  }

  if (textoSeguro(body.municipio)) {
    paramsSucesso.set("municipio", textoSeguro(body.municipio));
  }

  if (textoSeguro(body.projeto)) {
    paramsSucesso.set("projeto", textoSeguro(body.projeto));
  }

  if (textoSeguro(body.plano)) {
    paramsSucesso.set("plano", textoSeguro(body.plano));
  }

  const metadata = {
    origem: "checkout-ingressos",

    external_reference: externalReference,
    externalReference,

    tipo,
    categoria: tipo,

    produto,
    produto_id: produto,
    produtoId: produto,

    titulo,

    projeto: textoSeguro(body.projeto) || null,
    plano: textoSeguro(body.plano) || null,

    evento_id: eventoId || null,
    eventoId: eventoId || null,

    municipio: textoSeguro(body.municipio) || null,
    nome_evento: textoSeguro(body.municipio) || null,
    nomeEvento: textoSeguro(body.municipio) || null,

    nome,
    nomeComprador: nome,
    nome_comprador: nome,

    email,
    emailComprador: email,
    email_comprador: email,

    telefone,
    whatsapp: telefone,
    whatsappComprador: telefone,

    cpf,
    cpfComprador: cpf,

    ingressos: quantidadeComum,
    quantidade: quantidadeComum,

    quantidade_total: quantidadeTotal,
    quantidadeTotal,

    quantidade_total_compra: quantidadeTotal,
    quantidadeTotalCompra: quantidadeTotal,

    sexto_ingresso: sextoIngresso,
    sextoIngresso,

    nome_ingresso_eternizado: nomeIngressoEternizado || null,
    nomeIngressoEternizado: nomeIngressoEternizado || null,

    kg_alimentos: kgAlimentos,
    kgAlimentos,

    valor: total,
    totalPedido: total,
    valor_total: total,

    ingresso_modelo_id: produto,
    ingressoModeloId: produto,

    ingressos_selecionados: ingressosSelecionados || null,
    ingressosSelecionados: ingressosSelecionados || null,

    colecionar_ingresso: colecionarIngresso,
    colecionarIngresso,

    enviar_para_colecao: colecionarIngresso,
    enviarParaColecao: colecionarIngresso,

    permitir_resgate_colecao_depois: permitirResgateColecaoDepois,
    permitirResgateColecaoDepois,

    eh_ingresso_colecionavel: colecionarIngresso,
  };

  const items = montarItemsIngressosMercadoPago({
    tipo,
    produto,
    titulo,
    quantidadeComum,
    sextoIngresso,
    quantidadeTotal,
    total,
  });

  const preference = criarPreferenciaMercadoPago(accessToken);

  const result = await preference.create({
    body: {
      items,

      external_reference: externalReference,
      metadata,

      payer: {
        name: nome,
        email,
        phone: {
          number: telefone,
        },
        identification: {
          type: "CPF",
          number: cpf,
        },
      },

      back_urls: {
        success: `${siteUrl}/pagamento/sucesso?${paramsSucesso.toString()}`,
        failure: `${siteUrl}/pagamento/falha?tipo=${tipo}&external_reference=${externalReference}`,
        pending: `${siteUrl}/pagamento/pendente?tipo=${tipo}&external_reference=${externalReference}`,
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

    tipo,
    categoria: tipo,
    produto: titulo,

    nome_comprador: nome,
    email_comprador: email,
    whatsapp: telefone,
    cpf,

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
        checkoutUrl: initPoint,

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

    tipo,
    produto,
    titulo,

    eventoId,
    evento_id: eventoId,
    municipio: textoSeguro(body.municipio),

    total,
    valor: total,
    quantidadeTotal,
    quantidade_total: quantidadeTotal,

    ingressos: quantidadeComum,
    sextoIngresso,
    sexto_ingresso: sextoIngresso,

    kgAlimentos,
    kg_alimentos: kgAlimentos,

    colecionarIngresso,
    colecionar_ingresso: colecionarIngresso,

    enviarParaColecao: colecionarIngresso,
    enviar_para_colecao: colecionarIngresso,

    permitirResgateColecaoDepois,
    permitir_resgate_colecao_depois: permitirResgateColecaoDepois,
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as DadosCheckout | null;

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
    console.error("ERRO AO CRIAR CHECKOUT:", error);

    return NextResponse.json(
      {
        error: "Erro ao criar pagamento.",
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
    console.error("ERRO AO CRIAR CHECKOUT VIA GET:", error);

    return NextResponse.json(
      {
        error: "Erro ao criar pagamento.",
        detalhe: transformarErroEmTexto(error),
      },
      { status: 500 },
    );
  }
}
