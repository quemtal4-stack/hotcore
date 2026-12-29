// Em: src/app/admin/parceiros/page.tsx (CORRIGIDO)
"use client";

import { AdminHeader } from "@/components/admin/AdminHeader";
import { useCotasParcerias } from "@/hooks/useCotasParcerias";
import { formatarMoeda } from "@/lib/formatters";

// --- Imports Corrigidos ---
// Usando o alias @/ para apontar para o caminho absoluto a partir de src/
import { CotasForm } from "@/app/admin/cotas-parcerias/CotasForm";
import { CotasTable } from "@/app/admin/cotas-parcerias/CotasTable";
import { ModeloCard } from "@/app/admin/cotas-parcerias/ModeloCard";

export default function AdminParceirosPage() {
  const {
    cotas,
    formState,
    mostraOpcoesPermuta,
    valorNumerico,
    handleFormChange,
    preencherFormulario,
    adicionarCota,
    limparFormulario,
    alternarStatus,
    removerCota,
  } = useCotasParcerias();

  // NOTE: A prop 'usuario' do AdminHeader foi removida porque esta é uma página Client-Side
  // e a verificação de admin deve ser feita de outra forma (ex: em um layout ou com um hook).
  // Por enquanto, focamos na funcionalidade principal.

  return (
    <main className="min-h-screen bg-gradient-to-br from-red-50 via-yellow-50 to-orange-50 px-4 py-6 text-gray-950 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <AdminHeader
          titulo="Cotas e Permutas"
          subtitulo="Configure as modalidades que serão usadas no cadastro de parceiros e no contrato."
        />

        <section className="grid gap-4 md:grid-cols-3">
          <ModeloCard
            tipo="Modelo fixo"
            titulo="Cota Alimentação"
            descricao={`Valor padrão de ${formatarMoeda(10000)} para campanhas de alimentação.`}
            cor="red"
            onClick={() => preencherFormulario({ nome: "Cota Alimentação", modalidade: "cota_fixa", valorReferencia: "10000", valorEditavel: false, descricao: "Cota fixa de R$ 10.000,00 destinada ao apoio direto das campanhas de alimentação e impacto social." })}
          />
          <ModeloCard
            tipo="Permuta anual"
            titulo="Água anual"
            descricao="Modelo com valor de referência editável para contrato."
            cor="blue"
            onClick={() => preencherFormulario({ nome: "Permuta Água Anual", modalidade: "permuta_anual", opcaoPermuta: "agua", valorReferencia: "0", valorEditavel: true, descricao: "Permuta anual para fornecimento de água em ações, eventos e campanhas oficiais da Hot Dogueres." })}
          />
          <ModeloCard
            tipo="Grande evento"
            titulo="Permuta especial"
            descricao="Para estrutura, bebidas, divulgação, serviços ou brindes."
            cor="yellow"
            onClick={() => preencherFormulario({ nome: "Permuta por Grande Evento", modalidade: "permuta_grande_evento", opcaoPermuta: "estrutura", valorReferencia: "0", valorEditavel: true, descricao: "Permuta específica para grandes eventos, podendo envolver estrutura, bebidas, serviços, divulgação ou brindes." })}
          />
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.35fr]">
          <CotasForm
            formState={formState}
            onFormChange={handleFormChange}
            mostraOpcoesPermuta={mostraOpcoesPermuta}
            valorNumerico={valorNumerico}
            onAdicionar={adicionarCota}
            onLimpar={limparFormulario}
          />
          <CotasTable
            cotas={cotas}
            onToggleStatus={alternarStatus}
            onRemove={removerCota}
          />
        </section>
      </div>
    </main>
  );
}
