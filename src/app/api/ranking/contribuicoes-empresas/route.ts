import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type TipoRanking =
  | "cota-alimentacao"
  | "cota-racao"
  | "permuta-evento"
  | "empresa-geral";

type StatusContribuicao = "pendente" | "aprovado" | "recusado" | "cancelado";

const TIPOS_RANKING_VALIDOS: TipoRanking[] = [
  "cota-alimentacao",
  "cota-racao",
  "permuta-evento",
  "empresa-geral",
];

const STATUS_VALIDOS: StatusContribuicao[] = [
  "pendente",
  "aprovado",
  "recusado",
  "cancelado",
];

function getSupabaseAdmin() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Variáveis NEXT_PUBLIC_SUPABASE_URL ou SUPABASE_SERVICE_ROLE_KEY não configuradas."
    );
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

function jsonOk(data: unknown, status = 200) {
  return NextResponse.json(data, { status });
}

function jsonErro(message: string, status = 400, details?: unknown) {
  return NextResponse.json(
    {
      ok: false,
      error: message,
      details,
    },
    { status }
  );
}

function normalizarTexto(valor: unknown) {
  if (typeof valor !== "string") return "";
  return valor.trim();
}

function normalizarNumero(valor: unknown) {
  if (typeof valor === "number") return valor;

  if (typeof valor === "string") {
    const numero = Number(valor.replace(",", "."));
    return Number.isFinite(numero) ? numero : NaN;
  }

  return NaN;
}

function normalizarTipoRanking(valor: unknown): TipoRanking | null {
  const tipo = normalizarTexto(valor) as TipoRanking;

  if (TIPOS_RANKING_VALIDOS.includes(tipo)) {
    return tipo;
  }

  return null;
}

function normalizarStatus(valor: unknown): StatusContribuicao {
  const status = normalizarTexto(valor) as StatusContribuicao;

  if (STATUS_VALIDOS.includes(status)) {
    return status;
  }

  return "aprovado";
}

export async function GET(request: NextRequest) {
  try {
    const supabase = getSupabaseAdmin();
    const { searchParams } = new URL(request.url);

    const tipoRanking = normalizarTipoRanking(searchParams.get("tipo_ranking"));
    const status = searchParams.get("status");
    const empresaDocumento = searchParams.get("empresa_documento");
    const empresaNome = searchParams.get("empresa_nome");

    let queryContribuicoes = supabase
      .from("ranking_contribuicoes_empresas")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(300);

    if (tipoRanking) {
      queryContribuicoes = queryContribuicoes.eq("tipo_ranking", tipoRanking);
    }

    if (status && STATUS_VALIDOS.includes(status as StatusContribuicao)) {
      queryContribuicoes = queryContribuicoes.eq("status", status);
    }

    if (empresaDocumento) {
      queryContribuicoes = queryContribuicoes.eq(
        "empresa_documento",
        empresaDocumento
      );
    }

    if (empresaNome) {
      queryContribuicoes = queryContribuicoes.ilike(
        "empresa_nome",
        `%${empresaNome}%`
      );
    }

    let queryItens = supabase
      .from("ranking_itens_pontuacao")
      .select("*")
      .eq("ativo", true)
      .order("tipo_ranking", { ascending: true })
      .order("categoria_item", { ascending: true })
      .order("nome", { ascending: true });

    if (tipoRanking) {
      queryItens = queryItens.eq("tipo_ranking", tipoRanking);
    }

    let queryResumo = supabase
      .from("ranking_empresas_contribuicoes_resumo")
      .select("*")
      .order("pontos_total", { ascending: false })
      .limit(100);

    if (tipoRanking) {
      queryResumo = queryResumo.eq("tipo_ranking", tipoRanking);
    }

    const [
      { data: contribuicoes, error: erroContribuicoes },
      { data: itens, error: erroItens },
      { data: resumo, error: erroResumo },
    ] = await Promise.all([queryContribuicoes, queryItens, queryResumo]);

    if (erroContribuicoes) {
      return jsonErro(
        "Erro ao buscar contribuições das empresas.",
        500,
        erroContribuicoes.message
      );
    }

    if (erroItens) {
      return jsonErro(
        "Erro ao buscar itens de pontuação.",
        500,
        erroItens.message
      );
    }

    if (erroResumo) {
      return jsonErro(
        "Erro ao buscar resumo do ranking.",
        500,
        erroResumo.message
      );
    }

    return jsonOk({
      ok: true,
      itens: itens ?? [],
      contribuicoes: contribuicoes ?? [],
      resumo: resumo ?? [],
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erro inesperado no servidor.";

    return jsonErro(message, 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = getSupabaseAdmin();
    const body = await request.json();

    const empresaNome = normalizarTexto(body.empresa_nome);
    const empresaDocumento = normalizarTexto(body.empresa_documento);
    const tipoRanking = normalizarTipoRanking(body.tipo_ranking);
    const itemId = normalizarTexto(body.item_id);
    const quantidade = normalizarNumero(body.quantidade);
    const status = normalizarStatus(body.status);
    const dataContribuicao =
      normalizarTexto(body.data_contribuicao) ||
      new Date().toISOString().slice(0, 10);

    if (!empresaNome) {
      return jsonErro("Informe o nome da empresa.", 400);
    }

    if (!tipoRanking) {
      return jsonErro("Tipo de ranking inválido.", 400, {
        tiposPermitidos: TIPOS_RANKING_VALIDOS,
      });
    }

    if (!itemId) {
      return jsonErro("Informe o item de pontuação.", 400);
    }

    if (!Number.isFinite(quantidade) || quantidade <= 0) {
      return jsonErro("Informe uma quantidade válida maior que zero.", 400);
    }

    const { data: item, error: erroItem } = await supabase
      .from("ranking_itens_pontuacao")
      .select("id, nome, categoria_item, unidade, pontos_por_unidade, tipo_ranking, ativo")
      .eq("id", itemId)
      .single();

    if (erroItem || !item) {
      return jsonErro(
        "Item de pontuação não encontrado.",
        404,
        erroItem?.message
      );
    }

    if (!item.ativo) {
      return jsonErro("Este item de pontuação está inativo.", 400);
    }

    if (item.tipo_ranking !== tipoRanking) {
      return jsonErro(
        "O item escolhido não pertence à modalidade selecionada.",
        400,
        {
          tipoInformado: tipoRanking,
          tipoDoItem: item.tipo_ranking,
        }
      );
    }

    const payload = {
      empresa_nome: empresaNome,
      empresa_documento: empresaDocumento || null,
      tipo_ranking: tipoRanking,
      item_id: itemId,
      item_nome: item.nome,
      categoria_item: item.categoria_item,
      quantidade,
      unidade: item.unidade,
      pontos_por_unidade: item.pontos_por_unidade,
      status,
      data_contribuicao: dataContribuicao,
      observacao: normalizarTexto(body.observacao) || null,
      referencia_evento: normalizarTexto(body.referencia_evento) || null,
    };

    const { data, error } = await supabase
      .from("ranking_contribuicoes_empresas")
      .insert(payload)
      .select("*")
      .single();

    if (error) {
      return jsonErro(
        "Erro ao cadastrar contribuição da empresa.",
        500,
        error.message
      );
    }

    return jsonOk(
      {
        ok: true,
        contribuicao: data,
      },
      201
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erro inesperado no servidor.";

    return jsonErro(message, 500);
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const supabase = getSupabaseAdmin();
    const body = await request.json();

    const id = normalizarTexto(body.id);

    if (!id) {
      return jsonErro("Informe o ID da contribuição.", 400);
    }

    const updates: Record<string, unknown> = {};

    if (body.empresa_nome !== undefined) {
      const empresaNome = normalizarTexto(body.empresa_nome);

      if (!empresaNome) {
        return jsonErro("O nome da empresa não pode ficar vazio.", 400);
      }

      updates.empresa_nome = empresaNome;
    }

    if (body.empresa_documento !== undefined) {
      updates.empresa_documento =
        normalizarTexto(body.empresa_documento) || null;
    }

    if (body.quantidade !== undefined) {
      const quantidade = normalizarNumero(body.quantidade);

      if (!Number.isFinite(quantidade) || quantidade <= 0) {
        return jsonErro("Informe uma quantidade válida maior que zero.", 400);
      }

      updates.quantidade = quantidade;
    }

    if (body.status !== undefined) {
      const status = normalizarTexto(body.status);

      if (!STATUS_VALIDOS.includes(status as StatusContribuicao)) {
        return jsonErro("Status inválido.", 400, {
          statusPermitidos: STATUS_VALIDOS,
        });
      }

      updates.status = status;
    }

    if (body.data_contribuicao !== undefined) {
      updates.data_contribuicao =
        normalizarTexto(body.data_contribuicao) ||
        new Date().toISOString().slice(0, 10);
    }

    if (body.observacao !== undefined) {
      updates.observacao = normalizarTexto(body.observacao) || null;
    }

    if (body.referencia_evento !== undefined) {
      updates.referencia_evento =
        normalizarTexto(body.referencia_evento) || null;
    }

    if (body.item_id !== undefined) {
      const itemId = normalizarTexto(body.item_id);

      if (!itemId) {
        return jsonErro("Informe o item de pontuação.", 400);
      }

      const { data: item, error: erroItem } = await supabase
        .from("ranking_itens_pontuacao")
        .select("id, nome, categoria_item, unidade, pontos_por_unidade, tipo_ranking, ativo")
        .eq("id", itemId)
        .single();

      if (erroItem || !item) {
        return jsonErro(
          "Item de pontuação não encontrado.",
          404,
          erroItem?.message
        );
      }

      if (!item.ativo) {
        return jsonErro("Este item de pontuação está inativo.", 400);
      }

      updates.item_id = item.id;
      updates.item_nome = item.nome;
      updates.categoria_item = item.categoria_item;
      updates.unidade = item.unidade;
      updates.pontos_por_unidade = item.pontos_por_unidade;
      updates.tipo_ranking = item.tipo_ranking;
    }

    if (Object.keys(updates).length === 0) {
      return jsonErro("Nenhum campo enviado para atualização.", 400);
    }

    const { data, error } = await supabase
      .from("ranking_contribuicoes_empresas")
      .update(updates)
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      return jsonErro(
        "Erro ao atualizar contribuição da empresa.",
        500,
        error.message
      );
    }

    return jsonOk({
      ok: true,
      contribuicao: data,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erro inesperado no servidor.";

    return jsonErro(message, 500);
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const supabase = getSupabaseAdmin();
    const { searchParams } = new URL(request.url);

    const id = normalizarTexto(searchParams.get("id"));

    if (!id) {
      return jsonErro("Informe o ID da contribuição para excluir.", 400);
    }

    const { error } = await supabase
      .from("ranking_contribuicoes_empresas")
      .delete()
      .eq("id", id);

    if (error) {
      return jsonErro(
        "Erro ao excluir contribuição da empresa.",
        500,
        error.message
      );
    }

    return jsonOk({
      ok: true,
      message: "Contribuição excluída com sucesso.",
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erro inesperado no servidor.";

    return jsonErro(message, 500);
  }
}
