"use client";

import Link from "next/link";
import { useState } from "react";
import SetasNavegacao from "@/components/SetasNavegacao";

const ingressos = [
  {
    nome: "Hotcore Starter",
    raridade: "Comum",
    lote: "Lote 001",
    descricao: "Ingresso inicial para acesso ao ecossistema Hotcore.",
    beneficios: ["Acesso básico", "Registro no ecossistema", "Identidade Hotcore"],
    cor: "#ffb703",
  },
  {
    nome: "Hotcore Collector",
    raridade: "Raro",
    lote: "Lote 001",
    descricao: "Ingresso colecionável com benefícios especiais para membros ativos.",
    beneficios: ["Acesso prioritário", "Badge colecionável", "Benefícios em eventos"],
    cor: "#fb5607",
  },
  {
    nome: "Hotcore Founder",
    raridade: "Lendário",
    lote: "Edição Fundador",
    descricao: "Ingresso exclusivo para participantes fundadores do ecossistema.",
    beneficios: ["Status fundador", "Benefícios vitalícios", "Prioridade em lançamentos"],
    cor: "#8338ec",
  },
];

export default function CadastroPage() {
  const [ingressoSelecionado, setIngressoSelecionado] = useState<string | null>(null);

  function selecionarIngresso(nome: string) {
    setIngressoSelecionado(nome);
  }

  return (
    <>
      <SetasNavegacao
        anterior="/"
        proxima="/clube-de-membros"
        labelAnterior="Voltar para página inicial"
        labelProxima="Ir para Clube de Membros"
      />

      <main className="min-h-screen bg-[#fff7e8] px-4 py-12 text-gray-950">
        <section className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="inline-flex rounded-full bg-red-600 px-5 py-2 text-xs font-black uppercase tracking-wide text-white">
              Ecossistema Hotcore
            </p>

            <h1 className="mt-5 text-4xl font-black md:text-6xl">
              Ingressos Colecionáveis
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-700">
              Escolha seu ingresso digital colecionável e faça parte da base
              inicial do Hotcore. Cada ingresso representa acesso, identidade,
              raridade e participação dentro do ecossistema.
            </p>
          </div>

          {ingressoSelecionado && (
            <div className="mt-6 rounded-2xl bg-green-50 p-4 text-center font-bold text-green-800">
              Ingresso selecionado: <strong>{ingressoSelecionado}</strong>
            </div>
          )}

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ingressos.map((ingresso) => (
              <article
                key={ingresso.nome}
                className="group relative overflow-hidden rounded-[2rem] bg-white p-6 shadow-xl ring-1 ring-gray-100 transition hover:-translate-y-2 hover:shadow-2xl"
              >
                <div
                  className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20 blur-2xl"
                  style={{ backgroundColor: ingresso.cor }}
                />

                <div className="relative flex items-center justify-between">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-black text-gray-950"
                    style={{ backgroundColor: ingresso.cor }}
                  >
                    {ingresso.raridade}
                  </span>

                  <span className="text-xs font-bold text-gray-500">
                    {ingresso.lote}
                  </span>
                </div>

                <h2 className="relative mt-5 text-2xl font-black">
                  {ingresso.nome}
                </h2>

                <p className="relative mt-3 text-sm leading-relaxed text-gray-600">
                  {ingresso.descricao}
                </p>

                <ul className="relative mt-5 space-y-2 text-sm text-gray-700">
                  {ingresso.beneficios.map((beneficio) => (
                    <li key={beneficio} className="flex items-start gap-2">
                      <span style={{ color: ingresso.cor }}>✓</span>
                      {beneficio}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => selecionarIngresso(ingresso.nome)}
                  className="relative mt-6 w-full rounded-full py-4 text-sm font-black text-gray-950 transition hover:opacity-90"
                  style={{ backgroundColor: ingresso.cor }}
                >
                  Selecionar ingresso
                </button>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/"
              className="inline-flex rounded-full border border-red-200 bg-white px-7 py-4 text-sm font-black uppercase tracking-wide text-red-600 shadow-sm transition hover:bg-red-50"
            >
              Voltar para página inicial
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
