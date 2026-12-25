"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { SecaoIngressosColecionaveis } from "@/components/SecaoIngressosColecionaveis";
import SetasNavegacao from "@/components/SetasNavegacao";
import SecaoCalendario2027 from "@/components/SecaoCalendario2027";
import { TermometroImpacto } from "@/components/TermometroImpacto";
import { TermometroRacao } from "@/components/TermometroRacao";
import SecaoCamisasEventos from "@/components/SecaoCamisasEventos";
import SecaoIngressosEventos from "@/components/SecaoIngressosEventos";
import BlocoProjetoRevelaHome from "@/components/BlocoProjetoRevelaHome";
import TermometroCityQuest from "@/components/TermometroCityQuest";


const META_DOACAO_KG = 106000;
const ALIMENTOS_ARRECADADOS_ATUAL_KG = 0;

const CHECKOUT_ALIMENTO_URL = "/checkout/alimentos";
const CHECKOUT_RACAO_URL = "/checkout/racao";
const CHECKOUT_LIVROS_URL = "/checkout/livros";

const INGRESSOS_VENDIDOS_APRESENTACAO_DO_ECOSSISTEMA_HOT_DOGUERES = 0;

const DATA_EVENTO = new Date("2027-12-04T19:00:00-03:00");

const DIA_ABERTURA_PREVENDA_LIVROS = 10;
const DIA_FECHAMENTO_PREVENDA_LIVROS = 20;
const DIA_ENTREGA_LIVROS = 12;

const ANO_PRIMEIRA_ENTREGA_LIVROS = 2027;
const MES_PRIMEIRA_ENTREGA_LIVROS = 0;

const LOGOS = [
  {
    nome: "ecossistema-hot-dogueres",
    imagem: "/logo-ecossistema-hot-dogueres.png",
  },
];

const PATROCINADORES = [
  {
    nome: "Patrocinador 01",
    video: "/patrocinadores/patrocinador-01.mp4",
    contato: "Adicionar contato",
  },
  {
    nome: "Patrocinador 02",
    video: "/patrocinadores/patrocinador-02.mp4",
    contato: "Adicionar contato",
  },
  {
    nome: "Patrocinador 03",
    video: "/patrocinadores/patrocinador-03.mp4",
    contato: "Adicionar contato",
  },
];

type KitSolidario = {
  id: string;
  titulo: string;
  descricao: string;
  imagem: string;
  valor: string;
  valorNumero: number;
  pesoKg: number;
  quantidade: string;
  href: string;
};

const KITS_ALIMENTOS: KitSolidario[] = [
  {
    id: "alimento-essencial-2kg",
    titulo: "Kit Alimento Essencial 2kg",
    descricao:
      "Ajuda na compra de alimentos básicos para famílias em situação de vulnerabilidade.",
    imagem: "/kits/alimento-essencial-2kg.png",
    valor: "R$ 22,00",
    valorNumero: 22,
    pesoKg: 2,
    quantidade: "2 kg de alimentos",
    href: CHECKOUT_ALIMENTO_URL,
  },
  {
    id: "cesta-solidaria-5kg",
    titulo: "Kit Cesta Solidária 5kg",
    descricao: "Contribuição para ampliar a compra de alimentos da campanha.",
    imagem: "/kits/cesta-solidaria-5kg.png",
    valor: "R$ 55,00",
    valorNumero: 55,
    pesoKg: 5,
    quantidade: "5 kg de alimentos",
    href: CHECKOUT_ALIMENTO_URL,
  },
  {
    id: "familia-protegida-10kg",
    titulo: "Kit Família Protegida 10kg",
    descricao: "Apoio maior para alimentos, logística, separação e entrega.",
    imagem: "/kits/familia-protegida-10kg.png",
    valor: "R$ 120,00",
    valorNumero: 120,
    pesoKg: 10,
    quantidade: "10 kg de alimentos",
    href: CHECKOUT_ALIMENTO_URL,
  },
  {
    id: "cesta-basica-14kg",
    titulo: "Kit Cesta Básica 14kg",
    descricao: "Apoio maior para alimentos, logística, separação e entrega.",
    imagem: "/kits/cesta-basica-14kg.png",
    valor: "R$ 150,00",
    valorNumero: 150,
    pesoKg: 14,
    quantidade: "14 kg de alimentos",
    href: CHECKOUT_ALIMENTO_URL,
  },
];

const KITS_RACAO: KitSolidario[] = [
  {
    id: "racao-solidaria-1kg",
    titulo: "Kit Ração Solidária 1kg",
    descricao:
      "Ajuda na compra de ração para cães e gatos em situação de abandono.",
    imagem: "/kits/racao-solidaria-1kg.png",
    valor: "R$ 25,00",
    valorNumero: 25,
    pesoKg: 1,
    quantidade: "1 kg de ração",
    href: CHECKOUT_RACAO_URL,
  },
  {
    id: "patinhas-felizes-5kg",
    titulo: "Kit Patinhas Felizes 5kg",
    descricao: "Contribuição para compra, transporte e entrega de ração.",
    imagem: "/kits/patinhas-felizes-5kg.png",
    valor: "R$ 75,00",
    valorNumero: 75,
    pesoKg: 5,
    quantidade: "5 kg de ração",
    href: CHECKOUT_RACAO_URL,
  },
  {
    id: "protetor-animal-10kg",
    titulo: "Kit Protetor Animal 10kg",
    descricao: "Apoio maior para protetores e ações de cuidado animal.",
    imagem: "/kits/protetor-animal-10kg.png",
    valor: "R$ 150,00",
    valorNumero: 150,
    pesoKg: 10,
    quantidade: "10 kg de ração",
    href: CHECKOUT_RACAO_URL,
  },
  {
    id: "ong-20kg",
    titulo: "Kit ONG 20kg",
    descricao: "Apoio maior para protetores e ações de cuidado animal.",
    imagem: "/kits/ong-20kg.png",
    valor: "R$ 285,00",
    valorNumero: 285,
    pesoKg: 20,
    quantidade: "20 kg de ração",
    href: CHECKOUT_RACAO_URL,
  },
];

type TempoRestante = {
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
};

type LivroPreVenda = {
  id: string;
  numero: number;
  titulo: string;
  subtitulo: string;
  imagem: string;
  descricao: string;
  inclui: string[];
  valor: number;
  valorMembro: number;
  valorPromocional?: number;
  bloqueado: boolean;
  destaque?: boolean;
  dataLiberacaoTexto: string;
  dataInicioPreVenda: Date;
  dataFimPreVenda: Date;
  dataEntrega: Date;
};

type LivroAmpliado = LivroPreVenda | null;

type IngressoCityQuestZoom = {
  titulo: string;
  imagem: string;
  status: string;
} | null;

function calcularTempoRestante(dataAlvo: Date): TempoRestante {
  const agora = new Date();
  const diferenca = Math.max(dataAlvo.getTime() - agora.getTime(), 0);

  return {
    dias: Math.floor(diferenca / (1000 * 60 * 60 * 24)),
    horas: Math.floor((diferenca / (1000 * 60 * 60)) % 24),
    minutos: Math.floor((diferenca / (1000 * 60)) % 60),
    segundos: Math.floor((diferenca / 1000) % 60),
  };
}

function formatarMoeda(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function montarLinkCheckout({
  href,
  kit,
  titulo,
  quantidade,
  valor,
  kg,
}: {
  href: string;
  kit: string;
  titulo: string;
  quantidade: number;
  valor: number;
  kg: number;
}) {
  const parametros = new URLSearchParams({
    kit,
    titulo,
    quantidade: String(quantidade),
    valor: String(valor),
    kg: String(kg),
  });

  return `${href}?${parametros.toString()}`;
}

function criarDataBrasil(
  ano: number,
  mesIndice: number,
  dia: number,
  hora = 0,
  minuto = 0,
  segundo = 0,
) {
  const mes = String(mesIndice + 1).padStart(2, "0");
  const diaFormatado = String(dia).padStart(2, "0");
  const horaFormatada = String(hora).padStart(2, "0");
  const minutoFormatado = String(minuto).padStart(2, "0");
  const segundoFormatado = String(segundo).padStart(2, "0");

  return new Date(
    `${ano}-${mes}-${diaFormatado}T${horaFormatada}:${minutoFormatado}:${segundoFormatado}-03:00`,
  );
}

function calcularAnoMesPorDeslocamento(
  anoBase: number,
  mesBase: number,
  deslocamentoMeses: number,
) {
  const totalMeses = anoBase * 12 + mesBase + deslocamentoMeses;

  return {
    ano: Math.floor(totalMeses / 12),
    mes: totalMeses % 12,
  };
}

function obterCronogramaLivro(numeroLivro: number) {
  const deslocamentoEntrega = numeroLivro - 1;

  const entrega = calcularAnoMesPorDeslocamento(
    ANO_PRIMEIRA_ENTREGA_LIVROS,
    MES_PRIMEIRA_ENTREGA_LIVROS,
    deslocamentoEntrega,
  );

  const abertura = calcularAnoMesPorDeslocamento(entrega.ano, entrega.mes, -2);

  const fechamento = calcularAnoMesPorDeslocamento(
    entrega.ano,
    entrega.mes,
    -1,
  );

  return {
    dataInicioPreVenda: criarDataBrasil(
      abertura.ano,
      abertura.mes,
      DIA_ABERTURA_PREVENDA_LIVROS,
      0,
      0,
      0,
    ),
    dataFimPreVenda: criarDataBrasil(
      fechamento.ano,
      fechamento.mes,
      DIA_FECHAMENTO_PREVENDA_LIVROS,
      23,
      59,
      59,
    ),
    dataEntrega: criarDataBrasil(
      entrega.ano,
      entrega.mes,
      DIA_ENTREGA_LIVROS,
      14,
      0,
      0,
    ),
  };
}

function formatarDataCompleta(data: Date) {
  return data.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function formatarPeriodoPreVenda(livro: LivroPreVenda) {
  return `${formatarDataCompleta(
    livro.dataInicioPreVenda,
  )} a ${formatarDataCompleta(livro.dataFimPreVenda)}`;
}

function obterProximaEntregaMensal() {
  const agora = new Date();

  const ano = agora.getFullYear();
  const mes = agora.getMonth();

  let proximaEntrega = criarDataBrasil(ano, mes, DIA_ENTREGA_LIVROS, 14, 0, 0);

  if (agora.getTime() > proximaEntrega.getTime()) {
    const proximoMes = calcularAnoMesPorDeslocamento(ano, mes, 1);

    proximaEntrega = criarDataBrasil(
      proximoMes.ano,
      proximoMes.mes,
      DIA_ENTREGA_LIVROS,
      14,
      0,
      0,
    );
  }

  return proximaEntrega;
}

function livroAindaNaoLiberado(livro: LivroPreVenda) {
  const agora = new Date();

  return agora < livro.dataInicioPreVenda;
}

function livroEstaEmPreVenda(livro: LivroPreVenda) {
  const agora = new Date();

  return agora >= livro.dataInicioPreVenda && agora <= livro.dataFimPreVenda;
}

function livroEstaSobEncomenda(livro: LivroPreVenda) {
  const agora = new Date();

  return agora > livro.dataFimPreVenda;
}

function livroEstaLiberadoParaCompra(livro: LivroPreVenda) {
  const agora = new Date();

  return agora >= livro.dataInicioPreVenda;
}

function obterDataEntregaCompraLivro(livro: LivroPreVenda) {
  const agora = new Date();

  if (agora <= livro.dataEntrega) {
    return livro.dataEntrega;
  }

  return obterProximaEntregaMensal();
}

function textoStatusLivro(livro: LivroPreVenda) {
  if (livroAindaNaoLiberado(livro)) {
    return `Bloqueado - abre em ${formatarDataCompleta(
      livro.dataInicioPreVenda,
    )}`;
  }

  if (livroEstaEmPreVenda(livro)) {
    return "Pré-venda aberta";
  }

  return "Pedido sob encomenda";
}

function textoEntregaLivro(livro: LivroPreVenda) {
  const dataEntregaCompra = obterDataEntregaCompraLivro(livro);

  if (livroEstaSobEncomenda(livro)) {
    return `Entrega no próximo ciclo mensal: ${formatarDataCompleta(
      dataEntregaCompra,
    )}`;
  }

  return `Entrega prevista: ${formatarDataCompleta(dataEntregaCompra)}`;
}

function valorPrincipalLivro(livro: LivroPreVenda) {
  return livro.valorPromocional || livro.valor;
}

const LIVROS_PREVENDA: LivroPreVenda[] = [
  {
    id: "kit-box-livro-01",
    numero: 1,
    titulo: "1ª edição - Kit Box + Livro 1",
    subtitulo: "A Jornada Hot Dogueres",
    imagem: "/livros/kit-box-livro-01.png",
    descricao:
      "A primeira edição acompanha a caixa box colecionável, o Livro 1 e adesivos especiais da Jornada Hot Dogueres. A entrega inicial será realizada no Dia das Crianças.",
    inclui: [
      "Caixa box colecionável",
      "Livro 1 impresso",
      "Adesivos especiais",
      "Pré-venda de 10 de novembro a 20 de dezembro de 2026",
      "Entrega inicial prevista para 12 de janeiro de 2027",
    ],
    valor: 149.9,
    valorPromocional: 139.9,
    valorMembro: 130.9,
    bloqueado: false,
    destaque: true,
    dataLiberacaoTexto: "Pré-venda inicial automática",
    ...obterCronogramaLivro(1),
  },
  ...Array.from({ length: 17 }, (_, index) => {
    const numero = index + 2;
    const numeroFormatado = String(numero).padStart(2, "0");
    const cronograma = obterCronogramaLivro(numero);

    return {
      id: `livro-${numeroFormatado}`,
      numero,
      titulo: `${numero}ª edição - Livro ${numero}`,
      subtitulo: "A Jornada Hot Dogueres",
      imagem: `/livros/livro-${numeroFormatado}.png`,
      descricao:
        "Edição individual da coleção A Jornada Hot Dogueres. Cada livro será vendido por pré-venda ou encomenda, conforme o calendário mensal de produção e entrega.",
      inclui: [
        `Livro ${numero} impresso`,
        "Brindes colecionáveis",
        `Entrega prevista para ${formatarDataCompleta(cronograma.dataEntrega)}`,
      ],
      valor: 99.9,
      valorMembro: 80.9,
      bloqueado: false,
      destaque: false,
      dataLiberacaoTexto: "Liberação automática mensal",
      ...cronograma,
    };
  }),
];

function montarLinkCompraLivro({
  livro,
  valor,
}: {
  livro: LivroPreVenda;
  valor: number;
}) {
  const dataEntregaCompra = obterDataEntregaCompraLivro(livro);

  const parametros = new URLSearchParams({
    produto: livro.id,
    titulo: livro.titulo,
    valor: String(valor),
    tipo: livroEstaEmPreVenda(livro) ? "pre-venda-livro" : "encomenda-livro",
    livro: String(livro.numero),
    periodoPreVenda: formatarPeriodoPreVenda(livro),
    entrega: formatarDataCompleta(dataEntregaCompra),
  });

  return `${CHECKOUT_LIVROS_URL}?${parametros.toString()}`;
}

function Section({
  children,
  id,
  className = "",
}: {
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`mx-auto w-full max-w-7xl px-4 ${className}`}
    >
      {children}
    </section>
  );
}

function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[2rem] bg-white p-5 shadow-xl ring-1 ring-red-100 md:p-6 ${className}`}
    >
      {children}
    </div>
  );
}

function Tag({
  children,
  variant = "red",
}: {
  children: ReactNode;
  variant?: "red" | "yellow" | "blue" | "purple" | "white";
}) {
  const base =
    "inline-flex rounded-full px-5 py-2 text-xs font-black uppercase tracking-wide";

  const styles = {
    red: "bg-red-600 text-white",
    yellow: "bg-yellow-400 text-gray-950",
    blue: "bg-blue-600 text-white",
    purple: "bg-purple-700 text-white",
    white: "bg-white text-red-600",
  };

  return <p className={`${base} ${styles[variant]}`}>{children}</p>;
}

function Button({
  children,
  variant = "primary",
  href,
  onClick,
  disabled = false,
  className = "",
  type = "button",
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark" | "yellow" | "white";
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit";
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-xs font-black uppercase tracking-wide transition shadow-lg disabled:cursor-not-allowed disabled:opacity-60";

  const styles = {
    primary: "bg-red-600 text-white hover:bg-red-700",
    secondary:
      "border border-red-200 bg-white text-red-600 shadow-sm hover:bg-red-50",
    dark: "bg-gray-950 text-white hover:bg-gray-800",
    yellow: "bg-yellow-400 text-gray-950 hover:bg-yellow-500",
    white: "bg-white text-red-600 hover:bg-red-50",
  };

  const classes = `${base} ${styles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {children}
    </button>
  );
}

function ContadorItem({ valor, label }: { valor: string | number; label: string }) {
  return (
    <div className="rounded-2xl bg-white p-4 text-center text-gray-950">
      <p className="text-4xl font-black text-red-600">{valor}</p>
      <p className="text-[10px] font-black uppercase text-gray-500">{label}</p>
    </div>
  );
}

function ModalLivro({
  livro,
  onClose,
}: {
  livro: LivroPreVenda;
  onClose: () => void;
}) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-2 md:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Detalhes de ${livro.titulo}`}
    >
      <div
        className="relative grid max-h-[96vh] w-full max-w-[96vw] overflow-hidden rounded-[2rem] bg-white shadow-2xl lg:grid-cols-[1.35fr_0.65fr]"
        onClick={(evento) => evento.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-30 rounded-full bg-red-600 px-4 py-2 text-xs font-black uppercase tracking-wide text-white shadow-lg transition hover:bg-red-700"
        >
          Fechar
        </button>

        <div className="relative min-h-[68vh] bg-gray-100 lg:min-h-[92vh]">
          <Image
            src={livro.imagem}
            alt={livro.titulo}
            fill
            sizes="100vw"
            className="object-contain p-1 md:p-2"
            unoptimized
            priority
          />
        </div>

        <div className="max-h-[92vh] overflow-y-auto p-5 md:p-7">
          <Tag variant="purple">Livro colecionável</Tag>

          <h2 className="mt-4 text-2xl font-black leading-tight text-gray-950 md:text-4xl">
            {livro.titulo}
          </h2>

          <p className="mt-3 text-sm font-black uppercase tracking-wide text-purple-700">
            {livro.subtitulo}
          </p>

          <p className="mt-5 text-base leading-relaxed text-gray-700">
            {livro.descricao}
          </p>

          <div className="mt-6 rounded-2xl bg-gray-50 p-5">
            <p className="text-xs font-black uppercase tracking-wide text-gray-500">
              O que acompanha
            </p>

            <ul className="mt-4 space-y-3">
              {livro.inclui.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm font-bold text-gray-700"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-xs text-green-700">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-gray-50 p-4 text-center">
              <p className="text-[10px] font-black uppercase text-gray-500">
                Valor normal
              </p>
              <p className="mt-1 text-2xl font-black text-gray-950">
                {formatarMoeda(livro.valor)}
              </p>
            </div>

            <div className="rounded-2xl bg-purple-700 p-4 text-center">
              <p className="text-[10px] font-black uppercase text-purple-100">
                Valor membro
              </p>
              <p className="mt-1 text-2xl font-black text-white">
                {formatarMoeda(livro.valorMembro)}
              </p>
            </div>

            {livro.valorPromocional !== undefined && (
              <div className="rounded-2xl bg-yellow-400 p-4 text-center sm:col-span-2">
                <p className="text-[10px] font-black uppercase text-gray-800">
                  Valor promocional
                </p>
                <p className="mt-1 text-3xl font-black text-gray-950">
                  {formatarMoeda(livro.valorPromocional)}
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 rounded-2xl bg-red-50 p-5 text-center ring-1 ring-red-100">
            <p className="text-xs font-black uppercase tracking-wide text-red-600">
              Status da compra
            </p>
            <p className="mt-2 text-lg font-black text-gray-950">
              {textoStatusLivro(livro)}
            </p>
            <p className="mt-1 text-xs font-bold text-gray-600">
              {livro.dataLiberacaoTexto}
            </p>
          </div>

          <div className="mt-6">
            {livroEstaLiberadoParaCompra(livro) ? (
              <Link
                href={montarLinkCompraLivro({
                  livro,
                  valor: valorPrincipalLivro(livro),
                })}
                className="flex w-full justify-center rounded-full bg-red-600 px-6 py-4 text-sm font-black uppercase tracking-wide text-white shadow-lg transition hover:bg-red-700"
              >
                {livroEstaEmPreVenda(livro)
                  ? "Comprar na pré-venda"
                  : "Comprar sob encomenda"}
              </Link>
            ) : (
              <button
                type="button"
                disabled
                className="flex w-full cursor-not-allowed justify-center rounded-full bg-gray-300 px-6 py-4 text-sm font-black uppercase tracking-wide text-gray-600"
              >
                Compra bloqueada
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-red-100 bg-white/90 px-4 py-4 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <Link
          href="/"
          className="flex w-full items-center justify-center gap-2 overflow-hidden lg:w-auto lg:justify-start"
        >
          {LOGOS.map((logo) => (
            <div
              key={logo.nome}
              className="relative h-16 w-48 shrink-0 overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-gray-100 sm:h-20 sm:w-64 md:h-24 md:w-80 lg:h-28 lg:w-96 xl:h-32 xl:w-[420px]"
            >
              <Image
                src={logo.imagem}
                alt={logo.nome}
                fill
                sizes="(max-width: 640px) 192px, (max-width: 768px) 256px, (max-width: 1024px) 320px, 420px"
                className="object-contain p-1"
                priority
                unoptimized
              />
            </div>
          ))}
        </Link>

        <nav className="flex w-full flex-wrap items-center justify-center gap-3 text-center text-xs font-black uppercase tracking-wide md:grid md:grid-cols-4">
          <Link
            href="/clube-de-membros"
            className="w-full max-w-xs rounded-2xl bg-red-600 px-4 py-3 text-center text-white shadow-sm transition hover:bg-red-700 md:rounded-full"
          >
            Clube de Membros
          </Link>

          <details className="group relative w-full max-w-xs md:hidden">
            <summary className="flex w-full cursor-pointer list-none items-center justify-center gap-1 rounded-2xl bg-gray-950 px-4 py-3 text-center text-white shadow-sm">
              Mais ▾
            </summary>

            <div className="absolute left-0 right-0 z-30 mt-2 flex flex-col gap-2 rounded-2xl bg-white p-3 text-center shadow-xl ring-1 ring-gray-100">
              {[
                { href: "/ranking-do-bem", label: "Ranking do Bem", className: "bg-yellow-400 text-gray-950 hover:bg-yellow-500" },
                { href: "/loja-solidaria", label: "Loja Solidária", className: "border border-red-200 text-red-600 hover:bg-red-50" },
                { href: "/nossa-historia", label: "Nossa História", className: "border border-red-200 text-red-600 hover:bg-red-50" },
                { href: "/area-do-colecionador", label: "Área do Colecionador", className: "bg-gray-950 text-white hover:bg-gray-800" },
                { href: "/impacto-social", label: "Impacto Social", className: "bg-green-600 text-white hover:bg-green-700" },
                { href: "/parceiros-empresas", label: "Área do Parceiro", className: "bg-blue-700 text-white hover:bg-blue-800" },
                { href: "/calendario-2027", label: "Calendário 2027", className: "bg-purple-700 text-white hover:bg-purple-800" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-2xl px-4 py-3 text-center leading-tight ${item.className}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </details>

          {[
            { href: "/ranking-do-bem", label: "Ranking do Bem", className: "bg-yellow-400 text-gray-950 hover:bg-yellow-500" },
            { href: "/loja-solidaria", label: "Loja Solidária", className: "border border-red-200 bg-white text-red-600 hover:bg-red-50" },
            { href: "/nossa-historia", label: "Nossa História", className: "border border-red-200 bg-white text-red-600 hover:bg-red-50" },
            { href: "/area-do-colecionador", label: "Área do Colecionador", className: "bg-gray-950 text-white hover:bg-gray-800" },
            { href: "/impacto-social", label: "Impacto Social", className: "bg-green-600 text-white hover:bg-green-700" },
            { href: "/parceiros-empresas", label: "Área do Parceiro", className: "bg-blue-700 text-white hover:bg-blue-800" },
            { href: "/calendario-2027", label: "Calendário 2027", className: "bg-purple-700 text-white hover:bg-purple-800" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`hidden rounded-full px-4 py-3 shadow-sm transition md:block ${item.className}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden px-3 py-8 sm:px-4 md:py-10">
      <div className="absolute left-[-180px] top-[-180px] h-[360px] w-[360px] rounded-full bg-red-200/40 blur-3xl" />
      <div className="absolute bottom-[-200px] right-[-150px] h-[420px] w-[420px] rounded-full bg-yellow-200/60 blur-3xl" />

      <div className="relative mx-auto w-full max-w-6xl">
        <Card className="text-center">
          <Tag>Seja bem-vindo</Tag>

          <h1 className="mt-4 text-3xl font-black leading-tight text-gray-950 md:text-5xl">
            Seja bem-vindo ao Ecossistema Hot Dogueres
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-base font-bold leading-relaxed text-gray-700 md:text-lg">
            Onde todos os dias é dia de fazer o bem. Fique atento aos novos
            eventos e participe dessa grande família solidária.
          </p>
        </Card>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/parceiros-empresas#fazer-parte" variant="secondary">
            Cadastrar Empresa
          </Button>
        </div>

        <p className="mx-auto mt-3 max-w-2xl text-center text-xs font-bold leading-relaxed text-gray-500">
          Espaço para empresas parceiras acessarem cadastro, boletos, notas
          fiscais e informações da parceria.
        </p>

        <SecaoCalendario2027 />
      </div>
    </section>
  );
}

function BarraMetaCityQuest({
  titulo,
  valorAtual,
  meta,
  cor,
  descricao,
}: {
  titulo: string;
  valorAtual: number;
  meta: number;
  cor: "red" | "yellow" | "green" | "blue";
  descricao: string;
}) {
  const porcentagem = Math.min((valorAtual / meta) * 100, 100);

  const cores = {
    red: "from-red-500 to-red-700",
    yellow: "from-yellow-300 to-yellow-500",
    green: "from-green-500 to-green-700",
    blue: "from-blue-500 to-blue-700",
  };

  return (
    <div className="rounded-3xl bg-white p-4 shadow-md ring-1 ring-gray-100">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase tracking-wide text-gray-500">
            {titulo}
          </p>

          <p className="mt-1 text-sm font-bold leading-relaxed text-gray-700">
            {descricao}
          </p>
        </div>

        <p className="shrink-0 text-right text-xl font-black text-gray-950">
          {valorAtual.toLocaleString("pt-BR")} / {meta.toLocaleString("pt-BR")}
        </p>
      </div>

      <div className="mt-4 h-5 overflow-hidden rounded-full bg-gray-100 shadow-inner">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${cores[cor]} transition-all duration-700`}
          style={{ width: `${porcentagem}%` }}
        />
      </div>

      <p className="mt-2 text-right text-xs font-black uppercase tracking-wide text-gray-500">
        {porcentagem.toFixed(1).replace(".", ",")}% alcançado
      </p>
    </div>
  );
}

function CardIngressoCityQuest({
  ordem,
  titulo,
  descricao,
  imagem,
  liberado,
  href,
  textoBotao,
  onZoom,
}: {
  ordem: string;
  titulo: string;
  descricao: string;
  imagem: string;
  liberado: boolean;
  href?: string;
  textoBotao: string;
  onZoom: () => void;
}) {
  return (
    <article
      className={`relative flex flex-col overflow-hidden rounded-[2rem] p-5 text-center shadow-xl ring-1 ${
        liberado
          ? "bg-white ring-yellow-200"
          : "bg-gray-100 ring-gray-200 opacity-90"
      }`}
    >
      {!liberado && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/45 px-6 text-center backdrop-blur-[1px]">
          <div className="rounded-3xl bg-white p-5 shadow-2xl">
            <p className="text-4xl">🔒</p>

            <p className="mt-2 text-sm font-black uppercase tracking-wide text-gray-950">
              Próximo município bloqueado
            </p>

            <p className="mt-1 text-xs font-bold leading-relaxed text-gray-600">
              Será liberado quando a campanha atual for encerrada.
            </p>
          </div>
        </div>
      )}

      <p
        className={`mx-auto inline-flex rounded-full px-4 py-2 text-xs font-black uppercase tracking-wide ${
          liberado ? "bg-yellow-400 text-gray-950" : "bg-gray-300 text-gray-700"
        }`}
      >
        {ordem}
      </p>

      <h3 className="mt-4 text-2xl font-black leading-tight text-gray-950">
        {titulo}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-gray-700">
        {descricao}
      </p>

      <div className="relative mt-5 h-80 overflow-hidden rounded-[1.5rem] bg-gray-50 shadow-inner">
        <Image
          src={imagem}
          alt={`Ingresso ${titulo}`}
          fill
          sizes="(max-width: 1024px) 100vw, 520px"
          className="object-contain p-3"
          unoptimized
        />

        <button
          type="button"
          onClick={onZoom}
          className="absolute bottom-4 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-xl font-black text-white shadow-xl transition hover:scale-110 hover:bg-red-700"
          aria-label={`Ampliar ingresso ${titulo}`}
          title="Ver detalhes do ingresso"
        >
          🔍
        </button>
      </div>

      <div className="mt-5">
        {liberado && href ? (
          <Button href={href} variant="yellow" className="w-full">
            {textoBotao}
          </Button>
        ) : (
          <button
            type="button"
            disabled
            className="flex w-full cursor-not-allowed justify-center rounded-full bg-gray-300 px-5 py-3 text-xs font-black uppercase tracking-wide text-gray-600 shadow-sm"
          >
            {textoBotao}
          </button>
        )}
      </div>
    </article>
  );
}

function SecaoCityQuestHome() {
  const [ingressoAmpliado, setIngressoAmpliado] =
    useState<IngressoCityQuestZoom>(null);

  const ingressosVendidosCityQuest = 0;

  const metaMinimaIngressos = 5000;
  const metaIdealIngressos = 8000;
  const metaSuperacaoIngressos = 10000;

  const kgAlimentosCityQuest = ingressosVendidosCityQuest;
  const metaMinimaBatida = ingressosVendidosCityQuest >= metaMinimaIngressos;

  const linkCompraCityQuest =
    "/cadastro?tipo=ingresso-solidario-colecionavel&produto=hot-dogueres-city-quest-2027-01&titulo=Hot%20Dogueres%20City%20Quest%202027%20-%201%C2%BA%20munic%C3%ADpio&ingressos=1&quantidadeTotal=1&kgAlimentos=1&valor=20";

  const imagemProximoMunicipio =
    "/ingressos/hot-dogueres-city-quest-2027-01.png";

  
  return (
    <section
      id="city-quest"
      className="w-full scroll-mt-28 overflow-hidden rounded-[2.2rem] bg-gradient-to-br from-blue-950 via-blue-800 to-yellow-400 p-4 text-white shadow-2xl ring-4 ring-yellow-300 md:p-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="text-center lg:text-left">
            <Tag variant="yellow">Projeto City Quest</Tag>

            <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
              Sua cidade unida para transformar ingressos em alimentos
            </h2>

            <p className="mt-4 text-base font-bold leading-relaxed text-blue-50 md:text-lg">
              No Hot Dogueres City Quest, cada ingresso vendido representa{" "}
              <strong className="text-yellow-300">1 kg de alimento</strong>{" "}
              destinado ao próprio município. A gincana será a grande celebração
              quando a cidade se mobilizar para bater a meta solidária.
            </p>

            <div className="mt-5 rounded-3xl bg-white/12 p-5 text-left ring-1 ring-white/20 backdrop-blur">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-yellow-300">
                Premissa principal
              </p>

              <h3 className="mt-2 text-2xl font-black text-white">
                Primeiro a cidade ajuda. Depois a cidade celebra.
              </h3>

              <p className="mt-3 text-sm font-bold leading-relaxed text-blue-50">
                A comunicação deve focar na solidariedade, no orgulho local, na
                valorização dos pontos turísticos, da gastronomia, da história,
                das escolas e dos moradores. O evento não é apenas uma venda de
                ingresso: é uma mobilização para deixar alimento no município.
              </p>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-3xl bg-white p-4 text-center text-gray-950 shadow-lg">
                <p className="text-3xl font-black text-red-600">
                  {ingressosVendidosCityQuest.toLocaleString("pt-BR")}
                </p>

                <p className="mt-1 text-[10px] font-black uppercase tracking-wide text-gray-500">
                  ingressos vendidos
                </p>
              </div>

              <div className="rounded-3xl bg-white p-4 text-center text-gray-950 shadow-lg">
                <p className="text-3xl font-black text-green-600">
                  {kgAlimentosCityQuest.toLocaleString("pt-BR")} kg
                </p>

                <p className="mt-1 text-[10px] font-black uppercase tracking-wide text-gray-500">
                  alimentos para o município
                </p>
              </div>

              <div className="rounded-3xl bg-white p-4 text-center text-gray-950 shadow-lg">
                <p className="text-3xl font-black text-blue-700">60</p>

                <p className="mt-1 text-[10px] font-black uppercase tracking-wide text-gray-500">
                  dias de campanha
                </p>
              </div>
            </div>
          </div>

          <div
            className={`rounded-[2rem] bg-white p-4 text-gray-950 shadow-2xl ${
              metaMinimaBatida ? "animate-pulse ring-4 ring-green-400" : ""
            }`}
          >
            <div className="text-center">
              <p className="inline-flex rounded-full bg-blue-700 px-4 py-2 text-xs font-black uppercase tracking-wide text-white">
                Termômetro do município
              </p>

              <h3 className="mt-4 text-2xl font-black leading-tight md:text-3xl">
                Meta solidária do City Quest
              </h3>

              <p className="mx-auto mt-3 max-w-xl text-sm font-bold leading-relaxed text-gray-700">
                A cada compra, o município vê em tempo real quantos ingressos
                foram vendidos e quantos quilos de alimentos serão destinados
                para instituições locais após o evento.
              </p>
            </div>

            <div className="mt-5 space-y-4">
              <BarraMetaCityQuest
                titulo="Meta mínima"
                valorAtual={ingressosVendidosCityQuest}
                meta={metaMinimaIngressos}
                cor="red"
                descricao="5.000 ingressos vendidos = 5.000 kg de alimentos para iniciar a celebração do município."
              />

              <BarraMetaCityQuest
                titulo="Meta ideal"
                valorAtual={ingressosVendidosCityQuest}
                meta={metaIdealIngressos}
                cor="yellow"
                descricao="8.000 ingressos vendidos = impacto maior para instituições locais e mais força para o projeto."
              />

              <BarraMetaCityQuest
                titulo="Meta de superação"
                valorAtual={ingressosVendidosCityQuest}
                meta={metaSuperacaoIngressos}
                cor="green"
                descricao="10.000 ingressos vendidos = uma grande marca solidária para a cidade."
              />
            </div>

            {metaMinimaBatida ? (
              <div className="mt-5 rounded-3xl bg-green-50 p-5 text-center ring-2 ring-green-200">
                <p className="text-3xl">🎉</p>

                <p className="mt-2 text-xl font-black text-green-700">
                  Meta mínima batida!
                </p>

                <p className="mt-1 text-sm font-bold leading-relaxed text-green-900">
                  A cidade alcançou 5.000 kg de alimentos. Agora é hora de
                  fortalecer a meta ideal e preparar a grande celebração.
                </p>
              </div>
            ) : (
              <div className="mt-5 rounded-3xl bg-yellow-50 p-5 text-center ring-2 ring-yellow-200">
                <p className="text-3xl">📍</p>

                <p className="mt-2 text-xl font-black text-gray-950">
                  A cidade está em campanha
                </p>

                <p className="mt-1 text-sm font-bold leading-relaxed text-gray-700">
                  Quando a meta de 5.000 ingressos for atingida, este bloco
                  poderá ganhar efeitos visuais para comemorar a conquista.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <CardIngressoCityQuest
            ordem="Município atual"
            titulo="Hot Dogueres City Quest 2027"
            descricao="Garanta seu ingresso solidário. Cada ingresso representa 1 kg de alimento que será destinado ao município participante."
            imagem="/ingressos/hot-dogueres-city-quest-2027-01.png"
            liberado
            href={linkCompraCityQuest}
            textoBotao="Garantir 1 kg solidário + ingresso"
            onZoom={() =>
              setIngressoAmpliado({
                titulo: "Hot Dogueres City Quest 2027",
                imagem: "/ingressos/hot-dogueres-city-quest-2027-01.png",
                status: "Ingresso disponível para o município atual",
              })
            }
          />

          <CardIngressoCityQuest
            ordem="Próximo município"
            titulo="Próxima etapa City Quest"
            descricao="O próximo município será liberado após o encerramento da campanha atual. A contagem será zerada para uma nova meta local."
            imagem={imagemProximoMunicipio}
            liberado={false}
            textoBotao="Em breve"
            onZoom={() =>
              setIngressoAmpliado({
                titulo: "Próxima etapa City Quest",
                imagem: imagemProximoMunicipio,
                status: "Ingresso bloqueado até o início do próximo município",
              })
            }
          />
        </div>

        <div className="mt-6 rounded-[2rem] bg-white p-5 text-center text-gray-950 shadow-xl">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-700">
            Entrega dos alimentos
          </p>

          <h3 className="mt-2 text-2xl font-black">
            Os alimentos arrecadados serão destinados a instituições locais
          </h3>

          <p className="mx-auto mt-3 max-w-4xl text-sm font-bold leading-relaxed text-gray-700">
            Após o evento, a entrega dos alimentos será feita a partir do dia{" "}
            <strong>04 de dezembro</strong>, com responsabilidade de uma
            instituição local indicada para organizar a distribuição às famílias
            beneficiadas.
          </p>

          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={linkCompraCityQuest} variant="yellow">
              Participar da campanha
            </Button>

            <Button href="/city-quest" variant="dark">
              Ver informações do projeto
            </Button>
          </div>
        </div>
      </div>

      {ingressoAmpliado && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-2 md:p-4"
          onClick={() => setIngressoAmpliado(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Detalhes de ${ingressoAmpliado.titulo}`}
        >
          <div
            className="relative grid max-h-[96vh] w-full max-w-[96vw] overflow-hidden rounded-[2rem] bg-white shadow-2xl lg:grid-cols-[1.3fr_0.7fr]"
            onClick={(evento) => evento.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIngressoAmpliado(null)}
              className="absolute right-4 top-4 z-30 rounded-full bg-red-600 px-4 py-2 text-xs font-black uppercase tracking-wide text-white shadow-lg transition hover:bg-red-700"
            >
              Fechar
            </button>

            <div className="relative min-h-[70vh] bg-gray-100 lg:min-h-[92vh]">
              <Image
                src={ingressoAmpliado.imagem}
                alt={ingressoAmpliado.titulo}
                fill
                sizes="100vw"
                className="object-contain p-2"
                unoptimized
                priority
              />
            </div>

            <div className="flex flex-col justify-center p-6 text-gray-950 md:p-8">
              <p className="inline-flex w-fit rounded-full bg-yellow-400 px-4 py-2 text-xs font-black uppercase tracking-wide text-gray-950">
                Ingresso City Quest
              </p>

              <h2 className="mt-4 text-3xl font-black leading-tight md:text-4xl">
                {ingressoAmpliado.titulo}
              </h2>

              <p className="mt-4 text-sm font-bold leading-relaxed text-gray-700">
                {ingressoAmpliado.status}
              </p>

              <div className="mt-6 rounded-3xl bg-blue-50 p-5 ring-1 ring-blue-100">
                <p className="text-xs font-black uppercase tracking-wide text-blue-700">
                  Impacto solidário
                </p>

                <p className="mt-2 text-lg font-black text-gray-950">
                  Cada ingresso vendido equivale a 1 kg de alimento para o
                  município participante.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function BlocosImpacto() {
  return (
    <div className="mx-auto mt-6 flex w-full max-w-6xl flex-col items-center gap-6 px-4">
      <div className="w-full overflow-hidden">
        <TermometroImpacto />
      </div>

      <div className="w-full overflow-hidden">
        <TermometroRacao />
      </div>

      <div
        id="projeto-revela"
        className="flex w-full flex-col items-center justify-center overflow-hidden"
      >
        <BlocoProjetoRevelaHome />
      </div>

      <section className="px-4 pb-10">
        <div className="mx-auto max-w-7xl">
         <TermometroCityQuest />
          
        </div>
      </section>
    </div>
  );
}

function AlertaGolpes() {
  return (
    <Section className="pb-8">
      <div className="w-full overflow-hidden rounded-[1.75rem] border-4 border-red-600 bg-white text-center shadow-2xl sm:rounded-[2rem]">
        <div className="grid w-full gap-0 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative flex min-h-[240px] items-center justify-center overflow-hidden bg-gradient-to-br from-red-700 via-red-600 to-yellow-400 p-4 text-center text-white sm:p-6 md:min-h-[260px] md:p-8">
            <div className="absolute left-[-80px] top-[-80px] h-56 w-56 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute bottom-[-100px] right-[-80px] h-64 w-64 rounded-full bg-black/25 blur-3xl" />

            <div className="relative z-10 mx-auto flex max-w-md flex-col items-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white text-5xl shadow-2xl">
                🛡️
              </div>

              <p className="mt-5 inline-flex rounded-full bg-black/35 px-5 py-2 text-center text-xs font-black uppercase tracking-[0.25em] text-white">
                Alerta oficial
              </p>

              <h2 className="mt-4 text-center text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
                Cuidado com golpes
              </h2>

              <p className="mx-auto mt-3 max-w-sm text-center text-sm font-bold leading-relaxed text-white/90">
                Produtos Hot Dogueres só devem ser comprados pelo site oficial.
              </p>
            </div>
          </div>

          <div className="flex w-full items-center justify-center bg-[#FFF8E7] p-4 text-center sm:p-5 md:p-8">
            <div className="mx-auto w-full max-w-2xl text-center">
              <p className="inline-flex rounded-full bg-red-100 px-4 py-2 text-center text-xs font-black uppercase tracking-[0.2em] text-red-700">
                Compra segura
              </p>

              <h3 className="mx-auto mt-5 max-w-2xl text-center text-2xl font-black leading-tight text-gray-950 sm:text-3xl md:text-4xl">
                Todos os produtos do ecossistema Hot Dogueres são vendidos
                apenas pelo site oficial.
              </h3>

              <div className="mx-auto mt-5 w-full max-w-xl rounded-3xl border-2 border-dashed border-red-300 bg-white p-4 shadow-inner sm:p-5">
                <p className="break-all text-center text-lg font-black text-red-700 min-[380px]:text-xl sm:break-words sm:text-2xl md:text-3xl">
                  www.hotdogueres.com.br
                </p>
              </div>

              <div className="mt-6 grid w-full gap-5 md:grid-cols-2">
                <div className="rounded-3xl bg-white p-5 text-center shadow-md">
                  <p className="text-lg font-black text-gray-950">
                    A Hot Dogueres não aborda pessoas para vender
                  </p>
                  <p className="mt-2 text-sm font-bold leading-relaxed text-gray-700">
                    Nós não mandamos mensagens privadas, não ligamos e não
                    abordamos ninguém oferecendo ingressos, camisas, livros,
                    kits de alimentação, kits de ração ou qualquer outro
                    produto.
                  </p>
                </div>

                <div className="rounded-3xl bg-white p-5 text-center shadow-md">
                  <p className="text-lg font-black text-gray-950">
                    Se alguém oferecer fora do site, é golpe
                  </p>
                  <p className="mt-2 text-sm font-bold leading-relaxed text-gray-700">
                    Desconfie de perfis, números, links ou pessoas dizendo
                    vender produtos Hot Dogueres fora do domínio oficial.
                  </p>
                </div>
              </div>

              <div className="mx-auto mt-6 w-full max-w-2xl rounded-3xl bg-gray-950 p-4 text-center text-white shadow-xl sm:p-5">
                <p className="text-sm font-black uppercase tracking-[0.2em] text-yellow-300">
                  Regra de segurança
                </p>
                <p className="mt-3 text-base font-bold leading-relaxed text-white/85">
                  Antes de comprar qualquer produto do ecossistema Hot
                  Dogueres, confirme se você está no site oficial:
                  <strong className="text-yellow-300">
                    {" "}
                    www.hotdogueres.com.br
                  </strong>
                  . Qualquer venda fora dele deve ser considerada suspeita.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function EventosPrincipais() {
  const eventos = [
    {
      id: "hemose",
      ordem: "Primeiro evento",
      tagVariant: "red" as const,
      titulo: "Gastronomia que Salva Vidas — HEMOSE",
      descricao:
        "Um evento para unir solidariedade, alimento, cultura, doação de sangue e amor ao próximo. Garanta seu ingresso e faça parte dessa corrente do bem.",
      imagem: "/ingressos/gastronomia-que-salva-vidas-hemose.png",
      href: "/cadastro?tipo=ingresso-solidario-colecionavel&produto=gastronomia-que-salva-vidas-hemose&titulo=Gastronomia%20que%20Salva%20Vidas%20%E2%80%94%20HEMOSE&ingressos=1&quantidadeTotal=1&kgAlimentos=1&valor=20",
      corBotao: "primary" as const,
      textoBotao: "Comprar ingresso HEMOSE",
    },
    {
      id: "city-quest",
      ordem: "Segundo evento",
      tagVariant: "yellow" as const,
      titulo: "Hot Dogueres City Quest 2027",
      descricao:
        "Uma gincana urbana em municípios de Sergipe, com desafios, participação popular e metas solidárias por cidade. Garanta seu ingresso e participe dessa jornada do bem.",
      imagem: "/ingressos/hot-dogueres-city-quest-2027-01.png",
      href: "/cadastro?tipo=ingresso-solidario-colecionavel&produto=hot-dogueres-city-quest-2027-01&titulo=Hot%20Dogueres%20City%20Quest%202027%20-%201%C2%BA%20munic%C3%ADpio%20de%20Sergipe&ingressos=1&quantidadeTotal=1&kgAlimentos=1&valor=20",
      corBotao: "yellow" as const,
      textoBotao: "Comprar ingresso City Quest",
    },
  ];

  return (
    <Section className="pb-8">
      <div className="mx-auto grid w-full max-w-6xl justify-items-center gap-5 md:grid-cols-2">
        {eventos.map((evento) => (
          <Card
            key={evento.id}
            className="w-full max-w-xl text-center lg:max-w-none"
          >
            <Tag variant={evento.tagVariant}>{evento.ordem}</Tag>

            <h2 className="mt-4 text-2xl font-black leading-tight text-gray-950">
              {evento.titulo}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-gray-700">
              {evento.descricao}
            </p>

            <div className="relative mt-5 h-72 overflow-hidden rounded-[1.5rem] bg-gray-50 shadow-inner">
              <Image
                src={evento.imagem}
                alt={`Ingresso ${evento.titulo}`}
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-contain p-3"
                unoptimized
              />
            </div>

            <Button
              href={evento.href}
              variant={evento.corBotao}
              className="mt-5 w-full"
            >
              {evento.textoBotao}
            </Button>
          </Card>
        ))}

        <div className="col-span-full w-full">
          <SecaoCamisasEventos />
        </div>
      </div>
    </Section>
  );
}

function Contador({ tempoRestante }: { tempoRestante: TempoRestante }) {
  return (
    <Section className="pb-8">
      <div className="rounded-[2rem] bg-gray-950 p-5 text-white shadow-xl md:p-8">
        <div className="text-center">
          <Tag variant="yellow">Contagem regressiva</Tag>

          <h2 className="mt-4 text-3xl font-black leading-tight">
            Próximo evento: 04 de dezembro de 2027
          </h2>

          <p className="mx-auto mt-3 max-w-3xl text-sm font-bold leading-relaxed text-gray-300">
            1° Festival Cultural Hot Dogueres O Maior Hot Dog Do Brasil, no Parque da Sementeira,
            em Aracaju.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          <ContadorItem valor={tempoRestante.dias} label="dias" />
          <ContadorItem valor={tempoRestante.horas} label="horas" />
          <ContadorItem valor={tempoRestante.minutos} label="minutos" />
          <ContadorItem valor={tempoRestante.segundos} label="segundos" />
        </div>
      </div>
    </Section>
  );
}

function SecaoIngressos({
  kgAlimentosTermometro,
  ingressosVendidosParaExibicao,
}: {
  kgAlimentosTermometro: number;
  ingressosVendidosParaExibicao: number;
}) {
  return (
    <Section
      id="ingressos"
      className="scroll-mt-28 space-y-8 pb-8"
    >
      <div className="w-full">
        <SecaoIngressosEventos
          kgDoados={kgAlimentosTermometro}
          metaKg={META_DOACAO_KG}
          ingressosVendidos={ingressosVendidosParaExibicao}
        />
      </div>

      <div className="flex w-full flex-col items-center justify-center">
        <div className="w-full max-w-6xl">
          <SecaoIngressosColecionaveis />
        </div>
      </div>
    </Section>
  );
}

function CardLivro({
  livro,
  index,
  onAmpliar,
}: {
  livro: LivroPreVenda;
  index: number;
  onAmpliar: (livro: LivroPreVenda) => void;
}) {
  const compraLiberada = livroEstaLiberadoParaCompra(livro);
  const statusLivro = textoStatusLivro(livro);
  const valorCompra = valorPrincipalLivro(livro);
  const livroFuturo = livroAindaNaoLiberado(livro);
  const textoEntrega = textoEntregaLivro(livro);

  return (
    <article
      className={`group relative z-0 flex flex-col rounded-[2rem] p-5 shadow-md ring-1 transition-all duration-300 ease-out hover:z-20 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-2xl ${
        index > 0 ? "hidden md:flex peer-checked:flex" : ""
      } ${
        livro.destaque
          ? "bg-yellow-50 ring-yellow-200 hover:ring-yellow-400"
          : "bg-purple-50 ring-purple-100 hover:ring-purple-300"
      }`}
    >
      {livro.destaque && (
        <div className="absolute left-5 top-5 z-10 rounded-full bg-yellow-400 px-4 py-2 text-[10px] font-black uppercase tracking-wide text-gray-950 shadow-lg">
          Edição especial
        </div>
      )}

      {livroFuturo && (
        <div className="absolute right-5 top-5 z-10 rounded-full bg-gray-950 px-4 py-2 text-[10px] font-black uppercase tracking-wide text-white shadow-lg">
          Bloqueado
        </div>
      )}

      <div className="relative h-80 overflow-hidden rounded-[1.5rem] bg-white shadow-sm">
        <Image
          src={livro.imagem}
          alt={livro.titulo}
          fill
          sizes="(max-width: 768px) 100vw, 360px"
          className="object-contain p-2 transition-transform duration-300 ease-out group-hover:scale-105"
          unoptimized
        />

        <button
          type="button"
          onClick={() => onAmpliar(livro)}
          className="absolute bottom-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-xl font-black text-white shadow-lg transition hover:scale-110 hover:bg-red-700"
          aria-label={`Ampliar ${livro.titulo}`}
          title="Ver detalhes"
        >
          🔍
        </button>
      </div>

      <p
        className={`mt-4 text-xs font-black uppercase tracking-wide ${
          livro.destaque ? "text-yellow-700" : "text-purple-700"
        }`}
      >
        {livro.subtitulo}
      </p>

      <h3 className="mt-3 text-2xl font-black leading-tight text-gray-950">
        {livro.titulo}
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-gray-700">
        {livro.descricao}
      </p>

      <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm">
        <p className="text-[10px] font-black uppercase tracking-wide text-gray-500">
          Inclui
        </p>

        <ul className="mt-3 space-y-2">
          {livro.inclui.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-sm font-bold text-gray-700"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100 text-xs text-green-700">
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 grid gap-3">
        <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
          <p className="text-[10px] font-black uppercase text-gray-500">
            Valor normal
          </p>
          <p className="mt-1 text-2xl font-black text-gray-950">
            {formatarMoeda(livro.valor)}
          </p>
        </div>

        {livro.valorPromocional !== undefined && (
          <div className="rounded-2xl bg-yellow-400 p-4 text-center shadow-sm">
            <p className="text-[10px] font-black uppercase text-gray-800">
              Valor promocional
            </p>
            <p className="mt-1 text-3xl font-black text-gray-950">
              {formatarMoeda(livro.valorPromocional)}
            </p>
          </div>
        )}

        <div className="rounded-2xl bg-purple-700 p-4 text-center shadow-sm">
          <p className="text-[10px] font-black uppercase text-purple-100">
            Valor para membro
          </p>
          <p className="mt-1 text-2xl font-black text-white">
            {formatarMoeda(livro.valorMembro)}
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-2xl bg-white p-4 text-center shadow-sm">
        <p className="text-[10px] font-black uppercase tracking-wide text-gray-500">
          Status
        </p>
        <p
          className={`mt-1 text-sm font-black ${
            compraLiberada ? "text-green-700" : "text-red-600"
          }`}
        >
          {statusLivro}
        </p>
        <p className="mt-1 text-xs font-bold text-gray-500">
          Pré-venda: {formatarPeriodoPreVenda(livro)}
        </p>
        <p className="mt-1 text-xs font-bold text-gray-500">{textoEntrega}</p>
      </div>

      <div className="mt-5 grid gap-3">
        <Button
          variant="secondary"
          onClick={() => onAmpliar(livro)}
          className="w-full"
        >
          Ver detalhes
        </Button>

        {compraLiberada ? (
          <Link
            href={montarLinkCompraLivro({ livro, valor: valorCompra })}
            className="flex w-full justify-center rounded-full bg-red-600 px-5 py-3 text-xs font-black uppercase tracking-wide text-white shadow-lg transition hover:bg-red-700"
          >
            {livroEstaEmPreVenda(livro)
              ? "Comprar na pré-venda"
              : "Comprar sob encomenda"}
          </Link>
        ) : (
          <button
            type="button"
            disabled
            className="flex w-full cursor-not-allowed justify-center rounded-full bg-gray-300 px-5 py-3 text-xs font-black uppercase tracking-wide text-gray-600 shadow-sm"
          >
            Compra bloqueada
          </button>
        )}
      </div>
    </article>
  );
}

function SecaoLivros({
  livroAmpliado,
  setLivroAmpliado,
}: {
  livroAmpliado: LivroAmpliado;
  setLivroAmpliado: (livro: LivroAmpliado) => void;
}) {
  return (
    <Section id="livros" className="scroll-mt-28 pb-8">
      <Card className="border-4 border-red-600">
        <div className="text-center">
          <Tag variant="purple">Livros colecionáveis</Tag>

          <h2 className="mt-3 text-2xl font-black leading-tight md:text-3xl">
            A Jornada Hot Dogueres em pré-venda
          </h2>

          <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-gray-700">
            A coleção terá 18 edições. A primeira edição acompanha a caixa box
            colecionável, o Livro 1 e adesivos especiais. Do segundo livro em
            diante, cada edição será liberada mensalmente para pré-venda.
          </p>

          <div className="mx-auto mt-5 max-w-4xl rounded-[1.5rem] bg-yellow-50 p-5 text-left ring-1 ring-yellow-200">
            <p className="text-xs font-black uppercase tracking-wide text-yellow-700">
              Como funciona a produção dos livros
            </p>

            <h3 className="mt-2 text-xl font-black text-gray-950">
              Pré-venda, produção por encomenda e entrega mensal
            </h3>

            <div className="mt-3 space-y-3 text-sm leading-relaxed text-gray-700">
              <p>
                A coleção será produzida de forma planejada, sem estoque
                parado. Cada edição terá um período automático de pré-venda e a
                entrega acontecerá mensalmente, sempre no dia{" "}
                <strong>12</strong>.
              </p>

              <p>
                Em Janeiro será entregue o <strong>Box + Livro 1</strong>. Em
                fevereiro será entregue o <strong>Livro 2</strong>. Em março
                será entregue o <strong>Livro 3</strong>, e assim
                sucessivamente até completar as 18 edições.
              </p>

              <p>
                Depois que a pré-venda de uma edição terminar, ela continuará
                disponível como <strong>pedido sob encomenda</strong>.
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-6 grid w-full gap-4 md:grid-cols-2 lg:grid-cols-3">
          <input
            type="checkbox"
            id="toggle-livros-mobile"
            className="peer hidden"
          />

          {LIVROS_PREVENDA.map((livro, index) => (
            <CardLivro
              key={livro.id}
              livro={livro}
              index={index}
              onAmpliar={setLivroAmpliado}
            />
          ))}

          <label
            htmlFor="toggle-livros-mobile"
            className="col-span-full block cursor-pointer rounded-full bg-purple-700 px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-white shadow-lg peer-checked:hidden md:hidden"
          >
            Ver os outros 17 livros
          </label>
        </div>
      </Card>
    </Section>
  );
}

function KitCard({
  kit,
  quantidade,
  onAlterar,
  cor,
}: {
  kit: KitSolidario;
  quantidade: number;
  onAlterar: (id: string, delta: number) => void;
  cor: "red" | "blue";
}) {
  const totalValor = quantidade * kit.valorNumero;
  const totalKg = quantidade * kit.pesoKg;
  const corTexto = cor === "red" ? "text-red-600" : "text-blue-600";
  const corBg = cor === "red" ? "bg-red-50 ring-red-100" : "bg-blue-50 ring-blue-100";
  const corBotao = cor === "red" ? "bg-red-600 hover:bg-red-700" : "bg-blue-600 hover:bg-blue-700";

  return (
    <article
      className={`group relative z-0 flex flex-col rounded-[2rem] p-5 shadow-md ring-1 transition-all duration-300 ease-out hover:z-20 hover:-translate-y-2 hover:scale-[1.04] hover:shadow-2xl ${corBg}`}
    >
      <div className="relative h-72 overflow-hidden rounded-[1.5rem] bg-white shadow-sm">
        <Image
          src={kit.imagem}
          alt={kit.titulo}
          fill
          sizes="(max-width: 768px) 100vw, 260px"
          className="object-contain p-1 transition-transform duration-300 ease-out group-hover:scale-110"
          unoptimized
        />
      </div>

      <p className={`mt-4 text-xs font-black uppercase tracking-wide ${corTexto}`}>
        {cor === "red" ? "Alimento e dignidade" : "Proteção animal"}
      </p>

      <h3 className="mt-3 text-xl font-black text-gray-950">{kit.titulo}</h3>

      <p className="mt-2 text-sm leading-relaxed text-gray-700">
        {kit.descricao}
      </p>

      <div className="mt-4 rounded-2xl bg-white p-4 text-center shadow-sm">
        <p className="text-[10px] font-black uppercase text-gray-500">
          Valor do kit
        </p>
        <p className={`mt-1 text-3xl font-black ${corTexto}`}>{kit.valor}</p>
        <p className="mt-1 text-xs font-bold text-gray-600">{kit.quantidade}</p>
      </div>

      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => onAlterar(kit.id, -1)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl font-black shadow-md transition hover:bg-gray-100"
        >
          -
        </button>

        <span className="min-w-10 text-center text-2xl font-black text-gray-950">
          {quantidade}
        </span>

        <button
          type="button"
          onClick={() => onAlterar(kit.id, 1)}
          className={`flex h-10 w-10 items-center justify-center rounded-full text-xl font-black text-white shadow-md transition ${corBotao}`}
        >
          +
        </button>
      </div>

      <div className="mt-4 rounded-2xl bg-white p-4 text-center shadow-sm">
        <p className="text-[10px] font-black uppercase text-gray-500">
          Total selecionado
        </p>
        <p className="mt-1 text-lg font-black text-gray-950">
          {formatarMoeda(totalValor)}
        </p>
        <p className="mt-1 text-xs font-bold text-green-700">
          {totalKg.toLocaleString("pt-BR")} kg{" "}
          {cor === "red" ? "de alimentos" : "de ração"}
        </p>
      </div>

      <Link
        href={montarLinkCheckout({
          href: kit.href,
          kit: kit.id,
          titulo: kit.titulo,
          quantidade: quantidade || 1,
          valor: (quantidade || 1) * kit.valorNumero,
          kg: (quantidade || 1) * kit.pesoKg,
        })}
        className={`mt-5 flex w-full justify-center rounded-full px-5 py-3 text-xs font-black uppercase tracking-wide text-white shadow-lg transition ${corBotao}`}
      >
        Comprar agora
      </Link>
    </article>
  );
}

function SecaoKits({
  titulo,
  id,
  kits,
  quantidades,
  onAlterar,
  cor,
}: {
  titulo: string;
  id: string;
  kits: KitSolidario[];
  quantidades: Record<string, number>;
  onAlterar: (id: string, delta: number) => void;
  cor: "red" | "blue";
}) {
  const toggleId = `toggle-${id}-mobile`;
  const indiceVisivel = cor === "red" ? 1 : 0;

  return (
    <Section id={id} className="scroll-mt-28 pb-8">
      <Card>
        <div className="text-center">
          <Tag variant={cor === "red" ? "red" : "blue"}>{titulo}</Tag>

          <h2 className="mt-3 text-2xl font-black leading-tight md:text-3xl">
            {cor === "red"
              ? "Compre um kit solidário sem cadastro"
              : "Ajude cães e gatos em situação de vulnerabilidade"}
          </h2>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <input
            type="checkbox"
            id={toggleId}
            className="peer hidden"
          />

          {kits.map((kit, index) => (
            <div
              key={kit.id}
              className={`${
                index !== indiceVisivel ? "hidden md:flex peer-checked:flex" : "flex"
              }`}
            >
              <KitCard
                kit={kit}
                quantidade={quantidades[kit.id] || 1}
                onAlterar={onAlterar}
                cor={cor}
              />
            </div>
          ))}

          <label
            htmlFor={toggleId}
            className={`col-span-full block cursor-pointer rounded-full px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-white shadow-lg peer-checked:hidden md:hidden ${
              cor === "red" ? "bg-red-600" : "bg-blue-600"
            }`}
          >
            Ver outras opções de kits
          </label>
        </div>
      </Card>
    </Section>
  );
}

function ChamadaFinal() {
  return (
    <Section className="pb-12">
      <div className="rounded-[2rem] bg-red-600 p-6 text-center text-white shadow-xl md:p-10">
        <Tag variant="white">Faça parte dessa missão</Tag>

        <h2 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
          Cada ingresso, camisa, livro ou kit comprado ajuda a transformar
          essa meta em realidade.
        </h2>

        <p className="mx-auto mt-5 max-w-3xl text-base font-bold leading-relaxed text-red-50 md:text-lg">
          O Ecossistema Hot Dogueres nasceu para unir cultura, alimento,
          solidariedade, proteção animal e participação da comunidade. A sua
          compra fortalece os eventos, ajuda na arrecadação de alimentos,
          apoia a compra de ração e aproxima empresas, famílias e pessoas de
          uma causa maior.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button href="#ingressos" variant="white">
            Ver ingressos
          </Button>
          <Button href="#kits-alimentos" variant="yellow">
            Comprar kit solidário
          </Button>
          <Button href="/parceiros-empresas" variant="dark">
            Seja patrocinador
          </Button>
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-xs font-bold leading-relaxed text-red-100">
          Transparência, organização e impacto social serão acompanhados pelo
          site. Esta página será o principal instrumento de divulgação, venda
          e mobilização do Ecossistema Hot Dogueres.
        </p>
      </div>
    </Section>
  );
}

function Patrocinadores({
  patrocinador,
  patrocinadorAtual,
  setPatrocinadorAtual,
}: {
  patrocinador: (typeof PATROCINADORES)[0];
  patrocinadorAtual: number;
  setPatrocinadorAtual: (index: number) => void;
}) {
  return (
    <Section className="pb-12">
      <div className="overflow-hidden rounded-[2.2rem] bg-gray-950 shadow-xl">
        <div className="grid lg:grid-cols-[1fr_0.8fr]">
          <div className="relative min-h-[230px] bg-black md:min-h-[300px]">
            <video
              key={patrocinador.video}
              src={patrocinador.video}
              className="absolute inset-0 h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-5">
              <p className="text-2xl font-black text-white">
                {patrocinador.nome}
              </p>
              <p className="mt-1 text-xs font-black uppercase tracking-wide text-yellow-300">
                Patrocinador oficial
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center p-6 text-white">
            <p className="inline-flex w-fit rounded-full bg-yellow-400/20 px-4 py-2 text-xs font-black uppercase tracking-wide text-yellow-300">
              Patrocinadores
            </p>

            <h2 className="mt-4 text-2xl font-black leading-tight">
              Quem fortalece essa causa
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-gray-300">
              Espaço para vídeos curtos, rodando automaticamente, sem som e em
              loop.
            </p>

            <div className="mt-5 rounded-2xl bg-white p-4 text-gray-950">
              <p className="text-xs font-black uppercase tracking-wide text-red-600">
                Contato
              </p>
              <p className="mt-2 text-sm font-bold text-gray-700">
                {patrocinador.contato}
              </p>
            </div>

            <div className="mt-5 flex gap-2">
              {PATROCINADORES.map((item, index) => (
                <button
                  key={item.nome}
                  type="button"
                  onClick={() => setPatrocinadorAtual(index)}
                  className={`h-3 rounded-full transition ${
                    patrocinadorAtual === index
                      ? "w-10 bg-yellow-400"
                      : "w-3 bg-white/40 hover:bg-white/70"
                  }`}
                  aria-label={`Ir para patrocinador ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-red-100 bg-white px-4 py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-center md:flex-row md:items-center md:justify-between md:text-left">
        <div>
          <p className="font-black text-gray-950">Hot Dogueres Solidário</p>
          <p className="mt-1 text-sm text-gray-500">
            Cultura, alimento, solidariedade e memória.
          </p>
        </div>

        <div className="text-sm font-bold text-gray-600">
          <p>Contato: (79) 98131 4109</p>
          <p>Email: contato@hotdogueres.com.br</p>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
const [cadastroRankingSucesso, setCadastroRankingSucesso] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("cadastro") === "sucesso") {
      setCadastroRankingSucesso(true);
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  const [tempoRestante, setTempoRestante] = useState<TempoRestante>({
    dias: 0,
    horas: 0,
    minutos: 0,
    segundos: 0,
  });
  const [patrocinadorAtual, setPatrocinadorAtual] = useState(0);
  const [livroAmpliado, setLivroAmpliado] = useState<LivroAmpliado>(null);
  const [ingressosVendidos] = useState(
    INGRESSOS_VENDIDOS_APRESENTACAO_DO_ECOSSISTEMA_HOT_DOGUERES,
  );
  const [quantidadesAlimentos, setQuantidadesAlimentos] = useState<
    Record<string, number>
  >({});
  const [quantidadesRacao, setQuantidadesRacao] = useState<
    Record<string, number>
  >({});

  const kgAlimentosSelecionados = KITS_ALIMENTOS.reduce((total, kit) => {
    return total + (quantidadesAlimentos[kit.id] || 0) * kit.pesoKg;
  }, 0);

  const kgAlimentosTermometro =
    ALIMENTOS_ARRECADADOS_ATUAL_KG +
    ingressosVendidos +
    kgAlimentosSelecionados;

  useEffect(() => {
    setTempoRestante(calcularTempoRestante(DATA_EVENTO));

    const intervalo = window.setInterval(() => {
      setTempoRestante(calcularTempoRestante(DATA_EVENTO));
    }, 1000);

    return () => window.clearInterval(intervalo);
  }, []);

  useEffect(() => {
    const intervalo = window.setInterval(() => {
      setPatrocinadorAtual(
        (valorAtual) => (valorAtual + 1) % PATROCINADORES.length,
      );
    }, 5000);

    return () => window.clearInterval(intervalo);
  }, []);

  function alterarQuantidadeAlimento(id: string, valor: number) {
    setQuantidadesAlimentos((estadoAtual) => {
      const quantidadeAtual = estadoAtual[id] || 1;
      const novaQuantidade = Math.max(1, quantidadeAtual + valor);

      return { ...estadoAtual, [id]: novaQuantidade };
    });
  }

  function alterarQuantidadeRacao(id: string, valor: number) {
    setQuantidadesRacao((estadoAtual) => {
      const quantidadeAtual = estadoAtual[id] || 1;
      const novaQuantidade = Math.max(1, quantidadeAtual + valor);

      return { ...estadoAtual, [id]: novaQuantidade };
    });
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fff7e8] pb-40 text-gray-950 sm:pb-48">
      <SetasNavegacao
        proxima="/nossa-historia"
        labelProxima="Ir para Nossa História"
      />

      <Header />

      <Hero />

      <BlocosImpacto />

      <AlertaGolpes />

      <EventosPrincipais />

      <Contador tempoRestante={tempoRestante} />

      <SecaoIngressos
        kgAlimentosTermometro={kgAlimentosTermometro}
        ingressosVendidosParaExibicao={ingressosVendidos}
      />

      <SecaoLivros
        livroAmpliado={livroAmpliado}
        setLivroAmpliado={setLivroAmpliado}
      />

      <SecaoKits
        titulo="Kits de alimentos"
        id="kits-alimentos"
        kits={KITS_ALIMENTOS}
        quantidades={quantidadesAlimentos}
        onAlterar={alterarQuantidadeAlimento}
        cor="red"
      />

      <SecaoKits
        titulo="Kits de ração"
        id="kits-racao"
        kits={KITS_RACAO}
        quantidades={quantidadesRacao}
        onAlterar={alterarQuantidadeRacao}
        cor="blue"
      />

      <ChamadaFinal />

      <Patrocinadores
        patrocinador={PATROCINADORES[patrocinadorAtual]}
        patrocinadorAtual={patrocinadorAtual}
        setPatrocinadorAtual={setPatrocinadorAtual}
      />

      <Footer />

      {livroAmpliado && (
        <ModalLivro
          livro={livroAmpliado}
          onClose={() => setLivroAmpliado(null)}
        />
      )}
    </main>
  );
}
