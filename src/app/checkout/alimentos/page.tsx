import { redirect } from "next/navigation";
import Link from "next/link";
import { criarPreferenciaMercadoPago } from "@/lib/mercado-pago";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const kitsAlimentos = {
  "alimento-essencial-2kg": {
    id: "alimento-essencial-2kg",
    titulo: "Kit Alimento Essencial 2kg",
    descricao: "Doação de kit alimento essencial 2kg",
    valorNumero: 22,
    kg: 2,
    tipo: "kit-alimento",
    categoria: "kit-alimentacao",
  },
  "cesta-solidaria-5kg": {
    id: "cesta-solidaria-5kg",
    titulo: "Kit Cesta Solidária 5kg",
    descricao: "Doação de kit cesta solidária 5kg",
    valorNumero: 55,
    kg: 5,
    tipo: "kit-alimento",
    categoria: "kit-alimentacao",
  },
  "familia-protegida-10kg": {
    id: "familia-protegida-10kg",
    titulo: "Kit Família Protegida 10kg",
    descricao: "Doação de kit família protegida 10kg",
    valorNumero: 120,
    kg: 10,
    tipo: "kit-alimento",
    categoria: "kit-alimentacao",
  },
  "cesta-basica-14kg": {
    id: "cesta-basica-14kg",
    titulo: "Kit Cesta Básica 14kg",
    descricao: "Doação de kit cesta básica 14kg",
    valorNumero: 150,
    kg: 14,
    tipo: "kit-alimento",
    categoria: "kit-alimentacao",
  },
} as const;

type KitAlimentoKey = keyof typeof kitsAlimentos;

type SearchParams = {
  kit?: string | string[];
  quantidade?: string | string[];
  admin?: string | string[];
  teste?: string | string[];
};

function pegarPrimeiroValor(valor: string | string[] | undefined) {
  if (Array.isArray(valor)) {
    return valor[0];
  }

  return valor;
}

function normalizarQuantidade(valor: string | undefined) {
  const quantidade = Number(valor ?? 1);

  if (!Number.isFinite(quantidade) || quantidade <= 0) {
    return 1;
  }

  return Math.max(1, Math.floor(quantidade));
}

function normalizarKit(valor: string | undefined): KitAlimentoKey {
  if (valor && valor in kitsAlimentos) {
    return valor as KitAlimentoKey;
  }

  return "cesta-solidaria-5kg";
}

function parametroAtivo(valor: string | undefined) {
  return valor === "true" || valor === "1" || valor === "sim";
}

export default async function CheckoutAlimentosPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  const kitParam = pegarPrimeiroValor(params.kit);
  const quantidadeParam = pegarPrimeiroValor(params.quantidade);
  const adminParam = pegarPrimeiroValor(params.admin);
  const testeParam = pegarPrimeiroValor(params.teste);

  const kitSelecionado = normalizarKit(kitParam);
  const quantidade = normalizarQuantidade(quantidadeParam);

  const modoTeste = parametroAtivo(adminParam) || parametroAtivo(testeParam);

  const kit = kitsAlimentos[kitSelecionado];

  const kgTotal = kit.kg * quantidade;
  const valorTotal = kit.valorNumero * quantidade;

  let linkPagamento: string | null = null;

  try {
    const resposta = await criarPreferenciaMercadoPago({
      kit,
      quantidade,
      valorUnitario: kit.valorNumero,
      metadata: {
        tipo: "kit-alimento",
        categoria: "kit-alimentacao",
        produto: kit.id,
        titulo: kit.titulo,

        kit: kitSelecionado,
        kit_id: kit.id,
        kitId: kit.id,

        quantidade,
        quantidade_total: quantidade,
        quantidadeTotal: quantidade,
        quantidade_total_compra: quantidade,
        quantidadeTotalCompra: quantidade,

        kg_por_kit: kit.kg,
        kgPorKit: kit.kg,

        kg_total: kgTotal,
        kgTotal,

        kg_alimentos: kgTotal,
        kgAlimentos: kgTotal,
        alimentos_kg: kgTotal,
        alimentosKg: kgTotal,
        kg: kgTotal,

        valor_unitario: kit.valorNumero,
        valorUnitario: kit.valorNumero,
        valor_total: valorTotal,
        valorTotal,

        admin: modoTeste,
        teste: modoTeste,
      },
    });

    if (typeof resposta === "string") {
      linkPagamento = resposta;
    } else if (
      resposta !== null &&
      typeof resposta === "object" &&
      "init_point" in resposta
    ) {
      const initPoint = (resposta as Record<string, unknown>).init_point;

      if (typeof initPoint === "string") {
        linkPagamento = initPoint;
      }
    }
  } catch (erro) {
    console.error("Erro ao criar preferência de pagamento:", erro);
  }

  if (linkPagamento) {
    redirect(linkPagamento);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FFF8E7] px-4 py-12">
      <div className="mx-auto max-w-lg rounded-[2rem] bg-white p-8 text-center shadow-xl ring-1 ring-red-100">
        <p className="inline-flex rounded-full bg-red-600 px-4 py-1 text-xs font-black uppercase tracking-wide text-white">
          Erro no pagamento
        </p>

        <h1 className="mt-4 text-2xl font-black text-gray-950">
          Não foi possível gerar o link de pagamento
        </h1>

        <p className="mt-3 text-sm font-bold leading-relaxed text-gray-600">
          Tente novamente em alguns instantes. Se o problema persistir, entre em
          contato com a gente.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <Link
            href="/loja-solidaria"
            className="rounded-full bg-yellow-400 px-6 py-3 text-sm font-black uppercase tracking-wide text-gray-950 shadow-lg transition hover:-translate-y-1 hover:bg-yellow-500"
          >
            Voltar para a loja solidária
          </Link>

          <Link
            href="/"
            className="rounded-full bg-red-600 px-6 py-3 text-sm font-black uppercase tracking-wide text-white shadow-lg transition hover:-translate-y-1 hover:bg-red-700"
          >
            Ir para o início
          </Link>
        </div>
      </div>
    </main>
  );
}
