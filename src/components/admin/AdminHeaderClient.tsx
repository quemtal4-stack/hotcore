// Em: src/components/admin/AdminHeaderClient.tsx
"use client";

import { type AdminUser } from "@/app/admin/lib/auth";
import { ArrowLeft, LogOut } from "lucide-react";
import Link from "next/link";
import { signOut } from "next-auth/react";

interface ContadorProps {
  acessos: number;
  unicos: number;
  dataAtualizacao: string;
}

interface AdminHeaderClientProps {
  usuario: AdminUser | null;
  contador: ContadorProps;
}

export function AdminHeaderClient({ usuario, contador }: AdminHeaderClientProps) {
  
  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/admin/login" });
  };

  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
      <div>
        <Link href="/" className="inline-flex items-center gap-2 rounded-lg bg-yellow-400/20 px-4 py-2 text-sm font-bold text-yellow-900 transition hover:bg-yellow-400/40">
          <ArrowLeft size={16} strokeWidth={2.5} />
          Voltar para o site
        </Link>
        <p className="mt-6 text-sm font-bold uppercase tracking-widest text-red-600">
          Admin Hot Dogueres
        </p>
        <h1 className="mt-2 text-4xl font-extrabold text-slate-900 lg:text-5xl">
          Painel de Controle
        </h1>
        <p className="mt-3 max-w-2xl text-base text-slate-500">
          Visão geral da sua operação. Acompanhe métricas, atividades recentes e gerencie todas as áreas do sistema.
        </p>
      </div>

      <div className="flex-shrink-0 space-y-4">
        {/* User Info */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="font-bold text-slate-800">{usuario?.nome || "Admin"}</p>
            <p className="text-sm text-slate-500">Administrador</p>
          </div>
          <img className="h-14 w-14 rounded-full object-cover border-4 border-white shadow-md" src={usuario?.avatar_url || `https://ui-avatars.com/api/?name=${usuario?.nome || 'A'}&background=random`} alt="Avatar do usuário" />
        </div>
        
        {/* Contador */}
        <div className="rounded-2xl bg-slate-50 p-3 text-center border border-slate-100">
           <div className="flex justify-around items-center gap-4">
                <div>
                    <p className="text-xs font-medium text-slate-500">Acessos</p>
                    <p className="text-2xl font-extrabold text-slate-900">{contador.acessos}</p>
                </div>
                 <div>
                    <p className="text-xs font-medium text-slate-500">Únicos</p>
                    <p className="text-2xl font-extrabold text-slate-900">{contador.unicos}</p>
                </div>
            </div>
             <p className="text-[10px] text-slate-400 mt-2">Atualizado em: {contador.dataAtualizacao}</p>
        </div>

        {/* Botão Sair */}
        <button 
            onClick={handleSignOut}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-slate-200 px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-300">
            <LogOut size={16} strokeWidth={2.5} />
            Sair da conta
        </button>
      </div>
    </div>
  );
}
  