// Em: src/lib/parceiros-helpers.ts
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase-admin";

// --- Tipos de Resposta (Contrato) ---
type ParceiroResponse = Promise<
  | { success: true; data: { parceiro: any; whatsappUrl: string } }
  | { success: false; error: string; details?: any }
>;

// --- Funções Utilitárias Internas ---
const limparNumero = (valor: unknown) => String(valor || "").replace(/\D/g, "");

function validarCnpj(cnpj: string): boolean {
  if (cnpj.length !== 14 || /^(\d)\1{13}$/.test(cnpj)) return false;
  let t = 12, p = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2], d = 0;
  for (let i = 0; i < t; i++) d += parseInt(cnpj[i]) * p[i];
  d = (d % 11) < 2 ? 0 : 11 - (d % 11);
  if (d !== parseInt(cnpj[12])) return false;
  t = 13; p = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]; d = 0;
  for (let i = 0; i < t; i++) d += parseInt(cnpj[i]) * p[i];
  d = (d % 11) < 2 ? 0 : 11 - (d % 11);
  return d === parseInt(cnpj[13]);
}

// --- Schema Zod: O Cérebro Validador e Transformador ---
export const ParceirosSchema = z
  .object({
    empresa: z.string().optional(), nomeEmpresa: z.string().optional(), razaoSocial: z.string().optional(), nomeFantasia: z.string().optional(),
    cnpj: z.string().optional(),
    responsavel: z.string().optional(), nomeResponsavel: z.string().optional(),
    cargo: z.string().optional(),
    email: z.string().optional(),
    telefone: z.string().optional(), whatsapp: z.string().optional(),
    cidade: z.string().optional(),
    estado: z.string().optional(),
    endereco: z.string().optional(),
    modalidade: z.string().optional(),
    segmento: z.string().optional(),
    investimento: z.string().optional(), valorReferencia: z.string().optional(),
    instagram: z.string().optional(),
    site: z.string().optional(),
    mensagem: z.string().optional(), observacao: z.string().optional(), observacoes: z.string().optional(),
  })
  .transform((data, ctx) => {
    // Normalização e validação em um só lugar
    const nomeEmpresa = data.empresa || data.nomeEmpresa || data.razaoSocial || data.nomeFantasia;
    const cnpjLimpo = limparNumero(data.cnpj);
    const responsavel = data.responsavel || data.nomeResponsavel;
    const emailLimpo = (data.email || "").toLowerCase();
    const telefoneLimpo = limparNumero(data.telefone || data.whatsapp);

    if (!nomeEmpresa) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "O nome da empresa é obrigatório." });
    if (!validarCnpj(cnpjLimpo)) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "O CNPJ informado é inválido." });
    if (!responsavel) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "O nome do responsável é obrigatório." });
    if (!z.string().email().safeParse(emailLimpo).success) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "O e-mail é obrigatório e precisa ser válido." });
    if (telefoneLimpo.length < 10) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "O telefone/WhatsApp é obrigatório (mínimo 10 dígitos)." });
    if (!data.cidade) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "A cidade é obrigatória." });
    if (!data.modalidade) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "A modalidade de parceria é obrigatória." });

    return {
      nome_empresa: nomeEmpresa!,
      cnpj: cnpjLimpo,
      nome_responsavel: responsavel!,
      email: emailLimpo,
      telefone: telefoneLimpo,
      cidade: data.cidade!,
      estado: (data.estado || "SE").toUpperCase(),
      modalidade: data.modalidade!,
      cargo: data.cargo || null,
      endereco: data.endereco || null,
      segmento: data.segmento || null,
      investimento: data.investimento || data.valorReferencia || null,
      instagram: data.instagram || null,
      site: data.site || null,
      mensagem: data.mensagem || data.observacao || data.observacoes || null,
    };
  });

type ParceiroData = z.infer<typeof ParceirosSchema>;

// --- Função de Processamento Principal ---
export async function processarCadastroParceiro(data: ParceiroData): ParceiroResponse {
  try {
    const observacoes = [
      data.cargo && `Cargo: ${data.cargo}`,
      data.investimento && `Investimento: ${data.investimento}`,
      data.mensagem && `Mensagem: ${data.mensagem}`,
      "Origem: Formulário de Parcerias do site.",
    ].filter(Boolean).join("\n");

    const { data: parceiro, error } = await supabaseAdmin
      .from("parceiros_empresas")
      .insert({ ...data, observacoes, status: "pendente" })
      .select("*")
      .single();

    if (error) {
      return { success: false, error: "Erro ao salvar parceiro no banco de dados.", details: error.message };
    }

    const mensagemWhatsApp = `Olá! Tenho interesse no Programa de Parcerias Empresariais.\n\nEmpresa: ${data.nome_empresa}\nCNPJ: ${data.cnpj}\nResponsável: ${data.nome_responsavel}\nE-mail: ${data.email}\nTelefone: ${data.telefone}\nCidade: ${data.cidade}/${data.estado}\nModalidade: ${data.modalidade}`;
    const whatsappUrl = `https://wa.me/5579981314109?text=${encodeURIComponent(mensagemWhatsApp)}`;

    return { success: true, data: { parceiro, whatsappUrl } };

  } catch (error) {
    return { success: false, error: "Erro inesperado no processamento do cadastro.", details: error instanceof Error ? error.message : String(error) };
  }
}
