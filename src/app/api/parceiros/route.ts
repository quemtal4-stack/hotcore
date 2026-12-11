import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type BodyParceiro = {
  empresa?: string;
  nomeEmpresa?: string;
  razaoSocial?: string;
  nomeFantasia?: string;

  cnpj?: string;
  cpf?: string;

  responsavel?: string;
  nomeResponsavel?: string;
  cargo?: string;

  email?: string;
  telefone?: string;
  whatsapp?: string;

  cidade?: string;
  estado?: string;
  endereco?: string;

  modalidade?: string;
  segmento?: string;
  investimento?: string;
  valorReferencia?: string;

  instagram?: string;
  site?: string;

  mensagem?: string;
  observacao?: string;
  observacoes?: string;
};

function textoSeguro(valor: unknown, padrao = "") {
  if (typeof valor === "string") {
    return valor.trim();
  }

  if (typeof valor === "number" && Number.isFinite(valor)) {
    return String(valor);
  }

  return padrao;
}

function limparNumero(valor: unknown) {
  return textoSeguro(valor).replace(/\D/g, "");
}

function validarEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validarCnpj(cnpj: string) {
  const numeros = limparNumero(cnpj);

  if (numeros.length !== 14) {
    return false;
  }

  if (/^(\d)\1{13}$/.test(numeros)) {
    return false;
  }

  function calcularDigito(base: string, pesos: number[]) {
    const soma = base
      .split("")
      .reduce(
        (total, numero, index) => total + Number(numero) * pesos[index],
        0,
      );

    const resto = soma % 11;

    return resto < 2 ? 0 : 11 - resto;
  }

  const primeiroDigito = calcularDigito(numeros.slice(0, 12), [
    5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2,
  ]);

  const segundoDigito = calcularDigito(numeros.slice(0, 13), [
    6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2,
  ]);

  return (
    primeiroDigito === Number(numeros[12]) &&
    segundoDigito === Number(numeros[13])
  );
}

function normalizarValorTexto(valor: string) {
  return valor.trim() || null;
}

function formatarCnpj(cnpj: string) {
  const numeros = limparNumero(cnpj);

  if (numeros.length !== 14) {
    return cnpj;
  }

  return `${numeros.slice(0, 2)}.${numeros.slice(2, 5)}.${numeros.slice(
    5,
    8,
  )}/${numeros.slice(8, 12)}-${numeros.slice(12)}`;
}

function transformarErroEmTexto(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "object" && error !== null) {
    return JSON.stringify(error);
  }

  return String(error);
}

function montarObservacoesInternas(params: {
  cargo: string | null;
  investimento: string | null;
  mensagem: string | null;
  observacoesOriginais: string | null;
}) {
  const linhas = [
    params.cargo ? `Cargo do responsável: ${params.cargo}` : "",
    params.investimento
      ? `Investimento/valor de referência: ${params.investimento}`
      : "",
    params.observacoesOriginais
      ? `Observações originais: ${params.observacoesOriginais}`
      : "",
    params.mensagem ? `Mensagem: ${params.mensagem}` : "",
    "Origem: formulário de cadastro de parceiro empresarial do site.",
  ].filter(Boolean);

  return linhas.join("\n");
}

function montarMensagemWhatsApp(params: {
  empresa: string;
  cnpj: string;
  responsavel: string;
  cargo: string | null;
  email: string;
  telefone: string;
  cidade: string;
  estado: string | null;
  modalidade: string;
  segmento: string | null;
  investimento: string | null;
  mensagem: string | null;
}) {
  return [
    "Olá! Tenho interesse no Programa de Parcerias Empresariais Hot Dogueres.",
    "",
    `Empresa: ${params.empresa}`,
    `CNPJ: ${formatarCnpj(params.cnpj)}`,
    `Responsável: ${params.responsavel}`,
    `Cargo: ${params.cargo || "Não informado"}`,
    `E-mail: ${params.email}`,
    `Telefone/WhatsApp: ${params.telefone}`,
    `Cidade: ${params.cidade}${params.estado ? `/${params.estado}` : ""}`,
    "",
    `Modalidade de interesse: ${params.modalidade}`,
    `Segmento: ${params.segmento || "Não informado"}`,
    `Investimento/valor de referência: ${
      params.investimento || "A definir"
    }`,
    "",
    `Mensagem: ${params.mensagem || "Quero conversar sobre a parceria."}`,
  ].join("\n");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as
      | BodyParceiro
      | null;

    if (!body) {
      return NextResponse.json(
        {
          ok: false,
          error: "Dados inválidos.",
        },
        { status: 400 },
      );
    }

    const empresa =
      textoSeguro(body.empresa) ||
      textoSeguro(body.nomeEmpresa) ||
      textoSeguro(body.razaoSocial) ||
      textoSeguro(body.nomeFantasia);

    const cnpj = limparNumero(body.cnpj);

    const cpf = limparNumero(body.cpf) || null;

    const responsavel =
      textoSeguro(body.responsavel) || textoSeguro(body.nomeResponsavel);

    const cargo = normalizarValorTexto(textoSeguro(body.cargo));

    const email = textoSeguro(body.email).toLowerCase();

    const telefone = limparNumero(body.telefone || body.whatsapp);

    const cidade = textoSeguro(body.cidade);

    const estado =
      normalizarValorTexto(textoSeguro(body.estado).toUpperCase()) || "SE";

    const endereco = normalizarValorTexto(textoSeguro(body.endereco));

    const modalidade = textoSeguro(body.modalidade);

    const segmento = normalizarValorTexto(textoSeguro(body.segmento));

    const investimento = normalizarValorTexto(
      textoSeguro(body.investimento) || textoSeguro(body.valorReferencia),
    );

    const instagram = normalizarValorTexto(textoSeguro(body.instagram));

    const site = normalizarValorTexto(textoSeguro(body.site));

    const mensagem = normalizarValorTexto(
      textoSeguro(body.mensagem) ||
        textoSeguro(body.observacao) ||
        textoSeguro(body.observacoes),
    );

    const observacoesOriginais = normalizarValorTexto(
      textoSeguro(body.observacoes) || textoSeguro(body.observacao),
    );

    if (!empresa) {
      return NextResponse.json(
        {
          ok: false,
          error: "Informe o nome da empresa.",
        },
        { status: 400 },
      );
    }

    if (!validarCnpj(cnpj)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Informe um CNPJ válido.",
        },
        { status: 400 },
      );
    }

    if (!responsavel) {
      return NextResponse.json(
        {
          ok: false,
          error: "Informe o nome do responsável.",
        },
        { status: 400 },
      );
    }

    if (!validarEmail(email)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Informe um e-mail válido.",
        },
        { status: 400 },
      );
    }

    if (telefone.length < 10) {
      return NextResponse.json(
        {
          ok: false,
          error: "Informe um telefone/WhatsApp válido.",
        },
        { status: 400 },
      );
    }

    if (!cidade) {
      return NextResponse.json(
        {
          ok: false,
          error: "Informe a cidade da empresa.",
        },
        { status: 400 },
      );
    }

    if (!modalidade) {
      return NextResponse.json(
        {
          ok: false,
          error: "Informe a modalidade de parceria.",
        },
        { status: 400 },
      );
    }

    const agora = new Date().toISOString();

    const observacoes = montarObservacoesInternas({
      cargo,
      investimento,
      mensagem,
      observacoesOriginais,
    });

    const dadosParceiro = {
      nome_empresa: empresa,
      nome_responsavel: responsavel,

      email,
      telefone,
      whatsapp: telefone,

      cnpj,
      cpf,

      modalidade,
      segmento,

      cidade,
      estado,
      endereco,

      instagram,
      site,

      mensagem,
      observacoes,

      status: "pendente",

      created_at: agora,
      updated_at: agora,
    };

    const { data, error } = await supabaseAdmin
      .from("parceiros_empresas")
      .insert(dadosParceiro)
      .select("*")
      .single();

    if (error) {
      console.error("Erro ao salvar parceiro:", error);

      return NextResponse.json(
        {
          ok: false,
          error: "Erro ao salvar parceiro no Supabase.",
          detalhe: error.message,
          dica:
            "Confira se existe a tabela public.parceiros_empresas com as colunas: nome_empresa, nome_responsavel, email, telefone, whatsapp, cnpj, cpf, modalidade, segmento, cidade, estado, endereco, instagram, site, mensagem, observacoes, status, created_at e updated_at.",
        },
        { status: 500 },
      );
    }

    const mensagemWhatsApp = montarMensagemWhatsApp({
      empresa,
      cnpj,
      responsavel,
      cargo,
      email,
      telefone,
      cidade,
      estado,
      modalidade,
      segmento,
      investimento,
      mensagem,
    });

    const whatsappUrl = `https://wa.me/5579981314109?text=${encodeURIComponent(
      mensagemWhatsApp,
    )}`;

    return NextResponse.json({
      ok: true,
      parceiro: data,
      whatsappUrl,
      mensagemWhatsApp,
    });
  } catch (error) {
    console.error("Erro inesperado na rota /api/parceiros:", error);

    return NextResponse.json(
      {
        ok: false,
        error: "Erro inesperado ao cadastrar parceiro.",
        detalhe: transformarErroEmTexto(error),
      },
      { status: 500 },
    );
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    rota: "/api/parceiros",
    tabela: "public.parceiros_empresas",
    metodos: ["POST"],
    mensagem: "Rota ativa para cadastro de parceiros empresariais.",
  });
}
