import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function limparNumero(valor: string) {
  return valor.replace(/\D/g, "");
}

function validarEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function extrairMensagemErro(error: unknown): string {
  if (error instanceof Error) return error.message;
  return "Erro interno ao processar cadastro.";
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const nome = String(body.nome || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const telefone = limparNumero(String(body.telefone || ""));
    const cidade = String(body.cidade || "").trim();
    const eventoId = String(body.eventoId || "").trim() || null;

    if (nome.length < 3) {
      return NextResponse.json(
        { ok: false, erro: "Informe seu nome completo." },
        { status: 400 },
      );
    }

    if (!validarEmail(email)) {
      return NextResponse.json(
        { ok: false, erro: "Informe um e-mail válido." },
        { status: 400 },
      );
    }

    if (telefone.length < 10) {
      return NextResponse.json(
        {
          ok: false,
          erro: "Informe um telefone/WhatsApp válido com DDD.",
        },
        { status: 400 },
      );
    }

    const voluntario = await prisma.$transaction(async (tx) => {
      const existente = await tx.voluntarios.findFirst({
        where: {
          OR: [{ email }, { telefone }],
        },
      });

      if (!existente) {
        return tx.voluntarios.create({
          data: {
            nome,
            email,
            telefone,
            cidade: cidade || null,
            status: "ativo",
          },
        });
      }

      return tx.voluntarios.update({
        where: { id: existente.id },
        data: {
          nome,
          email,
          telefone,
          cidade: cidade || existente.cidade,
        },
      });
    });

    if (eventoId) {
      const evento = await prisma.eventos_voluntariado.findUnique({
        where: { id: eventoId },
      });

      if (evento && evento.status === "ativo") {
        await prisma.$transaction(async (tx) => {
          const inscricaoExistente = await tx.inscricoes_voluntariado.findUnique({
            where: {
              voluntario_id_evento_id: {
                voluntario_id: voluntario.id,
                evento_id: evento.id,
              },
            },
          });

          if (!inscricaoExistente) {
            await tx.inscricoes_voluntariado.create({
              data: {
                voluntario_id: voluntario.id,
                evento_id: evento.id,
                status_inscricao: "confirmada",
              },
            });
          }
        });
      }
    }

    return NextResponse.json({
      ok: true,
      mensagem: "Cadastro realizado com sucesso!",
      voluntarioId: voluntario.id,
    });
  } catch (error) {
    console.error("[API /voluntarios/cadastro] erro:", error);

    const mensagem = extrairMensagemErro(error);

    if (mensagem.includes("Unique constraint")) {
      return NextResponse.json(
        {
          ok: false,
          erro: "E-mail ou telefone já cadastrado por outro voluntário.",
        },
        { status: 409 },
      );
    }

    return NextResponse.json(
      {
        ok: false,
        erro: "Não foi possível realizar o cadastro. Tente novamente.",
      },
      { status: 500 },
    );
  }
}