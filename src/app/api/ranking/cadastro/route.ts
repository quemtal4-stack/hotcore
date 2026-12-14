import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type PerfilRanking = "pessoa-fisica" | "empresa";

type CadastroRankingPayload = {
  perfil?: PerfilRanking | string;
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
  autorizaUsoNomeImagem?: boolean;
  autorizacaoImagemNome?: boolean;
  dataAutorizacao?: string;
  textoAutorizacao?: string;
  origemAutorizacao?: string;
};

type ColunaBanco = {
  column_name: string;
  is_nullable: "YES" | "NO";
  data_type?: string;
};

type EstruturaTabela = {
  existe: boolean;
  colunas: Set<string>;
  nullable: Map<string, boolean>;
};

type UsuarioExistente = {
  id: string;
};

type ValorBanco = string | number | boolean | Date | null;

const TEXTO_AUTORIZACAO_PADRAO_PESSOA_FISICA =
  "Autorizo a Hot Dogueres a utilizar meu nome, imagem, voz e registros de participação em divulgações oficiais, eventos, campanhas, Ranking do Bem, premiações, certificados, materiais institucionais, redes sociais e páginas do ecossistema, sem custo adicional e respeitando o contexto das ações.";

const TEXTO_AUTORIZACAO_PADRAO_EMPRESA =
  "Declaro representar a empresa informada e autorizo a Hot Dogueres a utilizar o nome empresarial, marca, imagem do responsável e registros de participação em divulgações oficiais, eventos, campanhas, Ranking do Bem, premiações, certificados, troféus, materiais institucionais, redes sociais e páginas do ecossistema, sem custo adicional e respeitando o contexto das ações.";

function limparNumero(valor: unknown) {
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
      .reduce(
        (total, numero, index) => total + Number(numero) * pesos[index],
        0,
      );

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

  if (
    valor === "empresa" ||
    valor === "pj" ||
    valor === "pessoa-juridica" ||
    valor === "pessoa jurídica" ||
    valor.includes("empresa")
  ) {
    return "empresa";
  }

  return "pessoa-fisica";
}

function respostaErro(mensagem: string, status = 400, detalhe?: unknown) {
  const resposta: {
    ok: false;
    erro: string;
    detalhe?: unknown;
  } = {
    ok: false,
    erro: mensagem,
  };

  if (process.env.NODE_ENV !== "production" && detalhe) {
    resposta.detalhe = detalhe;
  }

  return NextResponse.json(resposta, { status });
}

function quoteIdent(campo: string) {
  return `"${campo.replace(/"/g, '""')}"`;
}

async function obterEstruturaTabela(nomeTabela: string): Promise<EstruturaTabela> {
  const colunasBanco = (await prisma.$queryRaw`
    SELECT column_name, is_nullable, data_type
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = ${nomeTabela}
    ORDER BY ordinal_position
  `) as ColunaBanco[];

  const colunas = new Set(colunasBanco.map((coluna) => coluna.column_name));
  const nullable = new Map<string, boolean>();

  for (const coluna of colunasBanco) {
    nullable.set(coluna.column_name, coluna.is_nullable === "YES");
  }

  return {
    existe: colunasBanco.length > 0,
    colunas,
    nullable,
  };
}

function filtrarCamposExistentes({
  colunas,
  dados,
}: {
  colunas: Set<string>;
  dados: Record<string, ValorBanco>;
}) {
  const dadosPermitidos: Record<string, ValorBanco> = {};

  for (const [campo, valor] of Object.entries(dados)) {
    if (colunas.has(campo)) {
      dadosPermitidos[campo] = valor;
    }
  }

  return dadosPermitidos;
}

function criarPlaceholder(campo: string, index: number) {
  if (campo === "metadata") {
    return `$${index + 1}::jsonb`;
  }

  return `$${index + 1}`;
}

async function inserirRegistro({
  tabela,
  dados,
}: {
  tabela: string;
  dados: Record<string, ValorBanco>;
}) {
  const campos = Object.keys(dados);
  const valores = Object.values(dados);

  if (campos.length === 0) {
    throw new Error(`Nenhum campo compatível encontrado para inserir em ${tabela}.`);
  }

  const camposSql = campos.map(quoteIdent).join(", ");
  const placeholders = campos
    .map((campo, index) => criarPlaceholder(campo, index))
    .join(", ");

  await prisma.$executeRawUnsafe(
    `INSERT INTO public.${quoteIdent(tabela)} (${camposSql}) VALUES (${placeholders})`,
    ...valores,
  );
}

async function atualizarRegistro({
  tabela,
  id,
  dados,
}: {
  tabela: string;
  id: string;
  dados: Record<string, ValorBanco>;
}) {
  const dadosAtualizacao = { ...dados };

  delete dadosAtualizacao.id;
  delete dadosAtualizacao.created_at;

  const campos = Object.keys(dadosAtualizacao);
  const valores = Object.values(dadosAtualizacao);

  if (campos.length === 0) return;

  const setSql = campos
    .map((campo, index) => `${quoteIdent(campo)} = ${criarPlaceholder(campo, index)}`)
    .join(", ");

  await prisma.$executeRawUnsafe(
    `UPDATE public.${quoteIdent(tabela)} SET ${setSql} WHERE id = $${
      campos.length + 1
    }`,
    ...valores,
    id,
  );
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

    if (encontrados[0]?.id) return encontrados[0];
  }

  if (perfil === "empresa" && colunas.has("cnpj") && cnpj) {
    const encontrados = (await prisma.$queryRawUnsafe(
      "SELECT id FROM public.usuarios WHERE cnpj = $1 LIMIT 1",
      cnpj,
    )) as UsuarioExistente[];

    if (encontrados[0]?.id) return encontrados[0];
  }

  if (perfil === "empresa" && colunas.has("cpf") && cnpj) {
    const encontrados = (await prisma.$queryRawUnsafe(
      "SELECT id FROM public.usuarios WHERE cpf = $1 LIMIT 1",
      cnpj,
    )) as UsuarioExistente[];

    if (encontrados[0]?.id) return encontrados[0];
  }

  if (colunas.has("email") && email) {
    const encontrados = (await prisma.$queryRawUnsafe(
      "SELECT id FROM public.usuarios WHERE LOWER(email) = LOWER($1) LIMIT 1",
      email,
    )) as UsuarioExistente[];

    if (encontrados[0]?.id) return encontrados[0];
  }

  return null;
}

async function cadastroRankingJaRegistrado({
  estruturaPontuacoes,
  documento,
  email,
}: {
  estruturaPontuacoes: EstruturaTabela;
  documento: string;
  email: string;
}) {
  if (!estruturaPontuacoes.existe) return false;

  const condicoes: string[] = [];
  const valores: string[] = [];

  if (estruturaPontuacoes.colunas.has("participante_documento") && documento) {
    valores.push(documento);
    condicoes.push(`participante_documento = $${valores.length}`);
  }

  if (estruturaPontuacoes.colunas.has("participante_email") && email) {
    valores.push(email);
    condicoes.push(`LOWER(participante_email) = LOWER($${valores.length})`);
  }

  if (condicoes.length === 0) return false;

  const filtroTipoAcao = estruturaPontuacoes.colunas.has("tipo_acao")
    ? "tipo_acao = 'cadastro-ranking' AND"
    : "";

  const encontrados = (await prisma.$queryRawUnsafe(
    `
      SELECT id
      FROM public.ranking_pontuacoes
      WHERE ${filtroTipoAcao}
        (${condicoes.join(" OR ")})
      LIMIT 1
    `,
    ...valores,
  )) as { id: string }[];

  return Boolean(encontrados[0]?.id);
}

function obterDadosAutorizacao({
  payload,
  perfil,
}: {
  payload: CadastroRankingPayload;
  perfil: PerfilRanking;
}) {
  const autoriza =
    payload.autorizaUsoNomeImagem === true ||
    payload.autorizacaoImagemNome === true;

  const dataInformada = texto(payload.dataAutorizacao);
  const dataAutorizacao = dataInformada ? new Date(dataInformada) : new Date();

  const dataValida = Number.isNaN(dataAutorizacao.getTime())
    ? new Date()
    : dataAutorizacao;

  const textoAutorizacao =
    texto(payload.textoAutorizacao) ||
    (perfil === "empresa"
      ? TEXTO_AUTORIZACAO_PADRAO_EMPRESA
      : TEXTO_AUTORIZACAO_PADRAO_PESSOA_FISICA);

  return {
    autoriza,
    textoAutorizacao,
    dataAutorizacao: dataValida,
    origemAutorizacao:
      texto(payload.origemAutorizacao) || "formulario-ranking-do-bem",
  };
}

function montarDadosUsuario({
  colunas,
  nullable,
  payload,
  perfil,
  cpf,
  cnpj,
  email,
  telefone,
}: {
  colunas: Set<string>;
  nullable: Map<string, boolean>;
  payload: CadastroRankingPayload;
  perfil: PerfilRanking;
  cpf: string;
  cnpj: string;
  email: string;
  telefone: string;
}) {
  const nomePessoa = texto(payload.nome);
  const nomeEmpresa =
    texto(payload.nomeEmpresa) || (perfil === "empresa" ? texto(payload.nome) : "");

  const responsavel =
    texto(payload.responsavelEmpresa) ||
    texto(payload.responsavel) ||
    (perfil === "empresa" ? texto(payload.nome) : "");

  const nomeFinal = perfil === "empresa" ? nomeEmpresa : nomePessoa;
  const tipoFinal = perfil === "empresa" ? "empresa" : "pessoa-fisica";
  const documento = perfil === "empresa" ? cnpj : cpf;

  const cpfObrigatorio = colunas.has("cpf") && nullable.get("cpf") === false;
  const temColunaCnpj = colunas.has("cnpj");

  const cpfParaBanco =
    perfil === "pessoa-fisica"
      ? cpf
      : cpfObrigatorio || !temColunaCnpj
        ? cnpj
        : null;

  const agora = new Date();
  const autorizacao = obterDadosAutorizacao({ payload, perfil });

  const dadosBase: Record<string, ValorBanco> = {
    id: randomUUID(),
    nome: nomeFinal,
    email,
    telefone,
    whatsapp: telefone,
    cpf: cpfParaBanco,
    cnpj: perfil === "empresa" ? cnpj : null,
    documento,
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
    autoriza_uso_nome_imagem: autorizacao.autoriza,
    autorizacao_imagem_nome: autorizacao.autoriza,
    texto_autorizacao: autorizacao.textoAutorizacao,
    data_autorizacao: autorizacao.dataAutorizacao,
    origem_autorizacao: autorizacao.origemAutorizacao,
    created_at: agora,
    atualizado_em: agora,
    updated_at: agora,
  };

  return {
    dadosPermitidos: filtrarCamposExistentes({
      colunas,
      dados: dadosBase,
    }),
    nomeFinal,
    tipoFinal,
    documento,
    responsavel,
    autorizacao,
  };
}

function montarDadosAtualizacaoUsuario({
  colunas,
  payload,
  perfil,
  nomeFinal,
  tipoFinal,
  email,
  telefone,
  cidade,
}: {
  colunas: Set<string>;
  payload: CadastroRankingPayload;
  perfil: PerfilRanking;
  nomeFinal: string;
  tipoFinal: string;
  email: string;
  telefone: string;
  cidade: string;
}) {
  const agora = new Date();
  const autorizacao = obterDadosAutorizacao({ payload, perfil });

  const dadosBase: Record<string, ValorBanco> = {
    nome: nomeFinal,
    email,
    telefone,
    whatsapp: telefone,
    cidade,
    tipo: tipoFinal,
    autoriza_uso_nome_imagem: autorizacao.autoriza,
    autorizacao_imagem_nome: autorizacao.autoriza,
    texto_autorizacao: autorizacao.textoAutorizacao,
    data_autorizacao: autorizacao.dataAutorizacao,
    origem_autorizacao: autorizacao.origemAutorizacao,
    updated_at: agora,
    atualizado_em: agora,
  };

  return filtrarCamposExistentes({
    colunas,
    dados: dadosBase,
  });
}

function montarDadosPontuacao({
  colunas,
  usuarioId,
  nomeFinal,
  documento,
  email,
  telefone,
  perfil,
  payload,
  responsavel,
}: {
  colunas: Set<string>;
  usuarioId: string | null;
  nomeFinal: string;
  documento: string;
  email: string;
  telefone: string;
  perfil: PerfilRanking;
  payload: CadastroRankingPayload;
  responsavel: string;
}) {
  const agora = new Date();
  const autorizacao = obterDadosAutorizacao({ payload, perfil });

  const dadosBase: Record<string, ValorBanco> = {
    id: randomUUID(),
    usuario_id: usuarioId,
    participante_nome: nomeFinal,
    participante_documento: documento,
    participante_email: email,
    participante_telefone: telefone,
    categoria: perfil,
    origem: "manual",
    tipo_acao: "cadastro-ranking",
    descricao:
      perfil === "empresa"
        ? "Cadastro inicial de empresa no Ranking do Bem"
        : "Cadastro inicial no Ranking do Bem",
    pontos: 0,
    quantidade: 1,
    multiplicador: 1,
    referencia_tabela: "usuarios",
    referencia_id: usuarioId,
    external_reference: `cadastro-ranking-${perfil}-${documento || email}`,
    payment_id: null,
    status: "aprovado",
    aprovado: true,
    validado_por: null,
    validado_em: null,
    observacao: "Cadastro realizado pelo formulário público do Ranking do Bem.",
    metadata: JSON.stringify({
      origem: "formulario-publico-ranking-do-bem",
      tipo_cadastro: perfil,
      cidade: texto(payload.cidade),
      responsavel: perfil === "empresa" ? responsavel : null,
      autorizacao: {
        autoriza_uso_nome_imagem: autorizacao.autoriza,
        texto_autorizacao: autorizacao.textoAutorizacao,
        data_autorizacao: autorizacao.dataAutorizacao.toISOString(),
        origem_autorizacao: autorizacao.origemAutorizacao,
      },
    }),
    created_at: agora,
    updated_at: agora,
  };

  return filtrarCamposExistentes({
    colunas,
    dados: dadosBase,
  });
}

async function tentarRegistrarPontuacaoCadastro({
  usuarioId,
  nomeFinal,
  documento,
  email,
  telefone,
  perfil,
  payload,
  responsavel,
}: {
  usuarioId: string | null;
  nomeFinal: string;
  documento: string;
  email: string;
  telefone: string;
  perfil: PerfilRanking;
  payload: CadastroRankingPayload;
  responsavel: string;
}) {
  try {
    const estruturaPontuacoes = await obterEstruturaTabela("ranking_pontuacoes");

    if (!estruturaPontuacoes.existe) {
      return {
        ok: false,
        aviso: "Tabela ranking_pontuacoes não encontrada. Cadastro salvo sem pontuação inicial.",
      };
    }

    const jaRegistrado = await cadastroRankingJaRegistrado({
      estruturaPontuacoes,
      documento,
      email,
    });

    if (jaRegistrado) {
      return {
        ok: true,
        aviso: "Pontuação inicial já existia para este participante.",
      };
    }

    const dadosPontuacao = montarDadosPontuacao({
      colunas: estruturaPontuacoes.colunas,
      usuarioId,
      nomeFinal,
      documento,
      email,
      telefone,
      perfil,
      payload,
      responsavel,
    });

    await inserirRegistro({
      tabela: "ranking_pontuacoes",
      dados: dadosPontuacao,
    });

    return {
      ok: true,
      aviso: null,
    };
  } catch (erro) {
    console.error("Cadastro salvo, mas houve erro ao registrar pontuação inicial:", erro);

    return {
      ok: false,
      aviso:
        "Cadastro salvo, mas a pontuação inicial não foi registrada automaticamente.",
    };
  }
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
    const telefone = limparNumero(payload.telefone);
    const cidade = texto(payload.cidade);
    const cpf = limparNumero(payload.cpf);
    const cnpj = limparNumero(payload.cnpj);
    const autorizacao = obterDadosAutorizacao({ payload, perfil });

    if (!email || !validarEmail(email)) {
      return respostaErro("Informe um e-mail válido.");
    }

    if (!telefone || !validarTelefone(telefone)) {
      return respostaErro("Informe um telefone válido com DDD.");
    }

    if (!cidade) {
      return respostaErro("Informe a cidade.");
    }

    if (!autorizacao.autoriza) {
      return respostaErro(
        "Para participar do Ranking do Bem, é necessário autorizar o uso de nome, imagem e registros de participação nas divulgações oficiais do Ecossistema Hot Dogueres.",
      );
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

    const estruturaUsuarios = await obterEstruturaTabela("usuarios");

    if (!estruturaUsuarios.existe) {
      return respostaErro(
        "A tabela usuarios não foi encontrada no banco de dados.",
        500,
      );
    }

    const {
      dadosPermitidos,
      nomeFinal,
      tipoFinal,
      documento,
      responsavel,
    } = montarDadosUsuario({
      colunas: estruturaUsuarios.colunas,
      nullable: estruturaUsuarios.nullable,
      payload,
      perfil,
      cpf,
      cnpj,
      email,
      telefone,
    });

    const usuarioExistente = await buscarUsuarioExistente({
      colunas: estruturaUsuarios.colunas,
      perfil,
      cpf,
      cnpj,
      email,
    });

    let usuarioId: string | null = null;
    let cadastroAtualizado = false;

    if (usuarioExistente?.id) {
      usuarioId = usuarioExistente.id;
      cadastroAtualizado = true;

      const dadosAtualizacao = montarDadosAtualizacaoUsuario({
        colunas: estruturaUsuarios.colunas,
        payload,
        perfil,
        nomeFinal,
        tipoFinal,
        email,
        telefone,
        cidade,
      });

      await atualizarRegistro({
        tabela: "usuarios",
        id: usuarioExistente.id,
        dados: dadosAtualizacao,
      });
    } else {
      usuarioId = String(dadosPermitidos.id || "");

      await inserirRegistro({
        tabela: "usuarios",
        dados: dadosPermitidos,
      });
    }

    const resultadoPontuacao = await tentarRegistrarPontuacaoCadastro({
      usuarioId,
      nomeFinal,
      documento,
      email,
      telefone,
      perfil,
      payload,
      responsavel,
    });

    return NextResponse.json({
      ok: true,
      mensagem: "Parabéns! Agora você faz parte do Ecossistema Hot Dogueres.",
      aviso: resultadoPontuacao.aviso,
      cadastroAtualizado,
      pontuacaoInicialRegistrada: resultadoPontuacao.ok,
      autorizacaoRegistrada: autorizacao.autoriza,
      participante: {
        id: usuarioId,
        nome: nomeFinal,
        tipo: perfil === "empresa" ? "Empresa" : "Pessoa física",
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
      erro instanceof Error ? erro.message : String(erro),
    );
  }
}
