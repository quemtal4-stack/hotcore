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

  responsavel?: string;
  nomeResponsavel?: string;
  cargo?: string;

  email?: string;
  telefone?: string;
  whatsapp?: string;

  cidade?: string;
  estado?: string;

  modalidade?: string;
  investimento?: string;
  valorReferencia?: string;

  mensagem?: string;
  observacao?: string;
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

function transformarErroEmTexto(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "object" && error !== null) {
    return JSON.stringify(error);
  }

  return String(error);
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
  investimento: string | null;
  mensagem: string | null;
}) {
  return [
    "Olá! Tenho interesse no Programa de Parcerias Empresariais Hot Dogueres.",
    "",
    `Empresa: ${params.empresa}`,
    `CNPJ: ${params.cnpj}`,
    `Responsável: ${params.responsavel}`,
    `Cargo: ${params.cargo || "Não informado"}`,
    `E-mail: ${params.email}`,
    `Telefone/WhatsApp: ${params.telefone}`,
    `Cidade: ${params.cidade}${params.estado ? `/${params.estado}` : ""}`,
    "",
    `Modalidade de interesse: ${params.modalidade}`,
    `Investimento/valor de referência: ${
      params.investimento || "A definir"
    }`,
    "",
    `Mensagem: ${params.mensagem || "Quero conversar sobre a parceria."}`,
  ].join("\n");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as BodyParceiro | null;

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

    const responsavel =
      textoSeguro(body.responsavel) || textoSeguro(body.nomeResponsavel);

    const cargo = normalizarValorTexto(textoSeguro(body.cargo));

    const email = textoSeguro(body.email).toLowerCase();

    const telefone = limparNumero(body.telefone || body.whatsapp);

    const cidade = textoSeguro(body.cidade);

    const estado = normalizarValorTexto(textoSeguro(body.estado).toUpperCase());

    const modalidade = textoSeguro(body.modalidade);

    const investimento = normalizarValorTexto(
      textoSeguro(body.investimento) || textoSeguro(body.valorReferencia),
    );

    const mensagem = normalizarValorTexto(
      textoSeguro(body.mensagem) || textoSeguro(body.observacao),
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

    const dadosParceiro = {
      empresa,
      nome_empresa: empresa,
      razao_social: empresa,

      cnpj,

      responsavel,
      nome_responsavel: responsavel,
      cargo,

      email,
      telefone,
      whatsapp: telefone,

      cidade,
      estado,

      modalidade,
      investimento,
      valor_referencia: investimento,

      mensagem,
      observacao: mensagem,

      status: "novo",
      origem: "site",
      tipo: "parceiro-empresarial",

      metadata: {
        empresa,
        cnpj,
        responsavel,
        cargo,
        email,
        telefone,
        cidade,
        estado,
        modalidade,
        investimento,
        mensagem,
        origem: "formulario-cadastro-parceiro",
      },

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
            "Confira se existe a tabela public.parceiros_empresas com as colunas usadas nesta rota.",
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
    metodos: ["POST"],
    mensagem: "Rota ativa para cadastro de parceiros empresariais.",
  });
}
