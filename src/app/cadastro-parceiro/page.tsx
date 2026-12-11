import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import SetasNavegacao from "@/components/SetasNavegacao";

export const metadata: Metadata = {
  title: "Cadastro de Parceiro | Hot Dogueres",
  description:
    "Conheça as modalidades, condições e benefícios do Programa de Parcerias Empresariais Hot Dogueres.",
};

const etapas = [
  {
    numero: "01",
    titulo: "Apresentação",
    texto:
      "A empresa informa seu interesse, a modalidade desejada e os dados de contato do responsável.",
    cor: "red",
  },
  {
    numero: "02",
    titulo: "Análise",
    texto:
      "A equipe avalia a disponibilidade de vagas, o enquadramento da empresa e a proposta comercial.",
    cor: "yellow",
  },
  {
    numero: "03",
    titulo: "Formalização",
    texto:
      "Após a aprovação das condições, a parceria é formalizada por contrato.",
    cor: "dark",
  },
] as const;

const regrasParceria = [
  {
    titulo: "Abertura das parcerias",
    texto:
      "As parcerias empresariais terão início em janeiro, com vagas limitadas por modalidade e análise prévia da empresa interessada.",
    destaque: "Início em janeiro",
    numero: "01",
  },
  {
    titulo: "Dia de pagamento",
    texto:
      "O pagamento das parcelas mensais deverá ser realizado até o dia 5 de cada mês, mantendo a empresa ativa no programa.",
    destaque: "Vencimento dia 5",
    numero: "02",
  },
  {
    titulo: "Atrasos e negociação",
    texto:
      "Em caso de atraso, poderão ser aplicados multa e juros. Se o pagamento não for regularizado ou negociado até o dia 25, a parceria poderá ser cancelada automaticamente.",
    destaque: "Prazo limite dia 25",
    numero: "03",
  },
  {
    titulo: "Retirada da marca",
    texto:
      "Empresas com parceria cancelada terão suas logos retiradas dos materiais, páginas e ativações dos próximos eventos.",
    destaque: "Atualização dos materiais",
    numero: "04",
  },
];

const modalidades = [
  {
    numero: "01",
    titulo: "Plano Mensal",
    valor: "R$ 10.000/mês",
    etiqueta: "Participação recorrente",
    texto:
      "Modalidade para empresas que desejam presença recorrente nas ações, campanhas e eventos Hot Dogueres.",
    itens: [
      "Vagas limitadas",
      "Participação mensal",
      "Presença em páginas e ativações",
      "Elegibilidade ao programa de bonificação",
    ],
  },
  {
    numero: "02",
    titulo: "Patrocínio por Evento",
    valor: "Sob proposta",
    etiqueta: "Apoio pontual",
    texto:
      "Opção para empresas que desejam apoiar eventos específicos, com exposição vinculada à ação escolhida.",
    itens: [
      "Participação pontual",
      "Exposição vinculada ao evento",
      "Associação direta ao projeto",
      "Proposta adequada à ação",
    ],
  },
  {
    numero: "03",
    titulo: "Bonificação Empresarial",
    valor: "Por desempenho",
    etiqueta: "Conforme regulamento",
    texto:
      "Empresas em dia poderão participar dos programas de bonificação alimentar e de ração, conforme as regras aplicáveis.",
    itens: [
      "Participação no Ranking do Bem",
      "Participação no Ranking da Ração",
      "Elegibilidade para empresas adimplentes",
      "Possibilidade de destaque anual",
    ],
  },
];

const beneficios = [
  {
    numero: "01",
    titulo: "Impacto social visível",
    texto:
      "A empresa participa de ações de arrecadação de alimentos e ração, eventos solidários e campanhas públicas.",
  },
  {
    numero: "02",
    titulo: "Acompanhamento",
    texto:
      "As empresas poderão acompanhar a evolução das campanhas, metas e rankings pelo site.",
  },
  {
    numero: "03",
    titulo: "Associação de marca",
    texto:
      "A marca parceira pode se associar a projetos voltados à comunidade, às famílias, aos animais e ao impacto local.",
  },
  {
    numero: "04",
    titulo: "Reconhecimento",
    texto:
      "Empresas adimplentes poderão participar das bonificações de alimentos e ração, conforme o regulamento do programa.",
  },
];

function Etiqueta({
  children,
  variante = "vermelha",
}: {
  children: ReactNode;
  variante?: "vermelha" | "amarela" | "neutra";
}) {
  const estilos = {
    vermelha: "bg-red-50 text-red-800 ring-red-100",
    amarela: "bg-amber-100 text-amber-900 ring-amber-200",
    neutra: "bg-white text-slate-700 ring-slate-200",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.12em] ring-1 ${estilos[variante]}`}
    >
      {children}
    </span>
  );
}

function TituloSecao({
  etiqueta,
  titulo,
  descricao,
}: {
  etiqueta: string;
  titulo: string;
  descricao?: string;
}) {
  return (
    <div className="max-w-3xl">
      <Etiqueta>{etiqueta}</Etiqueta>

      <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-950 md:text-4xl">
        {titulo}
      </h2>

      {descricao && (
        <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
          {descricao}
        </p>
      )}
    </div>
  );
}

function CartaoEtapa({ etapa }: { etapa: (typeof etapas)[number] }) {
  const estilos = {
    red: {
      fundo: "bg-red-700",
      numero: "bg-white/15 text-white",
      texto: "text-red-100",
    },
    yellow: {
      fundo: "bg-amber-100",
      numero: "bg-white text-red-800",
      texto: "text-slate-600",
    },
    dark: {
      fundo: "bg-slate-950",
      numero: "bg-white/10 text-amber-300",
      texto: "text-slate-300",
    },
  };

  const estilo = estilos[etapa.cor];

  return (
    <article className={`rounded-3xl p-6 shadow-sm ${estilo.fundo}`}>
      <span
        className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-black ${estilo.numero}`}
      >
        {etapa.numero}
      </span>

      <h3
        className={`mt-5 text-xl font-black ${
          etapa.cor === "yellow" ? "text-slate-950" : "text-white"
        }`}
      >
        {etapa.titulo}
      </h3>

      <p className={`mt-3 text-sm leading-relaxed ${estilo.texto}`}>
        {etapa.texto}
      </p>
    </article>
  );
}

export default function CadastroParceiroPage() {
  return (
    <main className="min-h-screen bg-[#FFF8E7] text-slate-950">
      <SetasNavegacao
        anterior="/parceiros-empresas"
        proxima="/calendario-2027"
        labelAnterior="Voltar para parceiros empresas"
        labelProxima="Ir para o Calendário 2027"
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="relative isolate overflow-hidden rounded-[2rem] bg-slate-950 text-white shadow-xl">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-red-600/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-amber-300/10 blur-3xl" />

          <div className="relative grid gap-8 p-6 sm:p-9 md:p-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <header className="flex flex-col justify-center">
              <Etiqueta variante="amarela">
                Programa de Parcerias Empresariais
              </Etiqueta>

              <h1 className="mt-6 max-w-3xl text-4xl font-black leading-[1.06] tracking-tight md:text-6xl">
                Sua empresa pode fazer parte de algo maior.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
                Conheça as modalidades, as condições comerciais e as etapas
                necessárias para participar do Programa de Parcerias
                Empresariais Hot Dogueres.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="#modalidades"
                  className="inline-flex items-center justify-center rounded-xl bg-red-600 px-6 py-4 text-sm font-black text-white transition hover:bg-red-500"
                >
                  Conhecer as modalidades
                </Link>

                <Link
                  href="#cadastro"
                  className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-sm font-black text-white transition hover:bg-white/10"
                >
                  Sobre o cadastro
                </Link>

                <Link
                  href="/contrato-parceiro"
                  className="inline-flex items-center justify-center rounded-xl bg-amber-300 px-6 py-4 text-sm font-black text-slate-950 transition hover:bg-amber-200"
                >
                  Ver contrato para assinatura
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-slate-200">
                  Parcerias empresariais
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-slate-200">
                  Projetos e eventos
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-slate-200">
                  Análise e contrato
                </span>
              </div>
            </header>

            <aside className="rounded-[1.75rem] border border-white/10 bg-white/5 p-3 shadow-2xl">
              <div className="overflow-hidden rounded-[1.35rem] bg-[#FFF8E7]">
                <Image
                  src="/images/contrato-de-parceria.png"
                  alt="Ilustração de uma parceria empresarial apoiando o projeto Hot Dogueres"
                  width={700}
                  height={520}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>

              <div className="p-4 sm:p-5">
                <p className="text-xs font-black uppercase tracking-[0.14em] text-amber-300">
                  Parceria com propósito
                </p>

                <h2 className="mt-2 text-2xl font-black">
                  Presença conectada a ações reais.
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Participe de campanhas, eventos, arrecadações e projetos com
                  impacto na comunidade.
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <TituloSecao
              etiqueta="Como funciona"
              titulo="Um processo claro, do interesse à formalização."
              descricao="A entrada no programa é feita em etapas, com análise da disponibilidade e definição das condições comerciais."
            />

            <Link
              href="/parceiros-empresas"
              className="inline-flex w-fit items-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-black text-slate-800 shadow-sm transition hover:border-red-200 hover:text-red-700"
            >
              Ver programa completo
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {etapas.map((etapa) => (
              <CartaoEtapa key={etapa.numero} etapa={etapa} />
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm md:p-9">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <TituloSecao
              etiqueta="Regras comerciais"
              titulo="Como funcionam os pagamentos."
              descricao="As condições abaixo ajudam a manter previsibilidade e organização para as empresas participantes."
            />

            <p className="max-w-sm rounded-2xl bg-[#FFF8E7] p-4 text-sm font-semibold leading-relaxed text-slate-600">
              Os detalhes finais da parceria serão definidos na proposta e no
              contrato.
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {regrasParceria.map((regra) => (
              <article
                key={regra.titulo}
                className="group rounded-3xl border border-slate-200 bg-[#FFFDF8] p-5 transition hover:-translate-y-0.5 hover:border-red-200 hover:shadow-lg md:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-xs font-black text-red-700">
                    {regra.numero}
                  </span>

                  <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-black uppercase tracking-wide text-red-700 ring-1 ring-red-100">
                    {regra.destaque}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-black text-slate-950">
                  {regra.titulo}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {regra.texto}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 overflow-hidden rounded-[2rem] bg-slate-950 text-white">
          <div className="grid gap-6 p-6 md:grid-cols-[1.2fr_0.8fr] md:items-center md:p-9">
            <div>
              <Etiqueta variante="amarela">Assinatura durante o ano</Etiqueta>

              <h2 className="mt-4 text-3xl font-black leading-tight md:text-4xl">
                Entrada no plano mensal até agosto.
              </h2>

              <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
                O pacote mensal poderá ser assinado até agosto. Caso a empresa
                entre após janeiro, deverá quitar no ato da assinatura os meses
                correspondentes de janeiro até o mês de entrada, conforme a
                regra comercial do programa.
              </p>
            </div>

            <aside className="rounded-3xl bg-white p-6 text-slate-950">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-red-700">
                Importante
              </p>

              <h3 className="mt-3 text-2xl font-black">
                A mensalidade permanece como referência comercial.
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Essa condição busca preservar a valorização da parceria e
                manter uma base comercial consistente.
              </p>
            </aside>
          </div>
        </section>

        <section id="modalidades" className="scroll-mt-8 py-12 md:py-16">
          <TituloSecao
            etiqueta="Modalidades de parceria"
            titulo="Escolha a forma de participação mais adequada."
            descricao="Cada modalidade tem um formato próprio de participação. A disponibilidade e as condições serão confirmadas durante a análise."
          />

          <div className="mt-7 grid gap-5 lg:grid-cols-3">
            {modalidades.map((modalidade, index) => (
              <article
                key={modalidade.titulo}
                className={`flex h-full flex-col rounded-[1.75rem] border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
                  index === 0
                    ? "border-red-200 ring-1 ring-red-100"
                    : "border-slate-200"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-xs font-black text-white">
                    {modalidade.numero}
                  </span>

                  <span className="rounded-full bg-[#FFF8E7] px-3 py-2 text-[10px] font-black uppercase tracking-wide text-slate-600">
                    {modalidade.etiqueta}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-black text-slate-950">
                  {modalidade.titulo}
                </h3>

                <p className="mt-3 inline-flex w-fit rounded-xl bg-red-50 px-4 py-2 text-sm font-black text-red-800">
                  {modalidade.valor}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {modalidade.texto}
                </p>

                <ul className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                  {modalidade.itens.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm font-semibold leading-relaxed text-slate-700"
                    >
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100 text-[10px] font-black text-green-800">
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] bg-amber-100/70 p-6 md:p-9">
          <TituloSecao
            etiqueta="Benefícios para empresas em dia"
            titulo="Participação, reconhecimento e impacto social."
            descricao="Os benefícios e formas de reconhecimento dependem das regras do programa, da modalidade contratada e da disponibilidade de cada ação."
          />

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {beneficios.map((beneficio) => (
              <article
                key={beneficio.titulo}
                className="rounded-3xl border border-white bg-white p-5 shadow-sm md:p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-xs font-black text-red-700">
                    {beneficio.numero}
                  </span>

                  <div>
                    <h3 className="text-lg font-black text-slate-950">
                      {beneficio.titulo}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {beneficio.texto}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="cadastro" className="scroll-mt-8 py-12 md:py-16">
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="rounded-[2rem] bg-red-700 p-6 text-white shadow-lg md:p-9">
              <Etiqueta variante="neutra">Próximo passo</Etiqueta>

              <h2 className="mt-5 text-3xl font-black leading-tight md:text-4xl">
                Cadastro empresarial
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-red-50">
                Esta página apresenta as modalidades e condições do programa.
                O formulário online para envio dos dados da empresa ainda não
                está disponível neste arquivo.
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-red-100">
                Quando o formulário estiver conectado ao processo de análise,
                será possível enviar as informações diretamente por esta página.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/parceiros-empresas"
                  className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-4 text-sm font-black text-red-800 transition hover:bg-red-50"
                >
                  Revisar o programa de parcerias
                </Link>

                <Link
                  href="/contrato-parceiro"
                  className="inline-flex items-center justify-center rounded-xl bg-amber-300 px-6 py-4 text-sm font-black text-slate-950 transition hover:bg-amber-200"
                >
                  Ver contrato para assinatura
                </Link>
              </div>
            </article>

            <aside className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm md:p-9">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-red-700">
                Informações previstas para o cadastro
              </p>

              <h3 className="mt-3 text-2xl font-black text-slate-950">
                Dados que poderão ser solicitados
              </h3>

              <ul className="mt-5 space-y-3">
                {[
                  "Razão social e nome fantasia",
                  "CNPJ e segmento da empresa",
                  "Nome do responsável",
                  "Telefone e e-mail para contato",
                  "Modalidade de interesse",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm font-semibold leading-relaxed text-slate-700"
                  >
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100 text-[10px] font-black text-green-800">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl bg-[#FFF8E7] p-4">
                <p className="text-xs font-black uppercase tracking-[0.14em] text-red-700">
                  Contrato
                </p>

                <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-600">
                  A minuta do contrato já pode ser acessada para leitura,
                  conferência e impressão.
                </p>

                <Link
                  href="/contrato-parceiro"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-center text-sm font-black text-white transition hover:bg-slate-800"
                >
                  Abrir contrato
                </Link>
              </div>
            </aside>
          </div>
        </section>

        <nav className="flex flex-col gap-3 border-t border-slate-200 py-8 sm:flex-row">
          <Link
            href="/parceiros-empresas"
            className="inline-flex items-center justify-center rounded-xl bg-slate-950 px-7 py-4 text-center text-sm font-black text-white transition hover:bg-slate-800"
          >
            Voltar para parcerias
          </Link>

          <Link
            href="/impacto-social"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-7 py-4 text-center text-sm font-black text-slate-800 transition hover:border-red-200 hover:text-red-700"
          >
            Conhecer o impacto social
          </Link>
        </nav>
      </div>
    </main>
  );
}
