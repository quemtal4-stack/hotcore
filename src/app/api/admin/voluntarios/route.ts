// Em: src/app/api/admin/voluntarios/route.ts (Refatorado)
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSuccessResponse, createErrorResponse } from "@/lib/api-helpers";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    // 🚨 TODO: Adicionar verificação de autenticação de administrador aqui!
    // Exemplo: const { user } = await getUserSession(request);
    // if (!user || user.role !== 'admin') {
    //   return createErrorResponse("Acesso não autorizado.", null, 403);
    // }

    // 1. A consulta ao banco permanece a mesma, pois já é eficiente.
    const voluntarios = await prisma.voluntarios.findMany({
      where: {
        status: {
          not: "excluido",
        },
      },
      orderBy: {
        created_at: "desc",
      },
      include: {
        _count: {
          select: {
            inscricoes_voluntariado: true,
          },
        },
      },
    });

    // 2. Mapeamento modernizado: conciso, legível e robusto a mudanças no schema.
    const voluntariosFormatados = voluntarios.map(({ _count, ...restoDoVoluntario }) => ({
      ...restoDoVoluntario,
      inscricoes_count: _count.inscricoes_voluntariado || 0,
    }));

    // 3. Resposta de sucesso padronizada usando nosso helper.
    return createSuccessResponse({ voluntarios: voluntariosFormatados });
    
  } catch (error) {
    // 4. Resposta de erro padronizada usando nosso helper.
    return createErrorResponse(
      "Não foi possível carregar os voluntários.",
      error instanceof Error ? error.message : String(error)
    );
  }
}
