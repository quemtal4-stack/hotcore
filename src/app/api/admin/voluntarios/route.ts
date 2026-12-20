import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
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

    const voluntariosFormatados = voluntarios.map((voluntario) => ({
      id: voluntario.id,
      nome: voluntario.nome,
      email: voluntario.email,
      telefone: voluntario.telefone,
      cidade: voluntario.cidade,
      data_nascimento: voluntario.data_nascimento,
      disponibilidade: voluntario.disponibilidade,
      habilidades: voluntario.habilidades,
      mensagem: voluntario.mensagem,
      status: voluntario.status,
      created_at: voluntario.created_at,
      inscricoes_count: voluntario._count?.inscricoes_voluntariado || 0,
    }));

    return NextResponse.json({
      ok: true,
      voluntarios: voluntariosFormatados,
    });
  } catch (error) {
    console.error("[API admin/voluntarios] Erro ao listar voluntários:", error);

    return NextResponse.json(
      {
        ok: false,
        erro: "Não foi possível carregar os voluntários.",
        detalhe: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }
}
