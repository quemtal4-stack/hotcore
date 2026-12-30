// Em: src/components/admin/AdminHeader.tsx (Refatorado)
import Link from "next/link";
import { AdminHeaderClient } from "./AdminHeaderClient";
import type { AdminUser } from "@/app/admin/lib/auth";

interface AdminHeaderProps {
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  usuario: AdminUser | null;
}

// Este é um Server Component por padrão. Ele renderiza a parte estática no servidor.
export function AdminHeader({
  titulo = "Painel Administrativo",
  subtitulo,
  descricao,
  usuario,
}: AdminHeaderProps) {
  
  const textoSubtitulo =
    descricao ??
    subtitulo ??
    "Gerencie pedidos, produtos, impacto social, cotas de parceria, voluntários e lives da Hot Dogueres.";

  return (
    <header className="rounded-[2rem] bg-white p-6 shadow-xl">
      <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        
        {/* Parte estática, renderizada no servidor */}
        <div>
          <Link
            href="/"
            className="inline-flex rounded-full bg-yellow-200 px-5 py-3 text-sm font-black text-gray-950 transition hover:bg-yellow-300"
          >
            ← Voltar para o site
          </Link>

          <p className="mt-6 text-sm font-black uppercase tracking-[0.25em] text-red-700">
            Admin Hot Dogueres
          </p>

          <h1 className="mt-3 text-3xl font-black text-gray-950 md:text-5xl">
            {titulo}
          </h1>

          <p className="mt-3 max-w-2xl text-sm font-bold leading-relaxed text-gray-600 md:text-base">
            {textoSubtitulo}
          </p>
        </div>

        {/* 
          Delegamos toda a parte interativa (botões, menu, contador, estado) 
          para o Client Component, passando apenas os dados necessários.
        */}
        <AdminHeaderClient usuario={usuario} />
      </div>
    </header>
  );
}
