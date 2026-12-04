"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import SecaoIngressosColecionaveis from "@/components/SecaoIngressosColecionaveis";
import SetasNavegacao from "@/components/SetasNavegacao";
import SecaoCalendario2027 from "@/components/SecaoCalendario2027";
import { TermometroImpacto } from "@/components/TermometroImpacto";
import { TermometroRacao } from "@/components/TermometroRacao";
import SecaoIngressosEventos from "@/components/SecaoIngressosEventos";
import BlocoProjetoRevelaHome from "@/components/BlocoProjetoRevelaHome";

const META_DOACAO_KG = 106000;
const ALIMENTOS_ARRECADADOS_ATUAL_KG = 0;

const CHECKOUT_ALIMENTO_URL = "/checkout/alimentos";
const CHECKOUT_RACAO_URL = "/checkout/racao";
const CHECKOUT_LIVROS_URL = "/checkout/livros";

const INGRESSOS_VENDIDOS_APRESENTACAO_DO_ECOSSISTEMA_HOT_DOGUERES = 0;

const DATA_EVENTO = new Date("2026-12-12T17:00:00-03:00");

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
    id: "familia-protegida-12kg",
    titulo: "Kit Família Protegida 12kg",
    descricao:
      "Apoio maior para alimentos, logística, separação e entrega. Este kit soma 12 kg no termômetro após pagamento confirmado.",
    imagem: "/kits/familia-protegida-12kg.png",
    valor: "R$ 120,00",
    valorNumero: 120,
    pesoKg: 12,
    quantidade: "12 kg de alimentos",
    href: CHECKOUT_ALIMENTO_URL,
  },
  {
    id: "cesta-basica-14kg",
    titulo: "Kit Cesta Básica 14kg",
    descricao:
      "Apoio maior para uma cesta básica solidária, logística, separação e entrega.",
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
  dataLiberacaoTexto: string;
  dataInicioPreVenda: Date;
  dataFimPreVenda: Date;
  dataEntrega: Date;
};

type LivroAmpliado = LivroPreVenda | null;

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

  let proximaEntrega = criarDataBrasil(ano, mes, DIA_ENTREGA_LIVROS, 14);

  if (agora.getTime() > proximaEntrega.getTime()) {
    const proximoMes = calcularAnoMesPorDeslocamento(ano, mes, 1);
    proximaEntrega = criarDataBrasil(
      proximoMes.ano,
      proximoMes.mes,
      DIA_ENTREGA_LIVROS,
      14,
    );
  }

  return proximaEntrega;
}

function livroAindaNaoLiberado(livro: LivroPreVenda) {
  return new Date() < livro.dataInicioPreVenda;
}

function livroEstaEmPreVenda(livro: LivroPreVenda) {
  const agora = new Date();
  return agora >= livro.dataInicioPreVenda && agora <= livro.dataFimPreVenda;
}

function livroEstaSobEncomenda(livro: LivroPreVenda) {
  return new Date() > livro.dataFimPreVenda;
}

function livroEstaLiberadoParaCompra(livro: LivroPreVenda) {
  return new Date() >= livro.dataInicioPreVenda;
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
      "A primeira edição acompanha a caixa box colecionável, o Livro 1 e adesivos especiais da Jornada Hot Dogueres.",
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
        "Edição individual da coleção A Jornada Hot Dogueres. Cada livro será vendido por pré-venda ou encomenda.",
      inclui: [
        `Livro ${numero} impresso`,
        "Brindes colecionáveis",
        `Entrega prevista para ${formatarDataCompleta(cronograma.dataEntrega)}`,
      ],
      valor: 99.9,
      valorMembro: 80.9,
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
    <section id={id} className={`mx-auto w-full max-w-7xl px-4 ${className}`}>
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
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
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

          {[
            {
              href: "/ranking-do-bem",
              label: "Ranking do Bem",
              className: "bg-yellow-400 text-gray-950 hover:bg-yellow-500",
            },
            {
              href: "/loja-solidaria",
              label: "Loja Solidária",
              className:
                "border border-red-200 bg-white text-red-600 hover:bg-red-50",
            },
            {
              href: "/nossa-historia",
              label: "Nossa História",
              className:
                "border border-red-200 bg-white text-red-600 hover:bg-red-50",
            },
            {
              href: "/area-do-colecionador",
              label: "Área do Colecionador",
              className: "bg-gray-950 text-white hover:bg-gray-800",
            },
            {
              href: "/impacto-social",
              label: "Impacto Social",
              className: "bg-green-600 text-white hover:bg-green-700",
            },
            {
              href: "/parceiros-empresas",
              label: "Área do Parceiro",
              className: "bg-blue-700 text-white hover:bg-blue-800",
            },
            {
              href: "/calendario-2027",
              label: "Calendário 2027",
              className: "bg-purple-700 text-white hover:bg-purple-800",
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-3 shadow-sm transition ${item.className}`}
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
    </div>
  );
}

function AlertaGolpes() {
  return (
    <Section className="pb-8">
      <div className="w-full overflow-hidden rounded-[1.75rem] border-4 border-red-600 bg-white text-center shadow-2xl sm:rounded-[2rem]">
        <div className="grid w-full gap-0 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative flex min-h-[240px] items-center justify-center overflow-hidden bg-gradient-to-br from-red-700 via-red-600 to-yellow-400 p-4 text-center text-white sm:p-6 md:min-h-[260px] md:p-8">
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

              <div className="mx-auto mt-6 w-full max-w-2xl rounded-3xl bg-gray-950 p-4 text-center text-white shadow-xl sm:p-5">
                <p className="text-sm font-black uppercase tracking-[0.2em] text-yellow-300">
                  Regra de segurança
                </p>
                <p className="mt-3 text-base font-bold leading-relaxed text-white/85">
                  Antes de comprar qualquer produto do ecossistema Hot Dogueres,
                  confirme se você está no site oficial.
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
        "Uma gincana urbana em municípios de Sergipe, com desafios, participação popular e metas solidárias por cidade.",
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
      </div>
    </Section>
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

function Contador({ tempoRestante }: { tempoRestante: TempoRestante }) {
  return (
    <Section className="pb-8">
      <div className="rounded-[2rem] bg-gray-950 p-5 text-white shadow-xl md:p-8">
        <div className="text-center">
          <Tag variant="yellow">Contagem regressiva</Tag>

          <h2 className="mt-4 text-3xl font-black leading-tight">
            Próximo evento: 12 de dezembro de 2026
          </h2>

          <p className="mx-auto mt-3 max-w-3xl text-sm font-bold leading-relaxed text-gray-300">
            Apresentação do Ecossistema Hot Dogueres, no Parque da Sementeira,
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
    <Section id="ingressos" className="scroll-mt-28 space-y-8 pb-8">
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
            colecionável, o Livro 1 e adesivos especiais.
          </p>
        </div>

        <div className="mx-auto mt-6 grid w-full gap-4 md:grid-cols-2 lg:grid-cols-3">
          {LIVROS_PREVENDA.slice(0, 3).map((livro) => (
            <article
              key={livro.id}
              className="flex flex-col rounded-[2rem] bg-purple-50 p-5 shadow-md ring-1 ring-purple-100"
            >
              <div className="relative h-80 overflow-hidden rounded-[1.5rem] bg-white shadow-sm">
                <Image
                  src={livro.imagem}
                  alt={livro.titulo}
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-contain p-2"
                  unoptimized
                />
              </div>

              <p className="mt-4 text-xs font-black uppercase tracking-wide text-purple-700">
                {livro.subtitulo}
              </p>

              <h3 className="mt-3 text-2xl font-black leading-tight text-gray-950">
                {livro.titulo}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                {livro.descricao}
              </p>

              <div className="mt-4 rounded-2xl bg-white p-4 text-center shadow-sm">
                <p className="text-[10px] font-black uppercase text-gray-500">
                  Valor
                </p>
                <p className="mt-1 text-2xl font-black text-gray-950">
                  {formatarMoeda(valorPrincipalLivro(livro))}
                </p>
              </div>

              <p className="mt-3 text-center text-xs font-bold text-gray-500">
                {textoStatusLivro(livro)}
              </p>

              <p className="mt-1 text-center text-xs font-bold text-gray-500">
                {textoEntregaLivro(livro)}
              </p>

              <div className="mt-5 grid gap-3">
                <Button
                  variant="secondary"
                  onClick={() => setLivroAmpliado(livro)}
                  className="w-full"
                >
                  Ver detalhes
                </Button>

                {livroEstaLiberadoParaCompra(livro) ? (
                  <Link
                    href={montarLinkCompraLivro({
                      livro,
                      valor: valorPrincipalLivro(livro),
                    })}
                    className="flex w-full justify-center rounded-full bg-red-600 px-5 py-3 text-xs font-black uppercase tracking-wide text-white shadow-lg transition hover:bg-red-700"
                  >
                    Comprar livro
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
          ))}
        </div>

        {livroAmpliado && (
          <p className="mt-5 text-center text-sm font-bold text-purple-700">
            Livro selecionado: {livroAmpliado.titulo}
          </p>
        )}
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
  const corBg =
    cor === "red" ? "bg-red-50 ring-red-100" : "bg-blue-50 ring-blue-100";
  const corBotao =
    cor === "red"
      ? "bg-red-600 hover:bg-red-700"
      : "bg-blue-600 hover:bg-blue-700";

  return (
    <article
      className={`group relative z-0 flex w-full flex-col rounded-[2rem] p-5 shadow-md ring-1 transition-all duration-300 ease-out hover:z-20 hover:-translate-y-2 hover:scale-[1.04] hover:shadow-2xl ${corBg}`}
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
          quantidade,
          valor: totalValor,
          kg: totalKg,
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
          {kits.map((kit) => (
            <KitCard
              key={kit.id}
              kit={kit}
              quantidade={quantidades[kit.id] ?? 1}
              onAlterar={onAlterar}
              cor={cor}
            />
          ))}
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
          Cada ingresso, livro ou kit comprado ajuda a transformar essa meta em
          realidade.
        </h2>

        <p className="mx-auto mt-5 max-w-3xl text-base font-bold leading-relaxed text-red-50 md:text-lg">
          O Ecossistema Hot Dogueres nasceu para unir cultura, alimento,
          solidariedade, proteção animal e participação da comunidade.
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

  const kgAlimentosTermometro =
    ALIMENTOS_ARRECADADOS_ATUAL_KG + ingressosVendidos;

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
      const quantidadeAtual = estadoAtual[id] ?? 1;
      const novaQuantidade = Math.max(1, quantidadeAtual + valor);

      return { ...estadoAtual, [id]: novaQuantidade };
    });
  }

  function alterarQuantidadeRacao(id: string, valor: number) {
    setQuantidadesRacao((estadoAtual) => {
      const quantidadeAtual = estadoAtual[id] ?? 1;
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
    </main>
  );
}
