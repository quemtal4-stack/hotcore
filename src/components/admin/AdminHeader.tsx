"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Menu, X, User, LogOut, Loader2 } from "lucide-react";
import { usePageCounter } from "@/hooks/usePageCounter"; // 1. Importa o novo hook

type AdminHeaderProps = {
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  usuario?: {
    nome?: string | null;
    email?: string | null;
    avatar_url?: string | null;
  } | null;
};

const links = [
  { href: "/admin/painel", label: "Painel" },
  { href: "/admin/pedidos", label: "Pedidos" },
  { href: "/admin/produtos", label: "Produtos" },
  { href: "/admin/relatorios", label: "Relatórios" },
  { href: "/admin/voluntarios", label: "Voluntários" },
  { href: "/admin/cotas-parcerias", label: "Cotas/Parcerias" },
  { href: "/admin/impacto-social", label: "Impacto Social" },
  { href: "/admin/lives", label: "Lives" },
  { href: "/admin/teste-compra", label: "Teste Compra" },
];

// 💡 BOA PRÁTICA: Mover funções de formatação para um arquivo compartilhado,
// por exemplo: src/lib/formatters.ts
function formatarNumero(valor: number) {
  return new Intl.NumberFormat("pt-BR").format(valor);
}

function formatarAtualizacao(valor: string | null) {
  if (!valor) return "Aguardando...";
  try {
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit", month: "2-digit", year: "2-digit",
      hour: "2-digit", minute: "2-digit",
    }).format(new Date(valor));
  } catch {
    return "inválida";
  }
}

export function AdminHeader({
  titulo = "Painel Administrativo",
  subtitulo,
  descricao,
  usuario,
}: AdminHeaderProps) {
  const pathname = usePathname();
  const [menuAberto, setMenuAberto] = useState(false);

  // 2. A lógica de busca de dados foi completamente substituída por uma única linha.
  // O componente agora apenas consome os dados prontos, sem se preocupar em como são obtidos.
  const { contador: contadorHome, loading: loadingContador } = usePageCounter("/");

  const textoSubtitulo =
    descricao ??
    subtitulo ??
    "Gerencie pedidos, produtos, impacto social e lives da Hot Dogueres.";

  // 3. A lógica de logout permanece, mas idealmente seria movida para
  // um hook de autenticação (ex: o `useAdminAuth` que já existe no projeto).
  async function handleLogout() {
    try {
      await supabase.auth.signOut();
      window.location.href = "/admin/login";
    } catch (error) {
      console.error("Erro ao sair:", error);
      window.location.href = "/admin/login";
    }
  }

  // 4. Helper para renderizar o valor do contador com estado de loading.
  const renderContadorValue = (value: number | undefined | null) => {
    if (loadingContador && !contadorHome) {
      return <Loader2 size={16} className="animate-spin text-gray-400" />;
    }
    return formatarNumero(value ?? 0);
  };

  return (
    <header className="rounded-[2rem] bg-white p-6 shadow-xl">
      <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <div>
          <Link href="/" className="inline-flex rounded-full bg-yellow-200 px-5 py-3 text-sm font-black text-gray-950 transition hover:bg-yellow-300">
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

        <div className="flex flex-col gap-3 md:items-end">
          <div className="flex items-center gap-3">
            {usuario && (
              <div className="hidden items-center gap-3 rounded-full bg-gray-100 px-4 py-2 md:flex">
                {usuario.avatar_url ? (
                  <img src={usuario.avatar_url} alt={usuario.nome || "Usuário"} className="h-8 w-8 rounded-full object-cover" />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-red-700">
                    <User size={16} />
                  </div>
                )}
                <div className="text-left">
                  <p className="text-xs font-black text-gray-950">{usuario.nome || "Administrador"}</p>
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
                : formatarAtualizacao(contadorHome?.updated_at ?? null)}
            </p>
          </div>
        </div>
      </div>

      <nav className="mt-8 hidden flex-wrap gap-3 md:flex">
        {links.map((link) => {
          const ativo = pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link key={link.href} href={link.href} className={`rounded-full px-5 py-3 text-sm font-black transition ${ativo ? "bg-red-600 text-white" : "bg-red-100 text-red-700 hover:bg-red-600 hover:text-white"}`}>
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 md:hidden">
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
    </header>
  );
}
