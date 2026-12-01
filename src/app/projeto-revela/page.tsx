import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import SetasNavegacao from "@/components/SetasNavegacao";

export const metadata: Metadata = {
  title: "Projeto Hot Dogueres Revela | Instituto Hot Dogueres",
  description:
    "Projeto Hot Dogueres Revela — Adote um Talento. Aulas gratuitas de judô, dança e pintura para crianças de escolas públicas em Aracaju.",
};

type Modalidade = {
  nome: string;
  subtitulo: string;
  descricao: string;
  vagasGratuitas: number;
  gradiente: string;
  emoji: string;
  imagem: string;
};

type Cota = {
  nome: string;
  valor: number;
  impacto: string;
  destaque: boolean;
};

type Ingresso = {
  nome: string;
  slug: string;
  modalidade: string;
  descricao: string;
  emoji: string;
  imagem: string;
};

const META_INICIAL = 60000;
const META_MENSAL_RECORRENTE = 25000;
const CUSTO_POR_ALUNO = 650;
const ALUNOS_GRATUITOS = 30;
const ALUNOS_PAGANTES = 60;
const VALOR_ALUNO_PAGANTE = 90;

const MODALIDADES: Modalidade[] = [
  {
    nome: "Judô",
    subtitulo: "Disciplina, respeito e superação",
    descricao:
      "Aulas para desenvolver autocontrole, coordenação motora, confiança, respeito e espírito de equipe.",
    vagasGratuitas: 10,
    gradiente: "from-orange-500 to-red-500",
    emoji: "🥋",
    imagem: "/projeto-revela/judo.png",
  },
  {
    nome: "Dança",
    subtitulo: "Expressão, movimento e autoestima",
    descricao:
      "Atividades de expressão corporal, ritmo, criatividade, apresentações culturais e integração.",
    vagasGratuitas: 10,
    gradiente: "from-pink-500 to-purple-500",
    emoji: "💃",
    imagem: "/projeto-revela/danca.png",
  },
  {
    nome: "Pintura",
    subtitulo: "Arte, criatividade e descoberta",
    descricao:
      "Oficinas de pintura e artes visuais para estimular imaginação, expressão individual e produção artística.",
    vagasGratuitas: 10,
    gradiente: "from-blue-500 to-emerald-500",
    emoji: "🎨",
    imagem: "/projeto-revela/pintura.png",
  },
];

const COTAS: Cota[] = [
  {
    nome: "Semente de Talento",
    valor: 100,
    impacto: "Ajuda a manter materiais, lanches e estrutura de apoio.",
    destaque: false,
  },
  {
    nome: "Incentivador",
    valor: 200,
    impacto: "Fortalece a rotina das aulas e o acompanhamento das crianças.",
    destaque: false,
  },
  {
    nome: "Desenvolvedor",
    valor: 325,
    impacto: "Contribui com metade do custo mensal estimado de uma criança.",
    destaque: true,
  },
  {
    nome: "Adotante Integral",
    valor: 650,
    impacto: "Cobre o custo mensal estimado de uma criança no projeto.",
    destaque: true,
  },
];

const INGRESSOS: Ingresso[] = [
  {
    nome: "Projeto Hot Dogueres Revela — Judô 2027",
    slug: "projeto-hot-dogueres-revela-judo-2027",
    modalidade: "Judô",
    descricao:
      "Ingresso comemorativo para apoiar a turma de judô do Projeto Hot Dogueres Revela.",
    emoji: "🥋",
    imagem: "/projeto-revela/ingressos/ingresso-judo-2027.png",
  },
  {
    nome: "Projeto Hot Dogueres Revela — Dança 2027",
    slug: "projeto-hot-dogueres-revela-danca-2027",
    modalidade: "Dança",
    descricao:
      "Ingresso comemorativo para apoiar a turma de dança do Projeto Hot Dogueres Revela.",
    emoji: "💃",
    imagem: "/projeto-revela/ingressos/ingresso-danca-2027.png",
  },
  {
    nome: "Projeto Hot Dogueres Revela — Pintura 2027",
    slug: "projeto-hot-dogueres-revela-pintura-2027",
    modalidade: "Pintura",
    descricao:
      "Ingresso comemorativo para apoiar a turma de pintura e artes visuais do Projeto Hot Dogueres Revela.",
    emoji: "🎨",
    imagem: "/projeto-revela/ingressos/ingresso-pintura-2027.png",
  },
];

const DESPESAS: [string, string][] = [
  ["Transporte das crianças", "R$ 4.800 a R$ 7.200/mês"],
  ["Professores de judô, dança e pintura", "R$ 3.900 a R$ 5.700/mês"],
  ["Monitores e equipe de apoio", "R$ 2.100 a R$ 3.100/mês"],
  ["Coordenação do projeto", "R$ 1.500 a R$ 2.500/mês"],
  ["Alimentação e hidratação", "R$ 1.500 a R$ 2.600/mês"],
  ["Reposição de materiais", "R$ 700 a R$ 1.200/mês"],
  ["Seguro, primeiros socorros e administração", "R$ 500 a R$ 1.000/mês"],
];

const ITENS_IMPLANTACAO = [
  "Tatames para as aulas de judô",
  "Kimonos para as crianças",
  "Duas camisas personalizadas por criança",
  "Tripés, tintas, pincéis e quadros",
  "Cadeiras e caixas para armazenamento",
  "Tablado para a equipe de dança",
  "Caixa de som para as aulas e ensaios",
  "Aluguel, professores, lanches e primeiros custos",
];

const PASSOS_FUNCIONAMENTO = [
  {
    numero: "2027",
    titulo: "Início previsto",
    descricao:
      "Março de 2027, com aulas inaugurais e implantação progressiva das modalidades.",
  },
  {
    numero: "Terças e quintas",
    titulo: "Aulas regulares",
    descricao:
      "Aulas no período da tarde, com turmas organizadas por modalidade e faixa etária.",
  },
  {
    numero: "30 crianças",
    titulo: "Vagas gratuitas",
    descricao:
      "10 vagas gratuitas no judô, 10 na dança e 10 na pintura e artes visuais.",
  },
  {
    numero: "Parque",
    titulo: "Espaço aberto",
    descricao:
      "Atividades em espaço público, mediante autorização dos órgãos responsáveis.",
  },
];

function formatarReal(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function linkCota(valor: number, nome: string) {
  const params = new URLSearchParams({
    tipo: "cota-projeto-revela",
    projeto: "hot-dogueres-revela",
    plano: nome,
    valor: String(valor),
    ciclo: "mensal",
  });

  return `/cadastro?${params.toString()}`;
}

function linkIngresso(nome: string, slug: string, colecionar = false) {
  const params = new URLSearchParams({
    tipo: "ingresso-projeto-revela",
    produto: slug,
    titulo: nome,
    valor: "100",
    quantidadeTotal: "1",
    projeto: "hot-dogueres-revela",
    colecionar: colecionar ? "sim" : "nao",
    rankingPontos: "100",
  });

  return `/cadastro?${params.toString()}`;
}

function SectionHeader({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8">
      <span className="mb-3 inline-block text-sm font-black uppercase tracking-[0.2em] text-hotcore-red">
        {label}
      </span>
      <h2 className="font-display text-3xl font-black leading-tight text-hotcore-dark md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-3xl text-base font-bold leading-relaxed text-hotcore-gray">
          {description}
        </p>
      )}
    </div>
  );
}

function ModalidadeCard({ modalidade }: { modalidade: Modalidade }) {
  return (
    <article className="group overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-hotcore-border transition hover:-translate-y-1 hover:shadow-hotcore">
      <div
        className={`relative h-44 bg-gradient-to-br ${modalidade.gradiente} p-6`}
      >
        <div className="text-5xl">{modalidade.emoji}</div>

        <p className="mt-5 text-xs font-black uppercase tracking-[0.2em] text-white/90">
          {modalidade.vagasGratuitas} vagas gratuitas
        </p>

        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      <div className="p-6">
        <h3 className="font-display text-2xl font-black text-hotcore-dark">
          {modalidade.nome}
        </h3>

        <p className="mt-1 text-sm font-black text-hotcore-red">
          {modalidade.subtitulo}
        </p>

        <p className="mt-4 text-sm font-bold leading-relaxed text-hotcore-gray">
          {modalidade.descricao}
        </p>

        <div className="relative mt-5 h-44 overflow-hidden rounded-2xl bg-hotcore-light ring-1 ring-hotcore-border">
          <Image
            src={modalidade.imagem}
            alt={`Crianças participando da modalidade ${modalidade.nome}`}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 400px"
            unoptimized
          />

          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <p className="text-center text-xs font-black uppercase tracking-wide text-white">
              Foto da modalidade {modalidade.nome}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

function CotaCard({ cota }: { cota: Cota }) {
  return (
    <article
      className={`flex flex-col rounded-3xl p-6 shadow-soft ${
        cota.destaque
          ? "bg-hotcore-dark text-white ring-2 ring-hotcore-yellow"
          : "bg-white text-hotcore-dark ring-1 ring-hotcore-border"
      }`}
    >
      <p
        className={`text-xs font-black uppercase tracking-[0.2em] ${
          cota.destaque ? "text-hotcore-yellow" : "text-hotcore-red"
        }`}
      >
        Cota mensal
      </p>

      <h3 className="mt-3 font-display text-2xl font-black">{cota.nome}</h3>

      <p className="mt-4 font-display text-4xl font-black">
        {formatarReal(cota.valor)}
      </p>

      <p
        className={`mt-4 text-sm font-bold leading-relaxed ${
          cota.destaque ? "text-white/75" : "text-hotcore-gray"
        }`}
      >
        {cota.impacto}
      </p>

      <Link
        href={linkCota(cota.valor, cota.nome)}
        className={`mt-auto rounded-full px-5 py-3 text-center text-xs font-black uppercase tracking-wide transition hover:-translate-y-0.5 ${
          cota.destaque
            ? "bg-hotcore-yellow text-hotcore-dark hover:bg-hotcore-yellowDark"
            : "bg-hotcore-dark text-white hover:bg-black"
        }`}
      >
        Apoiar mensalmente
      </Link>
    </article>
  );
}

function IngressoCard({ ingresso }: { ingresso: Ingresso }) {
  return (
    <article className="flex flex-col rounded-3xl bg-white p-5 shadow-soft ring-1 ring-hotcore-border transition hover:-translate-y-1 hover:shadow-hotcore">
      <div className="relative h-52 overflow-hidden rounded-2xl bg-hotcore-light">
        <Image
          src={ingresso.imagem}
          alt={ingresso.nome}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 400px"
          unoptimized
        />

        <div className="absolute left-3 top-3 rounded-full bg-hotcore-dark px-3 py-1 text-xs font-black uppercase text-white shadow-md">
          {ingresso.modalidade}
        </div>
      </div>

      <h3 className="mt-5 font-display text-xl font-black leading-tight text-hotcore-dark">
        {ingresso.nome}
      </h3>

      <p className="mt-3 text-sm font-bold leading-relaxed text-hotcore-gray">
        {ingresso.descricao}
      </p>

      <p className="mt-5 font-display text-3xl font-black text-hotcore-red">
        R$ 100
      </p>

      <div className="mt-5 grid gap-3">
        <Link
          href={linkIngresso(ingresso.nome, ingresso.slug, false)}
          className="rounded-full bg-hotcore-dark px-5 py-3 text-center text-xs font-black uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-black"
        >
          Comprar para apoiar
        </Link>

        <Link
          href={linkIngresso(
            `${ingresso.nome} — Colecionador`,
            `${ingresso.slug}-colecionador`,
            true,
          )}
          className="rounded-full bg-hotcore-yellow px-5 py-3 text-center text-xs font-black uppercase tracking-wide text-hotcore-dark transition hover:-translate-y-0.5 hover:bg-hotcore-yellowDark"
        >
          Quero colecionar
        </Link>
      </div>
    </article>
  );
}

export default function ProjetoRevelaPage() {
  const receitaPagantes = ALUNOS_PAGANTES * VALOR_ALUNO_PAGANTE;

  return (
    <>
      <SetasNavegacao
        anterior="/nossa-historia"
        proxima="/ranking-do-bem"
        labelAnterior="Voltar para Nossa História"
        labelProxima="Ir para Ranking do Bem"
      />

      <main className="min-h-screen bg-hotcore-light text-hotcore-dark">
        <section className="relative overflow-hidden px-4 py-10 md:px-8 md:py-16">
          <div className="absolute left-[-120px] top-[-120px] h-80 w-80 rounded-full bg-hotcore-yellow/40 blur-3xl" />
          <div className="absolute right-[-120px] top-[240px] h-96 w-96 rounded-full bg-hotcore-red/25 blur-3xl" />
          <div className="absolute bottom-[-160px] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-hotcore-success/20 blur-3xl" />

          <div className="container relative">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/"
                className="inline-flex rounded-full bg-white px-5 py-3 text-sm font-black text-hotcore-dark shadow-card ring-1 ring-hotcore-border transition hover:-translate-y-0.5 hover:bg-hotcore-light"
              >
                ← Voltar ao início
              </Link>

              <Link
                href="/ranking-do-bem"
                className="inline-flex rounded-full bg-hotcore-dark px-5 py-3 text-sm font-black text-white shadow-md transition hover:-translate-y-0.5 hover:bg-black"
              >
                Ver Ranking do Bem →
              </Link>
            </div>

            <section className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-hotcore-border">
              <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="p-6 md:p-10 lg:p-12">
                  <span className="mb-4 inline-flex rounded-full bg-red-100 px-5 py-2 text-xs font-black uppercase tracking-[0.2em] text-hotcore-red">
                    Instituto Hot Dogueres de Ação Social e Cultural
                  </span>

                  <h1 className="font-display text-4xl font-black leading-tight text-hotcore-dark md:text-6xl">
                    Projeto Hot Dogueres Revela
                  </h1>

                  <p className="mt-3 font-display text-2xl font-black text-hotcore-red md:text-3xl">
                    Adote um Talento
                  </p>

                  <p className="mt-6 max-w-3xl text-base font-bold leading-relaxed text-hotcore-gray md:text-lg">
                    Um projeto social para revelar talentos de crianças de
                    escolas públicas por meio de aulas gratuitas de judô, dança
                    e pintura, com transporte, fardamento, equipamentos,
                    acompanhamento e lanche.
                  </p>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Link
                      href="#apoie"
                      className="inline-flex justify-center rounded-full bg-hotcore-dark px-7 py-4 text-center text-sm font-black uppercase tracking-wide text-white shadow-button transition hover:-translate-y-1 hover:bg-black"
                    >
                      Apoiar o projeto
                    </Link>

                    <Link
                      href="#ingressos"
                      className="inline-flex justify-center rounded-full bg-white px-7 py-4 text-center text-sm font-black uppercase tracking-wide text-hotcore-dark shadow-card ring-1 ring-hotcore-border transition hover:-translate-y-1 hover:bg-hotcore-light"
                    >
                      Ver ingressos comemorativos
                    </Link>
                  </div>
                </div>

                <div className="bg-hotcore-gradient p-6 text-white md:p-10 lg:p-12">
                  <div className="flex h-full flex-col justify-between rounded-2xl bg-black/20 p-6 shadow-2xl backdrop-blur-sm">
                    <div>
                      <p className="text-sm font-black uppercase tracking-[0.25em] text-yellow-100">
                        Primeira meta de implantação
                      </p>

                      <p className="mt-3 font-display text-5xl font-black">
                        {formatarReal(META_INICIAL)}
                      </p>

                      <p className="mt-5 text-base font-bold leading-relaxed text-white/90">
                        Antes de manter as aulas mensalmente, o projeto precisa
                        montar a estrutura inicial: tatames, kimonos, camisas
                        personalizadas, materiais de pintura, estrutura para
                        dança, caixa de som, armazenamento e primeiros custos.
                      </p>
                    </div>

                    <p className="mt-6 rounded-2xl bg-white/10 p-5 text-sm font-bold leading-relaxed text-yellow-100 ring-1 ring-white/20">
                      Depois da implantação, a meta pública passa a ser de{" "}
                      <strong className="text-hotcore-yellow">
                        {formatarReal(META_MENSAL_RECORRENTE)} por mês
                      </strong>{" "}
                      para manter transporte, professores, alimentação,
                      reposição de materiais, coordenação e acompanhamento.
                    </p>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl bg-white/95 p-4 text-hotcore-dark shadow-lg">
                        <p className="font-display text-3xl font-black text-hotcore-red">
                          {ALUNOS_GRATUITOS}
                        </p>
                        <p className="mt-1 text-xs font-black uppercase tracking-wide text-hotcore-gray">
                          crianças gratuitas
                        </p>
                      </div>

                      <div className="rounded-2xl bg-white/95 p-4 text-hotcore-dark shadow-lg">
                        <p className="font-display text-2xl font-black text-hotcore-red">
                          {formatarReal(META_MENSAL_RECORRENTE)}
                        </p>
                        <p className="mt-1 text-xs font-black uppercase tracking-wide text-hotcore-gray">
                          meta mensal
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="mt-10 grid gap-6 md:grid-cols-3">
              {MODALIDADES.map((modalidade) => (
                <ModalidadeCard key={modalidade.nome} modalidade={modalidade} />
              ))}
            </section>

            <section className="mt-10 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-hotcore-border md:p-10">
              <SectionHeader
                label="Como vai funcionar"
                title="Aulas gratuitas, transporte, lanche e acompanhamento"
                description="A primeira etapa atenderá crianças de 7 a 10 anos, estudantes da rede pública, preferencialmente em situação de vulnerabilidade social. As atividades acontecerão às terças e quintas-feiras, no período da tarde, com proposta inicial para o Parque da Sementeira, em Aracaju."
              />

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {PASSOS_FUNCIONAMENTO.map((passo) => (
                  <article
                    key={passo.titulo}
                    className="rounded-2xl bg-hotcore-light p-5 ring-1 ring-hotcore-border"
                  >
                    <p className="font-display text-3xl font-black text-hotcore-red">
                      {passo.numero}
                    </p>

                    <h3 className="mt-3 font-display text-lg font-black text-hotcore-dark">
                      {passo.titulo}
                    </h3>

                    <p className="mt-2 text-sm font-bold leading-relaxed text-hotcore-gray">
                      {passo.descricao}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div className="rounded-3xl bg-hotcore-dark p-6 text-white shadow-soft md:p-8">
                <p className="text-sm font-black uppercase tracking-[0.2em] text-hotcore-yellow">
                  Histórias reais
                </p>

                <h2 className="mt-3 font-display text-3xl font-black leading-tight">
                  Espaço para vídeos das crianças
                </h2>

                <p className="mt-5 text-sm font-bold leading-relaxed text-white/75">
                  A página poderá destacar 3 vídeos, um de cada área, com
                  crianças participantes falando sobre seus sonhos, sempre
                  mediante autorização formal dos responsáveis.
                </p>

                <div className="mt-6 rounded-2xl bg-white/10 p-5 ring-1 ring-white/10">
                  <p className="text-xs font-black uppercase tracking-wide text-hotcore-yellow">
                    Importante
                  </p>

                  <p className="mt-2 text-sm font-bold leading-relaxed text-white/75">
                    O uso de imagem deve ser feito com autorização dos
                    responsáveis, respeitando privacidade, dignidade e segurança
                    das crianças.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {MODALIDADES.map((modalidade) => (
                  <article
                    key={`video-${modalidade.nome}`}
                    className="rounded-3xl bg-white p-4 shadow-soft ring-1 ring-hotcore-border"
                  >
                    <div className="flex aspect-video items-center justify-center rounded-2xl bg-gradient-to-br from-hotcore-dark to-[#343434] text-white">
                      <div className="text-center">
                        <div className="text-4xl">{modalidade.emoji}</div>

                        <p className="mt-3 text-xs font-black uppercase tracking-wide">
                          Vídeo {modalidade.nome}
                        </p>
                      </div>
                    </div>

                    <h3 className="mt-4 text-sm font-black text-hotcore-dark">
                      Sonho de uma criança da {modalidade.nome}
                    </h3>

                    <p className="mt-2 text-xs font-bold leading-relaxed text-hotcore-gray">
                      Espaço reservado para depoimento em vídeo.
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-10 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-hotcore-border md:p-10">
              <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                <div>
                  <SectionHeader
                    label="Primeira meta do projeto"
                    title="Por que a primeira meta será de R$ 60 mil?"
                  />

                  <p className="text-sm font-bold leading-relaxed text-hotcore-gray md:text-base">
                    Antes de manter as aulas mensalmente, o Projeto Hot Dogueres
                    Revela precisa montar a estrutura inicial. Essa primeira
                    arrecadação será destinada à compra dos equipamentos,
                    materiais e itens essenciais para que as crianças possam
                    começar as atividades com segurança, identificação e
                    qualidade.
                  </p>

                  <p className="mt-4 text-sm font-bold leading-relaxed text-hotcore-gray md:text-base">
                    Depois dessa implantação, a meta volta para{" "}
                    <strong className="text-hotcore-red">
                      {formatarReal(META_MENSAL_RECORRENTE)} por mês
                    </strong>
                    , valor pensado para manter transporte, professores, lanche,
                    reposição de materiais, coordenação e acompanhamento.
                  </p>
                </div>

                <div className="rounded-2xl bg-hotcore-light p-6 ring-1 ring-hotcore-border">
                  <p className="text-sm font-black uppercase tracking-[0.2em] text-hotcore-red">
                    O que entra nessa primeira etapa
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {ITENS_IMPLANTACAO.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 rounded-2xl bg-white p-4 text-sm font-bold leading-relaxed text-hotcore-dark shadow-sm ring-1 ring-hotcore-border"
                      >
                        <span className="text-hotcore-red">✓</span>
                        {item}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 rounded-2xl bg-hotcore-dark p-5 text-white">
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-hotcore-yellow">
                      Comunicação transparente
                    </p>

                    <p className="mt-3 text-sm font-bold leading-relaxed text-white/75">
                      A meta inicial de {formatarReal(META_INICIAL)} é uma
                      etapa de implantação. Ela não substitui a meta mensal: ela
                      permite que o projeto comece com estrutura mínima para
                      funcionar.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section id="apoie" className="mt-10 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-hotcore-border md:p-10">
              <SectionHeader
                label="Plano de cotas mensais"
                title="Adote um talento e ajude a manter o projeto vivo"
                description="Pessoas físicas e empresas poderão contribuir mensalmente com o mesmo valor de cota. Cada contribuição ajudará a manter transporte, alimentação, professores, materiais, equipamentos e acompanhamento das crianças."
              />

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                {COTAS.map((cota) => (
                  <CotaCard key={cota.nome} cota={cota} />
                ))}
              </div>
            </section>

            <section id="ingressos" className="mt-10 rounded-3xl bg-hotcore-light p-6 ring-1 ring-hotcore-border md:p-10">
              <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                <div>
                  <SectionHeader
                    label="Ingressos comemorativos"
                    title="Três ingressos para apoiar diretamente a meta mensal"
                    description="Os ingressos comemorativos do Projeto Hot Dogueres Revela serão separados das metas de alimentos e proteção animal. O valor arrecadado aqui será direcionado para a meta mensal do projeto."
                  />
                </div>

                <div className="rounded-2xl bg-hotcore-yellow p-6 shadow-md">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-hotcore-dark">
                    Valor sugerido
                  </p>

                  <p className="mt-2 font-display text-5xl font-black text-hotcore-dark">
                    R$ 100
                  </p>

                  <p className="mt-3 text-sm font-bold text-hotcore-dark">
                    Valor mínimo por ingresso comemorativo, acima dos ingressos
                    solidários anteriores, por se tratar de apoio direto a um
                    projeto educacional, esportivo e cultural.
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {INGRESSOS.map((ingresso) => (
                  <IngressoCard key={ingresso.slug} ingresso={ingresso} />
                ))}
              </div>
            </section>

            <section className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-hotcore-border md:p-8">
                <p className="text-sm font-black uppercase tracking-[0.2em] text-hotcore-red">
                  Turmas pagantes
                </p>

                <h2 className="mt-3 font-display text-3xl font-black leading-tight text-hotcore-dark">
                  Uma forma de ajudar a sustentar o projeto
                </h2>

                <p className="mt-4 text-sm font-bold leading-relaxed text-hotcore-gray md:text-base">
                  Além das vagas gratuitas, o Instituto poderá abrir turmas com
                  contribuição mensal acessível para crianças e adolescentes,
                  ajudando a manter parte da estrutura do projeto social.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl bg-hotcore-light p-4 text-center ring-1 ring-hotcore-border">
                    <p className="font-display text-3xl font-black text-hotcore-red">
                      {ALUNOS_PAGANTES}
                    </p>
                    <p className="mt-1 text-xs font-black uppercase tracking-wide text-hotcore-gray">
                      vagas pagantes futuras
                    </p>
                  </div>

                  <div className="rounded-2xl bg-hotcore-light p-4 text-center ring-1 ring-hotcore-border">
                    <p className="font-display text-3xl font-black text-hotcore-red">
                      {formatarReal(VALOR_ALUNO_PAGANTE)}
                    </p>
                    <p className="mt-1 text-xs font-black uppercase tracking-wide text-hotcore-gray">
                      mensalidade sugerida
                    </p>
                  </div>

                  <div className="rounded-2xl bg-hotcore-light p-4 text-center ring-1 ring-hotcore-border">
                    <p className="font-display text-3xl font-black text-hotcore-red">
                      {formatarReal(receitaPagantes)}
                    </p>
                    <p className="mt-1 text-xs font-black uppercase tracking-wide text-hotcore-gray">
                      receita mensal estimada
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-hotcore-dark p-6 text-white shadow-soft md:p-8">
                <p className="text-sm font-black uppercase tracking-[0.2em] text-hotcore-yellow">
                  Organização das turmas
                </p>

                <h2 className="mt-3 font-display text-3xl font-black leading-tight">
                  Duas faixas etárias
                </h2>

                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/10">
                    <p className="text-xl font-black">7 a 10 anos</p>
                    <p className="mt-2 text-sm font-bold leading-relaxed text-white/75">
                      Turma infantil, com atividades adaptadas à idade,
                      segurança, acolhimento e desenvolvimento básico.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/10">
                    <p className="text-xl font-black">11 a 16 anos</p>
                    <p className="mt-2 text-sm font-bold leading-relaxed text-white/75">
                      Turma infantojuvenil, permitindo expansão do alcance do
                      Instituto e continuidade das atividades.
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm font-bold leading-relaxed text-white/75">
                  Planejamento futuro: 20 alunos no judô, 20 na dança e 20 na
                  pintura, totalizando 60 crianças e adolescentes nas turmas com
                  contribuição.
                </p>
              </div>
            </section>

            <section className="mt-10 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-hotcore-border md:p-10">
              <SectionHeader
                label="Para onde vai o recurso"
                title="Transparência desde o primeiro passo"
                description="A arrecadação do projeto será usada para manter as atividades, respeitando a autonomia financeira e contábil do Instituto Hot Dogueres de Ação Social e Cultural."
              />

              <div className="overflow-hidden rounded-2xl ring-1 ring-hotcore-border">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-hotcore-dark text-left text-white">
                      <th className="p-5 text-xs font-black uppercase tracking-wide">
                        Despesa
                      </th>
                      <th className="p-5 text-xs font-black uppercase tracking-wide">
                        Estimativa
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-hotcore-border">
                    {DESPESAS.map(([despesa, valor]) => (
                      <tr key={despesa} className="bg-hotcore-light">
                        <td className="p-5 text-sm font-bold text-hotcore-dark">
                          {despesa}
                        </td>
                        <td className="p-5 text-sm font-black text-hotcore-red">
                          {valor}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 rounded-2xl bg-yellow-50 p-6 ring-1 ring-yellow-100">
                <p className="text-sm font-black uppercase tracking-[0.2em] text-yellow-800">
                  Referência do projeto
                </p>

                <p className="mt-3 text-sm font-bold leading-relaxed text-hotcore-dark">
                  O planejamento financeiro prevê uma primeira meta de
                  implantação de {formatarReal(META_INICIAL)} para compra de
                  equipamentos, materiais, uniformes, estrutura inicial e
                  primeiros custos de funcionamento. Após essa etapa inicial, a
                  meta mensal pública será de {formatarReal(
                    META_MENSAL_RECORRENTE,
                  )}{" "}
                  para manter transporte, professores, alimentação, reposição de
                  materiais, coordenação e acompanhamento das crianças.
                </p>
              </div>
            </section>

            <section className="mt-10 rounded-3xl bg-hotcore-dark p-8 text-center text-white shadow-soft md:p-12">
              <p className="text-sm font-black uppercase tracking-[0.25em] text-hotcore-yellow">
                Uma oportunidade pode mudar uma história
              </p>

              <h2 className="mx-auto mt-4 max-w-4xl font-display text-3xl font-black leading-tight md:text-5xl">
                Ajude o Instituto Hot Dogueres a revelar talentos e construir um
                amanhã melhor.
              </h2>

              <p className="mx-auto mt-5 max-w-3xl text-sm font-bold leading-relaxed text-white/75 md:text-base">
                O Projeto Hot Dogueres Revela nasce para transformar
                solidariedade em oportunidade, unindo esporte, arte, cultura,
                educação e desenvolvimento humano.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="#apoie"
                  className="inline-flex justify-center rounded-full bg-hotcore-yellow px-7 py-4 text-center text-sm font-black uppercase tracking-wide text-hotcore-dark shadow-lg transition hover:-translate-y-1 hover:bg-hotcore-yellowDark"
                >
                  Escolher uma cota
                </Link>

                <Link
                  href="#ingressos"
                  className="inline-flex justify-center rounded-full bg-white px-7 py-4 text-center text-sm font-black uppercase tracking-wide text-hotcore-dark shadow-lg transition hover:-translate-y-1 hover:bg-hotcore-light"
                >
                  Comprar ingresso comemorativo
                </Link>
              </div>
            </section>
          </div>
        </section>
      </main>
    </>
  );
}
