// Em: src/app/transparencia/page.tsx (VERSÃO FINAL COM TODOS OS PAINÉIS)

// NOVO IMPORT
import PainelImpactoAcumulado from "@/components/PainelImpactoAcumulado";

import { PainelDeMetas } from "@/components/PainelDeMetas";
import { TermometroCityQuest } from "@/components/TermometroCityQuest";
import FormularioCadastroInstituicao from "@/components/FormularioCadastroInstituicao";
import SetasNavegacao from "@/components/SetasNavegacao";

export default function PaginaTransparencia() {
  return (
    // Mantemos o espaçamento geral para uma boa organização
    <main className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      
      {/* 1. Cabeçalho Principal (Existente) */}
      <header className="text-center">
        <h1 className="text-4xl font-black text-gray-900 md:text-5xl">
          Portal da Transparência
        </h1>
        <p className="mt-4 text-lg text-gray-600 md:text-xl">
          Confiança se constrói com clareza. Acompanhe em tempo real o impacto das nossas ações e a evolução das nossas metas.
        </p>
      </header>
      
      {/* 2. NOVA SEÇÃO: Painel de Impacto Acumulado */}
      <PainelImpactoAcumulado />

      {/* 3. Seção: Painéis de Metas em Tempo Real */}
      <section id="metas-tempo-real" className="space-y-10 scroll-mt-20">
        <PainelDeMetas />
        <TermometroCityQuest eventoId="hot-dogueres-city-quest-2027-01" />
      </section>

      {/* 4. Seção da Política de Impacto (Existente) */}
      <section id="politica-financeira" className="scroll-mt-20">
        <h2 className="text-center text-3xl font-bold text-gray-800 md:text-left">
          Nossa Política Financeira e de Impacto
        </h2>
        <div className="prose prose-lg mt-6 max-w-none rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <p>
            A sustentabilidade e a transparência são os pilares do nosso
            trabalho. Para garantir a continuidade dos eventos e maximizar o
            impacto social, a receita da venda de cada ingresso é distribuída
            de forma clara e responsável:
          </p>
          <ul>
            <li>
              <strong>50% para Custos Operacionais do Evento:</strong> Cobre
              despesas essenciais como local, som, segurança, limpeza e a
              estrutura necessária para realizar eventos de qualidade.
            </li>
            <li>
              <strong>15% para Impostos e Taxas:</strong> Cumprimos com todas as
              obrigações fiscais e taxas de transação para operar de forma 100%
              legal.
            </li>
            <li>
              <strong>35% para o Fundo de Impacto Social:</strong> Este é o valor
              que é diretamente direcionado para nossa missão, usado para a compra de alimentos, ração e outras ações.
            </li>
          </ul>
        </div>
      </section>

      {/* 5. Seção de Cadastro de Instituições (Existente) */}
      <section id="cadastro-ajuda" className="scroll-mt-20">
        <header className="text-center">
          <h2 className="text-3xl font-bold text-gray-800">
            Sua ONG ou Instituição Precisa de Ajuda?
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Se você faz parte de uma organização, preencha o formulário para
            entrar em nosso banco de dados de potenciais beneficiários.
          </p>
        </header>
        <div className="mt-8">
          <FormularioCadastroInstituicao />
        </div>
      </section>

      {/* 6. Seta de Navegação (Existente) */}
      <div className="mt-8">
        <SetasNavegacao
          anterior="/calendario-2027"
          labelAnterior="Voltar para Calendário 2027"
        />
      </div>
    </main>
  );
}
