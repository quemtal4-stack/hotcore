import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import SetasNavegacao from "@/components/SetasNavegacao";

type Patrocinador = {
  nome: string;
  categoria: string;
  logo: string;
  posicao: number;
};

const patrocinadores: Patrocinador[] = [];

const anoPrograma = 2027;
const dataFestival = "04 de dezembro de 2027";

export const metadata: Metadata = {
  title: "Programa de Parcerias Empresariais | Hot Dogueres",
  description:
    "Faça parte do Programa de Parcerias Empresariais Hot Dogueres. Empresas unidas em uma grande corrente do bem, apoiando projetos sociais, educacionais, ambientais e de proteção animal.",
};

const formatos = [
  {
    titulo: "Parceiro Anual",
    descricao:
      "Presença durante o período contratado, com participação no ecossistema, benefícios previstos, programa de pontos e acompanhamento pela Área do Parceiro.",
    icone: "📅",
    detalhe: "Participação contínua",
  },
  {
    titulo: "Por Evento",
    descricao:
      "A empresa apoia uma ação, projeto ou evento específico. O valor varia conforme o tamanho, formato e necessidade do evento.",
    icone: "🎪",
    detalhe: "Apoio sob medida",
  },
  {
    titulo: "Por Permuta",
    descricao:
      "Parcerias com fornecimento de produtos ou serviços, como água mineral, sucos, alimentação, ração, brindes, estrutura ou apoio operacional.",
    icone: "🔄",
    detalhe: "Produtos ou serviços",
  },
];

const beneficios = [
  {
    titulo: "Exposição da marca",
    descricao:
      "Presença institucional nos canais, ações e materiais relacionados ao programa.",
    icone: "📣",
  },
  {
    titulo: "Área do Parceiro",
    descricao:
      "Acompanhamento da empresa, participação, pagamentos, pontos e histórico.",
    icone: "📊",
  },
  {
    titulo: "Programa de pontos",
    descricao:
      "Empresas acumulam pontos por participação, impacto social, compromisso e envolvimento.",
    icone: "🏆",
  },
  {
    titulo: "Impacto social",
    descricao:
      "Participação em uma corrente do bem envolvendo pessoas, empresas, escolas e comunidades.",
    icone: "❤️",
  },
];

const pontos = [
  {
    titulo: "Participação",
    descricao: "Presença de representantes nos eventos e projetos.",
    emoji: "🤝",
  },
  {
    titulo: "Impacto Social",
    descricao: "Participação em ações sociais e solidárias.",
    emoji: "❤️",
  },
  {
    titulo: "Educação",
    descricao: "Apoio e participação em projetos educacionais.",
    emoji: "🎓",
  },
  {
    titulo: "Proteção Animal",
    descricao: "Envolvimento nas ações voltadas aos animais.",
    emoji: "🐾",
  },
  {
    titulo: "Meio Ambiente",
    descricao: "Participação em projetos ambientais e sustentáveis.",
    emoji: "🌱",
  },
  {
    titulo: "Tecnologia",
    descricao: "Apoio e participação em iniciativas de inovação.",
    emoji: "🤖",
  },
  {
    titulo: "Compromisso",
    descricao: "Cumprimento das obrigações e pagamentos dentro dos prazos.",
    emoji: "⏰",
  },
  {
    titulo: "Envolvimento",
    descricao: "Participação em diferentes projetos ao longo do ano.",
    emoji: "🚀",
  },
];

const passos = [
  {
    numero: "01",
    titulo: "Escolha sua modalidade",
    descricao:
      "Defina se sua empresa deseja uma parceria anual, patrocínio especial, patrocínio por evento ou participação por permuta.",
  },
  {
    numero: "02",
    titulo: "Conheça a proposta",
    descricao:
      "Nossa equipe apresenta detalhes da modalidade escolhida, benefícios, condições comerciais e regras de participação.",
  },
  {
    numero: "03",
    titulo: "Formalize a parceria",
    descricao:
      "Após aprovação, a parceria é formalizada por contrato, com assinatura digital ou assinatura em cartório, conforme o caso.",
  },
  {
    numero: "04",
    titulo: "Receba boletos e notas fiscais",
    descricao:
      "A empresa realiza seu cadastro para emissão de boletos, notas fiscais mensais e controle financeiro da parceria.",
  },
  {
    numero: "05",
    titulo: "Acompanhe sua empresa",
    descricao:
      "A empresa poderá acompanhar sua participação, pontuação e evolução dentro da Área do Parceiro HotCore.",
  },
];

const planos = [
  {
    modalidade: "Parceiro Anual — Alimentação",
    vagas: "8 vagas",
    investimento: "R$ 10.000/mês",
    formato: "Anual",
    icone: "🥫",
    descricao:
      "Presença contínua durante o ano, participação no ecossistema e acesso aos benefícios previstos para a categoria.",
  },
  {
    modalidade: "Patrocínio Especial — Alimentação",
    vagas: "1 vaga",
    investimento: "R$ 150.000",
    formato: "Especial",
    icone: "🍴",
    descricao:
      "Participação concentrada em uma ação, evento ou projeto específico de grande impacto.",
  },
  {
    modalidade: "Vaga por Pontos — Alimentação",
    vagas: "1 vaga",
    investimento: "Conforme regulamento",
    formato: "Desempenho",
    icone: "🏆",
    descricao:
      "Oportunidade conquistada pelo desempenho no Programa de Pontos Hot Dogueres.",
  },
  {
    modalidade: "Parceiro Anual — Alimentação Animal",
    vagas: "10 vagas",
    investimento: "R$ 8.000/mês",
    formato: "Anual",
    icone: "🐾",
    descricao:
      "Parceria voltada às ações de proteção animal, aquisição de ração e projetos relacionados.",
  },
  {
    modalidade: "Patrocínio Especial — Alimentação Animal",
    vagas: "1 vaga",
    investimento: "R$ 120.000",
    formato: "Especial",
    icone: "🐶",
    descricao:
      "Patrocínio especial para ações voltadas aos animais, conforme planejamento e disponibilidade.",
  },
  {
    modalidade: "Vaga por Pontos — Alimentação Animal",
    vagas: "1 vaga",
    investimento: "Conforme regulamento",
    formato: "Desempenho",
    icone: "🏆",
    descricao:
      "Oportunidade conquistada pelo desempenho no Programa de Pontos Hot Dogueres.",
  },
  {
    modalidade: "Parceiros por Permuta",
    vagas: "Limitado",
    investimento: "Conforme negociação",
    formato: "Permuta",
    icone: "🔄",
    descricao:
      "Fornecimento de produtos ou serviços para eventos, projetos sociais, escolas ou ações específicas.",
  },
];

function SectionHeader({
  label,
  title,
  description,
  alinhamento = "center",
}: {
  label: string;
  title: string;
  description?: string;
  alinhamento?: "center" | "left";
}) {
  const centralizado = alinhamento === "center";

  return (
    <div
      className={`mb-10 max-w-3xl ${
        centralizado ? "mx-auto text-center" : "text-left"
      }`}
    >
      <p className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-emerald-800">
        {label}
      </p>
      <h2 className="mt-4 text-3xl font-black leading-tight text-slate-950 md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

function CartaoEstatistica({
  valor,
  rotulo,
  cor,
}: {
  valor: string;
  rotulo: string;
  cor: "emerald" | "amber" | "blue";
}) {
  const estilos = {
    emerald: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    amber: "bg-amber-50 text-amber-700 ring-amber-100",
    blue: "bg-sky-50 text-sky-700 ring-sky-100",
  };

  return (
    <div className={`rounded-2xl p-5 text-center ring-1 ${estilos[cor]}`}>
      <p className="text-2xl font-black md:text-3xl">{valor}</p>
      <p className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-600">
        {rotulo}
      </p>
    </div>
  );
}

function CartaoPlano({
  plano,
}: {
  plano: (typeof planos)[number];
}) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-2xl">
          {plano.icone}
        </span>
        <span className="rounded-full bg-amber-100 px-3 py-1.5 text-[11px] font-black uppercase tracking-wide text-amber-800">
          {plano.formato}
        </span>
      </div>

      <h3 className="mt-5 text-xl font-black leading-snug text-slate-950">
        {plano.modalidade}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
        {plano.descricao}
      </p>

      <dl className="mt-5 space-y-3 border-t border-slate-100 pt-5">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-sm font-semibold text-slate-500">Vagas</dt>
          <dd className="text-right text-sm font-black text-slate-800">
            {plano.vagas}
          </dd>
        </div>
        <div className="flex items-start justify-between gap-3">
          <dt className="text-sm font-semibold text-slate-500">
            Investimento
          </dt>
          <dd className="text-right text-sm font-black text-emerald-700">
            {plano.investimento}
          </dd>
        </div>
      </dl>

      <Link
        href="/cadastro-parceiro"
        className="mt-6 inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-black text-white transition hover:bg-slate-700"
      >
        Conversar sobre esta opção
      </Link>
    </article>
  );
}

export default function ParceirosEmpresasPage() {
  const anoAtual = new Date().getFullYear();

  return (
    <main className="min-h-screen bg-slate-50">
      <style>
        {`
          .bg-slate-50 {
            background-color: #fff7e8 !important;
          }
        `}
      </style>

      <SetasNavegacao
        anterior="/impacto-social"
        proxima="/cadastro-parceiro"
        labelAnterior="Voltar para Impacto Social"
        labelProxima="Ir para Cadastro de Parceiro"
      />

      <div className="bg-slate-950 px-4 py-3 text-center text-sm font-bold text-white">
        Programa de Parcerias Empresariais Hot Dogueres
        <span className="ml-2 inline-flex rounded-full bg-amber-400 px-2.5 py-1 text-xs font-black text-slate-950">
          {anoPrograma}
        </span>
      </div>

      <section className="relative isolate overflow-hidden bg-slate-950 px-4 py-14 text-white md:py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-amber-300/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-emerald-200">
              Parcerias empresariais · {anoPrograma}
            </p>

            <h1 className="mt-6 max-w-3xl text-4xl font-black leading-[1.08] md:text-6xl">
              Empresas unidas para transformar vidas.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
              Sua empresa pode apoiar ações sociais, projetos educacionais,
              proteção animal, meio ambiente, tecnologia e eventos solidários
              junto ao Ecossistema Hot Dogueres.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/cadastro-parceiro"
                className="inline-flex items-center justify-center rounded-xl bg-emerald-400 px-6 py-4 text-center text-sm font-black text-slate-950 transition hover:bg-emerald-300"
              >
                Quero cadastrar minha empresa
              </Link>
              <a
                href="#planos"
                className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-center text-sm font-black text-white transition hover:bg-white/10"
              >
                Ver cotas e oportunidades
              </a>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              Parcerias anuais, por evento ou por permuta. Cada empresa pode
              escolher a forma de participação mais adequada.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-sm sm:p-7">
            <div className="grid grid-cols-2 gap-3">
              {[
                ["📣", "Visibilidade", "Marca presente nas ações e campanhas."],
                ["❤️", "Impacto real", "Apoio a pessoas, animais e comunidades."],
                ["🏆", "Reconhecimento", "Participação no programa de pontos."],
                ["📊", "Acompanhamento", "Evolução pela Área do Parceiro."],
              ].map(([icone, titulo, texto]) => (
                <div
                  key={titulo}
                  className="rounded-2xl bg-white p-4 text-slate-950 sm:p-5"
                >
                  <span className="text-2xl" aria-hidden="true">
                    {icone}
                  </span>
                  <h2 className="mt-3 text-sm font-black sm:text-base">
                    {titulo}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {texto}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-3 rounded-2xl border border-amber-300/20 bg-amber-300/10 p-5">
              <p className="text-xs font-black uppercase tracking-wide text-amber-200">
                Uma parceria com propósito
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                Mais do que uma cota de mídia: uma oportunidade de participar
                de ações e experiências com impacto e reconhecimento.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 md:py-14">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-3">
          <CartaoEstatistica
            valor="Anual"
            rotulo="Parceria contínua"
            cor="emerald"
          />
          <CartaoEstatistica
            valor="Por evento"
            rotulo="Apoio específico"
            cor="blue"
          />
          <CartaoEstatistica
            valor="Por permuta"
            rotulo="Produtos ou serviços"
            cor="amber"
          />
        </div>
      </section>

      <section className="px-4 py-14 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            label="Formas de participação"
            title="Encontre o formato mais adequado para sua empresa"
            description="Há diferentes maneiras de contribuir. A proposta e as condições são definidas conforme a modalidade, o projeto e as necessidades da ação."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {formatos.map((formato) => (
              <article
                key={formato.titulo}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg md:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-3xl">
                    {formato.icone}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600">
                    {formato.detalhe}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-black text-slate-950">
                  {formato.titulo}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {formato.descricao}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            label="Benefícios"
            title="Uma parceria que gera valor para a empresa e para a comunidade"
            description="A empresa parceira pode conectar sua marca a projetos reais, acompanhar sua participação e receber reconhecimento pelo envolvimento."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {beneficios.map((beneficio) => (
              <article
                key={beneficio.titulo}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <span className="text-3xl" aria-hidden="true">
                  {beneficio.icone}
                </span>
                <h3 className="mt-4 font-black text-slate-950">
                  {beneficio.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {beneficio.descricao}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="planos" className="scroll-mt-8 px-4 py-14 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            label="Cotas e oportunidades"
            title="Escolha como sua marca quer fazer parte"
            description="Confira as modalidades, vagas e investimentos previstos. A disponibilidade poderá ser atualizada conforme as adesões."
          />

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {planos.map((plano) => (
              <CartaoPlano key={plano.modalidade} plano={plano} />
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950 md:p-6">
            <p className="font-black">Sobre a adesão anual</p>
            <p className="mt-2">
              A parceria anual foi pensada para empresas que desejam construir
              presença contínua ao longo de {anoPrograma}. Empresas que aderirem
              após janeiro poderão regularizar os meses já transcorridos no
              momento da assinatura, conforme as regras comerciais do programa.
            </p>
          </div>
        </div>
      </section>

      <section id="pontos" className="bg-slate-100 px-4 py-14 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            label="Programa de pontos"
            title="Como sua empresa pode ganhar pontos?"
            description="O Programa de Pontos Hot Dogueres valoriza empresas que participam, cumprem seus compromissos e se envolvem nas ações do ecossistema."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pontos.map((item) => (
              <article
                key={item.titulo}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <span className="text-3xl" aria-hidden="true">
                  {item.emoji}
                </span>
                <h3 className="mt-3 font-black text-slate-950">
                  {item.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.descricao}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border-l-4 border-amber-400 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950 md:p-6">
            Os pontos individuais das empresas não precisam ser divulgados
            publicamente. O ranking público pode apresentar posições como 1º,
            2º e 3º lugar, mantendo a disputa saudável até o final da temporada.
          </div>
        </div>
      </section>

      <section className="px-4 py-14 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-[2rem] bg-slate-950 p-6 text-white shadow-xl md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-amber-200">
                  Reconhecimento anual
                </p>
                <h2 className="mt-4 text-3xl font-black leading-tight md:text-4xl">
                  Uma disputa saudável durante todo o ano
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Cada empresa poderá acompanhar sua própria evolução por meio
                  da Área do Parceiro HotCore. O desempenho será reconhecido no
                  Festival Cultural Hot Dogueres, com previsão para{" "}
                  <strong className="text-white">{dataFestival}</strong>.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {[
                  {
                    posicao: "🥇 1º lugar",
                    descricao: "Empresa com melhor desempenho",
                  },
                  {
                    posicao: "🥈 2º lugar",
                    descricao: "Destaque de participação",
                  },
                  {
                    posicao: "🥉 3º lugar",
                    descricao: "Destaque de envolvimento",
                  },
                ].map((item) => (
                  <div
                    key={item.posicao}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] p-4"
                  >
                    <p className="font-black">{item.posicao}</p>
                    <p className="mt-1 text-sm text-slate-300">
                      {item.descricao}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="fazer-parte" className="scroll-mt-8 bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            label="Como fazer parte"
            title="Próximos passos da parceria"
            description="Um processo organizado para apresentar a proposta, formalizar o acordo e acompanhar a participação da empresa."
          />

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-4">
              {passos.map((passo) => (
                <article
                  key={passo.numero}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-sm font-black text-white">
                    {passo.numero}
                  </span>
                  <div>
                    <h3 className="font-black text-slate-950">
                      {passo.titulo}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {passo.descricao}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <aside className="rounded-3xl bg-emerald-50 p-6 ring-1 ring-emerald-100 md:p-8">
              <span className="text-3xl" aria-hidden="true">
                📄
              </span>
              <h3 className="mt-4 text-2xl font-black text-slate-950">
                Cadastro empresarial
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Para participar, a empresa precisará realizar um cadastro com
                os dados necessários para contrato, faturamento e emissão das
                notas fiscais.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Após a aprovação, a marca entra para o Ecossistema Hot Dogueres
                e poderá acompanhar sua participação, pontos e benefícios.
              </p>

              <Link
                href="/cadastro-parceiro"
                className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-emerald-700 px-6 py-4 text-center text-sm font-black text-white transition hover:bg-emerald-800"
              >
                Iniciar cadastro da empresa
              </Link>
              <a
                href="#planos"
                className="mt-3 inline-flex w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-4 text-center text-sm font-black text-slate-800 transition hover:bg-slate-50"
              >
                Rever modalidades disponíveis
              </a>
            </aside>
          </div>
        </div>
      </section>

      <section id="patrocinadores" className="bg-slate-100 px-4 py-14 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            label="Área dos patrocinadores"
            title="Empresas que já fazem parte"
            description="As empresas poderão ser exibidas conforme a ordem de cadastro, assinatura ou ativação da parceria."
          />

          {patrocinadores.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {patrocinadores.map((patrocinador) => (
                <article
                  key={`${patrocinador.nome}-${patrocinador.posicao}`}
                  className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm"
                >
                  <Image
                    src={patrocinador.logo}
                    alt={patrocinador.nome}
                    width={120}
                    height={120}
                    className="mx-auto mb-4 rounded-2xl bg-slate-50 object-contain p-3"
                  />
                  <h3 className="font-black text-slate-950">
                    {patrocinador.nome}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-slate-600">
                    {patrocinador.categoria}
                  </p>
                  <span className="mt-4 inline-flex rounded-full bg-amber-100 px-3 py-1.5 text-xs font-black text-amber-800">
                    {patrocinador.posicao}º parceiro
                  </span>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-white p-8 text-center md:p-10">
              <span className="text-4xl" aria-hidden="true">
                🤝
              </span>
              <h3 className="mt-4 text-xl font-black text-slate-950">
                As primeiras empresas parceiras aparecerão aqui.
              </h3>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                Quem se cadastrar e formalizar primeiro poderá ocupar as
                primeiras posições na área pública de patrocinadores, conforme
                as regras do programa.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="px-4 py-14 md:py-20">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-emerald-700 px-6 py-10 text-center text-white shadow-xl md:px-12 md:py-14">
          <p className="inline-flex rounded-full bg-white/15 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-emerald-50">
            Programa de Parcerias Hot Dogueres {anoPrograma}
          </p>
          <h2 className="mx-auto mt-5 max-w-4xl text-3xl font-black leading-tight md:text-5xl">
            Sua marca pode estar presente desde o início.
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-emerald-50 md:text-lg">
            Participe de uma corrente do bem com visibilidade, impacto e
            reconhecimento. Nossa equipe pode apresentar as opções e orientar
            sua empresa sobre os próximos passos.
          </p>
          <Link
            href="/cadastro-parceiro"
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-white px-7 py-4 text-sm font-black text-emerald-800 shadow-md transition hover:bg-emerald-50"
          >
            Quero cadastrar minha empresa
          </Link>
        </div>
      </section>

      <footer className="bg-slate-950 px-4 py-8 text-center text-sm font-semibold text-slate-300">
        <div className="mx-auto max-w-7xl">
          Hot Dogueres © {anoAtual} — Programa de Parcerias Empresariais
        </div>
      </footer>
    </main>
  );
}
