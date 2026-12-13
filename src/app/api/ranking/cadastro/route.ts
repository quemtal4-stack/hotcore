import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type PerfilRanking = "pessoa-fisica" | "empresa";

type CadastroRankingPayload = {
  perfil?: PerfilRanking;
  tipo?: PerfilRanking | string;
  origem?: string;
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
  is_nullable: "YES" | "NO";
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

function validarCpf(cpf: string) {
  const numeros = limparNumero(cpf);

  if (numeros.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(numeros)) return false;

  let soma = 0;

  for (let i = 0; i < 9; i++) {
    soma += Number(numeros[i]) * (10 - i);
  }

  let primeiroDigito = 11 - (soma % 11);
  if (primeiroDigito >= 10) primeiroDigito = 0;

  if (primeiroDigito !== Number(numeros[9])) return false;

  soma = 0;

  for (let i = 0; i < 10; i++) {
    soma += Number(numeros[i]) * (11 - i);
  }

  let segundoDigito = 11 - (soma % 11);
  if (segundoDigito >= 10) segundoDigito = 0;

  return segundoDigito === Number(numeros[10]);
}

function validarCnpj(cnpj: string) {
  const numeros = limparNumero(cnpj);

  if (numeros.length !== 14) return false;
  if (/^(\d)\1{13}$/.test(numeros)) return false;

  const calcularDigito = (base: string, pesos: number[]) => {
    const soma = base
      .split("")
      .reduce((total, numero, index) => total + Number(numero) * pesos[index], 0);

    const resto = soma % 11;

    return resto < 2 ? 0 : 11 - resto;
  };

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

function normalizarPerfil(perfil: unknown, tipo: unknown): PerfilRanking {
  const valor = String(perfil || tipo || "")
    .trim()
    .toLowerCase();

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

function quoteIdent(campo: string) {
  return `"${campo.replace(/"/g, '""')}"`;
}

async function obterEstruturaUsuarios() {
  const colunasBanco = (await prisma.$queryRaw`
    SELECT column_name, is_nullable
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'usuarios'
  `) as ColunaBanco[];

  const colunas = new Set(colunasBanco.map((coluna) => coluna.column_name));
  const nullable = new Map<string, boolean>();

  for (const coluna of colunasBanco) {
    nullable.set(coluna.column_name, coluna.is_nullable === "YES");
  }

  return {
    colunas,
    nullable,
  };
}

function montarDadosPermitidos({
  colunas,
  nullable,
  payload,
  perfil,
  cpf,
  cnpj,
}: {
  colunas: Set<string>;
  nullable: Map<string, boolean>;
  payload: CadastroRankingPayload;
  perfil: PerfilRanking;
  cpf: string;
  cnpj: string;
}) {
  const nomePessoa = texto(payload.nome);
  const nomeEmpresa =
    texto(payload.nomeEmpresa) || (perfil === "empresa" ? texto(payload.nome) : "");

  const responsavel =
    texto(payload.responsavelEmpresa) ||
    texto(payload.responsavel) ||
    (perfil === "empresa" ? texto(payload.nome) : "");

  const nomeFinal = perfil === "empresa" ? nomeEmpresa : nomePessoa;
  const tipoFinal = perfil === "empresa" ? "Empresa" : "Pessoa física";

  const cpfObrigatorio = colunas.has("cpf") && nullable.get("cpf") === false;
  const temColunaCnpj = colunas.has("cnpj");

  const cpfParaBanco =
    perfil === "pessoa-fisica"
      ? cpf
      : cpfObrigatorio || !temColunaCnpj
        ? cnpj
        : null;

  const dadosBase: Record<string, string | number | Date | null> = {
    id: crypto.randomUUID(),
    nome: nomeFinal,
    email: texto(payload.email).toLowerCase(),
    telefone: texto(payload.telefone),
    whatsapp: texto(payload.telefone),
    cpf: cpfParaBanco,
    cnpj: perfil === "empresa" ? cnpj : null,
    documento: perfil === "empresa" ? cnpj : cpf,
    cidade: texto(payload.cidade),
    tipo: tipoFinal,
    perfil,
    origem: texto(payload.origem) || "ranking-do-bem",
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

  if (perfil === "empresa" && colunas.has("cpf") && cnpj) {
    const encontrados = (await prisma.$queryRawUnsafe(
      "SELECT id FROM public.usuarios WHERE cpf = $1 LIMIT 1",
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

  const camposSql = campos.map(quoteIdent).join(", ");
  const placeholders = campos.map((_, index) => `$${index + 1}`).join(", ");

  await prisma.$executeRawUnsafe(
    `INSERT INTO public.usuarios (${camposSql}) VALUES (${placeholders})`,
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
    .map((campo, index) => `${quoteIdent(campo)} = $${index + 1}`)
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

    const perfil = normalizarPerfil(payload.perfil, payload.tipo);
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

      if (!validarCpf(cpf)) {
        return respostaErro("Informe um CPF válido.");
      }
    }

    if (perfil === "empresa") {
      const nomeEmpresa = texto(payload.nomeEmpresa) || texto(payload.nome);
      const responsavel = texto(payload.responsavelEmpresa || payload.responsavel);

      if (!nomeEmpresa) {
        return respostaErro("Informe o nome da empresa.");
      }

      if (!validarCnpj(cnpj)) {
        return respostaErro("Informe um CNPJ válido.");
      }

      if (!responsavel) {
        return respostaErro("Informe o nome do responsável.");
      }
    }

    const { colunas, nullable } = await obterEstruturaUsuarios();

    if (colunas.size === 0) {
      return respostaErro(
        "A tabela usuarios não foi encontrada no banco de dados.",
        500,
      );
    }

    const { dadosPermitidos, nomeFinal, tipoFinal } = montarDadosPermitidos({
      colunas,
      nullable,
      payload,
      perfil,
      cpf,
      cnpj,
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
