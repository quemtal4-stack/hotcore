import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabaseServer";

/**
 * Define a estrutura do objeto de usuário administrador retornado pela verificação.
 * Usar um tipo exportado garante consistência em todo o aplicativo.
 */
export type AdminUser = {
  id: string;
  email: string;
  nome: string;
  avatar_url: string | null;
};

/**
 * Lê e processa a variável de ambiente ADMIN_EMAILS.
 * Transforma uma string separada por vírgulas em um array de e-mails limpos e em minúsculas.
 * @returns {string[]} Um array de e-mails de administradores.
 */
export function parseAdminEmails(): string[] {
  const emails = process.env.ADMIN_EMAILS || "";
  return emails
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean); // Remove entradas vazias que podem ocorrer (ex: "a@b.com,,c@d.com")
}

/**
 * Verifica se o usuário atual está logado e tem permissão de administrador.
 * 
 * - Se o usuário não estiver logado, redireciona para a página de login.
 * - Se estiver logado mas seu e-mail não estiver na lista de admins, redireciona com erro.
 * - Se a verificação for bem-sucedida, retorna os dados do usuário.
 * 
 * @param {string} redirectTo - A rota para onde o usuário será enviado após o login bem-sucedido.
 * @returns {Promise<AdminUser>} Uma promessa que resolve com os dados do usuário admin.
 * @throws {RedirectError} Lança um erro de redirecionamento (tratado pelo Next.js) se a verificação falhar.
 */
export async function verificarAdmin(redirectTo: string = "/admin"): Promise<AdminUser> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // 1. Verifica se existe um usuário na sessão
  if (!user || !user.email) {
    const loginUrl = `/admin/login?redirect=${encodeURIComponent(redirectTo)}`;
    redirect(loginUrl);
  }

  // 2. Verifica se o usuário tem permissão de admin
  const adminEmails = parseAdminEmails();
  if (adminEmails.length > 0 && !adminEmails.includes(user.email.toLowerCase())) {
    redirect("/admin/login?erro=nao-autorizado");
  }

  // 3. Monta e retorna o objeto de usuário com dados padronizados
  const adminUser: AdminUser = {
    id: user.id,
    email: user.email,
    nome:
      user.user_metadata?.nome ||
      user.user_metadata?.full_name ||
      user.email.split("@")[0] ||
      "Admin", // Um fallback final para garantir que o nome nunca seja vazio
    avatar_url: user.user_metadata?.avatar_url || null,
  };

  return adminUser;
}
