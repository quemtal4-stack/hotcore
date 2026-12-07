"use client";

import type { ReactNode } from "react";

import Image from "next/image";
import Link from "next/link";
import SetasNavegacao from "@/components/SetasNavegacao";

type VideoVotacao = {
  id: string;
  titulo: string;
  subtitulo: string;
  descricao: string;
  video: string;
  votos: number;
};

const IMAGEM_MOLDURA_CITY_QUEST =
  "/city-quest/emblema-city-quest-com-tablet-transparente.png";

const VIDEOS_VOTACAO: VideoVotacao[] = [
  {
    id: "video-01",
    titulo: "Desafio 01",
    subtitulo: "Roteiro urbano",
    descricao:
      "Vídeo candidato para representar uma etapa da gincana urbana, destacando pontos da cidade, participação popular e espírito solidário.",
    video: "/city-quest/videos/video-01.mp4",
    votos: 0,
  },
  {
    id: "video-02",
    titulo: "Desafio 02",
    subtitulo: "Orgulho da cidade",
    descricao:
      "Vídeo candidato com foco na identidade local, valorizando moradores, comércio, cultura, escolas e lugares marcantes do município.",
    video: "/city-quest/videos/video-02.mp4",
    votos: 0,
  },
  {
    id: "video-03",
    titulo: "Desafio 03",
    subtitulo: "Missão solidária",
    descricao:
      "Vídeo candidato mostrando como a cidade pode transformar participação em alimentos para instituições e famílias beneficiadas.",
    video: "/city-quest/videos/video-03.mp4",
    votos: 0,
  },
];

function Botao({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;

  variant?: "primary" | "dark" | "yellow";
}) {
  const estilos = {
    primary: "bg-blue-700 text-white hover:bg-blue-800",
    dark: "bg-gray-950 text-white hover:bg-gray-800",
    yellow: "bg-yellow-400 text-gray-950 hover:bg-yellow-500",
  };

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-xs font-black uppercase tracking-wide shadow-lg transition ${estilos[variant]}`}
    >
      {children}
    </Link>
  );
}

function MolduraVideoCityQuest({ video }: { video: VideoVotacao }) {
  return (
    <article className="overflow-hidden rounded-[2rem] bg-white p-4 text-gray-950 shadow-2xl ring-1 ring-blue-100">
      <div className="text-center">
        <p className="inline-flex rounded-full bg-yellow-400 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-950">
          {video.subtitulo}
        </p>

        <h3 className="mt-3 text-2xl font-black leading-tight">
          {video.titulo}
        </h3>

        <p className="mx-auto mt-2 max-w-xl text-sm font-bold leading-relaxed text-gray-600">
          {video.descricao}
        </p>
      </div>

      <div className="relative mx-auto mt-5 aspect-[3/2] w-full max-w-3xl overflow-hidden rounded-[1.5rem] bg-blue-950">
        <div className="absolute left-[18.7%] top-[50.4%] z-10 h-[34.7%] w-[62.5%] overflow-hidden rounded-[1rem] bg-black">
          <video
            src={video.video}
            className="h-full w-full object-cover"
            controls
            playsInline
            preload="metadata"
          />
        </div>

        <Image
          src={IMAGEM_MOLDURA_CITY_QUEST}
          alt={`Moldura City Quest para ${video.titulo}`}
          fill
          sizes="(max-width: 768px) 100vw, 768px"
          className="relative z-20 object-contain"
          priority
          unoptimized
        />
      </div>

      <div className="mt-5 grid gap-3 rounded-3xl bg-blue-50 p-4 text-center ring-1 ring-blue-100 sm:grid-cols-[1fr_auto] sm:items-center sm:text-left">
        <div>
          <p className="text-xs font-black uppercase tracking-wide text-blue-700">
            Votação popular
          </p>
          <p className="mt-1 text-sm font-bold leading-relaxed text-gray-700">
            A votação poderá definir qual vídeo representa melhor o espírito do
            City Quest neste município.
          </p>
        </div>

        <div className="rounded-2xl bg-white px-5 py-3 text-center shadow-sm">
          <p className="text-3xl font-black text-blue-700">
            {video.votos.toLocaleString("pt-BR")}
          </p>
          <p className="text-[10px] font-black uppercase tracking-wide text-gray-500">
            votos
          </p>
        </div>
      </div>

      <button
        type="button"
        disabled
        className="mt-4 flex w-full cursor-not-allowed justify-center rounded-full bg-gray-300 px-5 py-3 text-xs font-black uppercase tracking-wide text-gray-600 shadow-sm"
      >
        Votação em breve
      </button>
    </article>
  );
}

function HeroCityQuest() {
  return (
    <section className="relative overflow-hidden px-4 py-10 text-white">
      <div className="absolute left-[-180px] top-[-180px] h-[420px] w-[420px] rounded-full bg-blue-500/30 blur-3xl" />
      <div className="absolute bottom-[-180px] right-[-180px] h-[420px] w-[420px] rounded-full bg-yellow-300/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="text-center lg:text-left">
          <p className="inline-flex rounded-full bg-yellow-400 px-5 py-2 text-xs font-black uppercase tracking-[0.25em] text-gray-950 shadow-lg">
            Hot Dogueres City Quest
          </p>

          <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
            Gincana-reality de aventura urbana com impacto solidário
          </h1>

          <p className="mt-5 text-base font-bold leading-relaxed text-blue-50 md:text-lg">
            O City Quest transforma a cidade em um grande tabuleiro vivo:
            desafios, pontos turísticos, história local, gastronomia,
            participação popular e uma missão maior — converter ingressos em
            alimentos para o próprio município.
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Botao
              href="/cadastro?tipo=ingresso-solidario-colecionavel&produto=hot-dogueres-city-quest-2027-01&titulo=Hot%20Dogueres%20City%20Quest%202027%20-%201%C2%BA%20munic%C3%ADpio&ingressos=1&quantidadeTotal=1&kgAlimentos=1&valor=20"
              variant="yellow"
            >
              Comprar ingresso solidário
            </Botao>

            <Botao href="#votacao" variant="dark">
              Ver vídeos da votação
            </Botao>
          </div>
        </div>

        <div className="relative mx-auto aspect-[3/2] w-full max-w-3xl">
          <Image
            src={IMAGEM_MOLDURA_CITY_QUEST}
            alt="Hot Dogueres City Quest"
            fill
            sizes="(max-width: 1024px) 100vw, 720px"
            className="object-contain drop-shadow-2xl"
            priority
            unoptimized
          />
        </div>
      </div>
    </section>
  );
}

function SecaoComoFunciona() {
  const itens = [
    {
      titulo: "1. A cidade entra em campanha",
      texto:
        "Cada município terá uma fase própria, com meta de ingressos, comunicação local e mobilização da comunidade.",
    },
    {
      titulo: "2. Cada ingresso vira alimento",
      texto:
        "Cada ingresso vendido representa 1 kg de alimento destinado ao município participante.",
    },
    {
      titulo: "3. A gincana celebra a conquista",
      texto:
        "Quando a cidade se mobiliza, o evento vira uma grande celebração com desafios, presença popular e impacto social.",
    },
  ];

  return (
    <section className="px-4 pb-10">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-white p-5 text-gray-950 shadow-2xl md:p-8">
        <div className="text-center">
          <p className="inline-flex rounded-full bg-blue-700 px-5 py-2 text-xs font-black uppercase tracking-wide text-white">
            Como funciona
          </p>

          <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
            Primeiro a cidade ajuda. Depois a cidade celebra.
          </h2>

          <p className="mx-auto mt-4 max-w-4xl text-base font-bold leading-relaxed text-gray-700">
            A proposta do City Quest é unir entretenimento, aventura urbana,
            turismo local e solidariedade. O evento nasce da mobilização da
            cidade e deixa um legado real em alimentos.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {itens.map((item) => (
            <div
              key={item.titulo}
              className="rounded-3xl bg-blue-50 p-5 shadow-sm ring-1 ring-blue-100"
            >
              <h3 className="text-xl font-black text-blue-800">
                {item.titulo}
              </h3>
              <p className="mt-3 text-sm font-bold leading-relaxed text-gray-700">
                {item.texto}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SecaoMetas() {
  const ingressosVendidos = 0;
  const metas = [
    {
      titulo: "Meta mínima",
      valor: 5000,
      cor: "bg-red-600",
      descricao: "5.000 ingressos = 5.000 kg de alimentos.",
    },
    {
      titulo: "Meta ideal",
      valor: 8000,
      cor: "bg-yellow-400",
      descricao: "8.000 ingressos = impacto ampliado para instituições locais.",
    },
    {
      titulo: "Meta de superação",
      valor: 10000,
      cor: "bg-green-600",
      descricao: "10.000 ingressos = grande marca solidária da cidade.",
    },
  ];

  return (
    <section className="px-4 pb-10">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-gray-950 p-5 text-white shadow-2xl md:p-8">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="text-center lg:text-left">
            <p className="inline-flex rounded-full bg-yellow-400 px-5 py-2 text-xs font-black uppercase tracking-wide text-gray-950">
              Termômetro do município
            </p>

            <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
              A meta acompanha a força da cidade
            </h2>

            <p className="mt-4 text-base font-bold leading-relaxed text-gray-300">
              A cada venda, o contador do município cresce. Ao encerrar uma
              cidade, o City Quest inicia uma nova etapa com contador zerado
              para o próximo município.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl bg-white p-5 text-center text-gray-950">
                <p className="text-4xl font-black text-blue-700">
                  {ingressosVendidos.toLocaleString("pt-BR")}
                </p>
                <p className="mt-1 text-[10px] font-black uppercase tracking-wide text-gray-500">
                  ingressos vendidos
                </p>
              </div>

              <div className="rounded-3xl bg-white p-5 text-center text-gray-950">
                <p className="text-4xl font-black text-green-600">
                  {ingressosVendidos.toLocaleString("pt-BR")} kg
                </p>
                <p className="mt-1 text-[10px] font-black uppercase tracking-wide text-gray-500">
                  alimentos gerados
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {metas.map((meta) => {
              const porcentagem = Math.min(
                (ingressosVendidos / meta.valor) * 100,
                100,
              );

              return (
                <div
                  key={meta.titulo}
                  className="rounded-3xl bg-white p-5 text-gray-950 shadow-xl"
                >
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-lg font-black">{meta.titulo}</p>
                      <p className="mt-1 text-sm font-bold leading-relaxed text-gray-600">
                        {meta.descricao}
                      </p>
                    </div>

                    <p className="shrink-0 text-right text-xl font-black">
                      {ingressosVendidos.toLocaleString("pt-BR")} /{" "}
                      {meta.valor.toLocaleString("pt-BR")}
                    </p>
                  </div>

                  <div className="mt-4 h-5 overflow-hidden rounded-full bg-gray-100 shadow-inner">
                    <div
                      className={`h-full rounded-full ${meta.cor} transition-all duration-700`}
                      style={{ width: `${porcentagem}%` }}
                    />
                  </div>

                  <p className="mt-2 text-right text-xs font-black uppercase tracking-wide text-gray-500">
                    {porcentagem.toFixed(1).replace(".", ",")}% alcançado
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function SecaoVotacao() {
  return (
    <section id="votacao" className="scroll-mt-28 px-4 pb-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 rounded-[2rem] bg-white p-5 text-center text-gray-950 shadow-2xl md:p-8">
          <p className="inline-flex rounded-full bg-yellow-400 px-5 py-2 text-xs font-black uppercase tracking-wide text-gray-950">
            Votação dos vídeos
          </p>

          <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
            Três vídeos dentro da moldura oficial do City Quest
          </h2>

          <p className="mx-auto mt-4 max-w-4xl text-base font-bold leading-relaxed text-gray-700">
            Aqui entram os 03 vídeos que o público poderá assistir e votar. A
            moldura reforça a identidade visual da gincana-reality e mantém o
            tablet como espaço principal de exibição.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {VIDEOS_VOTACAO.map((video) => (
            <MolduraVideoCityQuest key={video.id} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SecaoEntregaAlimentos() {
  return (
    <section className="px-4 pb-12">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-gradient-to-br from-yellow-400 to-orange-400 p-5 text-center text-gray-950 shadow-2xl md:p-8">
        <p className="inline-flex rounded-full bg-gray-950 px-5 py-2 text-xs font-black uppercase tracking-wide text-white">
          Entrega dos alimentos
        </p>

        <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
          O impacto fica no município participante
        </h2>

        <p className="mx-auto mt-4 max-w-4xl text-base font-bold leading-relaxed">
          Os alimentos arrecadados pelo City Quest serão destinados a
          instituições locais, fortalecendo a própria cidade que participou da
          campanha.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Botao
            href="/cadastro?tipo=ingresso-solidario-colecionavel&produto=hot-dogueres-city-quest-2027-01&titulo=Hot%20Dogueres%20City%20Quest%202027%20-%201%C2%BA%20munic%C3%ADpio&ingressos=1&quantidadeTotal=1&kgAlimentos=1&valor=20"
            variant="dark"
          >
            Comprar ingresso solidário
          </Botao>

          <Botao href="/ranking-do-bem" variant="primary">
            Ir para Ranking do Bem
          </Botao>
        </div>
      </div>
    </section>
  );
}

export default function CityQuestPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-blue-950 pb-40 text-white sm:pb-48">
      <SetasNavegacao
        anterior="/projeto-revela"
        proxima="/ranking-do-bem"
        labelAnterior="Voltar para Projeto Revela"
        labelProxima="Ir para Ranking do Bem"
      />

      <HeroCityQuest />
      <SecaoComoFunciona />
      <SecaoMetas />
      <SecaoVotacao />
      <SecaoEntregaAlimentos />
    </main>
  );
}
