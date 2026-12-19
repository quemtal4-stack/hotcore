import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type PerfilRanking = "pessoa-fisica" | "empresa";
type SegmentoEmpresa = "geral" | "alimentacao" | "racao" | "permuta" | "aluguel";
type TipoRanking = "pessoa-fisica" | `empresa-${SegmentoEmpresa}`;

type CadastroRankingBody = {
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
  estado?: string;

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

  if (segmento.includes("aliment")) return "alimentacao";
  if (segmento.includes("racao") || segmento.includes("pet")) return "racao";
  if (segmento.includes("permut")) return "permuta";
  if (segmento.includes("aluguel") || segmento.includes("alugueis")) return "aluguel";

  return "geral";
}

function montarTipoRanking(
  perfil: PerfilRanking,
  segmento: SegmentoEmpresa,
): TipoRanking {
  if (perfil === "pessoa-fisica") return "pessoa-fisica";
  return `empresa-${segmento}`;
}

function validarEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function valorBooleano(valor: unknown) {
  return valor === true || valor === "true" || valor === "1" || valor === 1;
}

function json(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, { status });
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

    console.log("[API ranking/cadastro] Payload:", JSON.stringify(body, null, 2));

    const perfil = normalizarPerfil(body.perfil || body.tipo);
    const segmentoRaw = perfil === "empresa" ? body.segmento || body.tipo : null;
    const segmento = segmentoRaw ? normalizarSegmento(segmentoRaw) : null;
    const tipoRanking = montarTipoRanking(perfil, segmento || "geral");

    const email = limparTexto(body.email).toLowerCase();
    const telefone = limparNumero(body.telefone || body.whatsapp);
    const cidade = limparTexto(body.cidade);
    const estado = limparTexto(body.estado) || "SE";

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

    const cpf = perfil === "pessoa-fisica" ? limparNumero(body.cpf) : null;
    const cnpj = perfil === "empresa" ? limparNumero(body.cnpj) : null;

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
      new Date().toISOString();

    const textoAutorizacao =
      limparTexto(body.textoAutorizacao) ||
      "Autorizacao concedida para participacao no Ranking do Bem e exibicao publica de nome, empresa quando aplicavel, cidade, imagem, identificacao publica e posicao no ranking.";

    // Validacoes
    if (!nomePublico || nomePublico.length < 2) {
      return json(400, {
        ok: false,
        erro: "Informe o nome para o cadastro no Ranking do Bem.",
      });
    }

    if (!validarEmail(email)) {
      return json(400, { ok: false, erro: "Informe um e-mail valido." });
    }

    if (telefone.length < 10) {
      return json(400, {
        ok: false,
        erro: "Informe um telefone/WhatsApp valido com DDD.",
      });
    }

    if (perfil === "pessoa-fisica" && (!cpf || cpf.length !== 11)) {
      return json(400, { ok: false, erro: "Informe um CPF valido." });
    }

    if (perfil === "empresa") {
      if (!nomeEmpresa || nomeEmpresa.length < 2) {
        return json(400, {
          ok: false,
          erro: "Informe o nome da empresa.",
        });
      }

      if (!cnpj || cnpj.length !== 14) {
        return json(400, { ok: false, erro: "Informe um CNPJ valido." });
      }
    }

    if (!autorizacao) {
      return json(400, {
        ok: false,
        erro: "E necessario autorizar a participacao no Ranking do Bem.",
      });
    }

    // Dados comuns para create ou update
    const dadosComuns = {
      nome: nomePublico,
      email,
      telefone,
      whatsapp: telefone,
      cpf,
      cnpj,
      cidade,
      estado,
      perfil,
      tipo: tipoRanking,
      tipo_pessoa: perfil,
      origem: "ranking-do-bem",
      origem_cadastro: "ranking-do-bem",
      status_ranking: "ativo",
      pontos: 0,

      nome_empresa: perfil === "empresa" ? nomeEmpresa : null,
      responsavel: responsavel || nomePublico,
      razao_social: perfil === "empresa" ? nomeEmpresa : null,
      nome_responsavel: responsavel || nomePublico,

      autoriza_uso_nome_imagem: autorizacao,
      autorizacao_imagem_nome: autorizacao,
      autorizou_ranking: autorizacao,
      autorizou_uso_nome: autorizacao,
      autorizou_uso_imagem: autorizacao,
      autorizacao_nome_imagem: autorizacao,

      texto_autorizacao: textoAutorizacao,
      data_autorizacao: new Date(dataAutorizacao),
      origem_autorizacao:
        limparTexto(body.origemAutorizacao) || "cadastro-ranking-do-bem",

      metadata: {
        segmento: segmento,
        tipoRanking: tipoRanking,
        perfil: perfil,
        cadastrado_via: "ranking-do-bem",
        autorizado_em: dataAutorizacao,
      },
    };

    const agora = new Date();

    // Busca por e-mail, CPF ou CNPJ para evitar duplicatas
    const filtrosWhere: Array<Record<string, unknown>> = [{ email }];

    if (cpf) {
      filtrosWhere.push({ cpf });
    }

    if (cnpj) {
      filtrosWhere.push({ cnpj });
    }

    const usuarioExistente = await prisma.usuarios.findFirst({
      where: { OR: filtrosWhere },
    });

    const usuario = usuarioExistente
      ? await prisma.usuarios.update({
          where: { id: usuarioExistente.id },
          data: {
            ...dadosComuns,
            updated_at: agora,
            atualizado_em: agora,
          },
        })
      : await prisma.usuarios.create({
          data: {
            ...dadosComuns,
            created_at: agora,
            updated_at: agora,
            atualizado_em: agora,
          },
        });

    console.log("[API ranking/cadastro] Usuario salvo:", usuario.id);

    const atualizado = Boolean(usuarioExistente);

    return json(atualizado ? 200 : 201, {
      ok: true,
      id: usuario.id,
      tipo: tipoRanking,
      atualizado,
      mensagem: atualizado
        ? "Cadastro atualizado com sucesso no Ranking do Bem."
        : "Cadastro realizado com sucesso no Ranking do Bem.",
    });
  } catch (error) {
    console.error("[API ranking/cadastro] Erro:", error);

    const mensagem =
      error instanceof Error ? error.message : "Erro desconhecido.";

    const erroOriginal = String(error);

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
