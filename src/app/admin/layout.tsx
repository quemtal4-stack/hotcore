import type { Metadata } from "next";
import { ReactNode } from "react";
import { verificarAdmin } from "./lib/auth";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Toaster } from "sonner";

// Metadados padrão para toda a área de admin
export const metadata: Metadata = {
  title: {
    template: "Admin Hot Dogueres | %s",
    default: "Admin Hot Dogueres",
  },
  description: "Painel de gerenciamento completo da Hot Dogueres.",
};

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  // 1. Autenticação centralizada.
  // Isso é executado uma vez para TODAS as rotas dentro de /admin.
  // Se falhar, o usuário é redirecionado e o `children` nem é renderizado.
  const usuario = await verificarAdmin("/admin/painel");

  return (
    // O Toaster (notificações) é colocado aqui para estar disponível em todas as páginas do admin.
    <>
      <Toaster richColors position="top-right" />
      <div className="min-h-screen bg-gray-50 p-6 md:p-8">
        <div className="mx-auto max-w-7xl space-y-6">
          {/* 2. O AdminHeader agora vive no layout, não em cada página. */}
          {/* Ele recebe o usuário que já foi verificado. */}
          <AdminHeader usuario={usuario} />
          
          {/* 3. O conteúdo específico de cada página é injetado aqui. */}
          <main>
            {children}
          </main>
        </div>
      </div>
    </>
  );
}
