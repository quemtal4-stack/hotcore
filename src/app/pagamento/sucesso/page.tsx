"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

const WHATSAPP = "5579981314109";

type ContextoPagamento = {
  origem: string;
  tituloOrigem: string;
  hrefRetorno: string;
  textoRetorno: string;
};

function linkWhatsapp(texto: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

function normalizarTexto(valor?: string | null) {
  return String(valor || "")
    .trim()
    .toLowerCase();
}

function obterContextoPagamento(params: URLSearchParams): ContextoPagamento {
  const tipo = normalizarTexto(params.get("tipo"));
  const produto = normalizarTexto(params.get("produto"));
  const origem = normalizarTexto(params.get("origem"));

  if (
    tipo === "clube-membros" ||
    produto === "clube-membros" ||
    origem === "clube-membros" ||
    origem === "clube"
  ) {
    return {
      origem: "clube-membros",
      tituloOrigem: "Clube de Membros",
      hrefRetorno: "/clube-de-membros",
      textoRetorno: "← Acessar o Clube de Membros",
    };
  }

  if (
    tipo === "ingresso-solidario-colecionavel" ||
    tipo === "hot-dog-day" ||
    produto === "ingresso-solidario-colecionavel" ||
    produto === "hot-dog-day" ||
    origem === "checkout-ingressos" ||
    origem === "ingressos"
  ) {
    return {
      origem: "ingressos",
      tituloOrigem: "Ingressos Solidários",
      hrefRetorno: "/minha-colecao",
      textoRetorno: "← Ver minha coleção",
    };
  }

  return {
    origem: "loja-solidaria",
    tituloOrigem: "Loja Solidária",
    hrefRetorno: "/loja-solidaria",
    textoRetorno: "← Voltar para a Loja Solidária",
  };
}

function PagamentoSucessoConteudo() {
  const searchParams = useSearchParams();
  const [copiado, setCopiado] = useState(false);
  const [erroCopia, setErroCopia] = useState(false);

  const contextoPagamento = useMemo(() => {
    return obterContextoPagamento(searchParams);
  }, [searchParams]);

  const paymentId =
    searchParams.get("payment_id") ||
    searchParams.get("collection_id") ||
    searchParams.get("id");

  const status =
    searchParams.get("status") ||
    searchParams.get("collection_status") ||
    searchParams.get("payment_status");

  const preferenceId = searchParams.get("preference_id");
  const merchantOrderId = searchParams.get("merchant_order_id");
  const externalReference = searchParams.get("external_reference");

  const dadosTentativa = useMemo(
    () => [
      {
        label: "Origem",
        value: contextoPagamento.tituloOrigem,
      },
      {
        label: "Status",
        value: status || "Aprovado",
      },
      {
        label: "Pagamento",
        value: paymentId,
      },
      {
        label: "Preferência",
        value: preferenceId,
      },
      {
        label: "Pedido Mercado Pago",
        value: merchantOrderId,
      },
      {
        label: "Referência",
        value: externalReference,
      },
    ],
    [
      contextoPagamento.tituloOrigem,
      status,
      paymentId,
      preferenceId,
      merchantOrderId,
      externalReference,
    ],
  );

  const textoWhatsapp = [
    "Olá! Meu pagamento na Hot Dogueres foi aprovado e gostaria de confirmar os próximos passos.",
    "",
    `Origem: ${contextoPagamento.tituloOrigem}`,
    `Status: ${status || "Aprovado"}`,
    paymentId ? `Pagamento: ${paymentId}` : "",
    preferenceId ? `Preferência: ${preferenceId}` : "",
    merchantOrderId ? `Pedido Mercado Pago: ${merchantOrderId}` : "",
    externalReference ? `Referência: ${externalReference}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  useEffect(() => {
    if (!copiado && !erroCopia) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setCopiado(false);
      setErroCopia(false);
    }, 2500);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [copiado, erroCopia]);

  async function copiarDadosTentativa() {
    const texto = dadosTentativa
      .filter((item) => item.value)
      .map((item) => `${item.label}: ${item.value}`)
      .join("\n");

    if (!texto || !navigator.clipboard) {
      setErroCopia(true);
      return;
    }

    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      setErroCopia(false);
    } catch {
      setCopiado(false);
      setErroCopia(true);
    }
  }

  return (
    <main className="min-h-screen bg-[#fff7e8] text-gray-950">
      <section className="relative overflow-hidden px-4 py-10 md:py-14">
        <div className="absolute left-[-120px] top-[-120px] h-80 w-80 rounded-full bg-green-200/50 blur-3xl" />
        <div className="absolute bottom-[-140px] right-[-120px] h-96 w-96 rounded-full bg-yellow-300/40 blur-3xl" />

        <div className="relative mx-auto max-w-4xl">
          <Link
            href={contextoPagamento.hrefRetorno}
            className="inline-flex rounded-full bg-white px-5 py-3 text-sm font-black text-green-700 shadow-md ring-1 ring-green-100 transition hover:bg-green-50"
          >
            {contextoPagamento.textoRetorno}
          </Link>

          <div className="mt-8 overflow-hidden rounded-[2rem] bg-white shadow-2xl ring-1 ring-green-100">
            <div className="bg-gradient-to-br from-green-600 via-green-500 to-yellow-400 px-6 py-10 text-center text-white md:px-10">
              <div
                className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white text-5xl shadow-xl"
                aria-hidden="true"
              >
                ✅
              </div>

              <p className="mt-6 inline-flex rounded-full bg-white/20 px-5 py-2 text-xs font-black uppercase tracking-[0.25em] text-white backdrop-blur">
                Pagamento confirmado
              </p>

              <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-black leading-tight md:text-6xl">
                Seu pagamento foi aprovado!
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base font-bold leading-relaxed text-white/90 md:text-lg">
                Agradecemos muito pelo apoio! Seu pedido foi recebido e você
                receberá mais informações por e-mail ou WhatsApp em breve.
              </p>
            </div>

            <div className="p-6 md:p-10">
              <div className="rounded-3xl bg-green-100 p-5 text-green-800">
                <h2 className="text-xl font-black">Tudo certo por aqui</h2>

                <p className="mt-2 text-sm font-bold leading-relaxed">
                  O pagamento foi confirmado pelo Mercado Pago. Guarde o
                  comprovante e os dados abaixo caso precise consultar seu
                  pedido.
                </p>
              </div>

              <div className="mt-6 rounded-3xl bg-[#fff7e8] p-5 shadow-inner">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm font-black uppercase tracking-wide text-green-700">
                      Dados do pagamento
                    </p>

                    <p className="mt-1 text-sm font-semibold text-gray-700">
                      Use essas informações caso precise falar com o atendimento.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={copiarDadosTentativa}
                    aria-live="polite"
                    className="rounded-full bg-gray-950 px-5 py-3 text-xs font-black uppercase tracking-wide text-white shadow-md transition hover:bg-gray-800"
                  >
                    {erroCopia
                      ? "Não foi possível copiar"
                      : copiado
                        ? "Dados copiados"
                        : "Copiar dados"}
                  </button>
                </div>

                <div className="mt-5 grid gap-3">
                  {dadosTentativa.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl bg-white p-4 shadow-sm"
                    >
                      <p className="text-xs font-black uppercase tracking-wide text-gray-500">
                        {item.label}
                      </p>

                      <p className="mt-1 break-words text-sm font-black text-gray-900">
                        {item.value || "Não informado"}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <Link
                  href={contextoPagamento.hrefRetorno}
                  className="rounded-full bg-green-600 px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-white shadow-lg transition hover:scale-105 hover:bg-green-700"
                >
                  Continuar em {contextoPagamento.tituloOrigem}
                </Link>

                <a
                  href={linkWhatsapp(textoWhatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-yellow-500 px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-gray-950 shadow-lg transition hover:scale-105 hover:bg-yellow-400"
                >
                  Falar no WhatsApp
                </a>
              </div>

              <div className="mt-8 rounded-3xl border border-green-200 bg-green-50 p-5">
                <h3 className="text-lg font-black text-green-800">
                  O que acontece agora?
                </h3>

                <ul className="mt-4 space-y-3 text-sm font-bold leading-relaxed text-gray-800">
                  <li>
                    • Você receberá a confirmação por e-mail ou WhatsApp em
                    breve.
                  </li>
                  <li>
                    • Guarde o comprovante do Mercado Pago para conferência.
                  </li>
                  <li>
                    • Acompanhe o status do seu pedido na área correspondente.
                  </li>
                  <li>
                    • Se tiver dúvida, fale conosco no WhatsApp com os dados do
                    pagamento.
                  </li>
                </ul>
              </div>

              <div className="mt-8 rounded-3xl bg-gray-950 p-6 text-center text-white">
                <p className="text-sm font-black uppercase tracking-[0.25em] text-yellow-300">
                  Hot Dogueres
                </p>

                <h3 className="mt-3 text-2xl font-black">
                  Sua contribuição faz a diferença!
                </h3>

                <p className="mx-auto mt-3 max-w-2xl text-sm font-semibold leading-relaxed text-white/80">
                  Com o seu apoio, continuamos fortalecendo projetos sociais,
                  cultura e impacto positivo na comunidade. Obrigado por fazer
                  parte!
                </p>
              </div>

              <div className="mt-6 flex justify-center">
                <Link
                  href="/"
                  className="rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-black text-gray-800 shadow-sm transition hover:bg-gray-50"
                >
                  Ir para a página inicial
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function CarregandoPagamentoSucesso() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fff7e8] px-4 text-gray-950">
      <div className="rounded-3xl bg-white p-8 text-center shadow-xl">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-green-200 border-t-green-600" />

        <p className="mt-5 text-lg font-black">
          Carregando confirmação do pagamento...
        </p>
      </div>
    </main>
  );
}

export default function PagamentoSucessoPage() {
  return (
    <Suspense fallback={<CarregandoPagamentoSucesso />}>
      <PagamentoSucessoConteudo />
    </Suspense>
  );
}
