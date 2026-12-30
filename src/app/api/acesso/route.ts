// Em: src/app/api/acesso/route.ts (Versão de Teste)

import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Este é um handler GET super simples sem nenhuma dependência.
export async function GET(request: Request) {
  console.log("✅ Rota /api/acesso foi chamada com sucesso! (Versão de Teste)");

  // Ele simplesmente retorna uma mensagem de sucesso.
  return NextResponse.json({
    message: "A rota de teste /api/acesso está funcionando!",
    status: "ok",
  });
}
