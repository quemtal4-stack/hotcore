import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import SetasNavegacao from "@/components/SetasNavegacao";

export const metadata: Metadata = {
  title: "Projeto Hot Dogueres Revela | Instituto Hot Dogueres",
  description:
    "Conheça o Projeto Hot Dogueres Revela — Adote um Talento. Aulas gratuitas de judô, dança e pintura para crianças de escolas públicas em Aracaju.",
};

type Modalidade = {
  nome: string;
  subtitulo: string;
  descricao: string;
  vagasGratuitas: number;
  cor: string;
  fundo: string;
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
  imagem: string;
};

const META_INICIAL = 60000;
const META_MENSAL_RECORRENTE = 25000;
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
    cor: "text-[#B94A32]",
    fundo: "bg-[#F9E6D8]",
    imagem: "/projeto-revela/judo.png",
  },
  {
    nome: "Dança",
    subtitulo: "Expressão, movimento e autoestima",
    descricao:
      "Atividades de expressão corporal, ritmo, criatividade, apresentações culturais e integração.",
    vagasGratuitas: 10,
    cor: "text-[#87539C]",
    fundo: "bg-[#F0E6F4]",
    imagem: "/projeto-revela/danca.png",
  },
  {
    nome: "Pintura",
    subtitulo: "Arte, criatividade e descoberta",
    descricao:
      "Oficinas de pintura e artes visuais para estimular imaginação, expressão individual e produção artística.",
    vagasGratuitas: 10,
    cor: "text-[#347C8C]",
    fundo: "bg-[#E1F0F1]",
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
    imagem: "/projeto-revela/ingressos/ingresso-judo-2027.png",
  },
  {
    nome: "Projeto Hot Dogueres Revela — Dança 2027",
    slug: "projeto-hot-dogueres-revela-danca-2027",
    modalidade: "Dança",
    descricao:
      "Ingresso comemorativo para apoiar a turma de dança do Projeto Hot Dogueres Revela.",
    imagem: "/projeto-revela/ingressos/ingresso-danca-2027.png",
  },
  {
    nome: "Projeto Hot Dogueres Revela — Pintura 2027",
    slug: "projeto-hot-dogueres-revela-pintura-2027",
    modalidade: "Pintura",
    descricao:
      "Ingresso comemorativo para apoiar a turma de pintura e artes visuais do Projeto Hot Dogueres Revela.",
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

function TituloSecao({
  etiqueta,
  titulo,
  descricao,
  alinhamento = "center",
}: {
  etiqueta: string;
  titulo: string;
  descricao?: string;
  alinhamento?: "center" | "left";
}) {
  const alinhamentoClasses =
    alinhamento === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`mb-8 max-w-3xl ${alinhamentoClasses}`}>
      <p className="inline-flex rounded-full bg-[#FCEBB6] px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#7A4B16]">
        {etiqueta}
      </p>

      <h2 className="mt-4 text-3xl font-black leading-tight text-[#2D2A26] md:text-4xl">
        {titulo}
      </h2>

      {descricao && (
        <p className="mt-4 text-base leading-relaxed text-[#625B52] md:text-lg">
          {descricao}
        </p>
      )}
    </div>
  );
}

function ModalidadeCard({ modalidade }: { modalidade: Modalidade }) {
  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-[#E9DDC9] bg-white shadow-[0_10px_30px_rgba(45,42,38,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className={`relative h-56 overflow-hidden ${modalidade.fundo}`}>
        <Image
          src={modalidade.imagem}
          alt={`Atividade de ${modalidade.nome} do Projeto Hot Dogueres Revela`}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover transition duration-500 group-hover:scale-105"
          unoptimized
        />

        <div className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-2 text-xs font-black text-[#2D2A26] shadow-md">
          {modalidade.vagasGratuitas} vagas gratuitas
        </div>
      </div>

      <div className="p-6">
        <p className={`text-xs font-black uppercase tracking-[0.16em] ${modalidade.cor}`}>
          Uma oportunidade para crescer
        </p>

        <h3 className="mt-2 text-2xl font-black text-[#2D2A26]">
          {modalidade.nome}
        </h3>

        <p className={`mt-1 text-sm font-bold ${modalidade.cor}`}>
          {modalidade.subtitulo}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-[#625B52]">
          {modalidade.descricao}
        </p>
      </div>
    </article>
  );
}

function CotaCard({ cota }: { cota: Cota }) {
  return (
    <article
      className={`flex min-h-[310px] flex-col rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
        cota.destaque
          ? "border-2 border-[#E8BD48] bg-[#FFF9E8] shadow-md"
          : "border border-[#E9DDC9] bg-white shadow-sm"
      }`}
    >
      {cota.destaque ? (
        <p className="w-fit rounded-full bg-[#FCEBB6] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.15em] text-[#7A4B16]">
          Apoio de destaque
        </p>
      ) : (
        <p className="w-fit rounded-full bg-[#F7ECD8] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.15em] text-[#7A4B16]">
          Cota mensal
        </p>
      )}

      <h3 className="mt-4 text-xl font-black leading-tight text-[#2D2A26]">
        {cota.nome}
      </h3>

      <p className="mt-3 text-3xl font-black text-[#C44A3D]">
        {formatarReal(cota.valor)}
        <span className="ml-1 text-sm font-bold text-[#83796C]">/mês</span>
      </p>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-[#625B52]">
        {cota.impacto}
      </p>

      <Link
        href={linkCota(cota.valor, cota.nome)}
        className={`mt-6 rounded-full px-5 py-3.5 text-center text-xs font-black uppercase tracking-wide transition focus:outline-none focus:ring-4 focus:ring-[#F2B705]/30 ${
          cota.destaque
            ? "bg-[#D94A3C] text-white hover:bg-[#B93B31]"
            : "bg-[#F7ECD8] text-[#514A42] hover:bg-[#FCEBB6]"
        }`}
      >
        Apoiar mensalmente
      </Link>
    </article>
  );
}

function IngressoCard({ ingresso }: { ingresso: Ingresso }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[1.75rem] border border-[#E9DDC9] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-56 bg-[#F7ECD8]">
        <Image
          src={ingresso.imagem}
          alt={ingresso.nome}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-contain p-4"
          unoptimized
        />

        <span className="absolute left-4 top-4 rounded-full bg-[#2D2A26] px-3 py-1.5 text-xs font-black uppercase text-white">
          {ingresso.modalidade}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-black uppercase tracking-[0.15em] text-[#7A4B16]">
          Ingresso colecionável
        </p>

        <h3 className="mt-2 text-lg font-black leading-snug text-[#2D2A26]">
          {ingresso.nome}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#625B52]">
          {ingresso.descricao}
        </p>

        <p className="mt-5 text-3xl font-black text-[#C44A3D]">R$ 100</p>
        <p className="mt-1 text-xs leading-relaxed text-[#83796C]">
          Valor destinado ao apoio do Projeto Hot Dogueres Revela.
        </p>

        <div className="mt-5 grid gap-3">
          <Link
            href={linkIngresso(ingresso.nome, ingresso.slug, false)}
            className="rounded-full bg-[#D94A3C] px-5 py-3.5 text-center text-xs font-black uppercase tracking-wide text-white transition hover:bg-[#B93B31] focus:outline-none focus:ring-4 focus:ring-[#D94A3C]/20"
          >
            Comprar para apoiar
          </Link>

          <Link
            href={linkIngresso(
              `${ingresso.nome} — Colecionador`,
              `${ingresso.slug}-colecionador`,
              true,
            )}
            className="rounded-full bg-[#FCEBB6] px-5 py-3.5 text-center text-xs font-black uppercase tracking-wide text-[#514A42] transition hover:bg-[#F2B705] focus:outline-none focus:ring-4 focus:ring-[#F2B705]/30"
          >
            Quero colecionar
          </Link>
        </div>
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

      <main className="min-h-screen overflow-hidden bg-[#FDF5E6] text-[#2D2A26]">
        {/* Abertura e chamada principal */}
        <section className="relative px-4 pb-14 pt-8 sm:px-6 md:pb-20 md:pt-12">
          <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#FCEBB6]/70 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 top-52 h-96 w-96 rounded-full bg-[#D94A3C]/10 blur-3xl" />

          <div className="relative mx-auto max-w-6xl">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/"
                className="rounded-full border border-[#E9DDC9] bg-white px-4 py-2.5 text-sm font-bold text-[#514A42] transition hover:bg-[#FFF8EC]"
              >
                ← Voltar ao início
              </Link>

              <Link
                href="/ranking-do-bem"
                className="rounded-full bg-[#2D2A26] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#514A42]"
              >
                Acompanhar o Ranking do Bem →
              </Link>
            </div>

            <div className="grid overflow-hidden rounded-[2rem] border border-[#E9DDC9] bg-white shadow-[0_18px_60px_rgba(45,42,38,0.10)] lg:grid-cols-[1.05fr_0.95fr]">
              <div className="flex flex-col justify-center p-6 sm:p-9 md:p-12">
                <p className="w-fit rounded-full bg-[#FCEBB6] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#7A4B16]">
                  Instituto Hot Dogueres de Ação Social e Cultural
                </p>

                <h1 className="mt-5 text-4xl font-black leading-[1.08] text-[#2D2A26] md:text-6xl">
                  Toda criança merece a chance de descobrir o que pode ser.
                </h1>

                <p className="mt-4 text-2xl font-black text-[#C44A3D] md:text-3xl">
                  Projeto Hot Dogueres Revela
                </p>

                <p className="mt-1 text-lg font-bold text-[#7A4B16]">
                  Adote um Talento
                </p>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#625B52] md:text-lg">
                  Um projeto para aproximar crianças de escolas públicas do
                  esporte e da arte, com aulas gratuitas de judô, dança e
                  pintura. A proposta inclui transporte, materiais, alimentação
                  e acompanhamento.
                </p>

                <div className="mt-6 rounded-2xl border-l-4 border-[#D94A3C] bg-[#FFF8EC] p-5">
                  <p className="text-sm font-bold leading-relaxed text-[#514A42] md:text-base">
                    Talento existe em toda parte. Oportunidade é o que ajuda a
                    fazê-lo florescer.
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="#apoie"
                    className="rounded-full bg-[#D94A3C] px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#B93B31] focus:outline-none focus:ring-4 focus:ring-[#D94A3C]/20"
                  >
                    Quero apoiar o projeto
                  </Link>

                  <Link
                    href="#ingressos"
                    className="rounded-full border border-[#E9DDC9] bg-white px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-[#514A42] transition hover:bg-[#FFF8EC] focus:outline-none focus:ring-4 focus:ring-[#F2B705]/30"
                  >
                    Ver ingressos colecionáveis
                  </Link>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#83796C]">
                  Você pode apoiar por meio de uma cota mensal ou da compra de
                  um ingresso comemorativo.
                </p>
              </div>

              <div className="relative min-h-[320px] bg-[#F7ECD8] md:min-h-[500px]">
                <Image
                  src="/projeto-revela/judo.png"
                  alt="Atividade de judô do Projeto Hot Dogueres Revela"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                  unoptimized
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#2D2A26]/70 via-transparent to-transparent" />

                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/30 bg-white/90 p-5 backdrop-blur-sm">
                  <p className="text-xs font-black uppercase tracking-[0.15em] text-[#7A4B16]">
                    Uma primeira etapa planejada para
                  </p>
                  <p className="mt-1 text-2xl font-black text-[#2D2A26]">
                    30 vagas gratuitas
                  </p>
                  <p className="mt-1 text-sm text-[#625B52]">
                    10 vagas em cada modalidade: judô, dança e pintura.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                ["3 modalidades", "esporte e expressão artística"],
                ["30 vagas gratuitas", "na primeira etapa planejada"],
                ["Aracaju", "atividades propostas para a comunidade"],
              ].map(([destaque, texto]) => (
                <div
                  key={destaque}
                  className="rounded-2xl border border-[#E9DDC9] bg-white/90 p-5 text-center shadow-sm"
                >
                  <p className="text-xl font-black text-[#C44A3D]">
                    {destaque}
                  </p>
                  <p className="mt-1 text-sm text-[#625B52]">{texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Modalidades */}
        <section className="px-4 pb-14 sm:px-6 md:pb-20">
          <div className="mx-auto max-w-6xl">
            <TituloSecao
              etiqueta="Talentos em movimento"
              titulo="Três caminhos para aprender, criar e ganhar confiança."
              descricao="Cada modalidade oferece às crianças um espaço para experimentar, desenvolver habilidades e conviver em grupo."
            />

            <div className="grid gap-5 md:grid-cols-3">
              {MODALIDADES.map((modalidade) => (
                <ModalidadeCard
                  key={modalidade.nome}
                  modalidade={modalidade}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Como funciona */}
        <section className="bg-white px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-6xl">
            <TituloSecao
              etiqueta="Como vai funcionar"
              titulo="Aulas gratuitas com apoio para a jornada."
              descricao="A primeira etapa está planejada para crianças de 7 a 10 anos, estudantes da rede pública, preferencialmente em situação de vulnerabilidade social. As atividades propostas acontecerão às terças e quintas-feiras, no período da tarde, em espaço público, mediante autorização dos órgãos responsáveis."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PASSOS_FUNCIONAMENTO.map((passo, index) => (
                <article
                  key={passo.titulo}
                  className="rounded-2xl border border-[#E9DDC9] bg-[#FDF9F1] p-5"
                >
                  <p className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FCEBB6] text-sm font-black text-[#7A4B16]">
                    0{index + 1}
                  </p>

                  <p className="mt-4 text-lg font-black text-[#C44A3D]">
                    {passo.numero}
                  </p>

                  <h3 className="mt-2 text-lg font-black text-[#2D2A26]">
                    {passo.titulo}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#625B52]">
                    {passo.descricao}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                ["Transporte", "Apoio para facilitar o acesso às atividades."],
                ["Lanche e hidratação", "Cuidado com o bem-estar durante a rotina."],
                ["Acompanhamento", "Organização e apoio ao desenvolvimento das turmas."],
              ].map(([titulo, texto]) => (
                <div
                  key={titulo}
                  className="flex gap-4 rounded-2xl border border-[#E9DDC9] bg-white p-5"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF2E8] text-sm font-black text-[#47764C]">
                    ✓
                  </span>
                  <div>
                    <h3 className="font-black text-[#2D2A26]">{titulo}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#625B52]">
                      {texto}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Histórias e proteção da imagem */}
        <section className="px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="rounded-[1.75rem] bg-[#2D2A26] p-7 text-white md:p-9">
              <p className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#FCEBB6]">
                Histórias reais
              </p>

              <h2 className="mt-5 text-3xl font-black leading-tight">
                Cada talento tem uma história que merece ser respeitada.
              </h2>

              <p className="mt-4 leading-relaxed text-white/75">
                Este espaço poderá receber vídeos das modalidades e relatos
                sobre a experiência no projeto. A prioridade é preservar a
                dignidade, a privacidade e a segurança das crianças.
              </p>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/10 p-5">
                <p className="text-xs font-black uppercase tracking-[0.15em] text-[#FCEBB6]">
                  Proteção das crianças
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Qualquer uso de imagem ou depoimento deverá ocorrer somente
                  com autorização formal dos responsáveis e cuidado com as
                  informações pessoais.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {MODALIDADES.map((modalidade) => (
                <article
                  key={`video-${modalidade.nome}`}
                  className="overflow-hidden rounded-[1.5rem] border border-[#E9DDC9] bg-white p-4 shadow-sm"
                >
                  <div
                    className={`flex aspect-video items-center justify-center rounded-xl ${modalidade.fundo}`}
                  >
                    <div className="px-4 text-center">
                      <p className={`text-xs font-black uppercase tracking-[0.15em] ${modalidade.cor}`}>
                        Espaço para vídeo
                      </p>
                      <p className="mt-2 text-lg font-black text-[#2D2A26]">
                        {modalidade.nome}
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-4 text-sm font-black text-[#2D2A26]">
                    Relatos e registros da modalidade
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#83796C]">
                    Conteúdo publicado mediante autorização dos responsáveis.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Meta de implantação */}
        <section className="bg-[#F7ECD8] px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="rounded-[1.75rem] bg-[#C44A3D] p-7 text-white shadow-lg md:p-9">
                <p className="inline-flex rounded-full bg-white/15 px-4 py-2 text-xs font-black uppercase tracking-[0.16em]">
                  Primeira etapa
                </p>

                <h2 className="mt-5 text-3xl font-black leading-tight">
                  Antes das aulas, é preciso preparar a estrutura.
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-white/85 md:text-base">
                  A meta inicial planejada é de{" "}
                  <strong className="text-white">
                    {formatarReal(META_INICIAL)}
                  </strong>{" "}
                  para reunir equipamentos, materiais, itens de identificação e
                  os primeiros custos necessários à implantação.
                </p>

                <div className="mt-6 rounded-2xl bg-white p-5 text-[#2D2A26]">
                  <p className="text-xs font-black uppercase tracking-[0.15em] text-[#7A4B16]">
                    Depois da implantação
                  </p>
                  <p className="mt-2 text-3xl font-black text-[#C44A3D]">
                    {formatarReal(META_MENSAL_RECORRENTE)}
                    <span className="ml-1 text-sm font-bold text-[#625B52]">
                      /mês
                    </span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#625B52]">
                    Meta mensal planejada para manter transporte, aulas,
                    alimentação, materiais, coordenação e acompanhamento.
                  </p>
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-[#E9DDC9] bg-white p-6 shadow-sm md:p-9">
                <TituloSecao
                  etiqueta="O que será necessário"
                  titulo="Estrutura para começar com cuidado."
                  descricao="A arrecadação inicial será direcionada à preparação dos itens essenciais para as atividades."
                  alinhamento="left"
                />

                <div className="grid gap-3 sm:grid-cols-2">
                  {ITENS_IMPLANTACAO.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-xl bg-[#FDF9F1] p-4"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAF2E8] text-xs font-black text-[#47764C]">
                        ✓
                      </span>
                      <p className="text-sm font-bold leading-relaxed text-[#514A42]">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl border border-[#E9DDC9] bg-[#FFF8EC] p-5">
                  <p className="text-xs font-black uppercase tracking-[0.15em] text-[#7A4B16]">
                    Como entender as metas
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#625B52]">
                    A meta de {formatarReal(META_INICIAL)} corresponde à etapa
                    inicial de implantação. A previsão de{" "}
                    {formatarReal(META_MENSAL_RECORRENTE)} por mês é uma meta
                    recorrente para a manutenção das atividades, após o início
                    do projeto.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cotas mensais */}
        <section id="apoie" className="scroll-mt-24 bg-white px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-6xl">
            <TituloSecao
              etiqueta="Apoio mensal"
              titulo="Adote um talento. Ajude o projeto a continuar."
              descricao="Escolha uma cota mensal de acordo com o que faz sentido para você. Cada nível de apoio contribui para os custos e a continuidade das atividades."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {COTAS.map((cota) => (
                <CotaCard key={cota.nome} cota={cota} />
              ))}
            </div>

            <p className="mx-auto mt-5 max-w-3xl text-center text-xs leading-relaxed text-[#83796C]">
              As contribuições são mensais, conforme o plano escolhido no
              cadastro. Os impactos descritos são referências do planejamento
              do projeto.
            </p>
          </div>
        </section>

        {/* Ingressos colecionáveis */}
        <section id="ingressos" className="scroll-mt-24 px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
              <TituloSecao
                etiqueta="Ingressos comemorativos"
                titulo="Guarde uma lembrança. Faça parte da iniciativa."
                descricao="Os ingressos colecionáveis do Projeto Hot Dogueres Revela apoiam a meta do projeto. Você pode escolher um ingresso para apoiar ou a opção colecionável."
                alinhamento="left"
              />

              <div className="mb-8 rounded-2xl border border-[#E8BD48] bg-[#FFF9E8] p-5 lg:min-w-[220px]">
                <p className="text-xs font-black uppercase tracking-[0.15em] text-[#7A4B16]">
                  Valor por ingresso
                </p>
                <p className="mt-1 text-4xl font-black text-[#2D2A26]">R$ 100</p>
                <p className="mt-1 text-xs leading-relaxed text-[#625B52]">
                  Apoio direcionado à meta do projeto.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {INGRESSOS.map((ingresso) => (
                <IngressoCard key={ingresso.slug} ingresso={ingresso} />
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-[#E9DDC9] bg-white p-5 text-sm leading-relaxed text-[#625B52]">
              <strong className="text-[#2D2A26]">Sobre o direcionamento:</strong>{" "}
              os ingressos comemorativos desta página são separados das metas
              de alimentos e proteção animal. O valor arrecadado aqui é
              destinado à meta do Projeto Hot Dogueres Revela.
            </div>
          </div>
        </section>

        {/* Sustentabilidade e organização das turmas */}
        <section className="bg-[#F7ECD8] px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-2">
            <article className="rounded-[1.75rem] border border-[#E9DDC9] bg-white p-6 shadow-sm md:p-8">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[#7A4B16]">
                Sustentabilidade do projeto
              </p>

              <h2 className="mt-3 text-3xl font-black leading-tight text-[#2D2A26]">
                Um plano para ampliar as oportunidades.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#625B52] md:text-base">
                Além das vagas gratuitas, o Instituto poderá abrir turmas com
                contribuição mensal acessível. A proposta é que essa receita
                ajude a sustentar parte da estrutura das atividades sociais.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  [String(ALUNOS_PAGANTES), "vagas pagantes futuras"],
                  [formatarReal(VALOR_ALUNO_PAGANTE), "mensalidade sugerida"],
                  [formatarReal(receitaPagantes), "receita mensal estimada"],
                ].map(([valor, texto]) => (
                  <div
                    key={texto}
                    className="rounded-2xl bg-[#FDF9F1] p-4 text-center"
                  >
                    <p className="text-xl font-black text-[#C44A3D]">{valor}</p>
                    <p className="mt-1 text-[10px] font-black uppercase leading-relaxed tracking-wide text-[#83796C]">
                      {texto}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#83796C]">
                Planejamento futuro; a abertura das turmas dependerá da
                implantação e organização do projeto.
              </p>
            </article>

            <article className="rounded-[1.75rem] border border-[#E9DDC9] bg-[#FFF9E8] p-6 md:p-8">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[#7A4B16]">
                Organização prevista
              </p>

              <h2 className="mt-3 text-3xl font-black leading-tight text-[#2D2A26]">
                Turmas pensadas para cada faixa etária.
              </h2>

              <div className="mt-6 space-y-3">
                {[
                  {
                    idade: "7 a 10 anos",
                    descricao:
                      "Atividades adaptadas à idade, com atenção ao acolhimento, à segurança e ao desenvolvimento básico.",
                  },
                  {
                    idade: "11 a 16 anos",
                    descricao:
                      "Possibilidade de expansão para uma turma infantojuvenil e continuidade das atividades.",
                  },
                ].map((turma) => (
                  <div
                    key={turma.idade}
                    className="rounded-2xl border border-[#E9DDC9] bg-white p-5"
                  >
                    <p className="text-xl font-black text-[#C44A3D]">
                      {turma.idade}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#625B52]">
                      {turma.descricao}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#625B52]">
                Planejamento futuro: 20 alunos no judô, 20 na dança e 20 na
                pintura, totalizando 60 vagas nas turmas com contribuição.
              </p>
            </article>
          </div>
        </section>

        {/* Transparência */}
        <section className="bg-white px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-6xl">
            <TituloSecao
              etiqueta="Transparência"
              titulo="As pessoas que apoiam merecem saber como o projeto é planejado."
              descricao="A arrecadação será destinada à implantação e à manutenção das atividades, respeitando a autonomia financeira e contábil do Instituto Hot Dogueres de Ação Social e Cultural."
            />

            <div className="overflow-hidden rounded-[1.5rem] border border-[#E9DDC9]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse">
                  <thead>
                    <tr className="bg-[#F7ECD8] text-left text-[#2D2A26]">
                      <th className="px-5 py-4 text-xs font-black uppercase tracking-wide">
                        Despesa prevista
                      </th>
                      <th className="px-5 py-4 text-xs font-black uppercase tracking-wide">
                        Estimativa mensal
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#E9DDC9]">
                    {DESPESAS.map(([despesa, valor]) => (
                      <tr key={despesa} className="bg-white">
                        <td className="px-5 py-4 text-sm font-bold text-[#514A42]">
                          {despesa}
                        </td>
                        <td className="px-5 py-4 text-sm font-black text-[#7A4B16]">
                          {valor}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-[#FFF8EC] p-5">
                <p className="text-xs font-black uppercase tracking-[0.15em] text-[#7A4B16]">
                  Meta de implantação
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#625B52]">
                  A primeira meta planejada é de{" "}
                  <strong className="text-[#2D2A26]">
                    {formatarReal(META_INICIAL)}
                  </strong>{" "}
                  para equipamentos, materiais, uniformes, estrutura inicial e
                  primeiros custos de funcionamento.
                </p>
              </div>

              <div className="rounded-2xl bg-[#FDF9F1] p-5">
                <p className="text-xs font-black uppercase tracking-[0.15em] text-[#7A4B16]">
                  Manutenção mensal
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#625B52]">
                  Após a implantação, a meta mensal planejada é de{" "}
                  <strong className="text-[#2D2A26]">
                    {formatarReal(META_MENSAL_RECORRENTE)}
                  </strong>{" "}
                  para transporte, professores, alimentação, materiais,
                  coordenação e acompanhamento.
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#83796C]">
              Os valores apresentados são estimativas de planejamento e podem
              ser atualizados conforme cotações, organização das turmas e
              necessidades efetivas do projeto.
            </p>
          </div>
        </section>

        {/* Chamada final */}
        <section className="px-4 pb-16 pt-8 sm:px-6 md:pb-24">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[#2D2A26] px-6 py-10 text-center text-white shadow-xl md:px-12 md:py-14">
            <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-[#D94A3C]/35 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-[#FCEBB6]/20 blur-3xl" />

            <div className="relative mx-auto max-w-4xl">
              <p className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#FCEBB6]">
                Adote um Talento
              </p>

              <h2 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
                Uma oportunidade pode abrir muitos caminhos.
              </h2>

              <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/75 md:text-lg">
                Apoiar o Projeto Hot Dogueres Revela é ajudar a construir um
                espaço onde crianças possam experimentar, aprender e descobrir
                novas possibilidades por meio do esporte e da arte.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="#apoie"
                  className="rounded-full bg-[#FCEBB6] px-7 py-4 text-center text-sm font-black uppercase tracking-wide text-[#2D2A26] transition hover:-translate-y-0.5 hover:bg-[#F2B705]"
                >
                  Escolher uma cota mensal
                </Link>

                <Link
                  href="#ingressos"
                  className="rounded-full border border-white/25 bg-white/10 px-7 py-4 text-center text-sm font-black uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-white/20"
                >
                  Conhecer os ingressos
                </Link>
              </div>

              <p className="mt-6 text-xs leading-relaxed text-white/55">
                Projeto planejado para implantação progressiva, sujeito à
                captação de recursos, organização das atividades e autorizações
                necessárias.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
