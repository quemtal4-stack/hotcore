import "server-only";

import { createClient, SupabaseClient } from "@supabase/supabase-js";

function getEnvOrThrow(name: string): string {
  const value = process.env[name];

  if (!value || value.trim() === "") {
    throw new Error(`${name} não configurada.`);
  }

  return value.trim();
}

let cachedClient: SupabaseClient | null = null;

export function getSupabaseAdmin(): SupabaseClient {
  if (cachedClient) {
    return cachedClient;
  }

  const supabaseUrl = getEnvOrThrow("NEXT_PUBLIC_SUPABASE_URL");
  const supabaseServiceRoleKey = getEnvOrThrow("SUPABASE_SERVICE_ROLE_KEY");

  // Validação extra de URL para evitar valores malformados
  try {
    // eslint-disable-next-line no-new
    new URL(supabaseUrl);
  } catch {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL não é uma URL válida.");
  }

  cachedClient = createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });

  return cachedClient;
}

/**
 * Cliente admin do Supabase.
 *
 * ⚠️ Este proxy garante que o client só seja criado quando realmente usado.
 * Isso evita que a build na Vercel quebre caso a variável
 * SUPABASE_SERVICE_ROLE_KEY não esteja disponível durante a geração estática.
 */
export const supabaseAdmin = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    const client = getSupabaseAdmin();
    const value = client[prop as keyof SupabaseClient];

    // Se o método for uma função, precisamos amarrar o `this` ao client
    if (typeof value === "function") {
      return value.bind(client);
    }

    return value;
  },
});
