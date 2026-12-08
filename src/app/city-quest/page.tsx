"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import SetasNavegacao from "@/components/SetasNavegacao";
import TermometroCityQuest from "@/components/TermometroCityQuest";

type VideoVotacao = {
  id: string;
  titulo: string;
  subtitulo: string;
  descricao: string;
  video: string;
  votos: number;
};

type IngressoCityQuest = {
  id: string;
  ordem: string;
  titulo: string;
  municipio: string;
  descricao: string;
  imagem: string;
  oficial?: boolean;
  bloqueado?: boolean;
};

type EventoCityQuest = {
  id: string;
  ordem: string;
  titulo: string;
  municipio: string;
  descricao: string;
  abertura: Date;
  encerramento: Date;
  metaPrincipal: number;
  metaSecundaria: number;
  metaSuperada: number;
  status: "programado" | "aberto" | "encerrado";
};

type CamisaCityQuest = {
  id: string;
  categoria: "equipe" | "colaborador" | "publico";
  titulo: string;
  subtitulo: string;
  descricao: string;
  imagem: string;
  corDestaque: string;
  venda: boolean;
  valorMembro?: number;
  valorNaoMembro?: number;
  tamanhos?: string[];
  observacao: string;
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

const INGRESSOS_CITY_QUEST: IngressoCityQuest[] = [
  {
    id: "city-quest-oficial",
    ordem: "Ingresso oficial",
    titulo: "Hot Dogueres City Quest 2027",
    municipio: "Ingresso oficial do projeto",
    descricao:
      "Modelo principal da coleção City Quest, sem nome de município. Este ingresso apresenta a identidade oficial da gincana-reality solidária.",
    imagem: "/ingressos/hot-dogueres-city-quest-2027-01.png",
    oficial: true,
  },
  {
    id: "city-quest-01",
    ordem: "1º evento",
    titulo: "Hot Dogueres City Quest",
    municipio: "1º município de Sergipe",
    descricao:
      "Primeira etapa da gincana urbana Hot Dogueres City Quest em Sergipe.",
    imagem: "/ingressos/hot-dogueres-city-quest-2027-01.png",
  },
  {
    id: "city-quest-02",
    ordem: "2º evento",
    titulo: "Hot Dogueres City Quest",
    municipio: "2º município de Sergipe",
    descricao:
      "Segunda etapa da gincana urbana Hot Dogueres City Quest em Sergipe.",
    imagem: "/ingressos/hot-dogueres-city-quest-2027-02.png",
    bloqueado: true,
  },
  {
    id: "city-quest-03",
    ordem: "3º evento",
    titulo: "Hot Dogueres City Quest",
    municipio: "3º município de Sergipe",
    descricao:
      "Terceira etapa da gincana urbana Hot Dogueres City Quest em Sergipe.",
    imagem: "/ingressos/hot-dogueres-city-quest-2027-03.png",
    bloqueado: true,
  },
  {
    id: "city-quest-04",
    ordem: "4º evento",
    titulo: "Hot Dogueres City Quest",
    municipio: "4º município de Sergipe",
    descricao:
      "Quarta etapa da gincana urbana Hot Dogueres City Quest em Sergipe.",
    imagem: "/ingressos/hot-dogueres-city-quest-2027-04.png",
    bloqueado: true,
  },
  {
    id: "city-quest-05",
    ordem: "5º evento",
    titulo: "Hot Dogueres City Quest",
    municipio: "5º município de Sergipe",
    descricao:
      "Quinta etapa da gincana urbana Hot Dogueres City Quest em Sergipe.",
    imagem: "/ingressos/hot-dogueres-city-quest-2027-05.png",
    bloqueado: true,
  },
];

const EVENTOS_CITY_QUEST: EventoCityQuest[] = [
  {
    id: "etapa-01",
    ordem: "Primeiro evento",
    titulo: "Hot Dogueres City Quest",
    municipio: "1º município de Sergipe",
    descricao:
      "Primeira etapa da gincana urbana Hot Dogueres City Quest em Sergipe.",
    abertura: new Date(2027, 0, 25, 0, 0, 0),
    encerramento: new Date(2027, 2, 25, 23, 59, 59),
    metaPrincipal: 5000,
    metaSecundaria: 8000,
    metaSuperada: 10000,
    status: "programado",
  },
  {
    id: "etapa-02",
    ordem: "Próximo evento",
    titulo: "Hot Dogueres City Quest",
    municipio: "2º município de Sergipe",
    descricao:
      "Segunda etapa da gincana urbana Hot Dogueres City Quest em Sergipe.",
    abertura: new Date(2027, 2, 25, 0, 0, 0),
    encerramento: new Date(2027, 4, 28, 23, 59, 59),
    metaPrincipal: 5000,
    metaSecundaria: 8000,
    metaSuperada: 10000,
    status: "programado",
  },
  {
    id: "etapa-03",
    ordem: "Etapa 3",
    titulo: "Hot Dogueres City Quest",
    municipio: "3º município de Sergipe",
    descricao:
      "Terceira etapa da gincana urbana Hot Dogueres City Quest em Sergipe.",
    abertura: new Date(2027, 4, 28, 0, 0, 0),
    encerramento: new Date(2027, 6, 30, 23, 59, 59),
    metaPrincipal: 5000,
    metaSecundaria: 8000,
    metaSuperada: 10000,
    status: "programado",
  },
  {
    id: "etapa-04",
    ordem: "Etapa 4",
    titulo: "Hot Dogueres City Quest",
    municipio: "4º município de Sergipe",
    descricao:
      "Quarta etapa da gincana urbana Hot Dogueres City Quest em Sergipe.",
    abertura: new Date(2027, 6, 30, 0, 0, 0),
    encerramento: new Date(2027, 9, 1, 23, 59, 59),
    metaPrincipal: 5000,
    metaSecundaria: 8000,
    metaSuperada: 10000,
    status: "programado",
  },
  {
    id: "etapa-05",
    ordem: "Etapa 5",
    titulo: "Hot Dogueres City Quest",
    municipio: "5º município de Sergipe",
    descricao:
      "Quinta etapa da gincana urbana Hot Dogueres City Quest em Sergipe.",
    abertura: new Date(2027, 9, 1, 0, 0, 0),
    encerramento: new Date(2027, 10, 30, 23, 59, 59),
    metaPrincipal: 5000,
    metaSecundaria: 8000,
    metaSuperada: 10000,
    status: "programado",
  },
];

const CAMISAS_CITY_QUEST: CamisaCityQuest[] = [
  {
    id: "camisa-equipe-verde",
    categoria: "equipe",
    titulo: "Equipe Verde",
    subtitulo: "Camisa dos alunos",
    descricao:
      "Modelo oficial usado pelos alunos da equipe verde. A arte base será a mesma do projeto, mudando apenas a cor, o nome da equipe e o município participante.",
    imagem: "/city-quest/camisas/camisa-equipe-verde.png",
    corDestaque: "bg-green-600",
    venda: false,
    observacao: "Uso institucional dos alunos. Não disponível para venda.",
  },
  {
    id: "camisa-equipe-amarela",
    categoria: "equipe",
    titulo: "Equipe Amarela",
    subtitulo: "Camisa dos alunos",
    descricao:
      "Modelo oficial usado pelos alunos da equipe amarela. Mantém a identidade visual do City Quest e diferencia a equipe pela cor.",
    imagem: "/city-quest/camisas/camisa-equipe-amarela.png",
    corDestaque: "bg-yellow-400",
    venda: false,
    observacao: "Uso institucional dos alunos. Não disponível para venda.",
  },
  {
    id: "camisa-equipe-azul",
    categoria: "equipe",
    titulo: "Equipe Azul",
    subtitulo: "Camisa dos alunos",
    descricao:
      "Modelo oficial usado pelos alunos da equipe azul. A identificação da equipe e do município aparece dentro da mesma arte padrão do ano.",
    imagem: "/city-quest/camisas/camisa-equipe-azul.png",
    corDestaque: "bg-blue-700",
    venda: false,
    observacao: "Uso institucional dos alunos. Não disponível para venda.",
  },
  {
    id: "camisa-colaborador-branca",
    categoria: "colaborador",
    titulo: "Colaboradores",
    subtitulo: "Equipe de trabalho do evento",
    descricao:
      "Camisa branca destinada aos colaboradores, organização, apoio e pessoas que estarão trabalhando no evento.",
    imagem: "/city-quest/camisas/camisa-colaborador-branca.png",
    corDestaque: "bg-gray-950",
    venda: false,
    observacao: "Modelo exclusivo para colaboradores. Exposição sem venda.",
  },
  {
    id: "camisa-publico-oficial",
    categoria: "publico",
    titulo: "Camisa Oficial do Público",
    subtitulo: "Produto oficial City Quest",
    descricao:
      "Camisa criada para o público apoiar o projeto sem interferir nas cores das equipes. Pode se tornar uma fonte extra de renda para fortalecer o ecossistema.",
    imagem: "/city-quest/camisas/camisa-publico-oficial.png",
    corDestaque: "bg-purple-700",
    venda: true,
    valorMembro: 69.9,
    valorNaoMembro: 79.9,
    tamanhos: ["PP", "P", "M", "G", "GG", "XG"],
    observacao:
      "Venda sujeita a produção por lote, prazo de entrega e disponibilidade de tamanhos.",
  },
];
const CITY_QUEST_EVENTO_ID = "hot-dogueres-city-quest-2027-01";

type MetaCityQuestApi = {
  evento?: {
    id?: string;
  };
  ingressos?: {
    vendidos?: number;
    meta_minima?: number;
    meta_ideal?: number;
    meta_superacao?: number;
    percentual_minima?: number;
    percentual_ideal?: number;
    percentual_superacao?: number;
  };
  alimentos?: {
    kg?: number;
  };
  financeiro?: {
    arrecadado_reais?: number;
  };
  resumo?: {
    pedidos_contabilizados?: number;
    status_contabilizados?: string[];
  };
  atualizado_em?: string;
};

function useMetaCityQuest() {
  const [dados, setDados] = useState<MetaCityQuestApi | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function carregarMetaCityQuest() {
      try {
        setCarregando(true);
        setErro(null);

        const resposta = await fetch(
          `/api/metas/city-quest?evento=${encodeURIComponent(
            CITY_QUEST_EVENTO_ID,
          )}`,
          {
            cache: "no-store",
            signal: controller.signal,
          },
        );

        if (!resposta.ok) {
          throw new Error("Não foi possível carregar a meta City Quest.");
        }

        const json = (await resposta.json()) as MetaCityQuestApi;
        setDados(json);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        setErro(
          error instanceof Error
            ? error.message
            : "Erro ao carregar a meta City Quest.",
        );
      } finally {
        setCarregando(false);
      }
    }

    carregarMetaCityQuest();

    return () => {
      controller.abort();
    };
  }, []);

  return {
    dados,
    carregando,
    erro,
  };
}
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

function formatarDataCityQuest(data: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(data);
}

function formatarDataCurtaCityQuest(data: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(data);
}

function formatarMoedaCityQuest(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function montarLinkCompraIngressoCityQuest(ingresso: IngressoCityQuest) {
  const params = new URLSearchParams({
    tipo: "ingresso-solidario-colecionavel",
    produto: ingresso.id,
    titulo: `${ingresso.titulo} - ${ingresso.municipio}`,
    ingressos: "1",
    quantidadeTotal: "1",
    kgAlimentos: "1",
    valor: "20",
    municipio: ingresso.municipio,
  });

  return `/cadastro?${params.toString()}`;
}

function CardIngressoPiramide({ ingresso }: { ingresso: IngressoCityQuest }) {
  return (
    <article
      className={`relative flex h-full flex-col overflow-hidden rounded-[2rem] p-4 text-center shadow-2xl ring-1 transition hover:-translate-y-1 hover:shadow-yellow-400/30 ${
        ingresso.oficial
          ? "bg-gradient-to-br from-yellow-100 via-white to-red-50 ring-yellow-300 md:p-5"
          : "bg-white text-gray-950 ring-blue-100"
      }`}
    >
      {ingresso.bloqueado && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/45 px-5 backdrop-blur-[1px]">
          <div className="rounded-3xl bg-white p-5 text-center text-gray-950 shadow-2xl">
            <p className="text-4xl">🔒</p>
            <p className="mt-2 text-xs font-black uppercase tracking-wide">
              Bloqueado
            </p>
            <p className="mt-1 text-xs font-bold leading-relaxed text-gray-600">
              Será liberado quando chegar a etapa deste município.
            </p>
          </div>
        </div>
      )}

      <p
        className={`mx-auto inline-flex rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] ${
          ingresso.oficial
            ? "bg-red-600 text-white"
            : "bg-yellow-400 text-gray-950"
        }`}
      >
        {ingresso.ordem}
      </p>

      <h3 className="mt-4 text-xl font-black leading-tight text-gray-950 md:text-2xl">
        {ingresso.titulo}
      </h3>

      <p className="mt-1 text-sm font-black uppercase tracking-wide text-blue-700">
        {ingresso.municipio}
      </p>

      <p className="mt-3 text-sm font-bold leading-relaxed text-gray-700">
        {ingresso.descricao}
      </p>

      <div
        className={`relative mt-5 overflow-hidden rounded-[1.5rem] shadow-inner ${
          ingresso.oficial ? "h-96 bg-yellow-50" : "h-72 bg-gray-50"
        }`}
      >
        <Image
          src={ingresso.imagem}
          alt={ingresso.titulo}
          fill
          sizes="(max-width: 768px) 100vw, 420px"
          className="object-contain p-3"
          unoptimized
        />
      </div>

      {ingresso.oficial ? (
        <div className="mt-5 rounded-2xl bg-gray-950 p-4 text-center text-white">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-yellow-300">
            Ingresso oficial
          </p>
          <p className="mt-2 text-sm font-bold leading-relaxed text-white/85">
            Modelo base da coleção City Quest. Não tem nome de município e pode
            ser usado como identidade geral do projeto.
          </p>
        </div>
      ) : (
        <div className="mt-auto space-y-4 pt-5">
          <p className="rounded-2xl bg-blue-50 p-4 text-xs font-black uppercase tracking-wide text-blue-800">
            Cada ingresso representa 1 kg de alimento para o município da etapa.
          </p>

          {ingresso.bloqueado ? (
            <button
              type="button"
              disabled
              className="flex w-full cursor-not-allowed justify-center rounded-full bg-gray-300 px-5 py-3 text-xs font-black uppercase tracking-wide text-gray-600 shadow-sm"
            >
              Ingresso bloqueado
            </button>
          ) : (
            <Link
              href={montarLinkCompraIngressoCityQuest(ingresso)}
              className="flex w-full justify-center rounded-full bg-yellow-400 px-5 py-3 text-xs font-black uppercase tracking-wide text-gray-950 shadow-lg transition hover:bg-yellow-500"
            >
              Comprar ingresso solidário
            </Link>
          )}
        </div>
      )}
    </article>
  );
}

function SecaoIngressosCityQuest() {
  const oficial = INGRESSOS_CITY_QUEST[0];
  const primeiraLinha = INGRESSOS_CITY_QUEST.slice(1, 3);
  const segundaLinha = INGRESSOS_CITY_QUEST.slice(3, 6);

  return (
    <section id="ingressos-city-quest" className="scroll-mt-28 px-4 pb-10">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-white p-5 text-gray-950 shadow-2xl md:p-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="inline-flex rounded-full bg-yellow-400 px-5 py-2 text-xs font-black uppercase tracking-[0.2em] text-gray-950 shadow-sm">
            Coleção de ingressos
          </p>

          <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
            06 boxes para expor os ingressos City Quest
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-sm font-bold leading-relaxed text-gray-700 md:text-base">
            A coleção fica organizada em formato de pirâmide: o ingresso oficial
            no topo, os dois primeiros eventos no meio e os três últimos eventos
            na base.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-3xl">
          <CardIngressoPiramide ingresso={oficial} />
        </div>

        <div className="mx-auto mt-6 grid max-w-5xl gap-6 md:grid-cols-2">
          {primeiraLinha.map((ingresso) => (
            <CardIngressoPiramide key={ingresso.id} ingresso={ingresso} />
          ))}
        </div>

        <div className="mx-auto mt-6 grid max-w-7xl gap-6 md:grid-cols-3">
          {segundaLinha.map((ingresso) => (
            <CardIngressoPiramide key={ingresso.id} ingresso={ingresso} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CardEventoCityQuest({ evento }: { evento: EventoCityQuest }) {
  return (
    <article className="overflow-hidden rounded-[2rem] bg-white text-gray-950 shadow-xl ring-1 ring-blue-100">
      <div className="bg-gradient-to-br from-gray-950 via-blue-900 to-yellow-500 p-5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="rounded-full bg-white/20 px-4 py-2 text-xs font-black uppercase tracking-[0.2em]">
            {evento.ordem}
          </p>

          <span className="rounded-full bg-blue-100 px-4 py-2 text-xs font-black uppercase tracking-[0.15em] text-blue-800">
            Venda programada
          </span>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl shadow-lg">
            🗺️
          </div>

          <div>
            <h3 className="text-2xl font-black leading-tight">
              {evento.titulo}
            </h3>
            <p className="mt-1 text-xs font-black uppercase tracking-[0.16em] text-yellow-100">
              {evento.municipio}
            </p>
          </div>
        </div>

        <p className="mt-3 text-sm font-bold leading-relaxed text-white/90">
          {evento.descricao}
        </p>
      </div>

      <div className="space-y-4 p-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-red-50 p-4">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-red-700">
              Abertura
            </p>
            <p className="mt-2 text-lg font-black text-gray-950">
              {formatarDataCityQuest(evento.abertura)}
            </p>
          </div>

          <div className="rounded-2xl bg-yellow-50 p-4">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-yellow-700">
              Encerramento
            </p>
            <p className="mt-2 text-lg font-black text-gray-950">
              {formatarDataCityQuest(evento.encerramento)}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-gray-600">
            Metas do município
          </p>

          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
              <p className="text-xl font-black text-red-700">
                {evento.metaPrincipal.toLocaleString("pt-BR")}
              </p>
              <p className="mt-1 text-xs font-bold text-gray-600">
                primeira meta
              </p>
            </div>

            <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
              <p className="text-xl font-black text-yellow-600">
                {evento.metaSecundaria.toLocaleString("pt-BR")}
              </p>
              <p className="mt-1 text-xs font-bold text-gray-600">
                segunda meta
              </p>
            </div>

            <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
              <p className="text-xl font-black text-green-700">
                +{evento.metaSuperada.toLocaleString("pt-BR")}
              </p>
              <p className="mt-1 text-xs font-bold text-gray-600">
                meta superada
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-gray-950 p-4 text-white">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-yellow-300">
            Regra de venda
          </p>

          <p className="mt-2 text-sm font-bold leading-relaxed text-white/85">
            A meta base é de 5.000 ingressos por município, mas a venda pode
            continuar acima da meta dentro do período oficial.
          </p>
        </div>

        <div className="flex w-full items-center justify-center rounded-full bg-gray-200 px-5 py-3 text-center text-xs font-black uppercase tracking-[0.16em] text-gray-600">
          Venda abre em {formatarDataCityQuest(evento.abertura)}
        </div>
      </div>
    </article>
  );
}

function SecaoCalendarioCityQuest() {
  return (
    <section id="calendario-city-quest" className="scroll-mt-28 px-4 pb-10">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-white p-5 text-gray-950 shadow-2xl md:p-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="inline-flex rounded-full bg-blue-700 px-5 py-2 text-xs font-black uppercase tracking-[0.2em] text-white shadow-sm">
            Calendário das etapas
          </p>

          <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
            5 municípios, 25 mil ingressos e metas por etapa
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-sm font-bold leading-relaxed text-gray-700 md:text-base">
            Cada etapa possui abertura, encerramento e metas próprias. O projeto
            começa com 5.000 ingressos por município, podendo avançar para 8.000
            e superar 10.000 dentro do período oficial.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {EVENTOS_CITY_QUEST.slice(0, 2).map((evento) => (
            <CardEventoCityQuest key={evento.id} evento={evento} />
          ))}
        </div>

        <div className="mt-6 rounded-[1.5rem] bg-gray-50 p-5 shadow-inner">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-red-700">
                Meta anual
              </p>

              <h3 className="mt-1 text-xl font-black text-gray-950">
                25.000 ingressos em 2027
              </h3>
            </div>

            <p className="rounded-full bg-yellow-100 px-4 py-2 text-xs font-black text-yellow-800">
              5 municípios × 5 mil ingressos
            </p>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-5">
            {EVENTOS_CITY_QUEST.map((evento, index) => (
              <div
                key={evento.id}
                className="rounded-2xl border border-gray-200 bg-white p-3"
              >
                <p className="text-xs font-black uppercase tracking-[0.18em] text-gray-500">
                  Etapa {index + 1}
                </p>

                <p className="mt-1 text-sm font-black text-gray-950">
                  {evento.municipio}
                </p>

                <p className="mt-2 text-xs font-bold leading-relaxed text-gray-600">
                  {formatarDataCurtaCityQuest(evento.abertura)} até{" "}
                  {formatarDataCurtaCityQuest(evento.encerramento)}
                </p>

                <span className="mt-3 inline-flex rounded-full bg-blue-100 px-3 py-2 text-[10px] font-black uppercase tracking-[0.12em] text-blue-800">
                  Venda programada
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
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

function CardCamisaCityQuest({ camisa }: { camisa: CamisaCityQuest }) {
  const linkCompra = camisa.venda
    ? `/checkout/camisas?produto=${camisa.id}&titulo=${encodeURIComponent(
        camisa.titulo,
      )}&valor=${camisa.valorNaoMembro || 0}`
    : "";

  const classeEtiqueta =
    camisa.id === "camisa-equipe-amarela"
      ? "bg-yellow-400 text-gray-950"
      : `${camisa.corDestaque} text-white`;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[2rem] bg-white p-4 text-gray-950 shadow-2xl ring-1 ring-blue-100">
      <div className="text-center">
        <p
          className={`inline-flex rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] ${classeEtiqueta}`}
        >
          {camisa.subtitulo}
        </p>

        <h3 className="mt-3 text-2xl font-black leading-tight">
          {camisa.titulo}
        </h3>

        <p className="mx-auto mt-2 max-w-xl text-sm font-bold leading-relaxed text-gray-600">
          {camisa.descricao}
        </p>
      </div>

      <div className="relative mt-5 h-80 overflow-hidden rounded-[1.5rem] bg-gray-50 shadow-inner">
        <Image
          src={camisa.imagem}
          alt={camisa.titulo}
          fill
          sizes="(max-width: 768px) 100vw, 420px"
          className="object-contain p-3"
          unoptimized
        />
      </div>

      {camisa.venda ? (
        <div className="mt-5 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-blue-50 p-4 text-center ring-1 ring-blue-100">
              <p className="text-[10px] font-black uppercase tracking-wide text-blue-700">
                Valor membro
              </p>
              <p className="mt-1 text-2xl font-black text-gray-950">
                {formatarMoedaCityQuest(camisa.valorMembro || 0)}
              </p>
            </div>

            <div className="rounded-2xl bg-yellow-50 p-4 text-center ring-1 ring-yellow-200">
              <p className="text-[10px] font-black uppercase tracking-wide text-yellow-700">
                Valor não membro
              </p>
              <p className="mt-1 text-2xl font-black text-gray-950">
                {formatarMoedaCityQuest(camisa.valorNaoMembro || 0)}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-gray-50 p-4 text-center">
            <p className="text-[10px] font-black uppercase tracking-wide text-gray-500">
              Tamanhos disponíveis
            </p>

            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {camisa.tamanhos?.map((tamanho) => (
                <span
                  key={tamanho}
                  className="rounded-full bg-white px-4 py-2 text-xs font-black text-gray-950 shadow-sm ring-1 ring-gray-200"
                >
                  {tamanho}
                </span>
              ))}
            </div>
          </div>

          <Link
            href={linkCompra}
            className="flex w-full justify-center rounded-full bg-purple-700 px-5 py-3 text-xs font-black uppercase tracking-wide text-white shadow-lg transition hover:bg-purple-800"
          >
            Comprar camisa oficial
          </Link>
        </div>
      ) : (
        <div className="mt-5 rounded-3xl bg-gray-100 p-4 text-center ring-1 ring-gray-200">
          <p className="text-xs font-black uppercase tracking-wide text-gray-600">
            Não disponível para venda
          </p>
          <p className="mt-2 text-sm font-bold leading-relaxed text-gray-700">
            {camisa.observacao}
          </p>
        </div>
      )}
    </article>
  );
}

function SecaoCamisasCityQuest() {
  const camisasEquipe = CAMISAS_CITY_QUEST.filter(
    (camisa) => camisa.categoria === "equipe",
  );

  const camisaColaborador = CAMISAS_CITY_QUEST.find(
    (camisa) => camisa.categoria === "colaborador",
  );

  const camisaPublico = CAMISAS_CITY_QUEST.find(
    (camisa) => camisa.categoria === "publico",
  );

  return (
    <section id="camisas" className="scroll-mt-28 px-4 pb-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 rounded-[2rem] bg-white p-5 text-center text-gray-950 shadow-2xl md:p-8">
          <p className="inline-flex rounded-full bg-blue-700 px-5 py-2 text-xs font-black uppercase tracking-wide text-white">
            Camisas oficiais
          </p>

          <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
            Uma arte oficial para todas as camisas do City Quest
          </h2>

          <p className="mx-auto mt-4 max-w-4xl text-base font-bold leading-relaxed text-gray-700">
            A base visual será a mesma para todo o projeto no ano. O que muda é
            a cor da camisa, o nome da equipe, a identificação do público ou
            colaborador e o nome do município participante.
          </p>
        </div>

        <div className="mb-6 rounded-[2rem] bg-gray-950 p-5 text-white shadow-2xl md:p-8">
          <div className="text-center">
            <p className="inline-flex rounded-full bg-yellow-400 px-5 py-2 text-xs font-black uppercase tracking-wide text-gray-950">
              Equipes dos alunos
            </p>

            <h3 className="mt-4 text-2xl font-black leading-tight md:text-4xl">
              Três equipes, três cores, o mesmo modelo oficial
            </h3>

            <p className="mx-auto mt-3 max-w-3xl text-sm font-bold leading-relaxed text-gray-300">
              As equipes escolhem seus nomes, mas a identidade do evento
              continua padronizada. Isso ajuda na organização, nas fotos, na
              segurança e na leitura visual da gincana.
            </p>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {camisasEquipe.map((camisa) => (
              <CardCamisaCityQuest key={camisa.id} camisa={camisa} />
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {camisaColaborador && (
            <CardCamisaCityQuest camisa={camisaColaborador} />
          )}

          {camisaPublico && <CardCamisaCityQuest camisa={camisaPublico} />}
        </div>

        <div className="mt-6 rounded-[2rem] bg-yellow-400 p-5 text-center text-gray-950 shadow-2xl md:p-8">
          <p className="inline-flex rounded-full bg-gray-950 px-5 py-2 text-xs font-black uppercase tracking-wide text-white">
            Logística recomendada
          </p>

          <h3 className="mt-4 text-2xl font-black leading-tight md:text-4xl">
            Venda por lote para evitar estoque parado
          </h3>

          <p className="mx-auto mt-4 max-w-4xl text-sm font-bold leading-relaxed md:text-base">
            Para a camisa do público, o ideal é vender por período de encomenda:
            abre o lote, recebe os pedidos com tamanho, fecha a produção e
            entrega no evento ou em ponto combinado. Assim o projeto não precisa
            comprar grande quantidade antes de saber a demanda real.
          </p>
        </div>
      </div>
    </section>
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
  const { dados, carregando, erro } = useMetaCityQuest();

  const ingressosVendidos = dados?.ingressos?.vendidos ?? 0;
  const alimentosGerados = dados?.alimentos?.kg ?? ingressosVendidos;
  const arrecadadoReais = dados?.financeiro?.arrecadado_reais ?? 0;

  const metas = [
    {
      titulo: "Meta mínima",
      valor: dados?.ingressos?.meta_minima ?? 5000,
      cor: "bg-red-600",
      descricao: "5.000 ingressos = 5.000 kg de alimentos.",
    },
    {
      titulo: "Meta ideal",
      valor: dados?.ingressos?.meta_ideal ?? 8000,
      cor: "bg-yellow-400",
      descricao: "8.000 ingressos = impacto ampliado para instituições locais.",
    },
    {
      titulo: "Meta de superação",
      valor: dados?.ingressos?.meta_superacao ?? 10000,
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

            {carregando && (
              <p className="mt-4 rounded-2xl bg-white/10 p-4 text-sm font-bold text-blue-100">
                Carregando dados atualizados do City Quest...
              </p>
            )}

            {erro && (
              <p className="mt-4 rounded-2xl bg-red-500/20 p-4 text-sm font-bold text-red-100 ring-1 ring-red-400/40">
                {erro}
              </p>
            )}

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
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
                  {alimentosGerados.toLocaleString("pt-BR")} kg
                </p>
                <p className="mt-1 text-[10px] font-black uppercase tracking-wide text-gray-500">
                  alimentos gerados
                </p>
              </div>

              <div className="rounded-3xl bg-white p-5 text-center text-gray-950">
                <p className="text-4xl font-black text-yellow-600">
                  {formatarMoedaCityQuest(arrecadadoReais)}
                </p>
                <p className="mt-1 text-[10px] font-black uppercase tracking-wide text-gray-500">
                  arrecadado
                </p>
              </div>
            </div>

            {dados?.atualizado_em && (
              <p className="mt-4 text-xs font-bold text-blue-100/80">
                Atualizado em{" "}
                {new Intl.DateTimeFormat("pt-BR", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                }).format(new Date(dados.atualizado_em))}
              </p>
            )}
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
        anterior="/#projeto-revela"
        proxima="/ranking-do-bem"
        labelAnterior="Voltar para Projeto Revela"
        labelProxima="Ir para Ranking do Bem"
      />

      <HeroCityQuest />
      <SecaoComoFunciona />
      <TermometroCityQuest
  titulo="A meta acompanha a força da cidade"
  subtitulo="A cada venda paga, o contador do município cresce automaticamente pelo Supabase."
/>
      <SecaoIngressosCityQuest />
      <SecaoCalendarioCityQuest />
      <SecaoVotacao />
      <SecaoCamisasCityQuest />
      <SecaoEntregaAlimentos />
    </main>
  );
}
