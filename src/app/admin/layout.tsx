// Em: src/app/admin/layout.tsx (Refatorado)
import { verificarAdmin, type AdminUser } from "@/app/admin/lib/auth";
import { AdminHeader } from "@/components/admin/AdminHeader"; // Corrigido o caminho
import { Inter } from "next/font/google";
import "@/app/globals.css"; // Garante que os estilos globais sejam carregados

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Admin Hot Dogueres",
  description: "Painel de gerenciamento da Hot Dogueres.",
};

// Este componente agora é um Server Component assíncrono
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let usuario: AdminUser | null = null;
  try {
    // A verificação de admin acontece aqui, no layout que protege todas as rotas
    usuario = await verificarAdmin(); 
  } catch (error) {
    // Se verificarAdmin redireciona, o Next.js lida com o erro e o resto do código não executa.
    // Se houver outro tipo de erro, podemos logar aqui.
    console.error("Erro na verificação de admin no layout:", error);
  }

  return (
    <html lang="pt-BR">
      <body className={`${inter.className} bg-gray-50`}>
        <div className="min-h-screen p-6 md:p-8">
          <div className="mx-auto max-w-7xl space-y-6">
            
            {/* O cabeçalho é renderizado aqui, recebendo os dados do usuário */}
            <AdminHeader usuario={usuario} />

            {/* O conteúdo da página específica (ex: painel, pedidos) será renderizado aqui */}
            <main>{children}</main>

          </div>
        </div>
      </body>
    </html>
  );
}
