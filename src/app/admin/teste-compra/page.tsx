// Em: src/app/admin/teste-compra/page.tsx (Refatorado)
export const dynamic = "force-dynamic";

import { AlertTriangle } from "lucide-react";
import { verificarAdmin } from "@/app/admin/lib/auth";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { ProdutoTesteCard } from "./ProdutoTesteCard";
import type { Produto } from "@/types/produtos";

// Função dedicada para buscar os produtos reais do banco de dados
async function getProdutosFromDB(): Promise<Produto[]> {
  const { data: produtos, error } = await supabaseAdmin
    .from("produtos")
    .select("*")
    .order("ordem", { ascending: true })
    .order("titulo", { ascending: true });

  if (error) {
    console.error("Erro ao buscar produtos para teste:", error.message);
    // Retorna um array vazio em caso de erro para a página não quebrar
    return [];
  }

  // O Supabase pode retornar tipos diferentes, garantimos a consistência aqui
  return (produtos as Produto[]) || [];
}

export default async function TestesCompraAdminPage() {
  const usuario = await verificarAdmin("/admin/teste-compra");
  const produtosDoBanco = await getProdutosFromDB();

  // A lógica de aplicar o valor de teste agora opera sobre os dados "ao vivo"
  const produtosTesteAdmin = produtosDoBanco.map((produto) => ({
    ...produto,
    valor: 1, // Valor fixo de teste
    valor_membro: typeof produto.valor_membro === 'number' ? 1 : undefined,
  }));

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
      <section className="mx-auto max-w-6xl">
        <AdminHeader
          titulo="Teste de Compra"
          subtitulo="Área para simular compras com valor de R$ 1,00, usando os produtos reais do site."
          usuario={usuario}
        />

        <div className="mb-8 flex items-start gap-4 rounded-2xl border border-yellow-500/30 bg-yellow-500/10 p-5">
          <AlertTriangle className="h-6 w-6 flex-shrink-0 text-yellow-400" />
          <div>
            <p className="font-bold text-yellow-300">
              Atenção: Modo de Teste Ativado
            </p>
            <p className="mt-1 text-sm text-zinc-400">
              Todos os produtos abaixo estão com valor de <strong>R$ 1,00</strong>.
              Esta alteração é exclusiva desta página e não afeta os valores reais do site.
            </p>
          </div>
        </div>

        {produtosTesteAdmin.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* O render agora é limpo, apenas mapeando e chamando o componente especializado */}
            {produtosTesteAdmin.map((produto) => (
              <ProdutoTesteCard key={produto.id} produto={produto} />
            ))}
          </div>
        ) : (
          <div className="text-center rounded-2xl border border-dashed border-zinc-700 bg-zinc-900 p-12">
            <h3 className="text-lg font-bold text-zinc-300">Nenhum produto encontrado</h3>
            <p className="mt-2 text-sm text-zinc-500">
              Não foi possível carregar os produtos do banco de dados. Verifique a conexão ou se há produtos cadastrados.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
