import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import SetasNavegacao from "@/components/SetasNavegacao";
import dynamicImport from "next/dynamic";

const FormularioVoluntario = dynamicImport(
  () => import("@/components/FormularioVoluntario"),
  {
    loading: () => (
      <p className="text-center text-sm font-bold text-[#83796C]">
        Carregando formulário...
      </p>
    ),
  },
);

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Seja Voluntário | Hot Dogueres",
  description:
    "Cadastre-se como voluntário do Ecossistema Hot Dogueres, escolha eventos e faça parte de ações sociais, culturais, ambientais e de proteção animal.",
};

type VoluntarioRanking = {
  id: string;
  nome: string;
  cidade: string | null;
  pontos: number;
  acoes: number;
};

type EventoVoluntariado = {
  id: string;
  titulo: string;
  descricao: string | null;
  local: string;
  data_evento: Date;
  vagas: number | null;
};

const obterClassePosicao = (posicao: number) => {
  if (posicao === 1) return "bg-[#FCEBB6] text-[#7A4B16] ring-[#E8BD48]";
  if (posicao === 2) return "bg-[#F1F3F5] text-[#5B6470] ring-[#D9DEE5]";
  if (posicao === 3) return "bg-[#F8E8DC] text-[#9A5131] ring-[#E9C1A7]";
  return "bg-[#FDF5E6] text-[#7A4B16] ring-[#E9DDC9]";
};

const obterMedalha = (posicao: number) => {
  if (posicao === 1) return "🥇";
  if (posicao === 2) return "🥈";
  if (posicao === 3) return "🥉";
  return "⭐";
};

async function carregarEventos(): Promise<EventoVoluntariado[]> {
  return prisma.eventos_voluntariado.findMany({
    where: {
      status: "ativo",
      data_evento: { gte: new Date() },
    },
    orderBy: { data_evento: "asc" },
    take: 3,
  });
}

async function carregarRanking(): Promise<VoluntarioRanking[]> {
  const voluntarios = await prisma.voluntarios.findMany({
    where: { status: "ativo" },
    select: {
      id: true,
      nome: true,
      cidade: true,
      inscricoes_voluntariado: {
        where: {
          status_inscricao: "confirmada",
          presente: true,
        },
        select: {
          eventos_voluntariado: {
            select: { pontos: true },
          },
        },
      },
    },
  });

  return voluntarios
    .map((voluntario) => {
      const pontos = voluntario.inscricoes_voluntariado.reduce(
        (total, inscricao) =>
          total + (inscricao.eventos_voluntariado.pontos || 0),
        0,
      );

      return {
        id: voluntario.id,
        nome: voluntario.nome,
        cidade: voluntario.cidade,
        pontos,
        acoes: voluntario.inscricoes_voluntariado.length,
      };
    })
    .filter((voluntario) => voluntario.pontos > 0)
    .sort((a, b) => {
      if (b.pontos !== a.pontos) return b.pontos - a.pontos;
      return a.nome.localeCompare(b.nome, "pt-BR");
    })
    .slice(0, 10);
}


function formatarData(data: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(data));
}

function SectionHeader({
  label,
  title,
  description,
  centered = false,
}: {
  label: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "mb-8 text-center" : "mb-8"}>
      <p className="inline-flex rounded-full bg-[#FCEBB6] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#7A4B16]">
        {label}
      </p>

      <h2 className="mt-4 font-display text-3xl font-black leading-tight text-[#2D2A26] md:text-4xl">
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 max-w-3xl text-base leading-relaxed text-[#625B52] md:text-lg ${
            centered ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default async function VoluntariosPage() {
  const eventos = await carregarEventos();
  const ranking = await carregarRanking();

  return (
    <>
      <SetasNavegacao
        anterior="/ranking-do-bem"
        proxima="/clube-de-membros"
        labelAnterior="Voltar para Ranking do Bem"
        labelProxima="Ir para Clube de Membros"
      />

      <main className="min-h-screen overflow-hidden bg-[#FDF5E6] text-[#2D2A26]">
        {/* HERO */}
        <section className="relative overflow-hidden px-4 pb-10 pt-8 sm:px-6 md:pb-14 md:pt-12">
          <div className="pointer-events-none absolute -left-28 -top-28 h-80 w-80 rounded-full bg-[#FCEBB6]/70 blur-3xl" />
          <div className="pointer-events-none absolute -right-28 top-40 h-96 w-96 rounded-full bg-[#47764C]/10 blur-3xl" />

          <div className="relative mx-auto max-w-6xl">
            <div className="grid overflow-hidden rounded-[2rem] border border-[#E9DDC9] bg-white shadow-[0_18px_60px_rgba(45,42,38,0.09)] lg:grid-cols-[1.05fr_0.95fr]">
              <div className="flex flex-col justify-center p-6 sm:p-9 md:p-12">
                <p className="w-fit rounded-full bg-[#FCEBB6] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#7A4B16]">
                  Faça a diferença
                </p>

                <h1 className="mt-5 font-display text-4xl font-black leading-[1.08] text-[#2D2A26] md:text-5xl">
                  Seja Voluntário Hot Dogueres
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#625B52] md:text-lg">
                  Ajude diretamente em ações sociais, culturais, ambientais e de
                  proteção animal. Cadastre-se, escolha os próximos eventos e
                  concorra a reconhecimento no festival.
                </p>

                <div className="mt-6 rounded-2xl border-l-4 border-[#47764C] bg-[#F1F7EF] p-5">
                  <p className="text-sm font-black text-[#47764C]">
                    Cada hora doada multiplica o bem.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#625B52]">
                    Voluntários confirmados recebem pontos por ação, além de
                    medalha e certificado de participação no festival de
                    dezembro.
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="#ficha"
                    className="rounded-full bg-[#47764C] px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#365D3A]"
                  >
                    Quero me inscrever
                  </Link>
                  <Link
                    href="#eventos"
                    className="rounded-full border border-[#347C8C] bg-white px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-[#347C8C] transition hover:-translate-y-0.5 hover:bg-[#F2F8F8]"
                  >
                    Ver próximos eventos
                  </Link>
                </div>
              </div>

              <div className="relative min-h-[300px] bg-gradient-to-br from-[#F1F7EF] to-[#F8E8DC] md:min-h-[480px]">
                <Image
                  src="/images/ranking-do-bem-cartoon.png"
                  alt="Ilustração de voluntariado Hot Dogueres"
                  fill
                  className="object-contain object-center p-4 md:p-8"
                  sizes="(max-width: 1024px) 100vw, 560px"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* PRÓXIMOS EVENTOS */}
        <section id="eventos" className="px-4 pb-12 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeader
              label="Próximas ações"
              title="Escolha um evento para participar"
              description="Inscreva-se nos próximos eventos de voluntariado. Sua presença confirmada e validada pela equipe gera pontos no ranking."
              centered
            />

            {eventos.length > 0 ? (
              <div className="grid gap-5 md:grid-cols-3">
                {eventos.map((evento, index) => (
                  <article
                    key={evento.id}
                    className="rounded-[1.75rem] border border-[#E9DDC9] bg-white p-6 shadow-[0_10px_30px_rgba(45,42,38,0.06)] transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FCEBB6] text-lg font-black text-[#7A4B16]">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <h3 className="mt-4 font-display text-xl font-black text-[#2D2A26]">
                      {evento.titulo}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#625B52]">
                      {evento.descricao || "Ação de voluntariado do Ecossistema Hot Dogueres."}
                    </p>

                    <div className="mt-4 space-y-2 text-sm">
                      <p className="flex items-center gap-2 text-[#514A42]">
                        <span>📅</span>
                        <strong>{formatarData(evento.data_evento)}</strong>
                      </p>
                      <p className="flex items-center gap-2 text-[#514A42]">
                        <span>📍</span>
                        {evento.local}
                      </p>
                      <p className="flex items-center gap-2 text-[#514A42]">
                        <span>👥</span>
                        {(evento.vagas ?? 0) > 0
                          ? `Vagas limitadas: ${evento.vagas}`
                          : "Vagas abertas"}
                      </p>
                    </div>

                    <Link
                      href={`/voluntarios?evento=${evento.id}#ficha`}
                      className="mt-6 block w-full rounded-full bg-[#D94A3C] px-5 py-3 text-center text-sm font-black uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-[#B93B31]"
                    >
                      Inscrever-se neste evento
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-[1.75rem] border border-[#E9DDC9] bg-[#FDF9F1] p-10 text-center">
                <p className="text-4xl">📅</p>
                <h3 className="mt-4 font-display text-xl font-black text-[#2D2A26]">
                  Nenhum evento aberto no momento
                </h3>
                <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#625B52]">
                  Cadastre-se mesmo assim. Assim que abrirmos novas ações, você
                  será convidado por e-mail ou WhatsApp.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* FICHA DE INSCRIÇÃO */}
        <section id="ficha" className="px-4 pb-12 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-[2rem] border border-[#E9DDC9] bg-white p-6 shadow-[0_18px_60px_rgba(45,42,38,0.09)] md:p-10">
              <SectionHeader
                label="Ficha de inscrição"
                title="Cadastre-se como voluntário"
                description="Preencha seus dados para fazer parte do time de voluntários do Ecossistema Hot Dogueres."
                centered
              />

              <FormularioVoluntario />
            </div>
          </div>
        </section>

        {/* RANKING DE VOLUNTÁRIOS */}
        <section id="ranking" className="px-4 pb-12 sm:px-6">
          <div className="mx-auto max-w-4xl">
            <SectionHeader
              label="Ranking de Voluntários"
              title="Quem mais ajudou presencialmente"
              description="Pontuação por ação confirmada e presença validada pela equipe. O ranking serve para reconhecer quem doou tempo às causas do ecossistema."
              centered
            />

            <div className="space-y-3">
              {ranking.length > 0 ? (
                ranking.map((voluntario, index) => {
                  const posicao = index + 1;

                  return (
                    <article
                      key={voluntario.id}
                      className="flex flex-col gap-4 rounded-2xl border border-[#E9DDC9] bg-[#FDF9F1] p-4 sm:p-5 md:flex-row md:items-center md:justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-display text-lg font-black ring-2 ${obterClassePosicao(
                            posicao,
                          )}`}
                        >
                          {posicao}
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-lg font-black text-[#2D2A26] md:text-xl">
                              {voluntario.nome}
                            </h3>
                            <span>{obterMedalha(posicao)}</span>
                          </div>

                          <p className="mt-1 text-sm text-[#83796C]">
                            {voluntario.cidade || "Cidade não informada"}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="rounded-2xl border border-[#E9DDC9] bg-white px-5 py-3 text-center">
                          <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#83796C]">
                            Ações
                          </p>
                          <p className="font-display text-xl font-black text-[#47764C]">
                            {voluntario.acoes}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-[#E9DDC9] bg-white px-5 py-3 text-center">
                          <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#83796C]">
                            Pontos
                          </p>
                          <p className="font-display text-xl font-black text-[#D94A3C]">
                            {voluntario.pontos}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })
              ) : (
                <div className="rounded-2xl border border-[#E9DDC9] bg-[#FDF9F1] p-8 text-center">
                  <p className="text-4xl">🏆</p>
                  <h3 className="mt-4 font-display text-xl font-black text-[#2D2A26]">
                    O ranking está começando
                  </h3>
                  <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#625B52]">
                    Os primeiros voluntários aparecerão aqui após a confirmação
                    de presença em eventos.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* RECONHECIMENTO */}
        <section className="px-4 pb-12 sm:px-6">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[1.75rem] border border-[#E9DDC9] bg-white p-6 shadow-[0_10px_30px_rgba(45,42,38,0.06)] md:p-10">
            <SectionHeader
              label="04 de dezembro de 2027"
              title="Dia do Reconhecimento dos Voluntários"
              description="No festival de encerramento, todos os voluntários com presença confirmada serão lembrados. Os destaques recebem homenagem no palco."
              centered
            />

            <div className="grid gap-4 md:grid-cols-3">
              <article className="rounded-2xl border border-[#E9DDC9] bg-[#FDF9F1] p-5 text-center">
                <p className="text-4xl">🏅</p>
                <h3 className="mt-3 font-display text-xl font-black text-[#2D2A26]">
                  Medalha
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#625B52]">
                  Cada voluntário com ação confirmada recebe medalha de
                  reconhecimento.
                </p>
              </article>

              <article className="rounded-2xl border border-[#D7E7E6] bg-[#F2F8F8] p-5 text-center">
                <p className="text-4xl">📜</p>
                <h3 className="mt-3 font-display text-xl font-black text-[#2D2A26]">
                  Certificado
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#625B52]">
                  Certificado de participação solidária no Ecossistema Hot
                  Dogueres.
                </p>
              </article>

              <article className="rounded-2xl border border-[#E9DDC9] bg-[#FFF8EC] p-5 text-center">
                <p className="text-4xl">🎤</p>
                <h3 className="mt-3 font-display text-xl font-black text-[#2D2A26]">
                  Homenagem no palco
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#625B52]">
                  Os destaques do ranking serão chamados no palco para agradecimento
                  público.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="px-4 pb-16 sm:px-6 md:pb-20">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-[#2D2A26] px-6 py-10 text-center text-white shadow-[0_18px_50px_rgba(45,42,38,0.16)] md:px-12 md:py-14">
            <p className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#FCEBB6]">
              Faça parte
            </p>
            <h2 className="mx-auto mt-5 max-w-4xl font-display text-3xl font-black leading-tight md:text-5xl">
              O tempo que você doa hoje vira transformação amanhã.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/75">
              Seja voluntário, escolha as ações que fazem sentido para você e
              ajude a construir um ecossistema mais solidário.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="#ficha"
                className="rounded-full bg-[#FCEBB6] px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-[#2D2A26] transition hover:-translate-y-0.5 hover:bg-[#F2B705]"
              >
                Quero ser voluntário
              </Link>
              <Link
                href="/ranking-do-bem"
                className="rounded-full border border-white/25 bg-white/10 px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-white/20"
              >
                Ver Ranking do Bem
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
