// Em: src/lib/colecionador-helpers.ts
import { supabaseAdmin } from "@/lib/supabase-admin";
import { z } from "zod";

// --- Schemas de Validação (Zod) ---

// O campo que usa este schema já é obrigatório por padrão em z.object.
// A validação de 'vazio' é coberta pelo .length(11) após a limpeza.
const cpfSchema = z
  .string() // Erro corrigido: removido o { required_error } daqui.
  .transform((val) => val.replace(/\D/g, "")) // Limpa o CPF
  .pipe(z.string().length(11, "CPF deve conter 11 dígitos."));

export const GetColecionadorSchema = z.object({
  cpf: cpfSchema,
});

export const PatchColecionadorSchema = z.object({
  cpf: cpfSchema,
  nomeEternizado: z
    .string() // Erro corrigido: removido o { required_error } daqui.
    .trim()
    .min(1, "O nome a ser eternizado não pode estar vazio."),
});

// --- Funções de Negócio (O "Cérebro") ---

type Sucesso<T> = { success: true; data: T };
type Falha = { success: false; error: string; details: string | null; status: number };
type Resultado<T> = Sucesso<T> | Falha;

/**
 * Busca a pasta e os ingressos de um colecionador pelo CPF.
 */
export async function obterDadosColecionador(cpf: string): Promise<Resultado<{ pasta: any | null; ingressos: any[] }>> {
  try {
    const { data: pasta, error: erroPasta } = await supabaseAdmin
      .from("colecionador_pastas")
      .select("id, cpf, nome, email, telefone")
      .eq("cpf", cpf)
      .maybeSingle();

    if (erroPasta) {
      console.error("Erro ao buscar pasta do colecionador:", erroPasta);
      return { success: false, error: "Erro ao buscar pasta.", details: erroPasta.message, status: 500 };
    }

    // Se a pasta não existe, retorna sucesso com dados vazios, como no código original.
    if (!pasta) {
      return { success: true, data: { pasta: null, ingressos: [] } };
    }

    const { data: ingressos, error: erroIngressos } = await supabaseAdmin
      .from("colecionador_ingressos")
      .select("id, ingresso_id, titulo, descricao, imagem, tag, especial, quantidade, status, nome_eternizado")
      .eq("pasta_id", pasta.id)
      .order("especial", { ascending: true })
      .order("ingresso_id", { ascending: true });

    if (erroIngressos) {
      console.error("Erro ao buscar ingressos da pasta:", erroIngressos);
      return { success: false, error: "Erro ao buscar ingressos da pasta.", details: erroIngressos.message, status: 500 };
    }

    return { success: true, data: { pasta, ingressos: ingressos || [] } };

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("Exceção em obterDadosColecionador:", error);
    return { success: false, error: "Exceção não tratada.", details: errorMessage, status: 500 };
  }
}

/**
 * Atualiza o nome eternizado para todos os ingressos especiais de um colecionador.
 */
export async function atualizarNomeEternizado(cpf: string, nomeEternizado: string): Promise<Resultado<{ nomeEternizado: string }>> {
  try {
    // Primeiro, precisamos do ID da pasta.
    const { data: pasta, error: erroPasta } = await supabaseAdmin
      .from("colecionador_pastas")
      .select("id")
      .eq("cpf", cpf)
      .maybeSingle();

    if (erroPasta) {
      console.error("Erro ao buscar pasta para atualização:", erroPasta);
      return { success: false, error: "Erro ao localizar pasta.", details: erroPasta.message, status: 500 };
    }

    if (!pasta) {
      return { success: false, error: "Pasta do colecionador não encontrada.", details: `Nenhuma pasta encontrada para o CPF informado.`, status: 404 };
    }

    // Agora, faz o update usando o ID da pasta.
    const { error: erroUpdate } = await supabaseAdmin
      .from("colecionador_ingressos")
      .update({
        nome_eternizado: nomeEternizado,
        updated_at: new Date().toISOString(),
      })
      .eq("pasta_id", pasta.id)
      .eq("especial", true);

    if (erroUpdate) {
      console.error("Erro ao atualizar nome eternizado:", erroUpdate);
      return { success: false, error: "Erro ao salvar nome eternizado.", details: erroUpdate.message, status: 500 };
    }

    return { success: true, data: { nomeEternizado } };

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("Exceção em atualizarNomeEternizado:", error);
    return { success: false, error: "Exceção não tratada.", details: errorMessage, status: 500 };
  }
}
