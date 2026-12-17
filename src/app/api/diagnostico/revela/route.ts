import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // 1. Lista tabelas relacionadas
    const tabelas = await prisma.$queryRaw<{ table_name: string }[]>`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
        AND table_type = 'BASE TABLE'
        AND (
          table_name ILIKE '%cota%'
          OR table_name ILIKE '%revela%'
          OR table_name ILIKE '%pedido%'
        )
      ORDER BY table_name
    `;

    // 2. Colunas de pedidos
    const colunasPedidos = await prisma.$queryRaw<{ column_name: string; data_type: string }[]>`
      SELECT column_name, data_type
      FROM information_schema.columns
      WHERE table_schema = 'public'
        AND table_name = 'pedidos'
      ORDER BY ordinal_position
    `;

    // 3. Exemplos de pedidos do Revela
    const pedidosRevela = await prisma.$queryRawUnsafe(`
      SELECT id, status, tipo, categoria, projeto, produto, plano, 
             valor_unitario::text, total_pedido::text, created_at
      FROM public.pedidos
      WHERE projeto ILIKE '%revela%'
         OR categoria ILIKE '%revela%'
         OR categoria ILIKE '%cota%'
         OR produto ILIKE '%revela%'
         OR plano ILIKE '%revela%'
      ORDER BY created_at DESC
      LIMIT 20
    `);

    return NextResponse.json({
      tabelasEncontradas: tabelas,
      colunasPedidos,
      pedidosRevela,
    });
  } catch (error) {
    return NextResponse.json(
      { erro: error instanceof Error ? error.message : "Erro desconhecido" },
      { status: 500 },
    );
  }
}
