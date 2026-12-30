// Em: src/app/admin/produtos/page.tsx

import { verificarAdmin } from "@/app/admin/lib/auth";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { produtosCadastrados } from "@/config/produtos";
import { ProdutoCard } from "./ProdutoCard";

export const dynamic = "force-dynamic";

export default async function AdminProdutosPage() {
  const usuario = await verificarAdmin("/admin/produtos");

  const itensParaSite = [
    "Livro Hot Dogueres",
    "Kit Alimentação",
    "Kit Ração",
    "Projeto Ração",
    "Programa de Parceiros Empresa",
    "Clube de Membros com assinatura recorrente",
  ];

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">
        <AdminHeader
          titulo="Produtos e Programas"
          subtitulo="Gerencie produtos da loja, livros, ingressos, kits, clube de membros, projeto ração e programa de parceiros."
          usuario={usuario}
        />

        <section className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {produtosCadastrados.map((produto) => (
            <ProdutoCard key={produto.nome} produto={produto} />
          ))}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border-2 border-dashed border-gray-300 bg-white p-6">
            <h2 className="text-xl font-black text-gray-800">
              Próximos Passos: Cadastro Real
            </h2>
            <p className="mt-3 text-sm font-bold leading-relaxed text-gray-600">
              Esta tela já organiza todos os produtos e programas da Hot Dogueres. O próximo passo é conectar a um banco de dados para cadastrar preço, estoque, imagem, descrição e link de checkout.
            </p>
          </article>

          <article className="rounded-3xl bg-yellow-50 p-6 ring-2 ring-yellow-200">
            <h2 className="text-xl font-black text-yellow-900">
              Itens que precisam entrar no site
            </h2>
            <ul className="mt-4 grid list-disc list-inside gap-2 text-sm font-bold text-yellow-950">
              {itensParaSite.map(item => <li key={item}>{item}</li>)}
            </ul>
          </article>
        </section>
      </div>
    </main>
  );
}
