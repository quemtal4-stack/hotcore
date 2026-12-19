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

function erroDeCertificado(error: unknown): boolean {
  const mensagem = String(error);

  return (
    mensagem.includes("CERT_HAS_EXPIRED") ||
    mensagem.includes("certificate has expired") ||
    mensagem.includes("unable to verify the first certificate") ||
    mensagem.includes("UNABLE_TO_VERIFY_LEAF_SIGNATURE")
  );
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as BodyRegistrarAcesso;

    const path = normalizarPath(
      body.path || body.pathname || obterPathDoReferer(request),
    );

    const titulo = textoSeguro(body.titulo || body.title) || null;

    const visitorId = normalizarVisitorId(body.visitorId || body.visitor_id);

    let data: unknown = null;
    let error: { message: string } | null = null;

    try {
      const resultado = await supabaseAdmin.rpc("registrar_acesso_pagina", {
        p_path: path,
        p_titulo: titulo,
        p_visitante_id: visitorId,
      });

      data = resultado.data;
      error = resultado.error;
    } catch (networkError) {
      // Falha de rede / SSL não deve travar a navegação do usuário
      const mensagem =
        networkError instanceof Error ? networkError.message : String(networkError);

      console.error(
        "[api/acesso] Falha de comunicação com Supabase:",
        networkError,
      );

      return NextResponse.json(
        {
          ok: true,
          contador: contadorVazio(path),
          aviso:
            "Contador de acessos indisponível no momento, mas a navegação continua normal.",
          detalhe: erroDeCertificado(networkError)
            ? "Certificado SSL do Supabase expirado. Verifique a variável NEXT_PUBLIC_SUPABASE_URL e o domínio customizado do projeto."
            : mensagem,
        },
        { status: 200 },
      );
    }

    if (error) {
      console.error("[api/acesso] Erro ao registrar acesso de página:", error);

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
    console.error("[api/acesso] Erro inesperado ao registrar acesso:", error);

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
      console.error("[api/acesso] Erro ao consultar contador de página:", error);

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
    console.error("[api/acesso] Erro inesperado ao consultar contador:", error);

    return NextResponse.json(
      {
        ok: false,
        error: "Erro inesperado ao consultar contador.",
      },
      { status: 500 },
    );
  }
}
