// Em: src/app/admin/painel/page.tsx (Refatorado)
export const dynamic = "force-dynamic";

import Link from "next/link";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { verificarAdmin } from "../lib/auth";
import { AdminHeader } from "@/components/admin/AdminHeader"; 
// Ajustei o caminho para o padrão com "@" e usei as chaves {}.
 // O Header já é dinâmico
import { PainelCard } from "@/components/admin/PainelCard";
import { FileText, Users, Heart, User, Package } from "lucide-react";

// Lista de cards de navegação (continua estática, o que está correto)
const cardsNavegacao = [
  { href: "/admin/pedidos", titulo: "Pedidos", cor: "bg-red-600" },
  { href: "/admin/relatorios", titulo: "Relatórios", cor: "bg-blue-700" },
  { href: "/admin/produtos", titulo: "Produtos", cor: "bg-yellow-500" },
  { href: "/admin/impacto-social", titulo: "Impacto Social", cor: "bg-green-600" },
  { href: "/admin/lives", titulo: "Lives", cor: "bg-purple-600" },
  { href: "/admin/teste-compra", titulo: "Teste Compra", cor: "bg-gray-950" },
];

async function getIndicadores() {
  // Buscamos os dados em paralelo para otimizar o carregamento
  const [
    { count: pedidos },
    { count: membros },
    { count: voluntarios },
    { count: parceiros },
  ] = await Promise.all([
    supabaseAdmin.from("pedidos").select("*", { count: "exact", head: true }),
    supabaseAdmin.from("clube_membros").select("*", { count: "exact", head: true }),
    supabaseAdmin.from("voluntarios").select("*", { count: "exact", head: true }),
    supabaseAdmin.from("parceiros_empresas").select("*", { count: "exact", head: true }),
  ]);

  return {
    pedidos: pedidos ?? 0,
    membros: membros ?? 0,
    voluntarios: voluntarios ?? 0,
    parceiros: parceiros ?? 0,
  };
}

export default async function AdminPainelPage() {
  const usuario = await verificarAdmin("/admin/painel");
  const indicadores = await getIndicadores();

  return (
    <main className="min-h-screen bg-[#FFF8E7] px-4 py-8 text-gray-950 md:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <AdminHeader
          titulo="Painel Administrativo"
          descricao="Visão geral da Hot Dogueres: pedidos, produtos, relatórios, impacto social, lives, clube de membros e programas mensais."
          usuario={usuario}
        />

        {/* Indicadores agora dinâmicos */}
        <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <PainelCard icone={<FileText />} titulo="Pedidos" valor={indicadores.pedidos} tema="red" />
          <PainelCard icone={<Heart />} titulo="Membros Clube" valor={indicadores.membros} tema="blue" />
          <PainelCard icone={<Users />} titulo="Voluntários" valor={indicadores.voluntarios} tema="green" />
          <PainelCard icone={<User />} titulo="Parceiros" valor={indicadores.parceiros} tema="yellow" />
        </section>

        {/* Navegação */}
        <section>
            <h2 className="mb-4 text-2xl font-black text-gray-950">Acessar áreas</h2>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {cardsNavegacao.map((card) => (
                <Link key={card.href} href={card.href}
                    className={`group rounded-3xl p-6 shadow-xl transition hover:-translate-y-1 hover:shadow-2xl ${card.cor}`}
                >
                    <h3 className="text-2xl font-black text-white">{card.titulo}</h3>
                    <p className="mt-6 font-black text-white text-opacity-80 group-hover:text-opacity-100">
                        Acessar área →
                    </p>
                </Link>
            ))}
            </div>
        </section>

        <section className="rounded-3xl border-4 border-yellow-300 bg-yellow-50 p-6 shadow-xl">
          <h2 className="text-2xl font-black text-yellow-900">Organização recomendada</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-5"><h3 className="font-black text-gray-950">1. Produtos</h3><p className="mt-2 text-sm font-bold text-gray-600">Cadastrar livros, ingressos, camisas, kits, clube de membros, programa de parceiros e plano de ração.</p></div>
            <div className="rounded-2xl bg-white p-5"><h3 className="font-black text-gray-950">2. Teste de compra</h3><p className="mt-2 text-sm font-bold text-gray-600">Simular compra dos principais produtos antes de liberar o fluxo oficial.</p></div>
            <div className="rounded-2xl bg-white p-5"><h3 className="font-black text-gray-950">3. Relatórios</h3><p className="mt-2 text-sm font-bold text-gray-600">Conferir vendas mensais e anuais, produtos vendidos, ingressos, camisas, alimentos e clube de membros.</p></div>
          </div>
        </section>
      </div>
    </main>
  );
}
