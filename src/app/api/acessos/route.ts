import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type BodyRegistrarAcesso = {
  path?: string;
  pathname?: string;
  titulo?: string;
  title?: string;
  visitorId?: string;
  visitor_id?: string;
};

function textoSeguro(valor: unknown, padrao = "") {
  if (typeof valor === "string") {
    return valor.trim();
  }

  if (typeof valor === "number" && Number.isFinite(valor)) {
    return String(valor);
  }

  return padrao;
}

function normalizarPath(valor: unknown) {
  const texto = textoSeguro(valor, "/");

  if (!texto || texto === "/") {
    return "/";
  }

  try {
    if (texto.startsWith("http://") || texto.startsWith("https://")) {
      const url = new URL(texto);
      return url.pathname || "/";
    }
  } catch {
    return "/";
  }

  return texto.startsWith("/") ? texto : `/${texto}`;
}

function obterPathDoReferer(request: Request) {
  const referer = request.headers.get("referer");

  if (!referer) {
    return "/";
  }

  try {
    const url = new URL(referer);
    return url.pathname || "/";
  } catch {
    return "/";
  }
}

function normalizarVisitorId(valor: unknown) {
  const texto = textoSeguro(valor);

  if (!texto) {
    return null;
  }

  return texto.slice(0, 160);
}

function contadorVazio(path: string) {
  return {
    path,
    titulo: null,
    total_acessos: 0,
    visitantes_unicos: 0,
    updated_at: null,
  };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as BodyRegistrarAcesso;

    const path = normalizarPath(
      body.path || body.pathname || obterPathDoReferer(request),
    );

    const titulo = textoSeguro(body.titulo || body.title) || null;

    const visitorId = normalizarVisitorId(body.visitorId || body.visitor_id);

   const { data, error } = await supabaseAdmin.rpc("registrar_acesso_pagina", {
  p_path: path,
  p_titulo: titulo,
  p_visitante_id: visitorId,
});


    if (error) {
      console.error("Erro ao registrar acesso de página:", error);

      return NextResponse.json(
        {
          ok: false,
          error: "Erro ao registrar acesso.",
          detalhe: error.message,
        },
        { status: 500 },
      );
    }

    const contador = Array.isArray(data) ? data[0] : data;

    return NextResponse.json({
      ok: true,
      contador: contador || contadorVazio(path),
    });
  } catch (error) {
    console.error("Erro inesperado ao registrar acesso:", error);

    return NextResponse.json(
      {
        ok: false,
        error: "Erro inesperado ao registrar acesso.",
      },
      { status: 500 },
    );
  }
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const path = normalizarPath(url.searchParams.get("path") || "/");

    const { data, error } = await supabaseAdmin
      .from("contador_paginas")
      .select("path, titulo, total_acessos, visitantes_unicos, updated_at")
      .eq("path", path)
      .maybeSingle();

    if (error) {
      console.error("Erro ao consultar contador de página:", error);

      return NextResponse.json(
        {
          ok: false,
          error: "Erro ao consultar contador.",
          detalhe: error.message,
        },
        { status: 500 },
      );
    }

    return NextResponse.json({
      ok: true,
      contador: data || contadorVazio(path),
    });
  } catch (error) {
    console.error("Erro inesperado ao consultar contador:", error);

    return NextResponse.json(
      {
        ok: false,
        error: "Erro inesperado ao consultar contador.",
      },
      { status: 500 },
    );
  }
}

