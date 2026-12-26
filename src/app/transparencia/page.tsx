// src/app/transparencia/page.tsx

import FormularioCadastroInstituicao from "@/components/FormularioVoluntario";

// src/app/transparencia/page.tsx

// import FormularioCadastroInstituicao from "@/components/FormularioCadastroInstituicao"; // LINHA COMENTADA

export default function PaginaTransparencia() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      {/* O header e as outras seções continuam aqui... */}
       <header className="text-center">
        <h1 className="text-4xl font-black text-gray-900 md:text-5xl">
          Portal da Transparência
        </h1>
        <p className="mt-4 text-lg text-gray-600 md:text-xl">
          Acreditamos que a confiança é construída com clareza e honestidade.
          Aqui você encontra todas as informações sobre nosso ecossistema.
        </p>
      </header>

      {/* Seção de Contatos */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold text-gray-800">
          Nossos Contatos e Endereço
        </h2>
        <div className="mt-6 space-y-4 rounded-lg border border-gray-200 bg-white p-6">
          <p><strong>E-mail:</strong> contato@hotdogueres.com.br</p>
          <p><strong>Endereço:</strong> [Seu Endereço Físico ou de Correspondência]</p>
          <p><strong>CNPJ:</strong> [Seu CNPJ, se aplicável]</p>
        </div>
      </section>

      {/* Seção da Política do Ecossistema */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold text-gray-800">
          Nossa Política e Compromisso
        </h2>
        <div className="prose prose-lg mt-6 max-w-none rounded-lg border border-gray-200 bg-white p-6">
          <p>
            Nosso modelo de impacto social é simples e direto: <strong>100% do lucro</strong> obtido com a venda de ingressos para nossos eventos é revertido para a compra de alimentos e ração.
          </p>
          <p>
            Não utilizamos esse recurso para custos operacionais do Instituto. A arrecadação dos ingressos é um pilar exclusivo para a ajuda direta, garantindo que cada participante de um evento contribua para alimentar pessoas e animais necessitados.
          </p>
        </div>
      </section>


      {/* Seção de Cadastro de Instituições */}
      <section id="cadastro-ajuda" className="mt-16 scroll-mt-20">
        <h2 className="text-3xl font-bold text-gray-800">
          Sua ONG ou Instituição Precisa de Ajuda?
        </h2>
        <p className="mt-4 text-lg text-gray-600">
          Se você faz parte de uma organização que distribui alimentos ou cuida de animais, cadastre-se abaixo para entrar em nossa lista de potenciais beneficiários.
        </p>
        <div className="mt-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
           {/* <FormularioCadastroInstituicao /> */} {/* LINHA COMENTADA */}
           <p className="text-center font-semibold text-gray-700">
            (Em breve: formulário de cadastro para instituições)
           </p>
        </div>
      </section>
    </main>
  );
}
