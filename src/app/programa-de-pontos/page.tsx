import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Programa de Pontos | Hot Dogueres",
  description:
    "Conheça o Pontos do Bem Hot Dogueres, o programa solidário que reconhece pessoas, voluntários, doadores, membros e empresas parceiras.",
};

type ItemPontuacao = {
  acao: string;
  pontos: string;
  destaque?: boolean;
};

const pontosPessoas: ItemPontuacao[] = [
  { acao: "Compra de ingresso", pontos: "10 pontos" },
  { acao: "Membro mensal", pontos: "50 pontos por mês", destaque: true },
  { acao: "Ingresso Eternizados", pontos: "30 pontos" },
  { acao: "Compra de camisa", pontos: "25 pontos" },
  { acao: "Kit de alimentação ou ração 01", pontos: "10 pontos" },
  { acao: "Kit de alimentação ou ração 02", pontos: "20 pontos" },
  { acao: "Kit de alimentação ou ração 03", pontos: "30 pontos" },
  { acao: "Kit de alimentação ou ração 04", pontos: "50 pontos", destaque: true },
  { acao: "Doação de livros", pontos: "100 pontos no primeiro livro e 80 pontos nos demais", destaque: true },
  { acao: "Participação como voluntário", pontos: "100 pontos", destaque: true },
];

const pontosEmpresas: ItemPontuacao[] = [
  { acao: "Patrocinador Master", pontos: "150 pontos por evento único", destaque: true },
  { acao: "Cota Ouro", pontos: "100 pontos por evento único" },
  { acao: "Cota Prata", pontos: "80 pontos por evento único" },
  { acao: "Parceiro anual", pontos: "25 pontos por mês", destaque: true },
];

const regras = [
  "Os pontos são registrados após confirmação da compra, doação, participação ou patrocínio.",
  "A pontuação pode ser usada para aparecer no Ranking Solidário da Hot Dogueres.",
  "O programa tem como objetivo reconhecer atitudes solidárias e incentivar novas ações do bem.",
  "A Hot Dogueres poderá atualizar regras, pontuações e categorias para melhorar o programa.",
];

const beneficios = [
  {
    titulo: "Reconhecimento público",
    descricao:
      "Seu nome, empresa ou projeto pode aparecer no Ranking Solidário conforme sua participação.",
  },
  {
    titulo: "Impacto social real",
    descricao:
      "Cada ponto representa uma ação que ajuda pessoas, animais, projetos, eventos e campanhas.",
  },
  {
    titulo: "Participação contínua",
    descricao:
      "Você pode acumular pontos ao longo do tempo comprando, doando, apoiando ou sendo voluntário.",
  },
];

const destaques = [
  { valor: "10+", label: "formas de pontuar" },
  { valor: "100", label: "pontos voluntário" },
  { valor: "150", label: "pontos master" },
];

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
      <span className="mb-3 inline-block text-sm font-black uppercase tracking-wider text-hotcore-red">
        {label}
      </span>
      <h2 className="font-display text-3xl font-black leading-tight text-hotcore-dark">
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

function ItemPontuacaoCard({
  item,
  cor,
}: {
  item: ItemPontuacao;
  cor: "red" | "green";
}) {
  const corTexto = cor === "red" ? "text-hotcore-red" : "text-hotcore-success";
  const corFundo =
    cor === "red"
      ? "bg-red-50 ring-hotcore-red/15"
      : "bg-green-50 ring-hotcore-success/20";

  return (
    <div
      className={`flex flex-col gap-3 rounded-2xl p-4 ring-1 transition hover:-translate-y-1 hover:shadow-soft sm:flex-row sm:items-center sm:justify-between ${
        item.destaque ? corFundo : "bg-hotcore-light ring-hotcore-border"
      }`}
    >
      <div className="flex-1">
        <p className="font-black text-hotcore-dark">{item.acao}</p>

        {item.destaque && (
          <p className="mt-1 text-xs font-black uppercase tracking-wide text-hotcore-gray">
            Destaque no programa
          </p>
        )}
      </div>

      <p className={`text-left text-sm font-black sm:text-right ${corTexto}`}>
        {item.pontos}
      </p>
    </div>
  );
}

export default function ProgramaDePontosPage() {
  return (
    <main className="min-h-screen bg-hotcore-light text-hotcore-dark">
      <section className="relative overflow-hidden px-4 py-10 md:px-8 lg:px-12">
        <div className="absolute left-[-120px] top-[-120px] h-80 w-80 rounded-full bg-hotcore-yellow/30 blur-3xl" />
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
              href="/ranking-solidario"
              className="inline-flex rounded-full bg-hotcore-dark px-5 py-3 text-sm font-black text-white shadow-md transition hover:-translate-y-0.5 hover:bg-black"
            >
              Ver Ranking Solidário →
            </Link>
          </div>

          <section className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-hotcore-border">
            <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="p-6 md:p-10 lg:p-12">
                <span className="mb-4 inline-flex rounded-full bg-red-100 px-5 py-2 text-xs font-black uppercase tracking-[0.2em] text-hotcore-red">
                  Programa de Pontos
                </span>

                <h1 className="font-display text-4xl font-black leading-tight text-hotcore-dark md:text-6xl">
                  Pontos do Bem Hot Dogueres
                </h1>

                <p className="mt-6 max-w-3xl text-base font-bold leading-relaxed text-hotcore-gray md:text-lg">
                  O Pontos do Bem é o programa solidário da Hot Dogueres.
                  Pessoas, voluntários, doadores, membros, compradores e
                  empresas parceiras acumulam pontos por cada contribuição feita
                  em nossos projetos, eventos e ações sociais.
                </p>

                <p className="mt-4 max-w-3xl text-base font-bold leading-relaxed text-hotcore-gray md:text-lg">
                  Mais do que uma pontuação, cada ponto representa uma atitude
                  de apoio, solidariedade e compromisso com uma causa maior.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/programa-de-pontos/cadastro"
                    className="inline-flex justify-center rounded-full bg-hotcore-red px-7 py-4 text-center text-sm font-black uppercase tracking-wide text-white shadow-button transition hover:-translate-y-1 hover:bg-hotcore-redDark"
                  >
                    Quero participar
                  </Link>

                  <Link
                    href="/ranking-solidario"
                    className="inline-flex justify-center rounded-full bg-hotcore-success px-7 py-4 text-center text-sm font-black uppercase tracking-wide text-white shadow-lg transition hover:-translate-y-1 hover:bg-green-700"
                  >
                    Ver Ranking Solidário
                  </Link>
                </div>
              </div>

              <div className="bg-hotcore-gradient p-6 text-white md:p-10 lg:p-12">
                <div className="flex h-full flex-col justify-between rounded-2xl bg-black/20 p-6 shadow-2xl backdrop-blur-sm">
                  <div>
                    <p className="text-sm font-black uppercase tracking-[0.25em] text-yellow-100">
                      Solidariedade que pontua
                    </p>

                    <h2 className="mt-4 font-display text-3xl font-black leading-tight md:text-4xl">
                      Cada compra, doação ou apoio pode virar reconhecimento.
                    </h2>

                    <p className="mt-5 text-base font-bold leading-relaxed text-white/90">
                      O programa ajuda a valorizar quem participa da caminhada
                      da Hot Dogueres e fortalece o ecossistema de impacto
                      social da marca.
                    </p>
                  </div>

                  <div className="mt-8 grid gap-3 sm:grid-cols-3">
                    {destaques.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-2xl bg-white/95 p-4 text-hotcore-dark shadow-lg"
                      >
                        <p className="font-display text-3xl font-black text-hotcore-red">
                          {item.valor}
                        </p>
                        <p className="mt-1 text-xs font-black uppercase tracking-wide text-hotcore-gray">
                          {item.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-10 grid gap-6 lg:grid-cols-3">
            {beneficios.map((beneficio) => (
              <article
                key={beneficio.titulo}
                className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-hotcore-border transition hover:-translate-y-1 hover:shadow-hotcore"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-100 text-2xl text-hotcore-yellow">
                  ⭐
                </div>

                <h3 className="font-display text-xl font-black text-hotcore-dark">
                  {beneficio.titulo}
                </h3>

                <p className="mt-3 text-sm font-bold leading-relaxed text-hotcore-gray">
                  {beneficio.descricao}
                </p>
              </article>
            ))}
          </section>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <section className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-hotcore-border md:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-black uppercase tracking-wide text-hotcore-red">
                    Pontuação
                  </p>

                  <h2 className="mt-2 font-display text-3xl font-black text-hotcore-dark">
                    Pessoas físicas
                  </h2>
                </div>

                <span className="inline-flex w-fit rounded-full bg-red-100 px-4 py-2 text-xs font-black uppercase tracking-wide text-hotcore-red">
                  Doadores, membros e voluntários
                </span>
              </div>

              <p className="mt-4 text-sm font-bold leading-relaxed text-hotcore-gray md:text-base">
                Você acumula pontos participando de eventos, comprando produtos,
                apoiando campanhas, doando itens ou atuando como voluntário.
              </p>

              <div className="mt-6 space-y-3">
                {pontosPessoas.map((item) => (
                  <ItemPontuacaoCard key={item.acao} item={item} cor="red" />
                ))}
              </div>
            </section>

            <section className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-hotcore-border md:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-black uppercase tracking-wide text-hotcore-success">
                    Pontuação
                  </p>

                  <h2 className="mt-2 font-display text-3xl font-black text-hotcore-dark">
                    Empresas parceiras
                  </h2>
                </div>

                <span className="inline-flex w-fit rounded-full bg-green-100 px-4 py-2 text-xs font-black uppercase tracking-wide text-hotcore-success">
                  Patrocinadores e parceiros
                </span>
              </div>

              <p className="mt-4 text-sm font-bold leading-relaxed text-hotcore-gray md:text-base">
                Empresas também podem participar do Ranking Solidário apoiando
                eventos, campanhas, projetos sociais e ações anuais.
              </p>

              <div className="mt-6 space-y-3">
                {pontosEmpresas.map((item) => (
                  <ItemPontuacaoCard key={item.acao} item={item} cor="green" />
                ))}
              </div>

              <div className="mt-6 rounded-3xl bg-green-50 p-5 ring-1 ring-hotcore-success/20">
                <h3 className="font-display text-lg font-black text-green-800">
                  Empresas também transformam vidas
                </h3>

                <p className="mt-2 text-sm font-bold leading-relaxed text-green-900/80">
                  A participação de empresas fortalece campanhas, eventos,
                  doações, estrutura e ações sociais da Hot Dogueres.
                </p>
              </div>
            </section>
          </div>

          <section className="mt-10 rounded-3xl bg-yellow-50 p-6 shadow-soft ring-1 ring-yellow-100 md:p-8">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <div>
                <SectionHeader
                  label="Como funciona?"
                  title="Participar é simples: cadastro, ação e reconhecimento."
                />

                <p className="text-sm font-bold leading-relaxed text-yellow-900/80 md:text-base">
                  O programa foi criado para ser fácil de entender e simples de
                  acompanhar. Você participa das ações e a pontuação ajuda a
                  mostrar publicamente quem está contribuindo.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {[
                  {
                    numero: "1",
                    titulo: "Faça seu cadastro",
                    descricao:
                      "A pessoa ou empresa se cadastra para participar do programa.",
                  },
                  {
                    numero: "2",
                    titulo: "Participe das ações",
                    descricao:
                      "Ao comprar, doar, ser voluntário ou patrocinar, os pontos são registrados.",
                  },
                  {
                    numero: "3",
                    titulo: "Apareça no ranking",
                    descricao:
                      "Seu nome ou empresa aparece no Ranking Solidário conforme a pontuação acumulada.",
                  },
                ].map((passo) => (
                  <div
                    key={passo.numero}
                    className="rounded-2xl bg-white p-5 shadow-card"
                  >
                    <p className="font-display text-4xl font-black text-hotcore-red">
                      {passo.numero}
                    </p>

                    <h3 className="mt-3 font-display font-black text-hotcore-dark">
                      {passo.titulo}
                    </h3>

                    <p className="mt-2 text-sm font-bold leading-relaxed text-hotcore-gray">
                      {passo.descricao}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-hotcore-border md:p-8">
              <SectionHeader
                label="Regras importantes"
                title="Transparência para todo mundo entender"
              />

              <div className="mt-6 space-y-3">
                {regras.map((regra, index) => (
                  <div
                    key={regra}
                    className="flex gap-4 rounded-2xl bg-hotcore-light p-4 ring-1 ring-hotcore-border"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-hotcore-dark text-sm font-black text-white">
                      {index + 1}
                    </span>

                    <p className="text-sm font-bold leading-relaxed text-hotcore-gray">
                      {regra}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-hotcore-dark p-6 text-white shadow-soft md:p-8">
              <p className="text-sm font-black uppercase tracking-wide text-hotcore-yellow">
                Por que existe?
              </p>

              <h2 className="mt-3 font-display text-3xl font-black leading-tight">
                Cada ponto representa uma atitude solidária.
              </h2>

              <p className="mt-5 text-sm font-bold leading-relaxed text-white/75 md:text-base">
                O objetivo do programa não é apenas criar uma competição, mas
                reconhecer quem ajuda a transformar vidas através da
                solidariedade, da participação e do compromisso social.
              </p>

              <div className="mt-6 rounded-3xl bg-white/10 p-5 ring-1 ring-white/10">
                <p className="font-display text-lg font-black text-hotcore-yellow">
                  Pontos do Bem
                </p>

                <p className="mt-2 text-sm font-bold leading-relaxed text-white/75">
                  Uma forma simples de valorizar quem compra, doa, compartilha,
                  participa e acredita na construção da Hot Dogueres.
                </p>
              </div>

              <div className="mt-6 grid gap-3">
                <Link
                  href="/programa-de-pontos/cadastro"
                  className="rounded-full bg-hotcore-yellow px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-hotcore-dark shadow-lg transition hover:-translate-y-1 hover:bg-hotcore-yellowDark"
                >
                  Participar agora
                </Link>

                <Link
                  href="/ranking-solidario"
                  className="rounded-full bg-white px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-hotcore-dark shadow-lg transition hover:-translate-y-1 hover:bg-hotcore-light"
                >
                  Ver ranking
                </Link>
              </div>
            </div>
          </section>

          <section className="mt-10 rounded-3xl bg-white p-6 text-center shadow-soft ring-1 ring-hotcore-border md:p-10">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-hotcore-red">
              Faça parte dessa corrente
            </p>

            <h2 className="mx-auto mt-4 max-w-4xl font-display text-3xl font-black leading-tight md:text-5xl">
              A solidariedade cresce quando mais pessoas participam.
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-sm font-bold leading-relaxed text-hotcore-gray md:text-base">
              Se você já apoia a Hot Dogueres, agora também pode acompanhar sua
              participação através dos pontos. Se ainda não participa, esse pode
              ser o primeiro passo para entrar nessa caminhada.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/programa-de-pontos/cadastro"
                className="inline-flex rounded-full bg-hotcore-red px-7 py-4 text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:-translate-y-1 hover:bg-hotcore-redDark"
              >
                Quero participar
              </Link>

              <Link
                href="/"
                className="inline-flex rounded-full bg-hotcore-light px-7 py-4 text-sm font-black uppercase tracking-wide text-hotcore-dark shadow-md transition hover:-translate-y-1 hover:bg-hotcore-border"
              >
                Voltar ao início
              </Link>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
