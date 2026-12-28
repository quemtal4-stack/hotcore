// Em: src/lib/ranking-cadastro-helpers.ts
import { z } from "zod";
import { prisma } from "@/lib/prisma";

// --- TIPOS DE RESPOSTA (O "CONTRATO") ---
type CadastroSuccessResponse = {
  success: true;
  status: 200 | 201;
  data: {
    id: string;
    tipo: string;
    atualizado: boolean;
    mensagem: string;
  };
};

type CadastroErrorResponse = {
  success: false;
  status: 400 | 409 | 500;
  error: string;
  details?: any;
};

type CadastroResponse = Promise<CadastroSuccessResponse | CadastroErrorResponse>;

// --- FUNÇÕES UTILITÁRIAS ---
const limparNumero = (val: unknown) => String(val || "").replace(/\D/g, "");
const normalizarPerfil = (val: unknown) => {
  const perfil = String(val || "").toLowerCase();
  return perfil.includes("empresa") || perfil.includes("pj") ? "empresa" : "pessoa-fisica";
};
const normalizarSegmento = (val: unknown) => {
    const seg = String(val || "").toLowerCase();
    if (seg.includes("aliment")) return "alimentacao";
    if (seg.includes("racao") || seg.includes("pet")) return "racao";
    if (seg.includes("permut")) return "permuta";
    if (seg.includes("aluguel")) return "aluguel";
    return "geral";
};

// --- SCHEMAS DE VALIDAÇÃO COM ZOD ---
const SchemaBase = z.object({
  email: z.string().email("E-mail inválido."),
  telefone: z.string().transform(limparNumero).pipe(z.string().min(10, "Telefone inválido.")),
  cidade: z.string().min(2, "Cidade é obrigatória."),
  estado: z.string().min(2, "Estado é obrigatório.").default("SE"),
  autorizacao: z.union([z.boolean(), z.string(), z.number()])
    .transform(v => v === true || v === "true" || v === 1)
    .refine(v => v === true, "A autorização é obrigatória."),
});

const PessoaFisicaSchema = SchemaBase.extend({
  perfil: z.literal("pessoa-fisica"),
  nome: z.string().min(3, "Nome é obrigatório."),
  cpf: z.string().transform(limparNumero).pipe(z.string().length(11, "CPF inválido.")),
});

const EmpresaSchema = SchemaBase.extend({
  perfil: z.literal("empresa"),
  nomeEmpresa: z.string().min(2, "Nome da empresa é obrigatório."),
  cnpj: z.string().transform(limparNumero).pipe(z.string().length(14, "CNPJ inválido.")),
  responsavel: z.string().min(3, "Nome do responsável é obrigatório."),
  segmento: z.string().transform(normalizarSegmento).default("geral"),
});

const CadastroRankingSchema = z.preprocess(
  (data: any) => ({
    ...data,
    perfil: normalizarPerfil(data.perfil || data.tipo),
    nome: data.nome || data.nomeCompleto || data.nomePublico,
    nomeEmpresa: data.nomeEmpresa || data.empresa,
    responsavel: data.responsavel || data.responsavelEmpresa,
    autorizacao: data.autorizacaoRanking ?? data.autorizaRanking ?? data.autorizaUsoNomeImagem ?? data.autorizacaoImagemNome,
  }),
  z.discriminatedUnion("perfil", [PessoaFisicaSchema, EmpresaSchema])
);

// --- ORQUESTRADOR PRINCIPAL ---
export async function processarCadastroRanking(body: unknown): CadastroResponse {
  const validation = CadastroRankingSchema.safeParse(body);

  if (!validation.success) {
    return {
      success: false,
      status: 400,
      error: "Dados de entrada inválidos.",
      details: validation.error.flatten(),
    };
  }
  const data = validation.data;
  const agora = new Date();
  
  try {
    const dadosComuns = {
      email: data.email,
      telefone: data.telefone,
      whatsapp: data.telefone,
      cidade: data.cidade,
      estado: data.estado,
      perfil: data.perfil,
      origem: "ranking-do-bem",
      status_ranking: "ativo",
      pontos: 0,
      autoriza_uso_nome_imagem: true,
      data_autorizacao: agora,
    };
    
    let dadosUpsert: any;
    let whereClause: any;
    let tipoRanking: string;

    if (data.perfil === "pessoa-fisica") {
      tipoRanking = "pessoa-fisica";
      dadosUpsert = { ...dadosComuns, nome: data.nome, cpf: data.cpf, tipo: tipoRanking };
      whereClause = { OR: [{ email: data.email }, { cpf: data.cpf }] };
    } else {
      tipoRanking = `empresa-${data.segmento}`;
      dadosUpsert = { ...dadosComuns, nome: data.nomeEmpresa, cnpj: data.cnpj, responsavel: data.responsavel, tipo: tipoRanking };
      whereClause = { OR: [{ email: data.email }, { cnpj: data.cnpj }] };
    }

    const existente = await prisma.usuarios.findFirst({ where: whereClause });

    const usuario = existente
      ? await prisma.usuarios.update({ where: { id: existente.id }, data: { ...dadosUpsert, updated_at: agora } })
      : await prisma.usuarios.create({ data: { ...dadosUpsert, created_at: agora, updated_at: agora } });

    return {
      success: true,
      status: existente ? 200 : 201,
      data: {
        id: usuario.id,
        tipo: usuario.tipo || tipoRanking,
        atualizado: !!existente,
        mensagem: existente ? "Cadastro atualizado com sucesso." : "Cadastro realizado com sucesso.",
      },
    };

  } catch (error) {
    console.error("[processarCadastroRanking] Erro:", error);
    const message = error instanceof Error ? error.message : String(error);
    if (message.includes("Unique constraint")) {
      return { success: false, status: 409, error: "Conflito: E-mail, CPF ou CNPJ já cadastrado.", details: message };
    }
    return { success: false, status: 500, error: "Erro interno ao salvar cadastro.", details: message };
  }
}
