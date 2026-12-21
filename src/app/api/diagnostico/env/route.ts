import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

  return NextResponse.json({
    url_presente: url.length > 0,
    url_primeiros_30: url.slice(0, 30),
    url_valida_http: url.startsWith("http://") || url.startsWith("https://"),
    url_tamanho: url.length,
    anon_presente: anonKey.length > 0,
    anon_primeiros_20: anonKey.slice(0, 20),
    service_presente: serviceKey.length > 0,
    service_primeiros_20: serviceKey.slice(0, 20),
  });
}
