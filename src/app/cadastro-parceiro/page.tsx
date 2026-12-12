import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import SetasNavegacao from "@/components/SetasNavegacao";

export const metadata: Metadata = {
  title: "Cadastro de Parceiro | Hot Dogueres",
  description:
    "Conheça as cotas inteligentes de parceria empresarial do Ecossistema Hot Dogueres.",
};

const etapas = [
  {
    numero: "01",
    titulo: "Escolha da cota",
    texto:
      "A empresa escolhe a modalidade mais alinhada ao seu segmento: alimentação, ração, permuta, evento especial ou Projeto Revela.",
    cor: "red",
  },
  {
    numero: "02",
    titulo: "Análise e disponibilidade",
    texto:
      "A equipe confirma a disponibilidade da vaga, o enquadramento da empresa e as condições comerciais da parceria.",
    cor: "yellow",
  },
  {
    numero: "03",
    titulo: "Contrato e ativação",
    texto:
      "Após aprovação, a empresa preenche o contrato online, formaliza a parceria e passa a integrar os materiais oficiais.",
    cor: "dark",
  },
] as const;

const regrasParceria = [
  {
    titulo: "Parcerias fixas",
    texto:
      "As cotas mensais foram pensadas para criar uma base organizada de empresas parceiras fixas, evitando excesso de marcas soltas e mantendo previsibilidade para o ecossistema.",
    destaque: "Base organizada",
    numero: "01",
  },
  {
    titulo: "Pagamento mensal",
    texto:
      "Nas cotas mensais, o pagamento deverá ser realizado até o dia 5 de cada mês, mantendo a empresa ativa nos materiais, ações e benefícios previstos.",
    destaque: "Vencimento dia 5",
    numero: "02",
  },
  {
    titulo: "Atrasos e cancelamento",
    texto:
      "Caso o pagamento não seja regularizado ou negociado até o dia 25 do respectivo mês, a parceria poderá ser suspensa ou cancelada.",
    destaque: "Prazo limite dia 25",
    numero: "03",
  },
  {
    titulo: "Atualização dos materiais",
    texto:
      "Empresas canceladas ou inativas poderão ter suas marcas retiradas dos materiais futuros, páginas, ativações e divulgações oficiais.",
    destaque: "Materiais oficiais",
    numero: "04",
  },
];

const cotasPrincipais = [
  {
    numero: "01",
    categoria: "Alimentação",
    titulo: "Cota Mensal de Alimentação",
    valor: "12 parcelas de R$ 10.000,00",
    resumo: "Total anual de R$ 120.000,00",
    vagas: "8 vagas",
    modalidadeContrato: "Cota Mensal de Alimentação",
    investimentoContrato: "12 parcelas de R$ 10.000,00 — total anual de R$ 120.000,00",
    etiqueta: "Parceria fixa",
    destaque:
      "Para empresas que desejam participar de forma recorrente dos eventos e campanhas de alimentação do ecossistema.",
    itens: [
      "Visibilidade em todos os eventos oficiais do ecossistema",
      "Participação no Ranking do Bem",
      "Pontuação maior que as cotas de ração",
      "Presença nos materiais institucionais e promocionais",
      "Participação de 10% na bonificação sobre alimentos vendidos através dos ingressos do ecossistema",
      "Vaga limitada para manter organização, fidelidade e valorização da marca parceira",
    ],
  },
  {
    numero: "02",
    categoria: "Alimentação",
    titulo: "Cota Festival Cultural — Alimentação",
    valor: "R$ 150.000,00",
    resumo: "Cota especial para o maior evento do ecossistema",
    vagas: "1 cota",
    modalidadeContrato: "Cota Alimentação — Festival Cultural",
    investimentoContrato: "R$ 150.000,00",
    etiqueta: "Grande evento",
    destaque:
      "Voltada para empresas que desejam presença forte no principal evento cultural do ecossistema.",
    itens: [
      "Divulgação no maior evento do ecossistema",
      "Participação na bonificação de 10% sobre alimentos",
      "Exposição especial vinculada ao Festival Cultural",
      "Presença em materiais estratégicos do evento",
      "Associação direta a uma grande ação cultural e solidária",
    ],
  },
  {
    numero: "03",
    categoria: "Alimentação",
    titulo: "Vaga por Pontos — Alimentação",
    valor: "Bonificação por desempenho",
    resumo: "Para a empresa com maior pontuação no Ranking do Bem",
    vagas: "1 vaga",
    modalidadeContrato: "Cota Alimentação — Vaga por Pontos",
    investimentoContrato: "Bonificação por desempenho no Ranking do Bem",
    etiqueta: "Ranking do Bem",
    destaque:
      "A empresa que mais pontuar poderá ampliar sua participação nos direitos de venda de alimentos.",
    itens: [
      "Vaga destinada à empresa com maior pontuação no Ranking do Bem",
      "Acréscimo de 10% nos direitos de vender alimentos para o ecossistema",
      "Pode totalizar 20% de participação em alimentos, conforme regras aplicáveis",
      "Critério baseado em desempenho, presença, participação e regularidade",
      "Regras detalhadas poderão constar em regulamento próprio",
    ],
  },
  {
    numero: "04",
    categoria: "Alimentação Animal",
    titulo: "Cota Mensal de Ração",
    valor: "12 parcelas de R$ 9.000,00",
    resumo: "Total anual de R$ 108.000,00",
    vagas: "9 vagas",
    modalidadeContrato: "Cota Ração — Plano Mensal",
    investimentoContrato: "12 parcelas de R$ 9.000,00 — total anual de R$ 108.000,00",
    etiqueta: "Parceria fixa",
    destaque:
      "Para empresas que desejam apoiar a causa animal e participar das ações de arrecadação e compra de ração.",
    itens: [
      "Participação recorrente nas ações de alimentação animal",
      "Presença nos materiais oficiais do ecossistema",
      "Pontuação no ranking, com peso menor que alimentação humana",
      "Associação direta às campanhas de apoio aos animais de rua",
      "Vaga limitada para manter organização e previsibilidade",
    ],
  },
  {
    numero: "05",
    categoria: "Alimentação Animal",
    titulo: "Cota Festival Cultural — Ração",
    valor: "R$ 120.000,00",
    resumo: "Cota especial de ração para grande evento",
    vagas: "1 cota",
   modalidadeContrato: "Cota Ração — Festival Cultural",
    investimentoContrato: "R$ 120.000,00",
    etiqueta: "Grande evento",
    destaque:
      "Cota especial para empresas que desejam vincular sua marca à causa animal no grande evento do ano.",
    itens: [
      "Participação especial no Festival Cultural",
      "Direito a 10% das rações arrecadadas ou compradas pelo ecossistema, conforme regra da parceria",
      "Exposição em materiais do evento",
      "Associação a ações de impacto animal",
      "Cota única vinculada ao grande evento",
    ],
  },
];

const cotasPermuta = [
  {
    numero: "06",
    titulo: "Permuta Anual por Categoria",
    valor: "Sob análise",
   modalidadeContrato: "Permuta Anual — Produto ou Serviço Oficial",
    investimentoContrato: "Sob análise — valores sujeitos a orçamento e reajustes",
    texto:
      "Uma empresa pode assumir uma categoria de fornecimento durante o ano. Exemplo: água mineral anual, somando a demanda de água de todos os eventos.",
    itens: [
      "Permuta por categoria de consumo",
      "Exemplo: água mineral anual",
      "Quantidade calculada conforme calendário de eventos",
      "Valores definidos por orçamento e reajustes do período",
    ],
  },
  {
    numero: "07",
    titulo: "Permuta para Grande Evento",
    valor: "Sob análise",
    modalidadeContrato: "Permuta para Grande Evento",
    investimentoContrato: "Sob análise — valores sujeitos a orçamento e reajustes",
    texto:
      "A empresa pode assumir uma necessidade específica de um grande evento, como Festival Cultural, incluindo pão, batatinha, água ou outros itens estratégicos.",
    itens: [
      "Permuta vinculada a evento específico",
      "Exemplos: pão, batatinha, água e insumos",
      "Ideal para fornecedores estratégicos",
      "Valores definidos conforme demanda real do evento",
    ],
  },
];

const cotasProjetoRevela = [
  {
    numero: "08",
    titulo: "Adotar 1 aluno",
    valor: "R$ 850,00/mês",
    modalidadeContrato: "Projeto Revela — Adoção de 1 aluno",
    investimentoContrato: "R$ 850,00 por mês",
    texto:
      "A empresa ajuda a manter um aluno no Projeto Revela, contribuindo para formação, acompanhamento e desenvolvimento artístico.",
  },
  {
    numero: "09",
    titulo: "Adotar 30 alunos",
    valor: "R$ 25.000,00/mês",
  modalidadeContrato: "Projeto Revela — Adoção de 30 alunos",
    investimentoContrato: "R$ 25.000,00 por mês",
    texto:
      "Cota para empresas que desejam assumir uma turma com 30 alunos, fortalecendo o impacto educacional e cultural do projeto.",
  },
  {
    numero: "10",
    titulo: "Transporte para 30 crianças",
    valor: "R$ 8.000,00/mês",
    modalidadeContrato: "Projeto Revela — Transporte para 30 crianças",
    investimentoContrato: "R$ 8.000,00 por mês",
    texto:
      "Cota destinada ao deslocamento seguro de 30 crianças participantes do Projeto Revela.",
  },
  {
    numero: "11",
    titulo: "Alimentação para 30 crianças",
    valor: "R$ 8.000,00/mês",
    modalidadeContrato: "Projeto Revela — Alimentação mensal",
    investimentoContrato: "R$ 8.000,00 por mês",
    texto:
      "Cota voltada à alimentação mensal de 30 crianças participantes das atividades do Projeto Revela.",
  },
];

const beneficios = [
  {
    numero: "01",
    titulo: "Organização comercial",
    texto:
      "O modelo evita bagunça, limita as vagas e cria uma base clara de parceiros fixos para todos os materiais oficiais.",
  },
  {
    numero: "02",
    titulo: "Fidelidade das empresas",
    texto:
      "As cotas mensais fortalecem o relacionamento com empresas que desejam participar de forma contínua do ecossistema.",
  },
  {
    numero: "03",
    titulo: "Visibilidade recorrente",
    texto:
      "As marcas parceiras podem aparecer em páginas, materiais, eventos, campanhas e ações vinculadas à modalidade contratada.",
  },
  {
    numero: "04",
    titulo: "Impacto social real",
    texto:
      "As empresas se conectam a alimentos, ração, cultura, educação, infância, famílias em vulnerabilidade e animais de rua.",
  },
];

function criarLinkContrato(modalidade: string, valor: string) {
  return `/contrato-parceiro?modalidade=${encodeURIComponent(
    modalidade,
  )}&valor=${encodeURIComponent(valor)}`;
}

function Etiqueta({
  children,
  variante = "vermelha",
}: {
  children: ReactNode;
  variante?: "vermelha" | "amarela" | "neutra" | "verde";
}) {
  const estilos = {
    vermelha: "bg-red-50 text-red-800 ring-red-100",
    amarela: "bg-amber-100 text-amber-900 ring-amber-200",
    neutra: "bg-white text-slate-700 ring-slate-200",
    verde: "bg-emerald-50 text-emerald-800 ring-emerald-100",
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
    <div className="max-w-4xl">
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
                Cotas inteligentes para empresas que querem participar de verdade.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
                Esqueça ouro, prata e bronze. O Ecossistema Hot Dogueres
                trabalha com cotas reais por objetivo: alimentação, ração,
                permutas, grandes eventos e Projeto Revela.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="#cotas"
                  className="inline-flex items-center justify-center rounded-xl bg-red-600 px-6 py-4 text-sm font-black text-white transition hover:bg-red-500"
                >
                  Ver cotas disponíveis
                </Link>

                <Link
                  href="#projeto-revela"
                  className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-sm font-black text-white transition hover:bg-white/10"
                >
                  Cotas Projeto Revela
                </Link>

                <Link
                  href="/contrato-parceiro"
                  className="inline-flex items-center justify-center rounded-xl bg-amber-300 px-6 py-4 text-sm font-black text-slate-950 transition hover:bg-amber-200"
                >
                  Abrir contrato
                </Link>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-2xl font-black text-amber-300">20</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-300">
                    Parcerias fixas previstas
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-2xl font-black text-amber-300">8 + 9</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-300">
                    Cotas mensais de alimento e ração
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-2xl font-black text-amber-300">3</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-300">
                    Cotas especiais por desempenho/evento
                  </p>
                </div>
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
                  Parceria com função real
                </p>

                <h2 className="mt-2 text-2xl font-black">
                  Cada empresa entra sabendo onde participa.
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  O novo modelo organiza vagas, valores, contrapartidas e
                  exposição de marca com mais clareza.
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <TituloSecao
              etiqueta="Como funciona"
              titulo="Um processo claro, da escolha da cota à ativação."
              descricao="A empresa escolhe a modalidade, a equipe confirma disponibilidade e o contrato é preenchido online."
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
              titulo="Organização, recorrência e compromisso."
              descricao="As regras abaixo ajudam a manter fidelidade, previsibilidade e valorização das empresas participantes."
            />

            <p className="max-w-sm rounded-2xl bg-[#FFF8E7] p-4 text-sm font-semibold leading-relaxed text-slate-600">
              Os detalhes finais da parceria serão confirmados na análise e no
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
              <Etiqueta variante="amarela">Modelo inteligente</Etiqueta>

              <h2 className="mt-4 text-3xl font-black leading-tight md:text-4xl">
                Uma base fixa de patrocinadores para todos os materiais.
              </h2>

              <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
                Se todas as cotas de alimentação e ração forem preenchidas, o
                ecossistema terá uma base previsível de patrocinadores fixos,
                com presença organizada em materiais, eventos e campanhas.
              </p>
            </div>

            <aside className="rounded-3xl bg-white p-6 text-slate-950">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-red-700">
                Estratégia
              </p>

              <h3 className="mt-3 text-2xl font-black">
                Menos bagunça. Mais fidelidade.
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                O foco deixa de ser pacote genérico e passa a ser participação
                ativa em áreas reais do ecossistema.
              </p>
            </aside>
          </div>
        </section>

        <section id="cotas" className="scroll-mt-8 py-12 md:py-16">
          <TituloSecao
            etiqueta="Cotas principais"
            titulo="Alimentação, ração, festival e vagas por desempenho."
            descricao="Estas são as cotas centrais para empresas que desejam participar do ecossistema com presença recorrente ou estratégica."
          />

          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            {cotasPrincipais.map((cota) => (
              <article
                key={cota.titulo}
                className="flex h-full flex-col rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-red-200 hover:shadow-xl"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-xs font-black text-white">
                    {cota.numero}
                  </span>

                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-red-50 px-3 py-2 text-[10px] font-black uppercase tracking-wide text-red-700">
                      {cota.categoria}
                    </span>

                    <span className="rounded-full bg-[#FFF8E7] px-3 py-2 text-[10px] font-black uppercase tracking-wide text-slate-600">
                      {cota.etiqueta}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 text-2xl font-black text-slate-950">
                  {cota.titulo}
                </h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  <p className="inline-flex w-fit rounded-xl bg-red-50 px-4 py-2 text-sm font-black text-red-800">
                    {cota.valor}
                  </p>

                  <p className="inline-flex w-fit rounded-xl bg-amber-100 px-4 py-2 text-sm font-black text-amber-900">
                    {cota.vagas}
                  </p>
                </div>

                <p className="mt-3 text-sm font-black uppercase tracking-wide text-slate-500">
                  {cota.resumo}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {cota.destaque}
                </p>

                <ul className="mt-5 flex-1 space-y-3 border-t border-slate-100 pt-5">
                  {cota.itens.map((item) => (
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

                <Link
                  href={criarLinkContrato(
                    cota.modalidadeContrato,
                    cota.investimentoContrato,
                  )}
                  className="mt-6 inline-flex items-center justify-center rounded-xl bg-red-700 px-5 py-4 text-center text-sm font-black uppercase tracking-wide text-white transition hover:bg-red-800"
                >
                  Preencher contrato desta cota
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] bg-amber-100/70 p-6 md:p-9">
          <TituloSecao
            etiqueta="Permutas"
            titulo="Permutas anuais e permutas para grandes eventos."
            descricao="Algumas cotas não terão valor fixo porque dependem da quantidade, orçamento, reajustes e calendário de eventos."
          />

          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            {cotasPermuta.map((cota) => (
              <article
                key={cota.titulo}
                className="rounded-[1.75rem] border border-white bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-xs font-black text-white">
                    {cota.numero}
                  </span>

                  <span className="rounded-full bg-amber-100 px-3 py-2 text-[10px] font-black uppercase tracking-wide text-amber-900">
                    {cota.valor}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-black text-slate-950">
                  {cota.titulo}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {cota.texto}
                </p>

                <ul className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                  {cota.itens.map((item) => (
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

                <Link
                  href={criarLinkContrato(
                    cota.modalidadeContrato,
                    cota.investimentoContrato,
                  )}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-slate-950 px-5 py-4 text-center text-sm font-black uppercase tracking-wide text-white transition hover:bg-slate-800"
                >
                  Preencher contrato de permuta
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section id="projeto-revela" className="scroll-mt-8 py-12 md:py-16">
          <TituloSecao
            etiqueta="Projeto Revela"
            titulo="Cotas para empresas que desejam investir em crianças, cultura e formação."
            descricao="A empresa pode adotar um aluno, uma turma ou cobrir despesas mensais importantes do projeto."
          />

          <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {cotasProjetoRevela.map((cota) => (
              <article
                key={cota.titulo}
                className="flex h-full flex-col rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-red-200 hover:shadow-xl"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-700 text-xs font-black text-white">
                  {cota.numero}
                </span>

                <h3 className="mt-5 text-2xl font-black text-slate-950">
                  {cota.titulo}
                </h3>

                <p className="mt-3 inline-flex w-fit rounded-xl bg-red-50 px-4 py-2 text-sm font-black text-red-800">
                  {cota.valor}
                </p>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                  {cota.texto}
                </p>

                <Link
                  href={criarLinkContrato(
                    cota.modalidadeContrato,
                    cota.investimentoContrato,
                  )}
                  className="mt-6 inline-flex items-center justify-center rounded-xl bg-red-700 px-5 py-4 text-center text-sm font-black uppercase tracking-wide text-white transition hover:bg-red-800"
                >
                  Preencher contrato
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] bg-slate-950 p-6 text-white md:p-9">
          <TituloSecao
            etiqueta="Benefícios"
            titulo="Participação, reconhecimento e impacto real."
            descricao="O novo modelo fortalece a presença das empresas e organiza melhor os espaços comerciais do ecossistema."
          />

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {beneficios.map((beneficio) => (
              <article
                key={beneficio.titulo}
                className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-sm md:p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-300 text-xs font-black text-slate-950">
                    {beneficio.numero}
                  </span>

                  <div>
                    <h3 className="text-lg font-black text-white">
                      {beneficio.titulo}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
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
                Escolha a cota e preencha o contrato online.
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-red-50">
                Cada botão de cota já abre o contrato com a modalidade e o valor
                de referência preenchidos automaticamente.
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-red-100">
                Depois de salvar, o contrato poderá ser registrado no sistema,
                impresso e enviado para continuidade da formalização.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="#cotas"
                  className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-4 text-sm font-black text-red-800 transition hover:bg-red-50"
                >
                  Escolher uma cota
                </Link>

                <Link
                  href="/contrato-parceiro"
                  className="inline-flex items-center justify-center rounded-xl bg-amber-300 px-6 py-4 text-sm font-black text-slate-950 transition hover:bg-amber-200"
                >
                  Abrir contrato vazio
                </Link>
              </div>
            </article>

            <aside className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm md:p-9">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-red-700">
                Dados solicitados no contrato
              </p>

              <h3 className="mt-3 text-2xl font-black text-slate-950">
                Informações da empresa parceira
              </h3>

              <ul className="mt-5 space-y-3">
                {[
                  "Razão social e nome fantasia",
                  "CNPJ e segmento da empresa",
                  "Nome e CPF do responsável",
                  "Telefone, e-mail, cidade e estado",
                  "Modalidade escolhida e valor de referência",
                  "Observações sobre negociação, permuta ou interesse",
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
                  Importante
                </p>

                <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-600">
                  As cotas de permuta e grandes eventos podem não ter valor fixo
                  porque dependem de orçamento, quantidade e reajustes ao longo
                  do tempo.
                </p>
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
