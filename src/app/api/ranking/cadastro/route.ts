import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type PerfilRanking = "pessoa-fisica" | "empresa";

type SegmentoEmpresa = "geral" | "alimentacao" | "racao" | "permuta" | "aluguel";

type TipoRanking = "pessoa-fisica" | `empresa-${SegmentoEmpresa}`;

type CadastroRankingBody = {
  origem?: string;
  perfil?: string;
  tipo?: string;
  segmento?: string;

  nome?: string;
  nomeCompleto?: string;
  nomePublico?: string;

  cpf?: string;

  nomeEmpresa?: string;
  empresa?: string;
  cnpj?: string;
  responsavel?: string;
  responsavelEmpresa?: string;

  email?: string;
  telefone?: string;
  whatsapp?: string;
  cidade?: string;

  autorizacaoRanking?: boolean;
  autorizaRanking?: boolean;
  autorizadoRanking?: boolean;

  autorizaUsoNomeImagem?: boolean;
  autorizacaoImagemNome?: boolean;
  autorizaExibicaoPublica?: boolean;

  textoAutorizacao?: string;
  dataAutorizacao?: string;
  dataAutorizacaoRanking?: string;
  origemAutorizacao?: string;
};

type ColunaBanco = {
  column_name: string;
  is_nullable: string;
  column_default: string | null;
  data_type: string;
};

function limparNumero(valor: unknown) {
  return String(valor || "").replace(/\D/g, "");
}

function limparTexto(valor: unknown) {
  return String(valor || "").trim();
}

function normalizarTexto(valor: unknown) {
  return String(valor || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/_/g, "-")
    .trim();
}

function normalizarPerfil(valor: unknown): PerfilRanking {
  const perfil = normalizarTexto(valor);

  if (
    perfil === "empresa" ||
    perfil === "pj" ||
    perfil === "pessoa-juridica" ||
    perfil.startsWith("empresa")
  ) {
    return "empresa";
  }

  return "pessoa-fisica";
}

function normalizarSegmento(valor: unknown): SegmentoEmpresa {
  const segmento = normalizarTexto(valor);

  if (segmento.includes("aliment")) {
    return "alimentacao";
  }

  if (segmento.includes("racao") || segmento.includes("pet")) {
    return "racao";
  }

  if (segmento.includes("permut")) {
    return "permuta";
  }

  if (segmento.includes("aluguel") || segmento.includes("alugueis")) {
    return "aluguel";
  }

  return "geral";
}

function montarTipoRanking(
  perfil: PerfilRanking,
  segmento: SegmentoEmpresa,
): TipoRanking {
  if (perfil === "pessoa-fisica") {
    return "pessoa-fisica";
  }

  return `empresa-${segmento}`;
}

function validarEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function json(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, { status });
}

function valorBooleano(valor: unknown) {
  return valor === true || valor === "true" || valor === "1" || valor === 1;
}

function identificadorSeguro(nome: string) {
  return `"${nome.replace(/"/g, '""')}"`;
}

async function obterColunasUsuarios() {
  const colunas = await prisma.$queryRaw<ColunaBanco[]>`
    SELECT
      column_name,
      is_nullable,
      column_default,
      data_type
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'usuarios'
  `;

  return colunas;
}

function montarDadosParaUsuarios({
  body,
  perfil,
  tipoRanking,
  segmento,
}: {
  body: CadastroRankingBody;
  perfil: PerfilRanking;
  tipoRanking: TipoRanking;
  segmento: SegmentoEmpresa | null;
}) {
  const agora = new Date();

  const email = limparTexto(body.email).toLowerCase();
  const telefone = limparNumero(body.telefone || body.whatsapp);
  const cidade = limparTexto(body.cidade);

  // Usa NULL para cpf/cnpj quando nao aplicavel, evitando conflito de unique com string vazia
  const cpf = perfil === "pessoa-fisica" ? limparNumero(body.cpf) : null;
  const cnpj = perfil === "empresa" ? limparNumero(body.cnpj) : null;

  const nomePessoa =
    limparTexto(body.nomeCompleto) ||
    limparTexto(body.nome) ||
    limparTexto(body.nomePublico);

  const nomeEmpresa =
    limparTexto(body.nomeEmpresa) ||
    limparTexto(body.empresa) ||
    limparTexto(body.nomePublico);

  const responsavelEmpresa =
    limparTexto(body.responsavelEmpresa) ||
    limparTexto(body.responsavel) ||
    limparTexto(body.nome);

  const nomePublico = perfil === "empresa" ? nomeEmpresa : nomePessoa;

  const responsavel =
    perfil === "empresa" ? responsavelEmpresa || nomeEmpresa : nomePessoa;

  const autorizacao =
    valorBooleano(body.autorizacaoRanking) ||
    valorBooleano(body.autorizaRanking) ||
    valorBooleano(body.autorizadoRanking) ||
    valorBooleano(body.autorizaUsoNomeImagem) ||
    valorBooleano(body.autorizacaoImagemNome) ||
    valorBooleano(body.autorizaExibicaoPublica);

  const dataAutorizacao =
    limparTexto(body.dataAutorizacaoRanking) ||
    limparTexto(body.dataAutorizacao) ||
    agora.toISOString();

  const textoAutorizacaoPadrao =
    limparTexto(body.textoAutorizacao) ||
    "Autorizacao concedida para participacao no Ranking do Bem e exibicao publica de nome, empresa quando aplicavel, cidade, imagem, identificacao publica e posicao no ranking.";

  const dados: Record<string, unknown> = {
    nome: nomePublico,
    nome_completo: responsavel,
    nome_publico: nomePublico,

    email,
    telefone,
    whatsapp: telefone,

    cpf,
    cnpj,

    cidade,

    tipo: tipoRanking,
    perfil,
    categoria: tipoRanking,
    tipo_usuario: tipoRanking,

    nome_empresa: nomeEmpresa,
    nomeEmpresa,
    empresa: nomeEmpresa,

    responsavel,
    responsavel_empresa: responsavelEmpresa,
    responsavelEmpresa,

    origem: "ranking-do-bem",
    status: "ativo",
    ativo: true,

    autorizacao_ranking: autorizacao,
    autorizacaoRanking: autorizacao,
    autoriza_ranking: autorizacao,
    autorizaRanking: autorizacao,
    autorizado_ranking: autorizacao,
    autorizadoRanking: autorizacao,

    autoriza_uso_nome_imagem: autorizacao,
    autorizaUsoNomeImagem: autorizacao,
    autorizacao_imagem_nome: autorizacao,
    autorizacaoImagemNome: autorizacao,
    autoriza_exibicao_publica: autorizacao,
    autorizaExibicaoPublica: autorizacao,

    texto_autorizacao: textoAutorizacaoPadrao,
    textoAutorizacao: textoAutorizacaoPadrao,

    data_autorizacao: dataAutorizacao,
    dataAutorizacao,
    data_autorizacao_ranking: dataAutorizacao,
    dataAutorizacaoRanking: dataAutorizacao,

    origem_autorizacao:
      limparTexto(body.origemAutorizacao) || "cadastro-ranking-do-bem",
    origemAutorizacao:
      limparTexto(body.origemAutorizacao) || "cadastro-ranking-do-bem",

    created_at: agora,
    updated_at: agora,
    criado_em: agora,
    atualizado_em: agora,
  };

  if (segmento) {
    dados.segmento = segmento;
  }

  return dados;
}

function filtrarDadosPorColunas(
  dados: Record<string, unknown>,
  colunas: ColunaBanco[],
) {
  const mapaColunas = new Map(
    colunas.map((coluna) => [coluna.column_name, coluna]),
  );

  const resultado: Record<string, unknown> = {};

  for (const [chave, valor] of Object.entries(dados)) {
    const coluna = mapaColunas.get(chave);

    if (!coluna) {
      continue;
    }

    if (valor === undefined) {
      continue;
    }

    // Converte strings vazias para NULL quando a coluna aceita nulo,
    // exceto datas que ja sao tratadas abaixo
    if (valor === "" && coluna.is_nullable === "YES") {
      resultado[chave] = null;
      continue;
    }

    if (
      typeof valor === "string" &&
      (coluna.data_type === "timestamp with time zone" ||
        coluna.data_type === "timestamp without time zone" ||
        coluna.data_type === "date")
    ) {
      const data = new Date(valor);

      if (!Number.isNaN(data.getTime())) {
        resultado[chave] = data.toISOString();
      }

      continue;
    }

    resultado[chave] = valor;
  }

  return resultado;
}

async function buscarUsuarioExistente({
  colunas,
  dados,
}: {
  colunas: ColunaBanco[];
  dados: Record<string, unknown>;
}) {
  const nomesColunas = new Set(colunas.map((coluna) => coluna.column_name));

  const filtros: string[] = [];
  const valores: unknown[] = [];

  function adicionarFiltro(coluna: string, valor: unknown) {
    if (!nomesColunas.has(coluna)) {
      return;
    }

    const valorLimpo =
      typeof valor === "string" ? limparTexto(valor) : limparTexto(String(valor));

    if (!valorLimpo) {
      return;
    }

    valores.push(valorLimpo);

    if (coluna === "email") {
      // Busca case-insensitive para e-mail
      filtros.push(`LOWER(${identificadorSeguro(coluna)}) = LOWER($${valores.length})`);
      return;
    }

    filtros.push(`${identificadorSeguro(coluna)} = $${valores.length}`);
  }

  adicionarFiltro("cpf", dados.cpf);
  adicionarFiltro("cnpj", dados.cnpj);
  adicionarFiltro("email", dados.email);

  if (filtros.length === 0) {
    return null;
  }

  const sql = `
    SELECT id
    FROM public.usuarios
    WHERE ${filtros.join(" OR ")}
    LIMIT 1
  `;

  console.log("[API ranking/cadastro] SQL busca existente:", sql);
  console.log("[API ranking/cadastro] Valores busca:", valores);

  const resultado = await prisma.$queryRawUnsafe<{ id: string }[]>(
    sql,
    ...valores,
  );

  console.log("[API ranking/cadastro] Usuario existente:", resultado[0] || null);

  return resultado[0] || null;
}

async function atualizarUsuario({
  id,
  dados,
}: {
  id: string;
  dados: Record<string, unknown>;
}) {
  const entradas = Object.entries(dados).filter(([coluna]) => coluna !== "id");

  if (entradas.length === 0) {
    return;
  }

  const sets = entradas.map(
    ([coluna], index) => `${identificadorSeguro(coluna)} = $${index + 1}`,
  );

  const valores = entradas.map(([, valor]) => valor);

  const sql = `
    UPDATE public.usuarios
    SET ${sets.join(", ")}
    WHERE id = $${valores.length + 1}
  `;

  console.log("[API ranking/cadastro] SQL UPDATE:", sql);
  console.log("[API ranking/cadastro] Valores UPDATE:", [...valores, id]);

  await prisma.$executeRawUnsafe(sql, ...valores, id);
}

async function inserirUsuario(dados: Record<string, unknown>) {
  const entradas = Object.entries(dados).filter(([coluna]) => coluna !== "id");

  const colunas = entradas.map(([coluna]) => identificadorSeguro(coluna));
  const valores = entradas.map(([, valor]) => valor);
  const placeholders = entradas.map((_, index) => `$${index + 1}`);

  const sql = `
    INSERT INTO public.usuarios (${colunas.join(", ")})
    VALUES (${placeholders.join(", ")})
  `;

  console.log("[API ranking/cadastro] SQL INSERT:", sql);
  console.log("[API ranking/cadastro] Valores INSERT:", valores);

  await prisma.$executeRawUnsafe(sql, ...valores);
}

export async function GET() {
  return json(200, {
    ok: true,
    rota: "/api/ranking/cadastro",
    metodo: "GET",
    mensagem: "API de cadastro do Ranking do Bem ativa.",
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as CadastroRankingBody;

    console.log("[API ranking/cadastro] Payload recebido:", JSON.stringify(body, null, 2));

    const perfil = normalizarPerfil(body.perfil || body.tipo);
    const segmentoRaw = perfil === "empresa" ? body.segmento || body.tipo : null;
    const segmento = segmentoRaw ? normalizarSegmento(segmentoRaw) : null;
    const tipoRanking = montarTipoRanking(perfil, segmento || "geral");

    console.log("[API ranking/cadastro] Perfil:", perfil, "Segmento:", segmento, "Tipo:", tipoRanking);

    const dadosBase = montarDadosParaUsuarios({
      body,
      perfil,
      tipoRanking,
      segmento,
    });

    const nome = limparTexto(dadosBase.nome);
    const email = limparTexto(dadosBase.email);
    const telefone = limparNumero(dadosBase.telefone);

    if (!nome || nome.length < 2) {
      return json(400, {
        ok: false,
        erro: "Informe o nome para o cadastro no Ranking do Bem.",
      });
    }

    if (!validarEmail(email)) {
      return json(400, {
        ok: false,
        erro: "Informe um e-mail valido.",
      });
    }

    if (telefone.length < 10) {
      return json(400, {
        ok: false,
        erro: "Informe um telefone/WhatsApp valido com DDD.",
      });
    }

    if (perfil === "pessoa-fisica") {
      const cpf = limparNumero(dadosBase.cpf);

      if (cpf.length !== 11) {
        return json(400, {
          ok: false,
          erro: "Informe um CPF valido.",
        });
      }
    }

    if (perfil === "empresa") {
      const cnpj = limparNumero(dadosBase.cnpj);

      if (cnpj.length !== 14) {
        return json(400, {
          ok: false,
          erro: "Informe um CNPJ valido.",
        });
      }
    }

    const autorizado =
      valorBooleano(dadosBase.autorizacao_ranking) ||
      valorBooleano(dadosBase.autoriza_uso_nome_imagem);

    if (!autorizado) {
      return json(400, {
        ok: false,
        erro: "E necessario autorizar a participacao no Ranking do Bem.",
      });
    }

    const colunas = await obterColunasUsuarios();

    console.log("[API ranking/cadastro] Colunas encontradas na tabela usuarios:", colunas.length);

    if (colunas.length === 0) {
      return json(500, {
        ok: false,
        erro:
          "A tabela public.usuarios nao foi encontrada no banco. Verifique o schema do Supabase/Prisma.",
      });
    }

    const dados = filtrarDadosPorColunas(dadosBase, colunas);

    console.log("[API ranking/cadastro] Dados filtrados para o banco:", Object.keys(dados));

    if (Object.keys(dados).length === 0) {
      return json(500, {
        ok: false,
        erro:
          "Nenhuma coluna compativel foi encontrada para salvar o cadastro na tabela usuarios.",
      });
    }

    const usuarioExistente = await buscarUsuarioExistente({
      colunas,
      dados,
    });

    if (usuarioExistente?.id) {
      console.log("[API ranking/cadastro] Atualizando usuario:", usuarioExistente.id);

      await atualizarUsuario({
        id: usuarioExistente.id,
        dados,
      });

      return json(200, {
        ok: true,
        atualizado: true,
        id: usuarioExistente.id,
        tipo: tipoRanking,
        mensagem: "Cadastro atualizado com sucesso no Ranking do Bem.",
      });
    }

    console.log("[API ranking/cadastro] Inserindo novo usuario...");

    await inserirUsuario(dados);

    return json(201, {
      ok: true,
      criado: true,
      tipo: tipoRanking,
      mensagem: "Cadastro realizado com sucesso no Ranking do Bem.",
    });
  } catch (error) {
    console.error("[API ranking/cadastro] Erro:", error);

    const mensagem =
      error instanceof Error
        ? error.message
        : "Erro desconhecido ao cadastrar no Ranking do Bem.";

    const erroOriginal = String(error);

    // Tratamento especifico para violacao de constraint unica
    if (
      erroOriginal.includes("Unique constraint") ||
      erroOriginal.includes("unique constraint") ||
      erroOriginal.includes("duplicate key")
    ) {
      return json(409, {
        ok: false,
        erro: "E-mail, telefone, CPF ou CNPJ ja cadastrado por outro participante.",
        detalhe: mensagem,
      });
    }

    return json(500, {
      ok: false,
      erro: "Nao foi possivel finalizar o cadastro no Ranking do Bem.",
      detalhe: mensagem,
    });
  }
}
