// Em: src/lib/voluntarios-cadastro-helpers.ts
import { z } from "zod";
import { prisma } from "@/lib/prisma";

// --- Tipos de Resposta Padronizados ---
type ApiResponse = {
  success: boolean;
  data?: any;
  error?: string;
  details?: any;
  status?: number;
};

// --- Schema de Validação com Zod ---
const CadastroVoluntarioSchema = z.object({
  nome: z.string().trim().min(3, "O nome completo deve ter ao menos 3 caracteres."),
  email: z.string().trim().email("Informe um e-mail válido."),
  telefone: z.string().transform(val => val.replace(/\D/g, '')).pipe(z.string().min(10, "Informe um telefone/WhatsApp válido com DDD.")),
  cidade: z.string().trim().optional(),
  eventoId: z.string().uuid("O ID do evento é inválido.").optional().nullable(),
});

// --- Orquestrador Principal ---
export async function processarCadastroVoluntario(body: unknown): Promise<ApiResponse> {
  try {
    // 1. Validação e limpeza dos dados com Zod
    const validation = CadastroVoluntarioSchema.safeParse(body);
    if (!validation.success) {
      return { success: false, error: "Dados de entrada inválidos.", details: validation.error.flatten(), status: 400 };
    }
    const { nome, email, telefone, cidade, eventoId } = validation.data;

    // 2. Transação Única e Atômica
    const resultado = await prisma.$transaction(async (tx) => {
      
      // 2a. Upsert do Voluntário: Prisma cuida de verificar se existe e criar/atualizar.
      const voluntario = await tx.voluntarios.upsert({
        where: { email }, // A chave para encontrar o voluntário. Poderia ser `telefone` também.
        create: {
          nome,
          email,
          telefone,
          cidade: cidade || null,
          status: "ativo",
        },
        update: {
          nome,
          telefone,
          cidade: cidade || undefined, // Evita sobrescrever com null se não for enviado
        },
      });

      // 2b. Se um eventoId foi fornecido, faz o upsert da inscrição.
      if (eventoId) {
        // Verifica se o evento existe e está ativo ANTES de tentar inscrever
        const evento = await tx.eventos_voluntariado.findFirst({
          where: { id: eventoId, status: "ativo" },
        });

        if (evento) {
          // Prisma cuida de criar a inscrição apenas se ela não existir.
          await tx.inscricoes_voluntariado.upsert({
            where: {
              voluntario_id_evento_id: {
                voluntario_id: voluntario.id,
                evento_id: evento.id,
              },
            },
            create: {
              voluntario_id: voluntario.id,
              evento_id: evento.id,
              status_inscricao: "confirmada",
            },
            update: {}, // Não faz nada se a inscrição já existe.
          });
        }
      }
      
      return voluntario;
    });

    // 3. Resposta de Sucesso
    return {
      success: true,
      data: {
        mensagem: "Cadastro de voluntário processado com sucesso!",
        voluntarioId: resultado.id,
      },
      status: 201,
    };

  } catch (error) {
    // 4. Tratamento de Erros
    console.error("[Helpers/Voluntario] Erro:", error);
    const errorMessage = error instanceof Error ? error.message : String(error);

    if (errorMessage.includes("Unique constraint failed on the fields: (`telefone`)")) {
      return { success: false, error: "Este telefone já está cadastrado por outro voluntário.", details: null, status: 409 };
    }
    // O erro de e-mail único já é tratado pelo `upsert` e não deve cair aqui, mas é bom ter um genérico.
    if (errorMessage.includes("Unique constraint")) {
      return { success: false, error: "E-mail ou telefone já cadastrado.", details: null, status: 409 };
    }

    return { success: false, error: "Não foi possível processar o cadastro.", details: errorMessage, status: 500 };
  }
}
