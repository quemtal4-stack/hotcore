// Em: src/lib/ranking-contribuicao-empresas-helpers.ts
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase-admin";

// --- ANATOMIA DA RESPOSTA (O "TIPO SANGUÍNEO UNIVERSAL") ---
type SuccessResponse<T> = { success: true; data: T };
type ErrorResponse = { success: false; error: string; details: any; status: number };
type ApiResponse<T> = SuccessResponse<T> | ErrorResponse;

// --- Tipos e Constantes ---
const TIPOS_RANKING = [
  "cota-alimentacao", "cota-racao", "permuta-evento", "empresa-geral",
] as const;
type TipoRanking = (typeof TIPOS_RANKING)[number];

const STATUS_CONTRIBUICAO = [
  "pendente", "aprovado", "recusado", "cancelado",
] as const;

// --- Schemas de Validação com Zod ---
const BaseSchema = z.object({
  empresa_nome: z.string().trim().min(1, "O nome da empresa é obrigatório."),
  empresa_documento: z.string().trim().optional().nullish(),
  tipo_ranking: z.enum(TIPOS_RANKING),
  observacao: z.string().trim().optional().nullish(),
  referencia_evento: z.string().trim().optional().nullish(),
  data_contribuicao: z.string().optional().default(new Date().toISOString().slice(0, 10)),
});

const CreateSchema = BaseSchema.extend({
  item_id: z.string().uuid("O ID do item é obrigatório."),
  quantidade: z.coerce.number().positive("A quantidade deve ser maior que zero."),
  status: z.enum(STATUS_CONTRIBUICAO).default("pendente"),
});

const UpdateSchema = BaseSchema.partial().extend({
  id: z.string().uuid("O ID da contribuição é obrigatório."),
  item_id: z.string().uuid().optional(),
  quantidade: z.coerce.number().positive().optional(),
  status: z.enum(STATUS_CONTRIBUICAO).optional(),
});

const GetParamsSchema = z.object({
  tipo_ranking: z.enum(TIPOS_RANKING).optional(),
  status: z.enum(STATUS_CONTRIBUICAO).optional(),
  empresa_documento: z.string().optional(),
  empresa_nome: z.string().optional(),
}).passthrough();

const DeleteParamsSchema = z.object({
  id: z.string().uuid("O ID da contribuição é obrigatório."),
});

// --- Lógica Auxiliar ---
async function validarItem(itemId: string, tipoRanking: TipoRanking): Promise<ApiResponse<{ item: any }>> {
  const { data: item, error } = await supabaseAdmin.from("ranking_itens_pontuacao").select("*").eq("id", itemId).single();
  if (error || !item) return { success: false, error: "Item de pontuação não encontrado.", details: error?.message || "Not found", status: 404 };
  if (!item.ativo) return { success: false, error: "Este item de pontuação está inativo.", details: null, status: 400 };
  if (item.tipo_ranking !== tipoRanking) return { success: false, error: "O item escolhido não pertence à modalidade selecionada.", details: null, status: 400 };
  return { success: true, data: { item } };
}

// --- Funções Principais ---

export async function getContribuicoes(params: unknown): Promise<ApiResponse<{ itens: any[], contribuicoes: any[], resumo: any[] }>> {
  const validation = GetParamsSchema.safeParse(params);
  if (!validation.success) return { success: false, error: "Parâmetros de busca inválidos.", details: validation.error.flatten(), status: 400 };
  const { tipo_ranking, status, empresa_documento, empresa_nome } = validation.data;

  let queryContribuicoes = supabaseAdmin.from("ranking_contribuicoes_empresas").select("*").order("created_at", { ascending: false }).limit(300);
  let queryItens = supabaseAdmin.from("ranking_itens_pontuacao").select("*").eq("ativo", true).order("nome");
  let queryResumo = supabaseAdmin.from("ranking_empresas_contribuicoes_resumo").select("*").order("pontos_total", { ascending: false }).limit(100);

  if (tipo_ranking) {
    queryContribuicoes = queryContribuicoes.eq("tipo_ranking", tipo_ranking);
    queryItens = queryItens.eq("tipo_ranking", tipo_ranking);
    queryResumo = queryResumo.eq("tipo_ranking", tipo_ranking);
  }
  if (status) queryContribuicoes = queryContribuicoes.eq("status", status);
  if (empresa_documento) queryContribuicoes = queryContribuicoes.eq("empresa_documento", empresa_documento);
  if (empresa_nome) queryContribuicoes = queryContribuicoes.ilike("empresa_nome", `%${empresa_nome}%`);

  const [resCont, resItens, resResumo] = await Promise.all([queryContribuicoes, queryItens, queryResumo]);

  if (resCont.error) return { success: false, error: "Erro ao buscar contribuições.", details: resCont.error.message, status: 500 };
  if (resItens.error) return { success: false, error: "Erro ao buscar itens de pontuação.", details: resItens.error.message, status: 500 };
  if (resResumo.error) return { success: false, error: "Erro ao buscar resumo do ranking.", details: resResumo.error.message, status: 500 };

  return { success: true, data: { itens: resItens.data ?? [], contribuicoes: resCont.data ?? [], resumo: resResumo.data ?? [] } };
}

export async function createContribuicao(body: unknown): Promise<ApiResponse<{ contribuicao: any }>> {
  const validation = CreateSchema.safeParse(body);
  if (!validation.success) return { success: false, error: "Dados para criação inválidos.", details: validation.error.flatten(), status: 400 };
  const { item_id, tipo_ranking, ...dados } = validation.data;
  
  const itemResult = await validarItem(item_id, tipo_ranking);
  if (!itemResult.success) return itemResult;
  const { item } = itemResult.data;

  const payload = { ...dados, tipo_ranking, item_id: item.id, item_nome: item.nome, categoria_item: item.categoria_item, unidade: item.unidade, pontos_por_unidade: item.pontos_por_unidade };
  const { data, error } = await supabaseAdmin.from("ranking_contribuicoes_empresas").insert(payload).select("*").single();

  if (error) return { success: false, error: "Erro ao salvar contribuição.", details: error.message, status: 500 };
  return { success: true, data: { contribuicao: data } };
}

export async function updateContribuicao(body: unknown): Promise<ApiResponse<{ contribuicao: any }>> {
  const validation = UpdateSchema.safeParse(body);
  if (!validation.success) return { success: false, error: "Dados para atualização inválidos.", details: validation.error.flatten(), status: 400 };
  
  const { id, item_id, tipo_ranking: tipoRankingUpdate, ...updates } = validation.data;

  if (Object.keys(updates).length === 0 && !item_id) {
    return { success: false, error: "Nenhum campo enviado para atualização.", details: null, status: 400 };
  }
  
  const payload: Record<string, any> = { ...updates };

  if (item_id) {
    const { data: cExistente, error: erroBusca } = await supabaseAdmin.from("ranking_contribuicoes_empresas").select("tipo_ranking").eq("id", id).single();
    if (erroBusca || !cExistente) return { success: false, error: "Contribuição não encontrada para validar o tipo do item.", details: erroBusca?.message || "Not Found", status: 404 };
    
    const tipoRankingParaValidar = tipoRankingUpdate || cExistente.tipo_ranking;
    const itemResult = await validarItem(item_id, tipoRankingParaValidar);
    if (!itemResult.success) return itemResult;
    const { item } = itemResult.data;
    
    payload.item_id = item.id;
    payload.item_nome = item.nome;
    payload.categoria_item = item.categoria_item;
    payload.unidade = item.unidade;
    payload.pontos_por_unidade = item.pontos_por_unidade;
    payload.tipo_ranking = item.tipo_ranking;
  }
  
  const { data, error } = await supabaseAdmin.from("ranking_contribuicoes_empresas").update(payload).eq("id", id).select("*").single();

  if (error) return { success: false, error: "Erro ao atualizar contribuição.", details: error.message, status: 500 };
  return { success: true, data: { contribuicao: data } };
}

export async function deleteContribuicao(params: unknown): Promise<ApiResponse<{ message: string }>> {
  const validation = DeleteParamsSchema.safeParse(params);
  if (!validation.success) return { success: false, error: "ID para exclusão inválido.", details: validation.error.flatten(), status: 400 };
  
  const { id } = validation.data;
  const { error } = await supabaseAdmin.from("ranking_contribuicoes_empresas").delete().eq("id", id);
  
  if (error) return { success: false, error: "Erro ao excluir contribuição.", details: error.message, status: 500 };
  return { success: true, data: { message: "Contribuição excluída com sucesso." } };
}
