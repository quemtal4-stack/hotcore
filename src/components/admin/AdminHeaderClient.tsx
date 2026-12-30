// Em: src/components/admin/AdminHeaderClient.tsx (Novo)
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { usePageCounter } from "@/hooks/usePageCounter";
import { formatarNumero, formatarAtualizacao } from "@/lib/formatters";
import { Menu, X, User, LogOut, Loader2 } from "lucide-react";
import type { AdminUser } from "@/app/admin/lib/auth";

const links = [
  { href: "/admin/painel", label: "Painel" },
  { href: "/admin/pedidos", label: "Pedidos" },
  { href: "/admin/produtos", label: "Produtos" },
  { href: "/admin/relatorios", label: "Relatórios" },
  { href: "/admin/voluntarios", label: "Voluntários" },
  { href: "/admin/cotas-parcerias", label: "Cotas/Parcerias" },
  { href: "/admin/impacto-social", label: "Impacto Social" },
  { href: "/admin/lives", label: "Lives" },
  { href: "/admin/clube/membros", label: "Clube" },
  { href: "/admin/teste-compra", label: "Teste Compra" },
];

interface AdminHeaderClientProps {
  usuario: AdminUser | null;
}

export function AdminHeaderClient({ usuario }: AdminHeaderClientProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuAberto, setMenuAberto] = useState(false);
  const { contador: contadorHome, loading: loadingContador } = usePageCounter("/");

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin/login"); // Redirecionamento suave
  }

  const renderContadorValue = (value: number | undefined | null) => {
    if (loadingContador && !contadorHome) {
      return <Loader2 size={16} className="animate-spin text-gray-400" />;
    }
    return formatarNumero(value);
  };

  return (
    <>
      <div className="flex flex-col items-stretch gap-3 md:items-end">
        <div className="flex items-center gap-3 self-end">
          {usuario && (
            <div className="hidden items-center gap-3 rounded-full bg-gray-100 px-4 py-2 md:flex">
              {usuario.avatar_url ? (
                <img src={usuario.avatar_url} alt={usuario.nome} className="h-8 w-8 rounded-full object-cover" />
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-red-700">
                  <User size={16} />
                </div>
              )}
              <div className="text-left">
                <p className="text-xs font-black text-gray-950">{usuario.nome}</p>
                <p className="text-[10px] font-bold text-gray-500">{usuario.email}</p>
              </div>
            </div>
          )}
          <button onClick={handleLogout} className="flex items-center gap-2 rounded-full bg-gray-950 px-6 py-3 text-sm font-black text-white transition hover:bg-red-700">
            <LogOut size={16} /> Sair
          </button>
        </div>

        <div className="w-full rounded-3xl border border-red-100 bg-red-50 p-4 shadow-sm md:w-[320px]">
          <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-red-700">Página inicial</p>
                <p className="mt-1 text-sm font-black text-gray-950">Contador de acessos</p>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-[10px] font-black text-red-700 shadow-sm">/</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white p-3">
                <p className="text-[10px] font-black uppercase tracking-wide text-gray-500">Acessos</p>
                <p className="mt-1 flex h-[32px] items-center text-2xl font-black text-gray-950">
                  {renderContadorValue(contadorHome?.total_acessos)}
                </p>
              </div>
              <div className="rounded-2xl bg-white p-3">
                <p className="text-[10px] font-black uppercase tracking-wide text-gray-500">Únicos</p>
                <p className="mt-1 flex h-[32px] items-center text-2xl font-black text-gray-950">
                  {renderContadorValue(contadorHome?.visitantes_unicos)}
                </p>
              </div>
            </div>
            <p className="mt-3 text-[11px] font-bold text-gray-500">
              Atualizado em:{" "}
              {loadingContador && !contadorHome
                ? "Buscando..."
                : formatarAtualizacao(contadorHome?.updated_at)}
            </p>
        </div>
      </div>
      
      {/* Navegação completa, que depende de hooks do cliente */}
      <nav className="col-span-full mt-8 hidden flex-wrap gap-3 md:flex">
        {links.map((link) => {
          const ativo = pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link key={link.href} href={link.href} className={`rounded-full px-5 py-3 text-sm font-black transition ${ativo ? "bg-red-600 text-white" : "bg-red-100 text-red-700 hover:bg-red-600 hover:text-white"}`}>
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="col-span-full mt-6 md:hidden">
        <button onClick={() => setMenuAberto(!menuAberto)} className="flex w-full items-center justify-between rounded-2xl bg-red-100 px-5 py-3 text-sm font-black text-red-700">
          Menu {menuAberto ? <X size={20} /> : <Menu size={20} />}
        </button>
        {menuAberto && (
          <nav className="mt-3 flex flex-col gap-2 rounded-2xl bg-gray-50 p-3">
            {links.map((link) => {
              const ativo = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link key={link.href} href={link.href} onClick={() => setMenuAberto(false)} className={`rounded-xl px-4 py-3 text-sm font-black transition ${ativo ? "bg-red-600 text-white" : "bg-white text-red-700 hover:bg-red-100"}`}>
                  {link.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </>
  );
}
