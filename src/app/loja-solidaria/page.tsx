"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import SetasNavegacao from "@/components/SetasNavegacao";
import SecaoIngressosHistoricosLojaSolidaria from "@/components/SecaoIngressosHistoricosLojaSolidaria";

const CHECKOUT_ALIMENTO_URL = "/checkout/alimentos";
const CHECKOUT_RACAO_URL = "/checkout/racao";
const CHECKOUT_CAMISAS_URL = "/checkout/camisas";
const CHECKOUT_LIVROS_URL = "/checkout/livros";

const PRECO_LIVRO_BOX_NAO_MEMBRO = 149.9;
const PRECO_LIVRO_BOX_PROMOCIONAL = 139.9;
const PRECO_LIVRO_BOX_MEMBRO = 130.9;
const PRECO_LIVRO_COMUM_NAO_MEMBRO = 99.9;
const PRECO_LIVRO_COMUM_MEMBRO = 80.9;

const PRECO_CAMISA_EVENTO_NAO_MEMBRO = 69.9;
const PRECO_CAMISA_EVENTO_MEMBRO = 60.9;
const PRECO_KIT_ESPORTIVO_NAO_MEMBRO = 119.9;
const PRECO_KIT_ESPORTIVO_MEMBRO = 99.9;
const PRECO_CAMISA_JORNADA_NAO_MEMBRO = 99.9;
const PRECO_CAMISA_JORNADA_MEMBRO = 89.9;
const PRECO_CAMISA_GAMER_NAO_MEMBRO = 99.9;
const PRECO_CAMISA_GAMER_MEMBRO = 89.9;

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

type ProdutoImagem = {
  titulo: string;
  imagem: string;
  valorNaoMembro: number;
  valorMembro: number;
};

type LivroPreVenda = {
  id: string;
  numero: number;
  titulo: string;
  imagem: string;
  inicio: Date;
  fechamento: Date;
  entrega: Date;
  valorNaoMembro: number;
  valorMembro: number;
  valorPromocional?: number;
};

type DadosZoomProduto = {
  titulo: string;
  imagem: string;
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

const CORES_KIT = {
  red: {
    valor: "text-red-600",
    botaoMenos: "text-red-600 hover:bg-red-100",
    botaoMais: "bg-red-600 hover:bg-red-700",
    comprar: "bg-red-600 hover:bg-red-700",
  },
  blue: {
    valor: "text-blue-600",
    botaoMenos: "text-blue-600 hover:bg-blue-100",
    botaoMais: "bg-blue-600 hover:bg-blue-700",
    comprar: "bg-blue-600 hover:bg-blue-700",
  },
} as const;

const CAMISAS_EVENTOS_OFICIAIS: ProdutoImagem[] = Array.from(
  { length: 3 },
  (_, index) => ({
    titulo: `Camisa Evento Oficial ${String(index + 1).padStart(2, "0")}`,
    imagem: `/loja-solidaria/camisas/eventos-oficiais-${String(index + 1).padStart(2, "0")}.png`,
    valorNaoMembro: PRECO_CAMISA_EVENTO_NAO_MEMBRO,
    valorMembro: PRECO_CAMISA_EVENTO_MEMBRO,
  }),
);

const CAMISAS_ESPORTIVAS: ProdutoImagem[] = Array.from(
  { length: 2 },
  (_, index) => ({
    titulo: `Camisa Evento Esportivo ${String(index + 1).padStart(2, "0")}`,
    imagem: `/loja-solidaria/camisas/esportiva-${String(index + 1).padStart(2, "0")}.png`,
    valorNaoMembro: PRECO_KIT_ESPORTIVO_NAO_MEMBRO,
    valorMembro: PRECO_KIT_ESPORTIVO_MEMBRO,
  }),
);

const CAMISAS_GAMER: ProdutoImagem[] = Array.from({ length: 8 }, (_, index) => ({
  titulo: `Camisa Gamer ${String(index + 1).padStart(2, "0")}`,
  imagem: `/loja-solidaria/camisas/gamer-${String(index + 1).padStart(2, "0")}.png`,
  valorNaoMembro: PRECO_CAMISA_GAMER_NAO_MEMBRO,
  valorMembro: PRECO_CAMISA_GAMER_MEMBRO,
}));

const CAMISAS_INFANTIS_JORNADA: ProdutoImagem[] = Array.from(
  { length: 8 },
  (_, index) => ({
    titulo: `Camisa Infantil A Jornada Hot Dogueres ${String(index + 1).padStart(2, "0")}`,
    imagem: `/loja-solidaria/camisas/jornada-infantil-${String(index + 1).padStart(2, "0")}.png`,
    valorNaoMembro: PRECO_CAMISA_JORNADA_NAO_MEMBRO,
    valorMembro: PRECO_CAMISA_JORNADA_MEMBRO,
  }),
);

const TAMANHOS_CAMISA = ["PP", "P", "M", "G", "GG", "XG", "G1", "G2"];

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

function formatarMoeda(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function formatarData(data: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(data);
}

function criarData(ano: number, mes: number, dia: number, fimDoDia = false) {
  return new Date(
    Date.UTC(
      ano,
      mes - 1,
      dia,
      fimDoDia ? 23 : 0,
      fimDoDia ? 59 : 0,
      fimDoDia ? 59 : 0,
    ),
  );
}

function dataCalendarioUTC(data: Date) {
  return data.toISOString().slice(0, 10);
}

function dataAtualEmSergipe(data: Date) {
  const partes = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "America/Fortaleza",
  }).formatToParts(data);

  const ano = partes.find((parte) => parte.type === "year")?.value;
  const mes = partes.find((parte) => parte.type === "month")?.value;
  const dia = partes.find((parte) => parte.type === "day")?.value;

  return `${ano}-${mes}-${dia}`;
}

function gerarLivrosPreVenda({
  quantidade,
  prefixoTitulo,
  pasta,
  baseAno = 2026,
  baseMes = 7,
}: {
  quantidade: number;
  prefixoTitulo: string;
  pasta: string;
  baseAno?: number;
  baseMes?: number;
}) {
  return Array.from({ length: quantidade }, (_, index) => {
    const numero = index + 1;
    const mesInicio = baseMes + index;
    const primeiroLivro = numero === 1;

    return {
      id: `${pasta}-${String(numero).padStart(2, "0")}`,
      numero,
      titulo: `${prefixoTitulo} ${String(numero).padStart(2, "0")}`,
      imagem: `/loja-solidaria/livros/${pasta}-${String(numero).padStart(2, "0")}.png`,
      inicio: criarData(baseAno, mesInicio, 10),
      fechamento: criarData(baseAno, mesInicio + 1, 20, true),
      entrega: criarData(baseAno, mesInicio + 2, 12),
      valorNaoMembro: primeiroLivro
        ? PRECO_LIVRO_BOX_NAO_MEMBRO
        : PRECO_LIVRO_COMUM_NAO_MEMBRO,
      valorMembro: primeiroLivro
        ? PRECO_LIVRO_BOX_MEMBRO
        : PRECO_LIVRO_COMUM_MEMBRO,
      valorPromocional: primeiroLivro
        ? PRECO_LIVRO_BOX_PROMOCIONAL
        : undefined,
    };
  });
}

function statusPreVenda(livro: LivroPreVenda, hoje: Date | null) {
  if (!hoje) {
    return "futura";
  }

  const hojeCalendario = dataAtualEmSergipe(hoje);

  if (hojeCalendario < dataCalendarioUTC(livro.inicio)) {
    return "futura";
  }

  if (hojeCalendario > dataCalendarioUTC(livro.fechamento)) {
    return "encerrada";
  }

  return "ativa";
}

function livroLiberadoParaCompra(livro: LivroPreVenda, hoje: Date | null) {
  if (!hoje) {
    return false;
  }

  return dataAtualEmSergipe(hoje) >= dataCalendarioUTC(livro.inicio);
}

function montarLinkCompraLivroLoja({
  livro,
  valor,
  tipoPreco,
}: {
  livro: LivroPreVenda;
  valor: number;
  tipoPreco: "promocional" | "membro" | "nao-membro";
}) {
  const parametros = new URLSearchParams({
    produto: livro.id,
    titulo: livro.titulo,
    valor: String(valor),
    tipo: "livro-pre-venda",
    tipoPreco,
    livro: String(livro.numero),
    entrega: formatarData(livro.entrega),
  });

  return `${CHECKOUT_LIVROS_URL}?${parametros.toString()}`;
}

function montarLinkCompraCamisaLoja({
  produto,
  tamanho,
  cep,
  valor,
  tipoPreco,
}: {
  produto: ProdutoImagem;
  tamanho: string;
  cep: string;
  valor: number;
  tipoPreco: "membro" | "nao-membro";
}) {
  const parametros = new URLSearchParams({
    produto: produto.titulo,
    tamanho,
    cep,
    valor: String(valor),
    tipo: "camisa",
    tipoPreco,
  });

  return `${CHECKOUT_CAMISAS_URL}?${parametros.toString()}`;
}

function ImagemProduto({
  src,
  alt,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  className: string;
}) {
  const [imagemIndisponivel, setImagemIndisponivel] = useState(false);

  if (imagemIndisponivel) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#fff7e8] p-6 text-center text-gray-600">
        <span className="text-5xl" aria-hidden="true">
          🖼️
        </span>
        <span className="text-sm font-bold">Imagem em preparação</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      unoptimized
      onError={() => setImagemIndisponivel(true)}
    />
  );
}

function ModalZoomProduto({
  produto,
  onClose,
}: {
  produto: DadosZoomProduto;
  onClose: () => void;
}) {
  const [imagemIndisponivel, setImagemIndisponivel] = useState(false);

  useEffect(() => {
    function fecharComEscape(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", fecharComEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", fecharComEscape);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Imagem ampliada: ${produto.titulo}`}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-gray-200 px-5 py-4">
          <h2 className="text-lg font-black text-gray-950 sm:text-2xl">
            {produto.titulo}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar imagem ampliada"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-950 text-2xl font-black text-white transition hover:bg-red-700"
          >
            ×
          </button>
        </div>

        <div className="relative min-h-[50vh] flex-1 bg-[#fff7e8]">
          {imagemIndisponivel ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center text-gray-700">
              <span className="text-6xl" aria-hidden="true">
                🖼️
              </span>
              <p className="text-lg font-black">Imagem em preparação</p>
              <p className="max-w-md text-sm">
                A ampliação estará disponível assim que a imagem deste produto
                for adicionada.
              </p>
            </div>
          ) : (
            <Image
              src={produto.imagem}
              alt={produto.titulo}
              fill
              sizes="100vw"
              className="object-contain p-3 sm:p-6"
              unoptimized
              onError={() => setImagemIndisponivel(true)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function CardKitComQuantidade({
  kit,
  quantidade,
  onAlterarQuantidade,
  destaque = "red",
  onZoom,
}: {
  kit: KitSolidario;
  quantidade: number;
  onAlterarQuantidade: (id: string, valor: number) => void;
  destaque?: "red" | "blue";
  onZoom: (produto: DadosZoomProduto) => void;
}) {
  const quantidadeAtual = Math.max(1, quantidade || 1);
  const totalValor = quantidadeAtual * kit.valorNumero;
  const totalKg = quantidadeAtual * kit.pesoKg;
  const cores = CORES_KIT[destaque];

  return (
    <article className="flex h-full flex-col rounded-3xl border-2 border-red-100 bg-white p-4 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
      <button
        type="button"
        onClick={() => onZoom({ imagem: kit.imagem, titulo: kit.titulo })}
        aria-label={`Ampliar imagem de ${kit.titulo}`}
        className="group relative h-[340px] w-full overflow-hidden rounded-2xl bg-[#fff7e8] text-left sm:h-[380px]"
      >
        <ImagemProduto
          src={kit.imagem}
          alt={kit.titulo}
          sizes="(max-width: 768px) 100vw, 420px"
          className="object-contain p-2 transition duration-300 group-hover:scale-105"
        />
        <span className="absolute bottom-3 right-3 rounded-full bg-gray-950/90 px-4 py-2 text-xs font-black text-white shadow">
          ⌕ Ampliar
        </span>
      </button>

      <h3 className="mt-4 text-center text-xl font-black text-red-700">
        {kit.titulo}
      </h3>

      <p className="mt-2 text-center text-sm font-semibold leading-relaxed text-gray-700">
        {kit.descricao}
      </p>

      <div className="mt-4 rounded-2xl bg-[#fff7e8] p-4 text-center">
        <p className="text-xs font-black uppercase text-gray-600">Valor do kit</p>
        <p className={`mt-1 text-2xl font-black ${cores.valor}`}>{kit.valor}</p>
        <p className="mt-1 text-sm font-bold text-gray-700">{kit.quantidade}</p>
      </div>

      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => onAlterarQuantidade(kit.id, -1)}
          aria-label={`Diminuir quantidade de ${kit.titulo}`}
          className={`flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-xl font-black shadow-md transition ${cores.botaoMenos}`}
        >
          -
        </button>

        <span className="min-w-10 text-center text-2xl font-black text-gray-950">
          {quantidadeAtual}
        </span>

        <button
          type="button"
          onClick={() => onAlterarQuantidade(kit.id, 1)}
          aria-label={`Aumentar quantidade de ${kit.titulo}`}
          className={`flex h-11 w-11 items-center justify-center rounded-full text-xl font-black text-white shadow-md transition ${cores.botaoMais}`}
        >
          +
        </button>
      </div>

      <div className="mt-4 rounded-2xl bg-gray-50 p-4 text-center">
        <p className="text-xs font-black uppercase text-gray-600">
          Total selecionado
        </p>
        <p className="mt-1 text-lg font-black text-gray-950">
          {formatarMoeda(totalValor)}
        </p>
        <p className="mt-1 text-sm font-bold text-green-700">{totalKg} kg</p>
      </div>

      <Link
        href={montarLinkCheckout({
          href: kit.href,
          kit: kit.id,
          titulo: kit.titulo,
          quantidade: quantidadeAtual,
          valor: totalValor,
          kg: totalKg,
        })}
        className={`mt-5 flex w-full justify-center rounded-full px-5 py-3 text-center text-sm font-black text-white shadow-md transition ${cores.comprar}`}
      >
        Comprar agora
      </Link>
    </article>
  );
}

function CardCamisa({
  produto,
  observacao,
  destaque = "red",
  onZoom,
}: {
  produto: ProdutoImagem;
  observacao?: string;
  destaque?: "red" | "yellow" | "green";
  onZoom: (produto: DadosZoomProduto) => void;
}) {
  const [tamanhoSelecionado, setTamanhoSelecionado] = useState("");
  const [cep, setCep] = useState("");
  const [freteCalculado, setFreteCalculado] = useState<{
    titulo: string;
    valor: string;
    prazo: string;
  } | null>(null);

  const corBotao =
    destaque === "yellow"
      ? "bg-yellow-400 text-gray-950 hover:bg-yellow-500"
      : destaque === "green"
        ? "bg-green-600 text-white hover:bg-green-700"
        : "bg-red-600 text-white hover:bg-red-700";

  function calcularFrete() {
    const cepLimpo = cep.replace(/\D/g, "");

    if (cepLimpo.length !== 8) {
      alert("Digite um CEP válido com 8 números.");
      return;
    }

    if (cepLimpo.startsWith("49")) {
      setFreteCalculado({
        titulo: "Entrega local / Sergipe",
        valor: "R$ 12,00",
        prazo: "até 5 dias úteis após a produção",
      });
      return;
    }

    setFreteCalculado({
      titulo: "Envio nacional estimado",
      valor: "A calcular no checkout",
      prazo: "prazo conforme Correios, transportadora ou Mercado Livre",
    });
  }

  return (
    <article className="flex h-full flex-col rounded-3xl border-2 border-red-100 bg-white p-4 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative">
        <button
          type="button"
          onClick={() => onZoom({ imagem: produto.imagem, titulo: produto.titulo })}
          aria-label={`Ampliar imagem de ${produto.titulo}`}
          className="group relative block h-[340px] w-full overflow-hidden rounded-2xl bg-[#fff7e8] text-left sm:h-[400px]"
        >
          <ImagemProduto
            src={produto.imagem}
            alt={produto.titulo}
            sizes="(max-width: 768px) 100vw, 420px"
            className="object-contain p-2 transition duration-300 group-hover:scale-105"
          />
          <span className="absolute bottom-3 right-3 rounded-full bg-gray-950/90 px-4 py-2 text-xs font-black text-white shadow">
            ⌕ Ampliar
          </span>
        </button>
        <div className="pointer-events-none absolute left-3 top-3 rounded-full bg-yellow-400 px-4 py-2 text-xs font-black text-gray-950 shadow">
          Pré-venda
        </div>
      </div>

      <div className="flex flex-1 flex-col">
        <h3 className="mt-4 text-center text-xl font-black text-red-700">
          {produto.titulo}
        </h3>

        {observacao && (
          <p className="mt-2 text-center text-sm font-semibold leading-relaxed text-gray-700">
            {observacao}
          </p>
        )}

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="flex min-h-[96px] flex-col items-center justify-center rounded-2xl bg-white px-3 py-4 text-center shadow-sm ring-1 ring-red-100">
            <p className="text-xs font-black uppercase tracking-wide text-red-700">
              Não membro
            </p>
            <p className="mt-2 text-xl font-black text-gray-950">
              {formatarMoeda(produto.valorNaoMembro)}
            </p>
          </div>

          <div className="flex min-h-[96px] flex-col items-center justify-center rounded-2xl bg-green-50 px-3 py-4 text-center shadow-sm ring-1 ring-green-100">
            <p className="text-xs font-black uppercase tracking-wide text-green-800">
              Membro
            </p>
            <p className="mt-2 text-xl font-black text-green-800">
              {formatarMoeda(produto.valorMembro)}
            </p>
          </div>
        </div>

        <div className="mt-5">
          <p className="mb-3 text-sm font-black text-gray-800">
            Escolha o tamanho:
          </p>
          <div className="flex flex-wrap gap-2">
            {TAMANHOS_CAMISA.map((tamanho) => (
              <button
                key={tamanho}
                type="button"
                onClick={() => setTamanhoSelecionado(tamanho)}
                aria-pressed={tamanhoSelecionado === tamanho}
                className={`rounded-full px-4 py-2 text-sm font-black transition ${
                  tamanhoSelecionado === tamanho
                    ? "bg-red-600 text-white"
                    : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                }`}
              >
                {tamanho}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 rounded-2xl bg-[#fff7e8] p-4">
          <p className="text-sm font-black text-gray-800">Calcular frete:</p>
          <div className="mt-3 flex gap-2">
            <input
              value={cep}
              onChange={(event) => setCep(event.target.value)}
              inputMode="numeric"
              placeholder="Digite seu CEP"
              aria-label={`CEP para calcular o frete de ${produto.titulo}`}
              className="min-w-0 flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm font-bold text-gray-950 outline-none focus:border-red-500"
            />
            <button
              type="button"
              onClick={calcularFrete}
              className="rounded-full bg-gray-950 px-4 py-2 text-sm font-black text-white transition hover:bg-gray-800"
            >
              Frete
            </button>
          </div>

          {freteCalculado && (
            <div className="mt-3 rounded-xl bg-white p-3 text-sm font-bold text-gray-800">
              <p>{freteCalculado.titulo}</p>
              <p>Valor: {freteCalculado.valor}</p>
              <p>Prazo: {freteCalculado.prazo}</p>
            </div>
          )}
        </div>

        <div className="mt-5 rounded-2xl bg-green-100 p-4 text-sm font-bold text-green-900">
          Após o pagamento, você receberá a confirmação do pedido e a previsão
          de entrega da camisa.
        </div>

        {tamanhoSelecionado ? (
          <div className="mt-5 grid gap-3">
            <Link
              href={montarLinkCompraCamisaLoja({
                produto,
                tamanho: tamanhoSelecionado,
                cep,
                valor: produto.valorNaoMembro,
                tipoPreco: "nao-membro",
              })}
              className={`rounded-full px-5 py-3 text-center text-sm font-black shadow-md transition ${corBotao}`}
            >
              Comprar como não membro
            </Link>
            <Link
              href={montarLinkCompraCamisaLoja({
                produto,
                tamanho: tamanhoSelecionado,
                cep,
                valor: produto.valorMembro,
                tipoPreco: "membro",
              })}
              className="rounded-full bg-green-700 px-5 py-3 text-center text-sm font-black text-white shadow-md transition hover:bg-green-800"
            >
              Comprar como membro
            </Link>
          </div>
        ) : (
          <button
            type="button"
            disabled
            className="mt-5 cursor-not-allowed rounded-full bg-gray-300 px-5 py-3 text-center text-sm font-black text-gray-700"
          >
            Escolha um tamanho
          </button>
        )}
      </div>
    </article>
  );
}

function GradeCamisas({
  produtos,
  observacao,
  destaque = "red",
  onZoom,
}: {
  produtos: ProdutoImagem[];
  observacao?: string;
  destaque?: "red" | "yellow" | "green";
  onZoom: (produto: DadosZoomProduto) => void;
}) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
      {produtos.map((produto) => (
        <CardCamisa
          key={produto.imagem}
          produto={produto}
          observacao={observacao}
          destaque={destaque}
          onZoom={onZoom}
        />
      ))}
    </div>
  );
}

function CardLivro({
  livro,
  hoje,
  onZoom,
}: {
  livro: LivroPreVenda;
  hoje: Date | null;
  onZoom: (produto: DadosZoomProduto) => void;
}) {
  const status = statusPreVenda(livro, hoje);
  const compraLiberada = livroLiberadoParaCompra(livro, hoje);

  const statusTexto =
    status === "ativa"
      ? "Pré-venda aberta"
      : status === "futura"
        ? "Pré-venda programada"
        : "Pedido sob encomenda";

  const statusClasse =
    status === "ativa"
      ? "bg-green-100 text-green-900"
      : status === "futura"
        ? "bg-yellow-100 text-yellow-900"
        : "bg-gray-200 text-gray-800";

  return (
    <article className="flex h-full flex-col rounded-3xl border-2 border-red-100 bg-white p-4 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
      <button
        type="button"
        onClick={() => onZoom({ imagem: livro.imagem, titulo: livro.titulo })}
        aria-label={`Ampliar imagem de ${livro.titulo}`}
        className="group relative h-[360px] w-full overflow-hidden rounded-2xl bg-[#fff7e8] text-left sm:h-[420px]"
      >
        <ImagemProduto
          src={livro.imagem}
          alt={livro.titulo}
          sizes="(max-width: 768px) 100vw, 440px"
          className="object-contain p-2 transition duration-300 group-hover:scale-105"
        />
        <span className="absolute bottom-3 right-3 rounded-full bg-gray-950/90 px-4 py-2 text-xs font-black text-white shadow">
          ⌕ Ampliar
        </span>
      </button>

      <div
        className={`mx-auto mt-4 w-fit rounded-full px-4 py-2 text-xs font-black ${statusClasse}`}
      >
        {statusTexto}
      </div>

      <h3 className="mt-3 text-center text-xl font-black text-red-800">
        {livro.titulo}
      </h3>

      <div className="mt-4 space-y-2 rounded-2xl bg-[#fff7e8] p-4 text-sm font-semibold text-gray-900">
        <p>
          <span className="font-black text-red-800">Abre:</span>{" "}
          {formatarData(livro.inicio)}
        </p>
        <p>
          <span className="font-black text-red-800">Fecha:</span>{" "}
          {formatarData(livro.fechamento)}
        </p>
        <p>
          <span className="font-black text-red-800">Entrega:</span>{" "}
          {formatarData(livro.entrega)}
        </p>
      </div>

      <p className="mt-3 text-center text-sm font-semibold leading-relaxed text-gray-700">
        Produto em pré-venda. Livros não incluem doação de alimentos, pois o
        custo de produção é alto e o lucro é mínimo.
      </p>

      <div className="mt-4 grid gap-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex min-h-[96px] flex-col items-center justify-center rounded-2xl bg-white px-3 py-4 text-center shadow-sm ring-1 ring-red-100">
            <p className="text-xs font-black uppercase tracking-wide text-red-700">
              Não membro
            </p>
            <p className="mt-2 text-xl font-black text-gray-950">
              {formatarMoeda(livro.valorNaoMembro)}
            </p>
          </div>

          <div className="flex min-h-[96px] flex-col items-center justify-center rounded-2xl bg-green-50 px-3 py-4 text-center shadow-sm ring-1 ring-green-100">
            <p className="text-xs font-black uppercase tracking-wide text-green-800">
              Membro
            </p>
            <p className="mt-2 text-xl font-black text-green-800">
              {formatarMoeda(livro.valorMembro)}
            </p>
          </div>
        </div>

        {livro.valorPromocional !== undefined && (
          <div className="flex min-h-[102px] flex-col items-center justify-center rounded-2xl bg-yellow-400 px-3 py-4 text-center shadow-sm">
            <p className="text-xs font-black uppercase tracking-wide text-gray-950">
              Valor promocional
            </p>
            <p className="mt-2 text-2xl font-black text-gray-950">
              {formatarMoeda(livro.valorPromocional)}
            </p>
          </div>
        )}

        {compraLiberada ? (
          <div className="grid gap-3">
            {livro.valorPromocional !== undefined && (
              <Link
                href={montarLinkCompraLivroLoja({
                  livro,
                  valor: livro.valorPromocional,
                  tipoPreco: "promocional",
                })}
                className="block w-full rounded-full bg-yellow-400 px-5 py-3 text-center text-sm font-black text-gray-950 shadow-md transition hover:bg-yellow-500"
              >
                Comprar promocional
              </Link>
            )}
            <Link
              href={montarLinkCompraLivroLoja({
                livro,
                valor: livro.valorNaoMembro,
                tipoPreco: "nao-membro",
              })}
              className="block w-full rounded-full bg-red-600 px-5 py-3 text-center text-sm font-black text-white shadow-md transition hover:bg-red-700"
            >
              Comprar como não membro
            </Link>
            <Link
              href={montarLinkCompraLivroLoja({
                livro,
                valor: livro.valorMembro,
                tipoPreco: "membro",
              })}
              className="block w-full rounded-full bg-green-700 px-5 py-3 text-center text-sm font-black text-white shadow-md transition hover:bg-green-800"
            >
              Comprar como membro
            </Link>
          </div>
        ) : (
          <button
            type="button"
            disabled
            className="block w-full cursor-not-allowed rounded-full bg-gray-300 px-5 py-3 text-center text-sm font-black text-gray-700"
          >
            {hoje
              ? `Compra bloqueada até ${formatarData(livro.inicio)}`
              : "Verificando período da pré-venda..."}
          </button>
        )}
      </div>
    </article>
  );
}

function SecaoLivros({
  titulo,
  descricao,
  livros,
  hoje,
  onZoom,
}: {
  titulo: string;
  descricao: string;
  livros: LivroPreVenda[];
  hoje: Date | null;
  onZoom: (produto: DadosZoomProduto) => void;
}) {
  return (
    <div className="mt-12">
      <div className="mb-8 text-center">
        <h3 className="text-2xl font-black text-red-800 md:text-4xl">
          {titulo}
        </h3>
        <p className="mx-auto mt-3 max-w-3xl text-base font-medium leading-relaxed text-gray-800 md:text-lg">
          {descricao}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
        {livros.map((livro) => (
          <CardLivro key={livro.id} livro={livro} hoje={hoje} onZoom={onZoom} />
        ))}
      </div>
    </div>
  );
}

function FormularioProjetoEspecial() {
  const [nome, setNome] = useState("");
  const [contato, setContato] = useState("");
  const [mensagem, setMensagem] = useState("");

  function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const assunto = encodeURIComponent(
      "Interesse em Projeto Especial Hot Dogueres",
    );
    const corpo = encodeURIComponent(
      `Nome: ${nome}\nContato: ${contato}\n\nMensagem:\n${mensagem}`,
    );

    window.location.href = `mailto:contato@hotdogueres.com.br?subject=${assunto}&body=${corpo}`;
  }

  return (
    <form
      onSubmit={enviar}
      className="mx-auto mt-8 max-w-2xl space-y-4 rounded-2xl border border-red-100 bg-[#fff7e8] p-5 text-left shadow-sm sm:p-7"
    >
      <label className="block">
        <span className="mb-2 block text-sm font-black text-gray-900">
          Seu nome
        </span>
        <input
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          placeholder="Digite seu nome"
          required
          className="w-full rounded-xl border-2 border-gray-300 bg-white px-5 py-4 text-base font-semibold text-gray-950 outline-none placeholder:text-gray-600 focus:border-red-700"
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-black text-gray-900">
          E-mail ou telefone
        </span>
        <input
          value={contato}
          onChange={(event) => setContato(event.target.value)}
          placeholder="Como podemos falar com você?"
          required
          className="w-full rounded-xl border-2 border-gray-300 bg-white px-5 py-4 text-base font-semibold text-gray-950 outline-none placeholder:text-gray-600 focus:border-red-700"
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-black text-gray-900">
          Conte um pouco sobre o projeto ou instituição
        </span>
        <textarea
          value={mensagem}
          onChange={(event) => setMensagem(event.target.value)}
          placeholder="Descreva o projeto, a instituição ou a ação que você gostaria de apoiar."
          required
          rows={5}
          className="w-full rounded-xl border-2 border-gray-300 bg-white px-5 py-4 text-base font-semibold text-gray-950 outline-none placeholder:text-gray-600 focus:border-red-700"
        />
      </label>

      <button
        type="submit"
        className="w-full rounded-full bg-red-700 px-6 py-4 text-base font-black text-white shadow-md transition hover:bg-red-800"
      >
        Enviar interesse
      </button>
    </form>
  );
}

function CardCartoonLojaSolidaria() {
  const categorias = [
    {
      emoji: "🎟️",
      titulo: "Ingressos",
      detalhe: "Peças colecionáveis",
      href: "#ingressos-historicos",
      cor: "from-[#FFF0E8] to-white",
      detalheCor: "text-red-700",
    },
    {
      emoji: "📚",
      titulo: "Livros",
      detalhe: "Histórias para descobrir",
      href: "#livros",
      cor: "from-[#FFF7D9] to-white",
      detalheCor: "text-amber-800",
    },
    {
      emoji: "👕",
      titulo: "Camisas",
      detalhe: "Modelos especiais",
      href: "#camisas",
      cor: "from-[#EAF5EC] to-white",
      detalheCor: "text-green-800",
    },
    {
      emoji: "🥫",
      titulo: "Kits",
      detalhe: "Apoio que chega a quem precisa",
      href: "#kits",
      cor: "from-[#FFF0E5] to-white",
      detalheCor: "text-orange-800",
    },
  ];

  return (
    <section className="relative isolate overflow-hidden px-4 pb-12 pt-8 sm:px-6 md:pb-16 md:pt-12">
      <div className="pointer-events-none absolute -left-24 top-0 -z-10 h-72 w-72 rounded-full bg-red-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-12 -z-10 h-80 w-80 rounded-full bg-yellow-200/50 blur-3xl" />

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#FFF9EF] via-white to-[#FFF1E9] p-6 shadow-[0_18px_55px_rgba(75,45,30,0.08)] ring-1 ring-[#E9DDC9]/70 md:p-10 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-12">
          <div className="py-2 text-center md:px-3 lg:text-left">
            <span className="inline-flex rounded-full bg-white/85 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-red-800 shadow-sm ring-1 ring-red-100">
              Universo Hot Dogueres
            </span>

            <h1 className="mt-5 text-4xl font-black leading-[1.08] tracking-tight text-gray-950 sm:text-5xl md:text-6xl">
              Loja Solidária <span className="text-red-700">Hot Dogueres</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-relaxed text-gray-700 md:text-lg lg:mx-0">
              Encontre livros, ingressos colecionáveis, camisas e kits
              solidários. Cada produto faz parte do universo Hot Dogueres ou
              apoia nossas ações.
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <a
                href="#ingressos-historicos"
                className="inline-flex items-center justify-center rounded-full bg-red-700 px-6 py-3.5 text-sm font-black text-white shadow-md transition hover:-translate-y-0.5 hover:bg-red-800 focus:outline-none focus:ring-4 focus:ring-red-200"
              >
                Explorar produtos
              </a>
              <a
                href="#kits"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-black text-gray-900 shadow-sm ring-1 ring-[#E9DDC9] transition hover:-translate-y-0.5 hover:bg-[#FFF8EC] focus:outline-none focus:ring-4 focus:ring-yellow-200"
              >
                Conhecer os kits solidários
              </a>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-2.5 lg:justify-start">
              {[
                ["🎟️", "Colecionáveis"],
                ["📦", "Pré-venda"],
                ["🤝", "Impacto social"],
              ].map(([emoji, texto]) => (
                <span
                  key={texto}
                  className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-2 text-xs font-bold text-gray-700 shadow-sm ring-1 ring-black/5"
                >
                  <span aria-hidden="true">{emoji}</span>
                  {texto}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-yellow-200/45 via-transparent to-red-200/40 blur-2xl" />
            <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
              {categorias.map((categoria) => (
                <a
                  key={categoria.titulo}
                  href={categoria.href}
                  className={`group flex min-h-36 flex-col justify-between rounded-3xl bg-gradient-to-br ${categoria.cor} p-4 shadow-[0_10px_28px_rgba(45,42,38,0.07)] ring-1 ring-white/90 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:min-h-44 sm:p-5`}
                >
                  <span
                    className="text-4xl transition duration-300 group-hover:scale-110 sm:text-5xl"
                    aria-hidden="true"
                  >
                    {categoria.emoji}
                  </span>
                  <span>
                    <span className="block text-base font-black text-gray-950 sm:text-lg">
                      {categoria.titulo}
                    </span>
                    <span
                      className={`mt-1 block text-xs font-semibold leading-relaxed ${categoria.detalheCor}`}
                    >
                      {categoria.detalhe}
                    </span>
                  </span>
                </a>
              ))}
            </div>

            <p className="mt-4 text-center text-xs font-semibold text-gray-500">
              Cada compra ajuda a manter viva essa rede de histórias e
              solidariedade.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function LojaSolidariaPage() {
  const [hoje, setHoje] = useState<Date | null>(null);
  const [quantidadesAlimentos, setQuantidadesAlimentos] = useState<
    Record<string, number>
  >({});
  const [quantidadesRacao, setQuantidadesRacao] = useState<
    Record<string, number>
  >({});
  const [produtoAmpliado, setProdutoAmpliado] =
    useState<DadosZoomProduto | null>(null);

  useEffect(() => {
    setHoje(new Date());
  }, []);

  function alterarQuantidadeAlimento(id: string, valor: number) {
    setQuantidadesAlimentos((estado) => ({
      ...estado,
      [id]: Math.max(1, (estado[id] || 1) + valor),
    }));
  }

  function alterarQuantidadeRacao(id: string, valor: number) {
    setQuantidadesRacao((estado) => ({
      ...estado,
      [id]: Math.max(1, (estado[id] || 1) + valor),
    }));
  }

  function ampliarIngresso(event: React.MouseEvent<HTMLDivElement>) {
    const alvo = event.target;

    if (!(alvo instanceof HTMLElement)) {
      return;
    }

    const imagem =
      alvo instanceof HTMLImageElement
        ? alvo
        : alvo
            .closest("button[aria-label*='Ampliar'], a")
            ?.querySelector("img");

    if (!imagem || !imagem.alt) {
      return;
    }

    setProdutoAmpliado({
      imagem: imagem.currentSrc || imagem.src,
      titulo: imagem.alt,
    });
  }

  const livrosInfantis = useMemo(
    () =>
      gerarLivrosPreVenda({
        quantidade: 18,
        prefixoTitulo: "Livro Infantil",
        pasta: "infantil",
        baseAno: 2026,
        baseMes: 11,
      }),
    [],
  );

  const livrosInfantojuvenis = useMemo(
    () =>
      gerarLivrosPreVenda({
        quantidade: 15,
        prefixoTitulo: "Livro Infantojuvenil",
        pasta: "infantojuvenil",
        baseAno: 2026,
        baseMes: 11,
      }),
    [],
  );

  return (
    <>
      <SetasNavegacao
        anterior="/area-do-colecionador"
        proxima="/impacto-social"
        labelAnterior="Voltar para Área do Colecionador"
        labelProxima="Ir para Impacto Social"
      />

      <main className="min-h-screen bg-[#fff7e8] text-gray-950">
        <Link
          href="/"
          className="fixed left-4 top-1/2 z-50 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl font-black text-red-800 shadow-lg ring-1 ring-red-100 transition hover:scale-105 hover:bg-red-50"
          aria-label="Voltar para a página inicial"
          title="Voltar para a página inicial"
        >
          ←
        </Link>

        <CardCartoonLojaSolidaria />

        <section className="mx-auto flex max-w-6xl flex-col items-center px-4 py-16 text-center">
          <span className="mb-4 rounded-full bg-green-100 px-5 py-2 text-sm font-bold text-green-800">
            Loja Solidária Hot Dogueres
          </span>

          <h1 className="max-w-4xl text-4xl font-black leading-tight text-red-800 md:text-6xl">
            Loja Solidária Completa
          </h1>

          <p className="mt-6 max-w-3xl text-lg font-medium leading-relaxed text-gray-900 md:text-xl">
            Aqui você encontra ingressos colecionáveis, livros, camisas, kits de
            alimentação, kits de ração e produtos especiais do universo Hot
            Dogueres.
          </p>

          <p className="mt-3 max-w-3xl text-base font-semibold leading-relaxed text-gray-800 md:text-lg">
            Livros e camisas trabalham com pré-venda. Os kits solidários possuem
            impacto direto nas ações sociais.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#ingressos-historicos"
              className="rounded-full bg-red-700 px-7 py-3 text-sm font-black text-white shadow-md transition hover:bg-red-800"
            >
              Ingressos
            </a>
            <a
              href="#livros"
              className="rounded-full bg-yellow-400 px-7 py-3 text-sm font-black text-gray-950 shadow-md transition hover:bg-yellow-500"
            >
              Livros
            </a>
            <a
              href="#camisas"
              className="rounded-full bg-red-700 px-7 py-3 text-sm font-black text-white shadow-md transition hover:bg-red-800"
            >
              Camisas
            </a>
            <a
              href="#kits"
              className="rounded-full bg-green-700 px-7 py-3 text-sm font-black text-white shadow-md transition hover:bg-green-800"
            >
              Kits Solidários
            </a>
          </div>
        </section>

        <div onClick={ampliarIngresso}>
          <SecaoIngressosHistoricosLojaSolidaria />
        </div>

        <section className="bg-white px-4 py-12">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
            <div className="rounded-3xl border-4 border-red-600 bg-[#fff7e8] p-6 text-center shadow-lg">
              <h2 className="text-3xl font-black text-red-800">106 toneladas</h2>
              <p className="mt-2 font-bold text-gray-900">
                Meta de alimentos arrecadados
              </p>
            </div>
            <div className="rounded-3xl border-4 border-yellow-400 bg-[#fff7e8] p-6 text-center shadow-lg">
              <h2 className="text-3xl font-black text-yellow-800">Pré-venda</h2>
              <p className="mt-2 font-bold text-gray-900">
                Livros e camisas vendidos por encomenda
              </p>
            </div>
            <div className="rounded-3xl border-4 border-green-600 bg-[#fff7e8] p-6 text-center shadow-lg">
              <h2 className="text-3xl font-black text-green-800">Kits</h2>
              <p className="mt-2 font-bold text-gray-900">
                Alimentação, ração e ações sociais
              </p>
            </div>
          </div>
        </section>

        <section id="livros" className="bg-white px-4 py-14">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <h2 className="text-3xl font-black text-red-800 md:text-5xl">
                Livros em Pré-venda
              </h2>
              <p className="mx-auto mt-4 max-w-4xl text-lg font-medium leading-relaxed text-gray-900">
                Todas as capas aparecem na loja, mas a compra só fica liberada
                no período correto de pré-venda. O ritmo usado é: abre todo dia
                10, fecha dia 20 do mês seguinte e entrega dia 12 do mês
                posterior ao fechamento.
              </p>
            </div>

            <SecaoLivros
              titulo="Livros Infantis"
              descricao="Primeira temporada com 18 livros infantis do universo Hot Dogueres."
              livros={livrosInfantis}
              hoje={hoje}
              onZoom={setProdutoAmpliado}
            />
            <SecaoLivros
              titulo="Livros Infantojuvenis"
              descricao="Série infantojuvenil planejada com 15 livros, seguindo o mesmo sistema de pré-venda."
              livros={livrosInfantojuvenis}
              hoje={hoje}
              onZoom={setProdutoAmpliado}
            />
          </div>
        </section>

        <section id="camisas" className="mx-auto max-w-7xl px-4 py-14">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-black text-red-800 md:text-5xl">
              Camisas em Pré-venda
            </h2>
            <p className="mx-auto mt-4 max-w-4xl text-lg font-medium leading-relaxed text-gray-900">
              As camisas serão feitas por pré-venda. Elas não incluem doação de
              alimentos, porque o custo de produção é alto e o lucro é mínimo.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-red-100 md:p-8">
            <h3 className="text-center text-2xl font-black text-red-800">
              Camisas dos Eventos Oficiais
            </h3>
            <p className="mx-auto mt-3 max-w-3xl text-center font-medium leading-relaxed text-gray-900">
              Modelos oficiais ligados aos eventos Hot Dogueres.
            </p>
            <div className="mt-8">
              <GradeCamisas
                produtos={CAMISAS_EVENTOS_OFICIAIS}
                observacao="Produto em pré-venda. Não inclui doação de alimentos."
                destaque="yellow"
                onZoom={setProdutoAmpliado}
              />
            </div>
          </div>

          <div className="mt-10 rounded-3xl bg-white p-6 shadow-xl ring-1 ring-red-100 md:p-8">
            <h3 className="text-center text-2xl font-black text-red-800">
              Camisas para Eventos Esportivos
            </h3>
            <p className="mx-auto mt-3 max-w-4xl text-center font-medium leading-relaxed text-gray-900">
              Essas camisas serão criadas de acordo com cada instituição
              ajudada. Exemplo: na Avosos, pode ser feito um concurso de desenho
              entre as crianças, e o desenho vencedor será estampado na camisa.
            </p>
            <div className="mt-8">
              <GradeCamisas
                produtos={CAMISAS_ESPORTIVAS}
                observacao="Modelo especial por instituição. Produção sob projeto."
                destaque="green"
                onZoom={setProdutoAmpliado}
              />
            </div>
          </div>

          <div className="mt-10 rounded-3xl bg-white p-6 shadow-xl ring-1 ring-red-100 md:p-8">
            <h3 className="text-center text-2xl font-black text-red-800">
              Camisas Gamer
            </h3>
            <p className="mx-auto mt-3 max-w-3xl text-center font-medium leading-relaxed text-gray-900">
              Linha gamer Hot Dogueres, com 8 modelos disponíveis para
              pré-venda.
            </p>
            <div className="mt-8">
              <GradeCamisas
                produtos={CAMISAS_GAMER}
                observacao="Produto em pré-venda. Não inclui doação de alimentos."
                destaque="red"
                onZoom={setProdutoAmpliado}
              />
            </div>
          </div>

          <div className="mt-10 rounded-3xl bg-white p-6 shadow-xl ring-1 ring-red-100 md:p-8">
            <h3 className="text-center text-2xl font-black text-red-800">
              Camisas Infantis A Jornada Hot Dogueres
            </h3>
            <p className="mx-auto mt-3 max-w-3xl text-center font-medium leading-relaxed text-gray-900">
              Linha infantil inspirada na Jornada Hot Dogueres, com 8 modelos
              para a criançada.
            </p>
            <div className="mt-8">
              <GradeCamisas
                produtos={CAMISAS_INFANTIS_JORNADA}
                observacao="Produto em pré-venda. Não inclui doação de alimentos."
                destaque="yellow"
                onZoom={setProdutoAmpliado}
              />
            </div>
          </div>
        </section>

        <section id="kits" className="bg-white px-4 py-14">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-black text-red-800 md:text-5xl">
                Kits Solidários
              </h2>
              <p className="mx-auto mt-4 max-w-4xl text-lg font-medium leading-relaxed text-gray-900">
                Os kits são produtos com impacto direto nas ações sociais. Aqui
                entram os kits de alimentação, kits de ração e projetos
                especiais ligados a corridas e instituições.
              </p>
            </div>

            <div className="rounded-3xl border-4 border-green-600 bg-[#fff7e8] p-6 shadow-xl md:p-8">
              <h3 className="text-center text-2xl font-black text-green-800">
                Kits Alimentação
              </h3>
              <p className="mx-auto mt-3 max-w-3xl text-center font-medium leading-relaxed text-gray-900">
                Kits voltados para arrecadação e apoio alimentar nas campanhas
                solidárias Hot Dogueres.
              </p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
                {KITS_ALIMENTOS.map((kit) => (
                  <CardKitComQuantidade
                    key={kit.id}
                    kit={kit}
                    quantidade={quantidadesAlimentos[kit.id] || 1}
                    onAlterarQuantidade={alterarQuantidadeAlimento}
                    destaque="red"
                    onZoom={setProdutoAmpliado}
                  />
                ))}
              </div>
            </div>

            <div className="mt-10 rounded-3xl border-4 border-blue-600 bg-[#fff7e8] p-6 shadow-xl md:p-8">
              <h3 className="text-center text-2xl font-black text-blue-800">
                Kits Ração
              </h3>
              <p className="mx-auto mt-3 max-w-3xl text-center font-medium leading-relaxed text-gray-900">
                Kits voltados para apoio a animais, protetores e campanhas de
                arrecadação de ração.
              </p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
                {KITS_RACAO.map((kit) => (
                  <CardKitComQuantidade
                    key={kit.id}
                    kit={kit}
                    quantidade={quantidadesRacao[kit.id] || 1}
                    onAlterarQuantidade={alterarQuantidadeRacao}
                    destaque="blue"
                    onZoom={setProdutoAmpliado}
                  />
                ))}
              </div>
            </div>

            <div className="mt-10 rounded-3xl border-2 border-red-700 bg-white p-6 shadow-xl md:p-10">
              <div className="mx-auto max-w-4xl text-center">
                <span className="inline-flex rounded-full bg-red-100 px-4 py-2 text-xs font-black uppercase tracking-wide text-red-900">
                  Projetos com impacto
                </span>
                <h3 className="mt-4 text-3xl font-black text-gray-950 md:text-4xl">
                  Kits de Corrida e Projetos Especiais
                </h3>
                <p className="mx-auto mt-4 text-lg font-semibold leading-relaxed text-gray-900">
                  Nos projetos de corrida e ações especiais, o valor arrecadado
                  será dividido da seguinte forma:
                </p>
              </div>

              <div className="mt-8 grid gap-5 md:grid-cols-3">
                <div className="rounded-2xl border-2 border-red-200 bg-[#fff7e8] p-6 text-center shadow-sm">
                  <p className="text-5xl font-black text-red-800">50%</p>
                  <p className="mt-3 text-lg font-black text-gray-950">
                    Para a instituição ajudada
                  </p>
                </div>
                <div className="rounded-2xl border-2 border-red-200 bg-[#fff7e8] p-6 text-center shadow-sm">
                  <p className="text-5xl font-black text-red-800">10%</p>
                  <p className="mt-3 text-lg font-black text-gray-950">
                    Para ajuda humanitária
                  </p>
                </div>
                <div className="rounded-2xl border-2 border-red-200 bg-[#fff7e8] p-6 text-center shadow-sm">
                  <p className="text-5xl font-black text-red-800">40%</p>
                  <p className="mt-3 text-lg font-black text-gray-950">
                    Para confecção dos kits
                  </p>
                </div>
              </div>

              <p className="mx-auto mt-7 max-w-3xl text-center text-base font-semibold leading-relaxed text-gray-900">
                Além disso, quem quiser também poderá doar brinquedos, livros e
                outros itens de apoio às campanhas.
              </p>

              <p className="mx-auto mt-5 max-w-2xl rounded-2xl bg-red-50 p-4 text-center text-base font-black leading-relaxed text-red-900">
                Sem preço fixo: o valor depende do projeto. Conte pra gente o
                que você quer apoiar.
              </p>

              <FormularioProjetoEspecial />
            </div>
          </div>
        </section>

        {produtoAmpliado && (
          <ModalZoomProduto
            produto={produtoAmpliado}
            onClose={() => setProdutoAmpliado(null)}
          />
        )}

        <div className="px-4 py-8 text-center">
          <Link
            href="/"
            className="rounded-full bg-gray-950 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-gray-800"
          >
            Voltar para a página principal
          </Link>
        </div>
      </main>
    </>
  );
}
