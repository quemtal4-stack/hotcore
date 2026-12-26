// Em: src/app/transparencia/page.tsx (VERSÃO ATUALIZADA)

import FormularioCadastroInstituicao from "@/components/FormularioCadastroInstituicao";
import SetasNavegacao from "@/components/SetasNavegacao"; // Importando o componente de navegação

export default function PaginaTransparencia() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="text-center">
        <h1 className="text-4xl font-black text-gray-900 md:text-5xl">
          Portal da Transparência
        </h1>
        <p className="mt-4 text-lg text-gray-600 md:text-xl">
          Confiança se constrói com clareza. Aqui você encontra todas as
          informações sobre nosso ecossistema financeiro e de impacto.
        </p>
      </header>

      {/* SEÇÃO DA POLÍTICA DE IMPACTO (ATUALIZADA COM TRANSPARÊNCIA RADICAL) */}
      <section className="mt-12 md:mt-16">
        <h2 className="text-3xl font-bold text-gray-800">
          Nossa Política Financeira e de Impacto
        </h2>
        <div className="prose prose-lg mt-6 max-w-none rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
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
              que é diretamente direcionado para nossa missão. Ele é dividido
              em duas frentes:
              <ul>
                <li>
                  <strong>30% para Doações Imediatas:</strong> Valor usado para a
                  compra de alimentos e ração que são distribuídos após o ciclo
                  de eventos.
                </li>
                <li>
                  <strong>5% para Fundo de Reserva:</strong> Uma reserva
                  estratégica para emergências e para garantir a
                  sustentabilidade do instituto a longo prazo.
                </li>
              </ul>
            </li>
          </ul>
          <p>
            Este modelo garante que, além de criar eventos incríveis, estamos
            construindo uma fundação sólida para continuar ajudando cada vez
            mais pessoas e animais.
          </p>
        </div>
      </section>

      {/* Seção de Cadastro de Instituições */}
      <section id="cadastro-ajuda" className="mt-12 scroll-mt-20 md:mt-16">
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

      {/* SETA DE NAVEGAÇÃO PARA VOLTAR AO CALENDÁRIO */}
      <div className="mt-16">
        <SetasNavegacao
          anterior="/calendario-2027"
          labelAnterior="Voltar para Calendário 2027"
        />
      </div>
    </main>
  );
}
