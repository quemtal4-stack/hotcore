// Em: src/app/admin/login/page.tsx (Refatorado)
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabaseServer";
import { LoginForm } from "./LoginForm";
import { parseAdminEmails } from "@/app/admin/lib/auth"; // Importação centralizada!

export const dynamic = "force-dynamic";

interface AdminLoginPageProps {
  searchParams?: {
    redirect?: string;
    erro?: string;
  };
}

export default async function AdminLoginPage({ searchParams }: AdminLoginPageProps) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Cenário: Um usuário já logado acessa a página de login.
  if (user) {
    const adminEmails = parseAdminEmails();
    const userEmail = user.email?.toLowerCase() || "";
    
    // Verificamos se o usuário logado é um admin autorizado.
    const isAuthorized = adminEmails.length === 0 || adminEmails.includes(userEmail);

    if (isAuthorized) {
      // Se for um admin, redireciona para a página que ele queria ou para o painel.
      const redirectTo = searchParams?.redirect || "/admin/painel";
      redirect(redirectTo);
    } else {
      // Se for um usuário logado mas NÃO autorizado, força um redirect para a própria
      // página de login com o erro, para que o nosso LoginForm possa exibi-lo.
      // Isso é útil se o usuário trocou de conta no Supabase mas o cookie ainda existe.
      if (searchParams?.erro !== "nao-autorizado") {
        redirect("/admin/login?erro=nao-autorizado");
      }
    }
  }

  // Se não há usuário logado, ou se o usuário não é admin, renderiza a página de login.
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FFF8E7] p-4">
      <div className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-xl">
        <p className="text-center text-sm font-black uppercase tracking-[0.2em] text-red-700">
          Área Restrita
        </p>

        <h1 className="mt-4 text-center text-3xl font-black text-gray-950">
          Login do Admin
        </h1>

        <p className="mt-3 text-center text-sm font-bold text-gray-600">
          Acesse com seu e-mail autorizado.
        </p>
        
        {/* O LoginForm agora recebe os searchParams para exibir erros da URL */}
        <LoginForm />
      </div>
    </main>
  );
}
