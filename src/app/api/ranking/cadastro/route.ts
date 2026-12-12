import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type PerfilRanking = "pessoa-fisica" | "empresa";

type CadastroRankingPayload = {
  perfil?: PerfilRanking;
  nome?: string;
  nomeEmpresa?: string;
  responsavel?: string;
  responsavelEmpresa?: string;
  email?: string;
  telefone?: string;
  cpf?: string;
  cnpj?: string;
  cidade?: string;
};

type ColunaBanco = {
  column_name: string;
};

type UsuarioExistente = {
  id: string;
};

function limparNumero(valor: string) {
  return String(valor || "").replace(/\D/g, "");
}

function texto(valor: unknown) {
  return String(valor || "").trim();
}

function validarEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validarTelefone(telefone: string) {
  const numeros = limparNumero(telefone);

  return numeros.length >= 10 && numeros.length <= 11;
}

function normalizarPerfil(valor: unknown): PerfilRanking {
  return valor === "empresa" ? "empresa" : "pessoa-fisica";
}

function respostaErro(mensagem: string, status = 400) {
  return NextResponse.json(
    {
      ok: false,
      erro: mensagem,
    },
    { status },
  );
}

async function obterColunasUsuarios() {
  const colunas = (await prisma.$queryRaw`
    SELECT column_name
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'usuarios'
  `) as ColunaBanco[];

  return new Set(colunas.map((coluna) => coluna.column_name));
}

function montarDadosPermitidos({
  colunas,
  payload,
  perfil,
}: {
  colunas: Set<string>;
  payload: CadastroRankingPayload;
  perfil: PerfilRanking;
}) {
  const nomePessoa = texto(payload.nome);
  const nomeEmpresa = texto(payload.nomeEmpresa);
  const responsavel = texto(payload.responsavelEmpresa || payload.responsavel);

  const nomeFinal = perfil === "empresa" ? nomeEmpresa : nomePessoa;
  const tipoFinal = perfil === "empresa" ? "Empresa" : "Pessoa física";

  const dadosBase: Record<string, string | number | Date | null> = {
    id: crypto.randomUUID(),
    nome: nomeFinal,
    email: texto(payload.email).toLowerCase(),
    telefone: texto(payload.telefone),
    cpf: perfil === "pessoa-fisica" ? limparNumero(texto(payload.cpf)) : null,
    cnpj: perfil === "empresa" ? limparNumero(texto(payload.cnpj)) : null,
    cidade: texto(payload.cidade),
    tipo: tipoFinal,
    perfil,
    origem: "ranking-do-bem",
    destaque:
      perfil === "empresa"
        ? "Empresa cadastrada no Ranking do Bem"
        : "Cadastro realizado no Ranking do Bem",
    pontos: 0,
    responsavel,
    nome_empresa: nomeEmpresa,
    created_at: new Date(),
    atualizado_em: new Date(),
    updated_at: new Date(),
  };

  const dadosPermitidos: Record<string, string | number | Date | null> = {};

  for (const [campo, valor] of Object.entries(dadosBase)) {
    if (colunas.has(campo)) {
      dadosPermitidos[campo] = valor;
    }
  }

  return {
    dadosPermitidos,
    nomeFinal,
    tipoFinal,
  };
}

async function buscarUsuarioExistente({
  colunas,
  perfil,
  cpf,
  cnpj,
  email,
}: {
  colunas: Set<string>;
  perfil: PerfilRanking;
  cpf: string;
  cnpj: string;
  email: string;
}) {
  if (perfil === "pessoa-fisica" && colunas.has("cpf") && cpf) {
    const encontrados = (await prisma.$queryRawUnsafe(
      "SELECT id FROM public.usuarios WHERE cpf = $1 LIMIT 1",
      cpf,
    )) as UsuarioExistente[];

    if (encontrados[0]?.id) {
      return encontrados[0];
    }
  }

  if (perfil === "empresa" && colunas.has("cnpj") && cnpj) {
    const encontrados = (await prisma.$queryRawUnsafe(
      "SELECT id FROM public.usuarios WHERE cnpj = $1 LIMIT 1",
      cnpj,
    )) as UsuarioExistente[];

    if (encontrados[0]?.id) {
      return encontrados[0];
    }
  }

  if (colunas.has("email") && email) {
    const encontrados = (await prisma.$queryRawUnsafe(
      "SELECT id FROM public.usuarios WHERE email = $1 LIMIT 1",
      email,
    )) as UsuarioExistente[];

    if (encontrados[0]?.id) {
      return encontrados[0];
    }
  }

  return null;
}

async function inserirUsuario(dados: Record<string, string | number | Date | null>) {
  const campos = Object.keys(dados);
  const valores = Object.values(dados);

  if (campos.length === 0) {
    throw new Error("Nenhum campo compatível encontrado na tabela usuarios.");
  }

  const placeholders = campos.map((_, index) => `$${index + 1}`).join(", ");

  await prisma.$executeRawUnsafe(
    `INSERT INTO public.usuarios (${campos.join(", ")}) VALUES (${placeholders})`,
    ...valores,
  );

  return dados.id ? String(dados.id) : null;
}

async function atualizarUsuario({
  id,
  dados,
}: {
  id: string;
  dados: Record<string, string | number | Date | null>;
}) {
  const dadosAtualizacao = { ...dados };

  delete dadosAtualizacao.id;
  delete dadosAtualizacao.created_at;

  const campos = Object.keys(dadosAtualizacao);
  const valores = Object.values(dadosAtualizacao);

  if (campos.length === 0) {
    return;
  }

  const setSql = campos
    .map((campo, index) => `${campo} = $${index + 1}`)
    .join(", ");

  await prisma.$executeRawUnsafe(
    `UPDATE public.usuarios SET ${setSql} WHERE id = $${campos.length + 1}`,
    ...valores,
    id,
  );
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    rota: "/api/ranking/cadastro",
    metodo: "POST",
    mensagem: "Rota de cadastro do Ranking do Bem ativa.",
  });
}

export async function POST(request: NextRequest) {
  try {
    const payload = (await request.json()) as CadastroRankingPayload;

    const perfil = normalizarPerfil(payload.perfil);
    const email = texto(payload.email).toLowerCase();
    const telefone = texto(payload.telefone);
    const cidade = texto(payload.cidade);
    const cpf = limparNumero(texto(payload.cpf));
    const cnpj = limparNumero(texto(payload.cnpj));

    if (!email || !validarEmail(email)) {
      return respostaErro("Informe um e-mail válido.");
    }

    if (!telefone || !validarTelefone(telefone)) {
      return respostaErro("Informe um telefone válido com DDD.");
    }

    if (!cidade) {
      return respostaErro("Informe a cidade.");
    }

    if (perfil === "pessoa-fisica") {
      if (!texto(payload.nome)) {
        return respostaErro("Informe o nome completo.");
      }

      if (cpf.length !== 11) {
        return respostaErro("Informe um CPF válido.");
      }
    }

    if (perfil === "empresa") {
      if (!texto(payload.nomeEmpresa)) {
        return respostaErro("Informe o nome da empresa.");
      }

      if (cnpj.length !== 14) {
        return respostaErro("Informe um CNPJ válido.");
      }

      if (!texto(payload.responsavelEmpresa || payload.responsavel)) {
        return respostaErro("Informe o nome do responsável.");
      }
    }

    const colunas = await obterColunasUsuarios();

    if (colunas.size === 0) {
      return respostaErro(
        "A tabela usuarios não foi encontrada no banco de dados.",
        500,
      );
    }

    const { dadosPermitidos, nomeFinal, tipoFinal } = montarDadosPermitidos({
      colunas,
      payload,
      perfil,
    });

    const usuarioExistente = await buscarUsuarioExistente({
      colunas,
      perfil,
      cpf,
      cnpj,
      email,
    });

    let usuarioId: string | null = null;

    if (usuarioExistente?.id) {
      usuarioId = usuarioExistente.id;

      await atualizarUsuario({
        id: usuarioExistente.id,
        dados: dadosPermitidos,
      });
    } else {
      usuarioId = await inserirUsuario(dadosPermitidos);
    }

    return NextResponse.json({
      ok: true,
      mensagem: "Parabéns! Agora você faz parte do Ecossistema Hot Dogueres.",
      participante: {
        id: usuarioId,
        nome: nomeFinal,
        tipo: tipoFinal,
        perfil,
        cidade,
        pontos: 0,
        destaque:
          perfil === "empresa"
            ? "Empresa cadastrada no Ranking do Bem"
            : "Cadastro realizado no Ranking do Bem",
      },
    });
  } catch (erro) {
    console.error("Erro ao cadastrar participante no Ranking do Bem:", erro);

    return respostaErro(
      "Não foi possível finalizar o cadastro no Ranking do Bem.",
      500,
    );
  }
}
