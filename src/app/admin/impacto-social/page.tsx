// Em: src/app/admin/impacto-social/page.tsx

export const dynamic = "force-dynamic";

import { verificarAdmin } from "@/app/admin/lib/auth";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { PainelImpactoAcumulado } from "@/components/PainelImpactoAcumulado";

export default async function AdminImpactoSocialPage() {
  const usuario = await verificarAdmin("/admin/impacto-social");

  return (
    <main className="min-h-screen bg-[#FFF8E7] px-4 py-8 text-gray-950 md:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <AdminHeader
          titulo="Impacto Social"
          subtitulo="Acompanhe números, ações solidárias, famílias ajudadas, alimentos arrecadados e impacto do projeto."
          usuario={usuario}
        />
        
        {/* O componente agora busca e renderiza seus próprios dados */}
        <PainelImpactoAcumulado />

        <section className="rounded-3xl border-4 border-green-200 bg-green-50 p-6 shadow-xl">
          <h2 className="text-2xl font-black text-green-900">
            Próximo passo
          </h2>

          <p className="mt-3 text-sm font-bold leading-relaxed text-green-900">
            Agora que a página é dinâmica, o próximo passo é modificar o arquivo <strong>src/lib/impacto-helpers.ts</strong> para que a função <strong>getDadosDeImpacto</strong> busque os dados reais do Supabase, em vez de usar a lista estática.
          </p>
        </section>
      </div>
    </main>
  );
}
